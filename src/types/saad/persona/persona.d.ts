export interface IPersonaSaad {
    apellidoMaterno: string;
    apellidoPaterno: string;
    celular: string;
    ciudad: Ciudad;
    direccion: string;
    documentoIdentidad: string;
    email1: string;
    estudiante: Estudiante;
    fechaNacimiento: Date;
    id: number;
    nombre: string;
    pais: IPais;
    idEstadoCivil: number
    idTipoDocumento: number
    idSexo: number
}

export interface Ciudad {
    id: number;
    nombre: string;
    provincia: IProvincia
}

export interface Estudiante {
    anioEgresoBachiller: number;
    fechaTituloBachiller: Date;
    id: number;
    personaReferencia: string;
    telefonoReferencia: string;
}

export interface IPais {
    id: number;
    nacionalidad: string;
    nombre: string;
}


export interface IProvincia {
    id: number;
    nombre: string;
    departamento: IDepartamento
}

export interface IDepartamento {
    id: number;
    nombre: string;
    aberviacion: string;
    pais: IPais
}

