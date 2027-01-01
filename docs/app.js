import { assetLabel, currencies, loadCompanies, metals } from "./assets.js";
import { mountWidget, showMessage, tradingView } from "./widgets.js";

const chartUrl = new URL("./chart.html", location.href).href;

function showChartLinks(id, symbols) {
  const list = document.getElementById(`${id}-chart-links`);
  for (const symbol of symbols) {
    const url = new URL(chartUrl);
    url.searchParams.set("tvwidgetsymbol", symbol);
    const link = document.createElement("a");
    const label = assetLabel(symbol);
    link.href = url.href;
    link.textContent = label;
    link.setAttribute("aria-label", `${label} grafiğini aç`);
    const item = document.createElement("li");
    item.append(link);
    list.append(item);
  }
  list.hidden = false;
}

function marketQuotes(id, group, symbols, height, sourceUrl) {
  showChartLinks(id, symbols);
  mountWidget(document.getElementById(id), "market-quotes", {
    symbolsGroups: [{ name: group, symbols: symbols.map((name) => ({ name })) }],
    largeChartUrl: chartUrl,
    height,
    colorTheme: "dark",
    showSymbolLogo: true,
    isTransparent: true,
  }, sourceUrl);
}

async function loadStocks() {
  try {
    const { symbols, verifiedOn } = await loadCompanies();
    if (typeof verifiedOn === "string" && /^\d{4}-\d{2}-\d{2}$/.test(verifiedOn)) {
      document.getElementById("stock-selection").textContent =
        `Piyasa değeri ilk 10 · Kontrol tarihi ${verifiedOn}`;
    }
    marketQuotes("stocks", "ABD hisseleri", symbols, 570,
      `${tradingView}/markets/stocks-usa/market-movers-large-cap/`);
  } catch {
    showMessage(document.getElementById("stocks"), "Hisse listesi yüklenemedi.");
  }
}

marketQuotes("metals", "USD / troy ons", metals, 205, `${tradingView}/markets/commodities/`);
marketQuotes("fx", "USD, EUR, TRY", currencies, 370, `${tradingView}/markets/currencies/cross-rates/`);
loadStocks();
