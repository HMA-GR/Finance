export const metals = ["OANDA:XAUUSD", "OANDA:XAGUSD"];

export const currencies = [
  "FX_IDC:USDEUR", "FX_IDC:EURUSD",
  "FX_IDC:USDTRY", "FX_IDC:TRYUSD",
  "FX_IDC:EURTRY", "FX_IDC:TRYEUR",
];

const companySymbol = /^(NASDAQ|NYSE|AMEX):[A-Z0-9.-]+$/;

export async function loadCompanies() {
  const response = await fetch(new URL("./companies.json", import.meta.url));
  if (!response.ok) throw new Error("Company list could not be loaded");
  const { symbols, verifiedOn } = await response.json();
  if (!Array.isArray(symbols) || symbols.length !== 10 || new Set(symbols).size !== 10 ||
      !symbols.every((symbol) => typeof symbol === "string" && companySymbol.test(symbol))) {
    throw new Error("Company list must contain ten distinct symbols");
  }
  return { symbols, verifiedOn };
}

export function assetLabel(symbol) {
  if (symbol === "OANDA:XAUUSD") return "Altın (XAU/USD)";
  if (symbol === "OANDA:XAGUSD") return "Gümüş (XAG/USD)";
  const ticker = symbol.split(":")[1];
  return symbol.startsWith("FX_IDC:") ? `${ticker.slice(0, 3)}/${ticker.slice(3)}` : ticker;
}
