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

export const useUpdateUser = (props: Props = {}) => {
    const client = useQueryClient();

    const { invalidateKeysOnSuccess = [["users"]], options } = props;

    const updateUserMutation = useMutation({
        ...options,
        mutationFn: (data: UpdateUserType) => {
            return toast.promise(userService.updateData(data.id, data.data), {
                loading: "Actualizando usuario....",
                error: (e: any) =>
                    e.message || "Hubo un error al actualizar la usuario",
                success: "Usuario actualizado con éxito",
            });
        },
        onSuccess: (x, y) => {
            invalidateKeysOnSuccess.forEach((queryKey) => {
                console.log("🚀 ~ useUpdateUser ~ queryKey:", queryKey);
                client.invalidateQueries({
                    queryKey,
                });
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear el usuario";
        },
    });

    return {
        updateUserMutation,
    };
};
