import { FormProfileType } from "../profile";

export type FormCandidateType = {
    nombre: string;
    sitioWeb: string;
    area: string;
    direccion: string;
    nit: string;
    responsable: string;
    cargoResponsable: string;
    perfil: FormProfileType;
    fileFoto: File | null;
};
