import { z } from "zod";
import { validationUserSchema } from "../usuario/validation";

export const validationPerfilSchema = z.object({
    ciudad: z.string(),
    descripcion: z.string(),
    estadoRegion: z.string(),
    fechaActualizacion: z.date(),
    fechaRegistro: z.date(),
    foto: z.null(),
    id: z.number(),
    idUsuario: z.number(),
    usuario: validationUserSchema,
    pais: z.string(),
    telefonoCelular: z.string(),
    telefonoFijo: z.string(),
});
