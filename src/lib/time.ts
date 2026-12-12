const YEREVAN_TZ = "Asia/Yerevan";

export function formatYerevanDateTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: YEREVAN_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function yerevanDateKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: YEREVAN_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
