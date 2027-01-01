const widgetRoot = "https://s3.tradingview.com/external-embedding/";
export const tradingView = "https://www.tradingview.com";

export function showMessage(host, text) {
  const message = document.createElement("p");
  message.className = "widget-message";
  message.textContent = text;
  host.replaceChildren(message);
}

export function mountWidget(host, widget, options, sourceUrl) {
  const container = document.createElement("div");
  container.className = "tradingview-widget-container";
  const slot = document.createElement("div");
  slot.className = "tradingview-widget-container__widget";

  const credit = document.createElement("p");
  credit.className = "widget-credit tradingview-widget-copyright";
  const link = document.createElement("a");
  link.href = sourceUrl;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "TradingView";
  credit.append(link);

  const script = document.createElement("script");
  script.async = true;
  script.src = new URL(`embed-widget-${widget}.js`, widgetRoot);
  script.textContent = JSON.stringify({ ...options, width: "100%", locale: "tr" });
  script.addEventListener("error", () => {
    if (container.isConnected) {
      showMessage(host, "Veri bileşeni yüklenemedi. Tekrar denemek için sayfayı yenile.");
    }
  });
  container.append(slot, credit, script);
  host.replaceChildren(container);
}
