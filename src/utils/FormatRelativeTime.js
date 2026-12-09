export function formatRelativeTime(date, now) {
  const timestamp = new Date(date).getTime();

  if (!Number.isFinite(timestamp)) return "زمان نامشخص";

  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000));

  const formatter = new Intl.RelativeTimeFormat("fa-IR", {
    numeric: "always",
  });

  if (seconds < 60) return "همین حالا";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return formatter.format(-minutes, "minute");
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return formatter.format(-hours, "hour");
  }

  const days = Math.floor(hours / 24);

  return formatter.format(-days, "day");
}
