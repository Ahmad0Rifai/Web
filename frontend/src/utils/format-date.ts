// API ("15-10-2026") -> <input type="date"> ("2026-10-15")
export function apiDateToInput(apiDate: string): string {
    if (!apiDate) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(apiDate)) return apiDate;
    const parts = apiDate.split("-");
    if (parts.length !== 3) return "";
    const [gun, ay, yil] = parts;
    return `${yil}-${ay}-${gun}`;
}

export const toISODate = apiDateToInput;

// <input type="date"> ("2026-10-15") -> API ("15-10-2026")
export function inputDateToApi(inputDate: string): string {
    if (!inputDate) return "";
    if (/^\d{2}-\d{2}-\d{4}$/.test(inputDate)) return inputDate;
    const parts = inputDate.split("-");
    if (parts.length !== 3) return "";
    const [yil, ay, gun] = parts;
    return `${gun}-${ay}-${yil}`;
}

// Display format: "15-10-2026" -> "15 Ekim 2026"
export function formatDate(dateStr: string): string {
    if (!dateStr) return "";
    const iso = apiDateToInput(dateStr);
    const [yil, ay, gun] = iso.split("-").map(Number);
    if (!yil || !ay || !gun) return dateStr;

    const date = new Date(Date.UTC(yil, ay - 1, gun));
    return new Intl.DateTimeFormat("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
}