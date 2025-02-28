/* 
export interface IResponseLogin {
    status: number
    data: ILoginData
}

export interface ILoginData {
    usuario: Usuario
    perfil?: Perfil
    token: string
}

export interface IUsuario {
    id: number
    correo: string
    contrasena: string
    rol: string
    estado: string
    tipoUsuario: "CANTIDATO" | "EMPRESA" | "ADMINISTRADOR"
    fechaRegistro: Date;
    fechaActualizacion: Date
}

export interface Perfil {
    id: number
    nombre: string
    apellido: string
    nacionalidad: string
    tipoDocumento: string
    nroDocumento: string
    fechaNacimiento: string
    sexo: string
    direccion: string
    estadoCivil: string
    licenciaVehiculo: boolean
    licenciaMotocicleta: boolean
    profesionOcupacion: string
    idEstudiante: number
    idPerfil: number
    idPerfilNavigation: IdPerfilNavigation
}

export interface IdPerfilNavigation {
    id: number
    descripcion: string
    telefonoCelular: string
    telefonoFijo: string
    pais: string
    estadoRegion: string
    ciudad: string
    foto: any
    fechaRegistro: Date;
    fechaActualizacion: Date
    idUsuario: number
    idUsuarioNavigation: IdUsuarioNavigation
}

export interface IdUsuarioNavigation {
    id: number
    correo: string
    contrasena: string
    rol: string
    estado: string
    tipoUsuario: string
    fechaRegistro: Date;
    fechaActualizacion: Date
}
 */