import {
    useInfiniteQuery,
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import { firebaseError } from "../firebase/errors";

import { TUploadFile } from "../types/storage/storage";
import curriculumService from "../services/curriculumService";
import { IFormCurriculum } from "../types/curriculum/curriculum";

type QueryType = "publicCurriculumsQuery" | "meCurriculumsQuery";

type HookProps = {
    id?: number;
    params: {
        keyWords?: string | null;
        carrera?: string | null;
        contrato?: string | null;
        pretencionSalarial?: string | null;
        pais?: string | null;
        departamento?: string | null;
        ciudad?: string | null;
        include?: string | null;
        page?: number;
        pageSize?: number;
    };
    query?: QueryType[];
};

export const useCurriculums = (
    { params, id, query }: HookProps = { params: {}, query: [] }
) => {
    const client = useQueryClient();

    /* const curriculumsQuery = useQuery({
    queryKey: ["curriculums"],
    queryFn: () => curriculumService.getAllData(params),
    //staleTime: 1000 * 60 * 60,
    enabled: query?.includes("curriculumsQuery"),
  }); */

    /*  const publicCurriculumsQuery = useQuery({
        queryKey: ["curriculums", "public", params],
        queryFn: () => curriculumService.getPublicData(params),
        enabled: !!query?.includes("publicCurriculumsQuery"),
    }); */

    const publicCurriculumsQuery = useInfiniteQuery({
        queryKey: ["curriculums", "public", "infinite", params],
        queryFn: ({ pageParam }) =>
            curriculumService.getPublicData({ ...params, page: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.paginationInfo.nextPage,
        enabled: !!query?.includes("publicCurriculumsQuery"),
    });

    const meCurriculumsQuery = useQuery({
        queryKey: ["curriculums", "me", params.include],
        queryFn: () => curriculumService.getMeData(params),
        enabled: !!query?.includes("meCurriculumsQuery"),
    });

    const curriculumQuery = useQuery({
        queryKey: ["curriculums", id],
        queryFn: () => curriculumService.getData(id || 0, params),
        enabled: !!id,
    });

    const curriculumCreateMutation = useMutation({
        mutationFn: async (data: IFormCurriculum) => {
            try {
                await toast.promise(curriculumService.insertData(data), {
                    loading: "Creando reserva....",
                    error: (e: any) =>
                        firebaseError[e.message] ||
                        e.message ||
                        "Hubo un error al crear la reserva",
                    success: "Reserva creada con éxito",
                });
            } catch (e: any) {
                throw new Error(
                    firebaseError[e.message] ||
                        e.message ||
                        "Hubo un error al crear la reserva"
                );
            }
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["curriculums"],
            });
        },
        onError: (error: any) => {
            console.log(error);
            return error;
        },
    });

    const curriculumUpdateMutation = useMutation({
        mutationFn: (data: IFormCurriculum) => {
            return toast.promise(curriculumService.updateData(data), {
                loading: "Actualizando curriculum....",
                error: (e: any) =>
                    e.message || "Hubo un error al actualizar la curriculum",
                success: "Curriculum actualizado con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["curriculums"],
            });
        },
        onError: (error: any) => {
            console.log("🚀 ~ error:", error);
        },
    });

    const curriculumDeleteMutation = useMutation({
        mutationFn: (id: number) => {
            return toast.promise(curriculumService.deleteData(id), {
                loading: "Eliminando curriculum....",
                error: "Hubo un error al eliminar el curriculum",
                success: "Curriculum eliminado con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["curriculums"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    return {
        //  curriculumsQuery,
        publicCurriculumsQuery,
        meCurriculumsQuery,
        curriculumQuery,
        curriculumCreateMutation,
        curriculumUpdateMutation,
        curriculumDeleteMutation,
        //deleteImageMutation,
    };
};
