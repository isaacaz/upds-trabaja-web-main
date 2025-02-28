import {
    differenceInMinutes,
    differenceInHours,
    differenceInDays,
    differenceInWeeks,
    isToday,
} from "date-fns";

export const getRemainingTime = (fecha: Date) => {
    const hoy = new Date();

    if (isToday(fecha)) {
        const diferenciaMinutos = differenceInMinutes(fecha, hoy);
        if (diferenciaMinutos < 60) {
            return `${diferenciaMinutos} minutos`;
        } else {
            const diferenciaHoras = differenceInHours(fecha, hoy);
            return `${diferenciaHoras} horas`;
        }
    } else {
        const diferenciaDias = differenceInDays(fecha, hoy);

        if (diferenciaDias <= 1) {
            return "1 día";
        } else if (diferenciaDias > 1 && diferenciaDias <= 7) {
            return `${diferenciaDias} días`;
        } else {
            const diferenciaSemanas = differenceInWeeks(fecha, hoy);
            const diasRestantes = differenceInDays(fecha, hoy) % 7;

            if (diferenciaSemanas === 1) {
                return `1 semana y ${diasRestantes} días`;
            } else {
                return `${diferenciaSemanas} semanas y ${diasRestantes} días`;
            }
        }
    }
};
