import { UserType } from "../user";

export type ProfileType = {
    id: number;
    descripcion: string;
    telefonoCelular: string;
    telefonoFijo: string;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    foto?: string;
    fechaActualizacion: Date;
    fechaRegistro: Date;
    idUsuario: number;
    usuario: UserType;
};
