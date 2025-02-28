import { ICategoria } from "../categoria/categoria";
import { IEmpresa } from "../empresa/empresa";
import { IPostulacion } from "../postulacion/postulacion";

export interface IConvocatoria {
    id: number;
    titulo: string;
    contrato: string;
    descripcion: string;
    rangoSueldos: string;
    experienciaMinima: number;
    periodo: string;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    keywords: string[];
    yaPostulo: boolean;
    postulacion?: IPostulacion;
    cantidadPostulantes?: number;
    correoEnvioPostulaciones: string;
    estado: string;
    idEmpresa: number;
    fechaRegistro: Date;
    fechaActualizacion: Date;
    fechaExpiracion: Date;
    teletrabajo: boolean;
    empresa?: IEmpresa;
    postulaciones: any[];
    categorias: ICategoria[];
}
