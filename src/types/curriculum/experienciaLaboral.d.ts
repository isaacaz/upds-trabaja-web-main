export interface IExperienciaLaboral {
    id?: number;
    empresa: string;
    cargo: string;
    nombreContactoEmpresa: string;
    contactoEmpresa: string;
    industria: string;
    descripcion: string;
    fechaInicio: Date | null;
    fechaFin: Date | null;
    trabajoActual: boolean;
    nroPersonasAlCargo: number;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    idCurriculum?: number;
}
