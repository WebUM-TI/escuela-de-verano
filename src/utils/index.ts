export const actionGoTo = ({ url }) => {
    location.href = url;
}

export const actionGoToHome = () => {
    location.href = location.origin;
}

export const actionReload = () => {
    location.reload();
}

export const objectToQueryString = async obj => {
    return Object.keys(obj).reduce((str, key, i) => {
        let delimiter = (i === 0) ? '?' : '&';
        key = encodeURIComponent(key);
        let val = encodeURIComponent(obj[key]);
        return [str, delimiter, key, '=', val].join('');
    }, '');
}

export const convertToDate = (date: any, dateStyle: any, timeStyle = null, timeZone = "America/Bogota") => {
    if (timeStyle) {
        date = new Date(date);
        const newDate = new Intl.DateTimeFormat("es-CO", { dateStyle: dateStyle, timeStyle: timeStyle, timeZone: timeZone }).format(new Date(date))
        return newDate;
    } else {
        date = new Date(date);
        const newDate = new Intl.DateTimeFormat("es-CO", { dateStyle: dateStyle, timeZone: timeZone }).format(new Date(date))
        return newDate;
    }
}

export function formatCOP(value: number | string): string {
  const numberValue = typeof value === "string" ? parseFloat(value) : value;

  if (isNaN(numberValue)) return "—";

  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numberValue);
}