import { IPerfil } from "@/types/perfil";

interface IInitialData
    extends Omit<IPerfil, "fechaActualizacion" | "fechaRegistro"> {
    fechaActualizacion: Date | null;
    fechaRegistro: Date | null;
}

export const initialPerfil: IInitialData = {
    ciudad: "",
    descripcion: "",
    estadoRegion: "",
    fechaActualizacion: null,
    fechaRegistro: null,
    foto: "",
    id: 0,
    idUsuario: 0,
    usuario: null,
    pais: "",
    telefonoCelular: "",
    telefonoFijo: "",
};
