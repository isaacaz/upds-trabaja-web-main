import rangoEmpledosService from "@/services/rango-empledosService";
import { useQuery } from "@tanstack/react-query";

type QueryType = "rangosEmpleadosQuery" | "rangosEmpleadosQuery";

interface HookProps {
    id?: number;
    params: {
        q?: string;
        limitResults?: number;
        include?: string;
    };
    query?: QueryType[];
}

export const useRangosEmpleados = ({ params, id, query }: HookProps) => {
    // const client = useQueryClient();

    const rangosEmpleadosQuery = useQuery({
        queryKey: ["rangosEmpleados", id || "disabled", params.include],
        queryFn: () => rangoEmpledosService.getEmployeeRangeData(),
        enabled: !!query?.includes("rangosEmpleadosQuery"),
    });

    return {
        rangosEmpleadosQuery,
    };
};
