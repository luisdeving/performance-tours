export function formatUsdPrice(amount, isPriceFrom = false) {
  const numeric = Number(amount || 0);
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(numeric);

  return isPriceFrom ? `Desde $${formatted} USD` : `$${formatted} USD`;
}

export function formatCurrencyExact(amount) {
  const numeric = Number(amount || 0);
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric);
  return `$${formatted} USD`;
}

export function formatDateShort(dateInput) {
  if (!dateInput) return 'Por definir';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return String(dateInput);
  return new Intl.DateTimeFormat('es-VE', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(date);
}
