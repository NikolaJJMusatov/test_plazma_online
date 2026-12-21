const moneyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatMoney(kopecks: number | null): string | null {
  if (kopecks === null) {
    return null;
  }

  if (!Number.isInteger(kopecks)) {
    throw new Error("Money amount must be an integer number of kopecks");
  }

  return moneyFormatter.format(kopecks / 100);
}
