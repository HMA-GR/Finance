const widgetRoot = "https://s3.tradingview.com/external-embedding/";
const tradingView = "https://www.tradingview.com";
const companySymbol = /^(NASDAQ|NYSE|AMEX):[A-Z0-9.-]+$/;

function quoteGroup(name, symbols) {
  return [{ name, symbols: symbols.map((name) => ({ name })) }];
}

function showMessage(host, text, url) {
  const message = document.createElement("p");
  message.className = "widget-message";
  const link = document.createElement("a");
  link.href = url;
  link.textContent = "TradingView’de aç";
  message.append(text, " ", link);
  host.replaceChildren(message);
}

function mountWidget(id, widget, options, sourceUrl) {
  const host = document.getElementById(id);
  const container = document.createElement("div");
  container.className = "tradingview-widget-container";
  const slot = document.createElement("div");
  slot.className = "tradingview-widget-container__widget";

  const credit = document.createElement("p");
  credit.className = "widget-credit tradingview-widget-copyright";
  const link = document.createElement("a");
  link.href = sourceUrl;
  link.textContent = "TradingView";
  credit.append(link);

  const script = document.createElement("script");
  script.async = true;
  script.src = new URL(`embed-widget-${widget}.js`, widgetRoot);
  script.textContent = JSON.stringify({ ...options, width: "100%", locale: "tr", colorTheme: "dark" });
  script.addEventListener("error", () => {
    showMessage(host, "Fiyat bileşeni yüklenemedi.", sourceUrl);
  });
  container.append(slot, credit, script);
  host.replaceChildren(container);
}

function marketQuotes(id, group, symbols, height, sourceUrl) {
  mountWidget(id, "market-quotes", {
    symbolsGroups: quoteGroup(group, symbols),
    height,
    showSymbolLogo: true,
    isTransparent: true,
  }, sourceUrl);
}

async function loadStocks() {
  const host = document.getElementById("stocks");
  const sourceUrl = `${tradingView}/markets/stocks-usa/market-movers-large-cap/`;

  try {
    const response = await fetch(new URL("./companies.json", import.meta.url));
    if (!response.ok) throw new Error("Company list could not be loaded");
    const { symbols, verifiedOn } = await response.json();
    if (!Array.isArray(symbols) || symbols.length !== 10 || new Set(symbols).size !== 10 ||
        !symbols.every((symbol) => typeof symbol === "string" && companySymbol.test(symbol))) {
      throw new Error("Company list must contain ten distinct symbols");
    }

    if (typeof verifiedOn === "string" && /^\d{4}-\d{2}-\d{2}$/.test(verifiedOn)) {
      document.getElementById("stock-selection").textContent =
        `Piyasa değeri ilk 10 · Kontrol tarihi ${verifiedOn}`;
    }
    marketQuotes("stocks", "ABD hisseleri", symbols, 570, sourceUrl);
  } catch {
    showMessage(host, "Hisse listesi yüklenemedi.", sourceUrl);
  }
}

marketQuotes("metals", "USD / troy ons", ["OANDA:XAUUSD", "OANDA:XAGUSD"], 205,
  `${tradingView}/markets/commodities/`);

marketQuotes("fx", "USD, EUR, TRY", [
  "FX_IDC:USDEUR", "FX_IDC:EURUSD",
  "FX_IDC:USDTRY", "FX_IDC:TRYUSD",
  "FX_IDC:EURTRY", "FX_IDC:TRYEUR",
], 370, `${tradingView}/markets/currencies/cross-rates/`);

loadStocks();
