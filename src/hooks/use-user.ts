import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import userService, { ResetPasswordRequestType } from "@/services/user-service";
import { FormChangePasswordType } from "@/types/user/form";
import { ForgotPasswordForm } from "@/types/auth/form";

export const useUser = () => {
    const client = useQueryClient();

    const userChangePasswordMutation = useMutation({
        mutationFn: (data: FormChangePasswordType) => {
            return toast.promise(userService.changePassword(data), {
                loading: "Actualizando datos....",
                error: (e: any) =>
                    e?.response?.data?.msg ||
                    "Hubo un error al actualizar los datos. Si el error persiste contacta con un administrador",
                success: "Datos actualizados con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["users"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return (
                e.response.data.msg || "Hubo un error al actualizar los datos"
            );
        },
    });

    const forgotPasswordMutation = useMutation({
        mutationFn: async ({ email }: ForgotPasswordForm) => {
            const response = await userService.requestPasswordReset(email);

            return response;
        },
        onSuccess: () => {
            toast.success(
                "Se envio el correo de restablecimiento de contraseña"
            );
        },
        onError: (e: any) => {
            toast.error(
                "Error al enviar correo de restablecimiento, asegurate de que sea una dirección registrada en la plataforma"
            );
        },
    });

    const resetPasswordMutation = useMutation({
        mutationFn: async (data: ResetPasswordRequestType) => {
            const response = await userService.resetPassword(data);
            toast.success("Exito al cambiar la contraseña");
            return response;
        },
        // onError: (e: any) => {
        //     toast.error(
        //         "Error al intentar actualizar la contraseña"
        //         // , e
        //     );
        // },
        onError: (e: any) => {
            if (e.response) {
                const { status, data } = e.response;

                let errorMessage = "Error al intentar actualizar la contraseña"; // Mensaje por defecto

                // Dependiendo del código de estado, mostramos un mensaje diferente
                if (status === 401) {
                    errorMessage = data || "No autorizado, verifica tu token";
                } else if (status === 404) {
                    errorMessage = "Usuario no encontrado, verifica tu correo";
                } else if (status === 500) {
                    errorMessage =
                        "Error interno del servidor, intenta más tarde";
                } else if (typeof data === "string") {
                    errorMessage = data; // Si la API devuelve un mensaje en texto
                }

                toast.error(errorMessage);
            } else {
                toast.error("Error de conexión con el servidor");
            }
        },
    });

    return {
        userChangePasswordMutation,
        forgotPasswordMutation,
        resetPasswordMutation,
    };
};
