import { z } from "zod";

export const forgotPasswordFormSchema = z.object({
    email: z
        .string()
        .min(1, {
            message: "Por favor, ingresa tu dirección de correo electrónico",
        })
        .email({ message: "Ingresa una dirección de correo válida" }),
});

export const passTokenFormSchema = z.object({
    token: z.string().length(6, { message: "El token " }),
});

export type ForgotPasswordForm = z.infer<typeof forgotPasswordFormSchema>;
export type PassTokenForm = z.infer<typeof passTokenFormSchema>;
