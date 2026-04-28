(function attachUtils(global) {
  function formatCurrency(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: value % 1 === 0 ? 0 : 2
    }).format(Number.isFinite(value) ? value : 0);
  }

  function formatNumber(value, maximumFractionDigits = 2) {
    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits
    }).format(Number.isFinite(value) ? value : 0);
  }

  function formatPercent(value) {
    return `${formatNumber(value, 2)}%`;
  }

  const api = {
    formatCurrency,
    formatNumber,
    formatPercent
  };

  global.SeatCalcUtils = api;

  if (typeof module !== "undefined") {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
