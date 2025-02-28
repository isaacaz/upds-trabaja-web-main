import { IPerfilDetalle } from "../user";

export interface IPersona {
    id: number;
    nombre: string;
    apellido: string;
    nroDocumento: string;
    tipoDocumento: string;
    sexo: string;
    estadoCivil: string;
    nacionalidad: string;
    fechaNacimiento: Date;
    direccion: string;
    profesionOcupacion: string;
    licenciaMotocicleta: boolean;
    licenciaVehiculo: boolean;
    perfil: IPerfilDetalle;
    curriculums: any[];
    idEstudiante: number;
    idPerfil: number;
}
