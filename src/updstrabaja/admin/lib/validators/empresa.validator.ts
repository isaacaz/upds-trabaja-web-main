import { z } from "zod";

export const UserSchema = z.object({
    correo: z
        .string()
        .email("El correo electrónico no es válido")
        .min(1, "El campo es requerido"),
    contrasena: z
        .string()
        .min(6, "La contraseña debe tener al menos 6 caracteres")
        .min(1, "El campo es requerido"),
    rol: z.string(),
    estado: z.string(),
    tipoUsuario: z.string(),
});

const PerfilSchema = z.object({
    descripcion: z.string(),
    telefonoCelular: z.string(),
    telefonoFijo: z.string(),
    pais: z.string(),
    estadoRegion: z.string(),
    ciudad: z.string(),
    foto: z.string().optional(),
    usuario: UserSchema,
});

export const EmpresaSchema = z.object({
    nombre: z.string().min(1, "El campo es requerido"),
    nit: z.string(),
    area: z.string(),
    sitioWeb: z.string(),
    direccion: z.string(),
    responsable: z.string(),
    cargoResponsable: z.string(),
    perfil: PerfilSchema,
    fileFoto: z.any(),
});
