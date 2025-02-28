import { IPersona } from "../persona/persona";
import { IPerfil, IUsuario } from "../user";
import { IExperienciaLaboral } from "./experienciaLaboral";
import { IFormacion } from "./formacion";
import { IHabilidad } from "./habilidad";
import { IIdioma } from "./idioma";

export interface IFormCurriculum extends ICurriculumGral {
    idNavigation: IFormacion;
    perfil: IPerfil;
    experienciasLaborales: IExperienciaLaboral[];
    habilidades: IHabilidad[];
    idiomas: IIdioma[];
    formaciones: IFormacion[];
}

export interface ICurriculumGral {
    id: number;
    titulo: string;
    carrera: string;
    ciudad: string;
    contrato: string;
    estado: string;
    estadoRegion: string;
    idPersona: number;
    paisResidencia: string;
    persona?: IPersona;
    presentacionBiografica: string;
    pretencionSalarial: number;
    privacidad: number;
    experienciasLaborales: IExperienciaLaboral[];
    formaciones: IFormacion[];
    habilidades: IHabilidad[];
    idiomas: IIdioma[];
}

export interface ICurriculumEducacionFormacion {
    id: number;
    institucion: string;
    carreraCursoSeminario: string;
    nivel: string;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    fechaInicio: string;
    fechaFin: string;
    estudiandoActualmente: boolean;
    idCurriculum: number;
    curriculum: string;
}

export interface IdPerfilNavigation {
    id: number;
    descripcion: string;
    telefonoCelular: string;
    telefonoFijo: string;
    pais: string;
    estadoRegion: string;
    ciudad: string;
    foto: string;
    fechaRegistro: string;
    fechaActualizacion: string;
    idUsuario: number;
    idUsuarioNavigation: IdUsuarioNavigation;
}

export interface IdUsuarioNavigation {
    id: number;
    correo: string;
    contrasena: string;
    rol: string;
    estado: string;
    tipoUsuario: string;
    fechaRegistro: string;
    fechaActualizacion: string;
}
