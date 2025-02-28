import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import postulacionService, {
    ActualizarEstadoPostulacionType,
} from "../services/postulacionService";
import { IFormPostulacion } from "../types/postulacion/forms";
import { getErrorResponse } from "../helpers/getErrorResponse";

type QueryType =
    | "postulacionesQuery"
    | "publicPostulacionesQuery"
    | "mePostulacionesQuery";

type HookProps = {
    id?: number;
    params: {
        q?: string;
        limitResults?: number;
        include?: string;
    };
    query?: QueryType[];
};

export const usePostulaciones = (
    { params, query }: HookProps = { params: {}, query: [] }
) => {
    const client = useQueryClient();

    const postulacionsQuery = useQuery({
        queryKey: ["postulacions"],
        queryFn: () => postulacionService.getAllData(params),
        //staleTime: 1000 * 60 * 60,
        enabled: !!query?.includes("postulacionesQuery"),
    });

    const publicPostulacionesQuery = useQuery({
        queryKey: ["postulacions", "public", params.include],
        queryFn: () => postulacionService.getPublicData(params),
        enabled: !!query?.includes("publicPostulacionesQuery"),
    });

    const mePostulacionesQuery = useQuery({
        queryKey: ["postulacions", "me", params.include],
        queryFn: () => postulacionService.getMeData(params),
        enabled: !!query?.includes("mePostulacionesQuery"),
    });

    const postulacionCreateMutation = useMutation({
        mutationFn: async (data: IFormPostulacion) =>
            toast.promise(postulacionService.insertData(data), {
                loading: "Realizando postulacion....",
                error: (e: any) => getErrorResponse(e.response.data.msg),
                success: "Postulacion realizada con éxito",
            }),
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
            client.invalidateQueries({
                queryKey: ["postulacions"],
            });
        },
        onError: (error: any) => {
            console.log(error);
            return error;
        },
    });

    const postulacionDeleteMutation = useMutation({
        mutationFn: (id: number) => {
            return toast.promise(postulacionService.deleteData(id), {
                loading: "Cancelando postulacion....",
                error: "Hubo un error al cancelar la postulacion",
                success: "Postulacion cancelada con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });

            client.invalidateQueries({
                queryKey: ["postulacions"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    const postulacionCancelarMutation = useMutation({
        mutationFn: (id: number) => {
            return toast.promise(postulacionService.cancelarPostulacion(id), {
                loading: "Cancelando postulacion....",
                error: "Hubo un error al cancelar la postulacion",
                success: "Postulacion cancelada con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
            client.invalidateQueries({
                queryKey: ["postulacions"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    const postulacionActualizarEstadoPostulacionMutation = useMutation({
        mutationFn: (data: ActualizarEstadoPostulacionType) => {
            return toast.promise(
                postulacionService.actualizarEstadoPostulacion(data),
                {
                    loading: "Actualizando postulacion....",
                    error: "Hubo un error al actualizar la postulacion",
                    success: "Postulacion actualizada con éxito",
                }
            );
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
            client.invalidateQueries({
                queryKey: ["postulacions"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    return {
        postulacionsQuery,
        publicPostulacionesQuery,
        mePostulacionesQuery,
        postulacionDeleteMutation,
        //  postulacionsQuery,
        // publicPostulacionesQuery,
        // mePostulacionesQuery,
        postulacionCreateMutation,
        postulacionCancelarMutation,

        postulacionActualizarEstadoPostulacionMutation,
        // postulacionUpdateMutation,
        // postulacionDeleteMutation,
        //deleteImageMutation,
    };
};
