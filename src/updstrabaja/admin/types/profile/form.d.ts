import { FormUserType } from "../user";

export type FormProfileType = {
    descripcion: string;
    telefonoCelular: string;
    telefonoFijo: string;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    foto?: string;
    usuario: FormUserType;
};
