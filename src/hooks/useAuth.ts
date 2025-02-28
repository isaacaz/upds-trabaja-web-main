import { useState } from "react";
import { toast } from "react-hot-toast";
import { useAuthStore } from "../store";
import authService from "../services/authService";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { IPersona } from "../types/persona/persona";
import { IFormPersona } from "@/types";
import fileService from "@/services/fileService";
import { ForgotPasswordForm } from "@/types/auth/form";

export const useAuth = () => {
    const { setLogin, setLogout, status, usuario, perfil, token } =
        useAuthStore();

    const [isLoading, setIsLoading] = useState(false);

    const onLogin = async (data: any) => {
        setIsLoading(true);

        try {
            const response = await toast.promise(
                authService.signIn(data),
                {
                    loading: "Autenticando",
                    success: "Has iniciado sesion correctamente!",
                    error: (e) => e?.response?.data?.msg || e.message,
                },
                {
                    duration: 3000,
                }
            );

            setLogin(response);

            return response;
        } catch (e: any) {
            console.log("🚀 ~ onLogin ~ e:", e);
            throw e;
        } finally {
            setIsLoading(false);
        }
    };

    const onRefresh = async () => {
        const response = await authService.refreshSession();
        setLogin(response);
    };

    const xd = useQuery({
        queryKey: ["auth-session"],
        queryFn: authService.refreshSession,
        refetchInterval: 1000000,
        enabled: status === "autenticado",
    });



    // const validateToken = useQuery({
    //     queryFn: async ({token}: PassTokenForm) => {

    //     }
    // });

    const personaRegisterMutation = useMutation({
        mutationFn: (data: IFormPersona) => {
            const registerPersona = async () => {
                let urlFile = "";
                const resp = await authService.register({
                    ...data,
                    perfil: {
                        ...data.perfil,
                        foto: urlFile,
                    },
                });
                if (data.fileFoto) {
                    urlFile = await fileService.uploadFIle(data.fileFoto);
                }

                return resp;
            };

            return toast.promise(registerPersona(), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al crear el usuario. Si el error persiste contacta con un administrador",
                success: "Usuario creado con éxito",
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    const onLogout = async () => {
        /* await logout(); */
        setLogout();
    };

    return {
        /*   usuario,
        setLogout,
        status, */
        setLogin,
        personaRegisterMutation,
        token,
        status,
        isLoading,
        onLogin,
        onRefresh,
        onLogout,
        usuario,
        perfil,
        // forgotPasswordMutation,
    };
};
