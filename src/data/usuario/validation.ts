import { z } from "zod";

export const validationUserSchema = z.object({
    contrasena: z.string(),
    correo: z.string().email(),
    estado: z.enum(["ACTIVO", "INACTIVO", "PENDIENTE"]),
    fechaActualizacion: z.date(),
    fechaRegistro: z.date(),
    id: z.number(),
    rol: z.string(),
    tipoUsuario: z.enum(["ADMINISTRADOR", "CANDIDATO", "EMPRESA"]),
});
