const timeFmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" });
const dayFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" });

/** « 08:40 » — horloge 24 h, comme dans les apps françaises. */
export function formatTime(d: Date = new Date()): string {
  return timeFmt.format(d);
}

export function plusOneHourLabel(): string {
  return `Dans 1 heure · ${formatTime(new Date(Date.now() + 60 * 60 * 1000))}`;
}

/** « Aujourd’hui », « Hier », puis « lun. 30 nov. » pour un écart en jours par rapport à aujourd’hui. */
export function dayLabel(daysAgo = 0): string {
  if (daysAgo === 0) return "Aujourd’hui";
  if (daysAgo === 1) return "Hier";
  return dayFmt.format(new Date(Date.now() - daysAgo * 86_400_000));
}
