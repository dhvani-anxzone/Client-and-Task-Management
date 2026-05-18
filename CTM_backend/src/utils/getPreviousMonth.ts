export const getPreviousMonth = (month: string): string => {
  const parts = month.split("-");

  if (parts.length !== 2) {
    throw new Error("Invalid month format. Expected YYYY-MM");
  }

  const year = Number(parts[0]);
  const m = Number(parts[1]);

  if (isNaN(year) || isNaN(m)) {
    throw new Error("Invalid month values");
  }

  const date = new Date(year, m - 2);

  const prevYear = date.getFullYear();
  const prevMonth = String(date.getMonth() + 1).padStart(2, "0");

  return `${prevYear}-${prevMonth}`;
};