import { differenceInDays, format, isToday } from "date-fns";

export const getPastDays = (fecha: Date) => {
    const hoy = new Date();

    if (isToday(fecha)) {
        return format(fecha, "HH:mm a");
    } else {
        const diferenciaDias = differenceInDays(hoy, fecha);

        if (diferenciaDias === 1) {
            return "ayer";
        } else if (diferenciaDias === 2) {
            return "anteayer";
        } else if (diferenciaDias > 2 && diferenciaDias <= 7) {
            return `hace ${diferenciaDias} días`;
        } else {
            return format(fecha, "dd/MM/yy");
        }
    }
};
