export interface IPerfil {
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
