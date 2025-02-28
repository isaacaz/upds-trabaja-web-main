type EmptyDate = Date | null;

export const getRangeDates = (start: EmptyDate, end?: EmptyDate) => {
    if (!start) return null;

    const monthNames: string[] = [
        "Ene",
        "Feb",
        "Mar",
        "Abr",
        "May",
        "Jun",
        "Jul",
        "Ago",
        "Sep",
        "Oct",
        "Nov",
        "Dic",
    ];

    const formatDate = (date: Date): string => {
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();
        return `${month} ${year}`;
    };

    if (!end) {
        return `${formatDate(start)} - Actualmente`;
    } else {
        return `${formatDate(start)} - ${formatDate(end)}`;
    }
};
