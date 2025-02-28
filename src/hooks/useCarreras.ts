import { useQuery, useQueryClient } from "@tanstack/react-query";
import carrerasService from "../services/carrerasService";

type QueryType = "carrerasQuery";

interface HookProps {
    query?: QueryType[];
}

export const useCarreras = ({ query }: HookProps) => {
    const carrerasQuery = useQuery({
        queryKey: ["carreras"],
        queryFn: () => carrerasService.getAllData(),
        enabled: query?.includes("carrerasQuery"),
    });

    return {
        carrerasQuery,
    };
};
