export interface IFormacion {
    id: number;
    institucion: string;
    carreraCursoSeminario: string;
    nivel: string;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    fechaInicio: Date;
    fechaFin: Date | null;
    estudiandoActualmente: boolean;
    idCurriculum: number;
    curriculum: Curriculum;
}
