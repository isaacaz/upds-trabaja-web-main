import { IPersona } from "..";

export interface IResponseLogin {
    data: {
        perfil: IPersona | null;
        token: string;
        usuario: IUsuario;
    };
}

export interface IUsuario {
    contrasena: string;
    correo: string;
    estado: "ACTIVO" | "INACTIVO" | "PENDIENTE";
    fechaActualizacion: Date;
    fechaRegistro: Date;
    id: number;
    rol: string;
    tipoUsuario: "ADMINISTRADOR" | "CANDIDATO" | "EMPRESA";
}

export interface IPerfil {
    id: number;
    nombre: string;
    apellido: string;
    tipoDocumento: string;
    nroDocumento: string;
    sexo: string;
    estadoCivil: string;
    fechaNacimiento: Date;
    licenciaMotocicleta: boolean;
    licenciaVehiculo: boolean;
    nacionalidad: string;
    profesionOcupacion: string;
    direccion: string;
    idEstudiante: number;
    idPerfil: number;
    perfil: IPerfilDetalle;
}

export interface IPerfilDetalle {
    ciudad: string;
    descripcion: string;
    estadoRegion: string;
    fechaActualizacion: Date;
    fechaRegistro: Date;
    foto: string;
    id: number;
    idUsuario: number;
    usuario: IUsuario;
    pais: string;
    telefonoCelular: string;
    telefonoFijo: string;
}

export interface IFormLogin {
    correo: string;
    contrasena: string;
    recordarEmail: boolean;
}
