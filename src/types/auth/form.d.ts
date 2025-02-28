export interface IFormChangePassword {
    currentPassword: string;
    newPassword: string;
    confirmPassword?: string;
}

// export const forgotPasswordFormSchema = z.object({
//     email: z
//         .string()
//         .min(1, {
//             message: "Por favor, ingresa tu dirección de correo electrónico",
//         })
//         .email({ message: "Ingresa una dirección de correo válida" }),
// });

// export type ForgotPasswordForm = z.infer<typeof forgotPasswordFormSchema>;
