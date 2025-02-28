import {
    useInfiniteQuery,
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import convocatoriaService from "../services/convocatoriaService";
import { IConvocatoria } from "../types/convocatoria/convocatoria";
import postulacionService from "../services/postulacionService";

type QueryType =
    | "convocatoriaQuery"
    | "convocatoriasQuery"
    | "convocatoriaQuery"
    | "convocatoriasMeQuery"
    | "publicConvocatoriasQuery"
    | "postulacionesByConvocatoriaQuery";

type HookProps = {
    id?: number;
    params: {
        titulo?: string | null;
        contrato?: string | null;
        vigente?: string | null;
        remoto?: string | null;
        rangoSueldo?: string | null;
        experienciaMinima?: string | null;
        periodo?: string | null;
        pais?: string | null;
        estadoRegion?: string | null;
        ciudad?: string | null;
        include?: string;
        page?: number;
        pageSize?: number;
    };
    query?: QueryType[];
};

export const useConvocatorias = (
    { params, id, query }: HookProps = { params: {}, query: [] }
) => {
    const client = useQueryClient();

    /*  const publicConvocatoriasQuery = useInfiniteQuery({
        queryKey: ["convocatorias", params],
        queryFn: () => convocatoriaService.getPublicData(params),
        enabled: !!query?.includes("publicConvocatoriasQuery"),
    });
 */
    const publicConvocatoriasQuery = useInfiniteQuery({
        queryKey: ["convocatorias", "public", "infinite", params],
        queryFn: ({ pageParam }) =>
            convocatoriaService.getPublicData({ ...params, page: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.paginationInfo.nextPage,
        enabled: !!query?.includes("publicConvocatoriasQuery"),
    });

    const convocatoriasQuery = useQuery({
        queryKey: ["convocatorias"],
        queryFn: () => convocatoriaService.getAllData(),
        enabled: !!query?.includes("convocatoriasQuery"),
    });

    const convocatoriasMeQuery = useQuery({
        queryKey: ["convocatorias", "me"],
        queryFn: () => convocatoriaService.getMeData(params),
        enabled: !!query?.includes("convocatoriasMeQuery"),
    });

    const convocatoriaQuery = useQuery({
        queryKey: ["convocatorias", id],
        queryFn: () => convocatoriaService.getData(id || 0, params),
        enabled: !!id && !!query?.includes("convocatoriaQuery"),
    });

    const postulacionesByConvocatoriaQuery = useQuery({
        queryKey: ["convocatorias", "postulacions", id, params.include],
        queryFn: () =>
            postulacionService.getPostulantesByConvocatoria(id || 0, params),
        enabled: !!id && !!query?.includes("postulacionesByConvocatoriaQuery"),
    });

    const convocatoriaCreateMutation = useMutation({
        mutationFn: async (data: IConvocatoria) => {
            try {
                await toast.promise(convocatoriaService.insertData(data), {
                    loading: "Creando convocatoria....",
                    error: (e: any) =>
                        e.message || "Hubo un error al crear la convocatoria",
                    success: "Convocatoria creada con éxito",
                });
            } catch (e: any) {
                throw new Error(
                    e.message || "Hubo un error al crear la convocatoria"
                );
            }
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
        },
        onError: (error: any) => {
            console.log(error);
            return error;
        },
    });

    const convocatoriaUpdateMutation = useMutation({
        mutationFn: (data: IConvocatoria) => {
            return toast.promise(convocatoriaService.updateData(data), {
                loading: "Actualizando convocatoria....",
                error: (e: any) =>
                    e.message || "Hubo un error al actualizar la convocatoria",
                success: "Convocatoria actualizada con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
        },
        onError: (error: any) => {
            console.log(error.message, "ERROR UPDATE");
            return error.message;
        },
    });

    const convocatoriaDisableMutation = useMutation({
        mutationFn: (id: number) => {
            return toast.promise(convocatoriaService.disabledData(id), {
                loading: "Deshabilitando convocatoria....",
                error: "Hubo un error al deshabilitar la convocatoria",
                success: "Convocatoria deshabilitada con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    const convocatoriaFinishMutation = useMutation({
        mutationFn: (id: number) => {
            return toast.promise(convocatoriaService.finishData(id), {
                loading: "Finzalizando convocatoria....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al finalizar la convocatoria",
                success: "Convocatoria finalizada con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    const convocatoriaDeleteMutation = useMutation({
        mutationFn: (id: number) => {
            return toast.promise(convocatoriaService.deleteData(id), {
                loading: "Eliminando convocatoria....",
                error: (e: any) =>
                    e?.response?.data?.msg ||
                    "Hubo un error al eliminar la convocatoria",
                success: "Convocatoria eliminada con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    const convocatoriaAceptarRechazarPostulacionesMutation = useMutation({
        mutationFn: async (data: {
            idConvocatoria: number;
            postulaciones: number[];
            type: "aceptar" | "cancelar";
        }) => {
            return toast.promise(
                postulacionService.aceptarCancelarPostulaciones(data),
                {
                    loading: "Aceptando postulaciones....",
                    error: (e: any) =>
                        e.message ||
                        "Hubo un error al aceptar las postulaciones",
                    success: "Postulaciones aceptadas con éxito",
                }
            );
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["convocatorias"],
            });
        },
        onError: (error: any) => {
            console.log(error);
            return error;
        },
    });

    return {
        postulacionesByConvocatoriaQuery,
        convocatoriaDisableMutation,
        publicConvocatoriasQuery,
        convocatoriaAceptarRechazarPostulacionesMutation,
        convocatoriasQuery,
        convocatoriasMeQuery,
        convocatoriaQuery,
        convocatoriaCreateMutation,
        convocatoriaUpdateMutation,
        convocatoriaDeleteMutation,
        convocatoriaFinishMutation,
    };
};
