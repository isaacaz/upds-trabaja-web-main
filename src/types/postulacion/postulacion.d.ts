import { IConvocatoria } from "../convocatoria/convocatoria";
import { ICurriculumGral } from "../curriculum/curriculum";

export interface IPostulacion {
    id: number;
    pretencionSalarial: number;
    cartaPresentacion: string;
    aceptado: boolean;
    fechaRegistro: Date;
    fechaActualizacion: Date;
    idCurriculum: number;
    idConvocatoria: number;
    convocatoria: IConvocatoria;
    curriculum: ICurriculumGral;
    estado: "ELIMINADO" | "CANCELADO" | "ACTIVO";
    estadoPostulacion: "Entregado" | "Rechazado" | "Aceptado";
}
