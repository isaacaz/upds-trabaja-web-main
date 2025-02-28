import { UserType } from "@/updstrabaja/admin/types";

interface IInitialData
    extends Omit<UserType, "fechaActualizacion" | "fechaRegistro"> {
    fechaActualizacion: Date | null;
    fechaRegistro: Date | null;
}

export const initialUser: IInitialData = {
    id: 0,
    correo: "",
    contrasena: "",
    estado: "",
    rol: "",
    tipoUsuario: "",
    fechaActualizacion: null,
    fechaRegistro: null,
};
