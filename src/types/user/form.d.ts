export interface IFormUser {
    contrasena: string;
    correo: string;
}

type FormChangePasswordType = {
    contrasenaActual: string;
    nuevaContrasena: string;
    confirmarContrasena: string;
};

// export interface IFormResetPassword {
//     newPassword: string;
//     confirmPassword?: string;
// }

// type FormResetPassword = {
//     newPassword: string;
//     confirmPassword?: string;
// };
