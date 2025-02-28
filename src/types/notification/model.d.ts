import { UserType } from "@/updstrabaja/admin/types";

export type NotificationType = {
    id: number;
    titulo: string;
    mensaje: string;
    fechaCreacion: Date;
    leida: boolean;
    idUsuario: number;
    usuario?: UserType;
};
