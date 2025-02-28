import { IPerfilDetalle } from "@/types";

export type BusinessType = {
    id: number;
    nombre: string;
    sitioWeb: string;
    area: string;
    direccion: string;
    nit: string;
    responsable: string;
    cargoResponsable: string;
    idPerfil: number;
    perfil?: IPerfilDetalle;
    nroPersonascargo: number;
    fachada: string;
    licenciaFuncionamiento: string;
};
