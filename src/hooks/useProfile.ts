import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import authService from "../services/authService";
import profileService from "@/services/profileService";
import fileService from "@/services/fileService";
import { FormProfileType, ProfileType } from "@/updstrabaja/admin/types";
import { useAuthStore } from "@/store";

type QueryType = "profilesQuery" | "profileQuery" | "profileSearchQuery";

export const useProfile = () => {
    const client = useQueryClient();

    const { updateAvatar } = useAuthStore();

    /* const profilesQuery = useQuery({
      queryKey: ["profiles"],
      queryFn: () => profileService.getAllData(params),
      //staleTime: 1000 * 60 * 60,
      enabled: query?.includes("profilesQuery"),
    }); */

    /*     const profileQuery = useQuery({
        queryKey: ["profiles", id || "disabled", params.include],
        queryFn: () => profileService.getData(id || 0, params.include),
        enabled: !!id,
    }); */

    // const profileUpdateAvatarMutation = useMutation({
    //     mutationFn: async (file: File) => {
    //         const update = async () => {
    //             let urlFile = "";
    //             if (file) {
    //                 urlFile = await fileService.uploadFIle(file);
    //             }
    //             updateAvatar(urlFile);
    //             const resp = await profileService.updateAvatar(urlFile);
    //             return resp;
    //         };

    //         return await toast.promise(update(), {
    //             loading: "Actualizando perfil....",
    //             error: (e: any) =>
    //                 e.response.data.msg ||
    //                 "Hubo un error al actualizar el perfil. Si el error persiste contacta con un administrador",
    //             success: "Perfil actualizado con éxito",
    //         });
    //     },
    //     onSuccess: (x, y) => {
    //         client.invalidateQueries({
    //             queryKey: ["profiles"],
    //         });
    //     },
    //     onError: (e: any) => {
    //         console.log(e);
    //         return e.response.data.msg || "Hubo un error al crear la reserva";
    //     },
    // });

    const profileUpdateAvatarMutation = useMutation({
        mutationFn: async (base64: string) => {
            const update = async () => {
                // let urlFile = "";
                // if (file) {
                //     urlFile = await fileService.uploadFIle(file);
                // }
                // updateAvatar(urlFile);
                const resp = await profileService.updateAvatar(base64);
                return resp;
            };

            return await toast.promise(update(), {
                loading: "Actualizando perfil....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al actualizar el perfil. Si el error persiste contacta con un administrador",
                success: "Perfil actualizado con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["profiles"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    const profileUpdateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: FormProfileType }) => {
            return toast.promise(profileService.updateData(id, data), {
                loading: "Actualizando datos....",
                error: (e: any) =>
                    e.message || "Hubo un error al actualizar los datos",
                success: "Datos actualizados con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["profiles"],
            });
        },
        onError: (error: any) => {
            console.log(error.message, "ERROR UPDATE");
            return error.message;
        },
    });

    return {
        profileUpdateAvatarMutation,
        profileUpdateMutation,
    };
};
