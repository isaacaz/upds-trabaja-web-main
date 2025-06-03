import { useMutation, useQuery } from "@tanstack/react-query";
import personaService from "../services/personaService";
import toast from "react-hot-toast";

type QueryType = "personaCiSearchQuery";

type HookProps = {
    params: {
        ci?: string;
    };
    query?: QueryType[];
};

export const useSearchEstudiante = ({ params }: HookProps = { params: {} }) => {
    const personaCiSearchMutation = useMutation({
        mutationFn: (ci: string) =>
            toast.promise(personaService.searchByCiData(ci), {
                error: (e) => e.response.data.msg || "Hubo un error",
                loading: "Buscando al Candidato",
                success: "Se ha encontrado al candidato",
            }),

        retry: false,
    });

    return {
        personaCiSearchMutation,
    };
};
