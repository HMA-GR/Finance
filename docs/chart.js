import { assetLabel, currencies, loadCompanies, metals } from "./assets.js";
import { mountWidget, showMessage, tradingView } from "./widgets.js";

const chart = document.getElementById("chart");
const title = document.getElementById("chart-title");
const asset = document.getElementById("asset");
const buttons = [...document.querySelectorAll("[data-interval]")];
const intervals = new Set(buttons.map((button) => button.dataset.interval));

const url = new URL(location.href);
const requestedSymbol = url.searchParams.get("tvwidgetsymbol");
const requestedInterval = url.searchParams.get("interval");
let interval = intervals.has(requestedInterval) ? requestedInterval : "D";

function renderChart() {
  const symbol = asset.value;
  if (!symbol) return;
  const label = assetLabel(symbol);
  title.textContent = label;
  document.title = `Finance | ${label}`;
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.interval === interval));
  }

  url.searchParams.set("tvwidgetsymbol", symbol);
  url.searchParams.set("interval", interval);
  history.replaceState(null, "", url);

  mountWidget(chart, "advanced-chart", {
    symbol,
    interval,
    timezone: "Europe/Istanbul",
    theme: "dark",
    style: "1",
    height: 520,
    allow_symbol_change: false,
    hide_top_toolbar: true,
    hide_side_toolbar: true,
    hide_volume: true,
    withdateranges: false,
  }, `${tradingView}/`);
}

async function start() {
  const groups = [
    ["Altın ve gümüş", metals],
    ["Döviz", currencies],
  ];
  try {
    const { symbols } = await loadCompanies();
    groups.unshift(["S&P 500", symbols]);
  } catch {
    if (requestedSymbol && ![...metals, ...currencies].includes(requestedSymbol)) {
      showMessage(chart, "Hisse listesi yüklenemedi. Başka bir varlık seçebilirsin.");
    }
  }

  const availableSymbols = new Set();
  for (const [label, symbols] of groups) {
    const group = document.createElement("optgroup");
    group.label = label;
    for (const symbol of symbols) {
      availableSymbols.add(symbol);
      group.append(new Option(assetLabel(symbol), symbol));
    }
    asset.append(group);
  }
  asset.disabled = false;
  asset.addEventListener("change", renderChart);
  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (interval === button.dataset.interval && chart.querySelector("iframe")) return;
      interval = button.dataset.interval;
      renderChart();
    });
  }

  if (availableSymbols.has(requestedSymbol)) {
    asset.value = requestedSymbol;
  } else if (chart.childElementCount) {
    asset.selectedIndex = -1;
    return;
  }
  renderChart();
}

start();
