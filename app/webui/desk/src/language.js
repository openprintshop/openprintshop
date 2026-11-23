// The public locale script runs before the desktop bundle.
const locale = globalThis.PSLocale;

export const english = locale?.lang === 'en';
export const numberLocale = english ? 'en-US' : 'ru-RU';
export const lt = locale?.t ?? ((ru) => ru);
export const localeSwitch = () => locale?.switchUrl?.(english ? 'ru' : 'en');

/** The API supplies formatted printer durations in addition to raw telemetry. */
export function durationLabel(value) {
  return english && typeof value === 'string'
    ? value.replace(/(\d)\s*(ч|мин\.?|м|дн\.?)(?=\s|$)/gu, (_, digit, unit) =>
        digit + (unit === 'ч' ? ' h' : unit.startsWith('д') ? ' d' : ' min'))
    : value;
}

/** Date prefix in printer ETA labels produced by the server. */
export function etaLabel(value) {
  return english && typeof value === 'string'
    ? value.replace(/^(\d{2})\.(\d{2})(?=\s|$)/u, (original, day, month) => {
        const date = new Date(2000, Number(month) - 1, Number(day));
        return date.getDate() === Number(day) && date.getMonth() + 1 === Number(month)
          ? date.toLocaleDateString(numberLocale, { month: 'short', day: 'numeric' }) : original;
      })
    : value;
}
