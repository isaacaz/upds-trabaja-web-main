import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { firebaseError } from "../firebase/errors";

import { TUploadFile } from "../types/storage/storage";
import personaService from "../services/personaService";
import { IPersona } from "../types/persona/persona";
import authService from "../services/authService";
import { IFormPersona } from "@/types";

type QueryType = "personasQuery" | "personaQuery" | "personaCiSearchQuery";

type HookProps = {
    id?: number;
    params: {
        q?: string;
        limitResults?: number;
        include?: string;
    };
    query?: QueryType[];
};

export const usePersonas = (
    { params, id, query }: HookProps = { params: {} }
) => {
    const client = useQueryClient();

    /* const personasQuery = useQuery({
      queryKey: ["personas"],
      queryFn: () => personaService.getAllData(params),
      //staleTime: 1000 * 60 * 60,
      enabled: query?.includes("personasQuery"),
    }); */

    const personaQuery = useQuery({
        queryKey: ["personas", id || "disabled", params.include],
        queryFn: () => personaService.getData(id || 0, params.include),
        enabled: !!id,
    });

    const personaCreateMutation = useMutation({
        mutationFn: async (data: IFormPersona) => {
            return await toast.promise(authService.register(data), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al crear el usuario. Si el error persiste contacta con un administrador",
                success: "Usuario creado con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["personas"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    const personaUpdateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: IFormPersona }) => {
            return toast.promise(personaService.updateData(id, data), {
                loading: "Actualizando datos....",
                error: (e: any) =>
                    e.message || "Hubo un error al actualizar los datos",
                success: "Datos actualizados con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["personas"],
            });
        },
        onError: (error: any) => {
            console.log(error.message, "ERROR UPDATE");
            return error.message;
        },
    });

    return {
        //  personasQuery,
        personaQuery,
        personaCreateMutation,
        personaUpdateMutation,
        // personaDeleteMutation,
        //deleteImageMutation,
    };
};
