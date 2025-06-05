import { IPerfilDetalle } from "../user";

export interface IEmpresa {
    id: number;
    nombre: string;
    responsable: string;
    area: string;
    cargoResponsable: string;
    sitioWeb: string;
    direccion: string;
    nit: string;
    idPerfil?: number;
    perfil?: IPerfilDetalle;
    licenciaFuncionamiento: string;
    fachada: string;
    idRangoEmpleados: number;
}
