export type UserType = {
    id: number;
    correo: string;
    contrasena: string;
    rol: string;
    estado: string;
    tipoUsuario: string;
    fechaRegistro?: Date | null;
    fechaActualizacion?: Date | null;
};
