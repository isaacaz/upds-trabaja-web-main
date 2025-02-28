import { ProfileType } from "..";
import { IPerfilDetalle } from "../user";

export type CandidateType = {
    id: number;
    apellido: string;
    direccion: string;
    estadoCivil: CivilStatusType;
    fechaNacimiento: Date;
    idEstudiante: number | null;
    idPerfil: number;
    licenciaMotocicleta: boolean;
    licenciaVehiculo: boolean;
    nacionalidad: string;
    nombre: string;
    nroDocumento: string;
    perfil: ProfileType;
    sexo: SexType;
    tipoDocumento: DocumentType;
};
/*
export type CivilStatusType =
    | "CASADO(A)"
    | "DIVORCIADO(A)"
    | "SOLTERO(A)"
    | "VIUDO(A)";

export type StatusType = "ACTIVO" | "ELIMINADO" | "INACTIVO";

export enum Rol {
    Candidato = "CANDIDATO",
}

*/
export type SexType = "FEMENINO" | "MASCULINO";

export type DocumentType =
    | "CARNET DE IDENTIDAD"
    | "CEDULA DE EXTRANJERIA"
    | "LIBRETA DE SERVICIO MILITAR"
    | "PASAPORTE";
