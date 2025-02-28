import {
    UseQueryResult,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import { CandidateType } from "@/updstrabaja/admin/types";
import candidateService from "@/updstrabaja/admin/services/candidate-service";

type Props = {
    params?: {
        include?: string;
    };
    options?: UseQueryResult<CandidateType[], Error>;
};

export const useCandidates = (props: Props = {}) => {
    const client = useQueryClient();

    const { options, params } = props;

    const candidatesQuery = useQuery({
        ...options,
        queryKey: ["users", "all", params],
        queryFn: () => candidateService.getAllData(params ? params : {}),
    });

    return {
        candidatesQuery,
    };
};
