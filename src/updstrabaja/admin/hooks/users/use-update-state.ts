import {
    UseMutationOptions,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FormUserType, UserType } from "@/updstrabaja/admin/types";
import userService from "@/updstrabaja/admin/services/user-service";

type UpdateUserType = {
    id: number;
    data: FormUserType;
};

type Props = {
    options?: UseMutationOptions<UserType, any, UpdateUserType, unknown>;
    invalidateKeysOnSuccess?: string[][];
};

export const useUserUpdateState = (props: Props = {}) => {
    const client = useQueryClient();

    const { invalidateKeysOnSuccess = [["users"]], options } = props;

    const updateUserUpdateMutation = useMutation({
        ...options,
        mutationFn: (data: UpdateUserType) => {
            return toast.promise(userService.updateState(data.id, data.data), {
                loading: "Actualizando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al actualizar el estado",
                success: "Estado actualizado con éxito",
            });
        },
        onSuccess: () => {
            invalidateKeysOnSuccess.forEach((queryKey) =>
                client.invalidateQueries({
                    queryKey,
                })
            );
        },
        onError: (e: any) => {
            console.log(
                "🚀 ~ useEmpresas ~ updateStateMutation ~ onError ~ e:",
                e
            );
            return e.response.data.msg || "Hubo un error al crear la user";
        },
    });

    return {
        updateUserUpdateMutation,
    };
};
