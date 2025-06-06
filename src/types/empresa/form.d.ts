import { IFormPerfil } from "../perfil";
import { IPerfilDetalle } from "../user";

export interface IFormEmpresa {
    nombre: string;
    responsable: string;
    area: string;
    cargoResponsable: string;
    sitioWeb: string;
    direccion: string;
    nit: string;
    perfil: IFormPerfil;
    anosAntiguedad: number;
    fileFoto: File | null;
    fachada: string;
    licenciaFuncionamiento: string;
    nroPersonaCargo: number;
    idRangoEmpleados: number;
}
