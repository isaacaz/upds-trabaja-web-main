import { z, ZodError } from "zod";
import { validationPerfilSchema } from "../perfil/validation";

export const empresaSchema = z.object({
    id: z.number(),
    nombre: z.string(),
    responsable: z.string(),
    nombreResponsable: z.string(),
    celularResponsable: z.string(),
    correoResponsable: z.string().email(),
    sitioWeb: z.string(),
    direccion: z.string(),
    nit: z.string(),
    idPerfil: z.number().optional(),
    perfil: validationPerfilSchema,
});
