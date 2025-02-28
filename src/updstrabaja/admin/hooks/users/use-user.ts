import {
    UndefinedInitialDataOptions,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import { UserType } from "@/updstrabaja/admin/types";
import user from "@/updstrabaja/admin/services/user-service";

type Props = {
    params?: {
        include?: string;
    };
    options?: Omit<
        UndefinedInitialDataOptions<
            UserType,
            Error,
            UserType,
            (string | {} | undefined)[]
        >,
        "queryKey"
    >;
};

export const useUserNEXT = (id: number, props: Props = {}) => {
    const client = useQueryClient();

    const { options, params } = props;

    const usersQuery = useQuery({
        ...options,
        queryKey: ["users", id, params],
        queryFn: () => user.getData(id, params ? params : {}),
    });

    return {
        usersQuery,
    };
};
