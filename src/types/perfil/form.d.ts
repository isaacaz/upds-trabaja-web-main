import { IFormUser } from "../user/form";

export interface IFormPerfil {
    descripcion: string;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    telefonoCelular: string;
    telefonoFijo: string;
    usuario?: IFormUser;
    foto: string;
}
