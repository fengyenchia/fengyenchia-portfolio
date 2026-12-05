const isoDatePattern = /^(\d{4})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?$/;

function isCalendarDate(value: string): boolean {
  const match = isoDatePattern.exec(value);
  if (!match || match[1] === "0000") return false;

  const [, year, month, day] = match;
  if (!day) return true;

  const yearNumber = Number(year);
  const leapYear = yearNumber % 4 === 0 && (yearNumber % 100 !== 0 || yearNumber % 400 === 0);
  const monthLengths = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return Number(day) <= monthLengths[Number(month) - 1];
}

export function readRequiredProjectSortDate(value: unknown): string {
  const date = typeof value === "string" ? value.trim()
    : typeof value === "number" && Number.isInteger(value) ? String(value) : "";
  if (!date || !isCalendarDate(date)) {
    throw new Error("sortDate is required and must be a valid date in YYYY, YYYY-MM, or YYYY-MM-DD format.");
  }
  return date;
}
