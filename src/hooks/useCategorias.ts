import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { firebaseError } from "../firebase/errors";
import categoriaService from "../services/categoriaService";
import { ICategoria } from "../types/categoria/categoria";

type QueryType = "categoriasQuery" | "categoriaQuery";

interface HookProps {
    id?: number;
    params: {
        q?: string;
        limitResults?: number;
        include?: string;
    };
    query?: QueryType[];
}

interface CategoriaMutations {
    create: (data: ICategoria) => Promise<void>;
    update: (data: ICategoria) => Promise<void>;
    // Add other mutation types as needed
}

export const useCategorias = ({ params, id, query }: HookProps) => {
    const client = useQueryClient();

    const categoriasQuery = useQuery({
        queryKey: ["categorias", id || "disabled", params.include],
        queryFn: () => categoriaService.getAllData(),
        enabled: !!query?.includes("categoriasQuery"),
    });

    const categoriaQuery = useQuery({
        queryKey: ["categorias", id || "disabled", params.include],
        queryFn: () => categoriaService.getData(id || 0, params.include || ""),
        enabled: !!id,
    });

    const categoriaCreateMutation = useMutation({
        mutationFn: async (data: ICategoria) => {
            await toast.promise(categoriaService.insertData(data), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al crear el usuario. Si el error persiste contacta con un administrador",
                success: "Usuario creado con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["categorias"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    return {
        categoriasQuery,
        categoriaQuery,
        categoriaCreateMutation,
    };
};
