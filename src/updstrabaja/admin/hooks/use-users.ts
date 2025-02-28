import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { PatchFormatType } from "@/types/patch";
import { FormUserType } from "../types";
import userService from "@/updstrabaja/admin/services/user-service";

type QueryType = "allEmpresasQuery" | "usersQuery" | "userQuery";

interface HookProps {
    id?: number;
    params: {
        include?: string;
    };
    query?: QueryType[];
}

type PatchEmpresa = {
    id: number;
    data: PatchFormatType[];
};

type UpdateUserType = {
    id: number;
    data: FormUserType;
};

export const useUsers = ({ params, id, query }: HookProps) => {
    const client = useQueryClient();

    const allEmpresasQuery = useQuery({
        queryKey: ["users", "all", params],
        queryFn: () => userService.getAllData(params),
        enabled: !!query?.includes("allEmpresasQuery"),
    });

    const userQuery = useQuery({
        queryKey: ["users", id, params],
        queryFn: () => userService.getData(id || 0, params),
        enabled: !!id && !!query?.includes("userQuery"),
    });

    const updateStateMutation = useMutation({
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
            client.invalidateQueries({
                queryKey: ["users"],
            });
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
        allEmpresasQuery,
        userQuery,

        updateStateMutation,
    };
};

/* const useEmpresaMutations = (client: any): EmpresaMutations => { // Updated function name
  const createMutation = useMutation<void, any, IEmpresa>({
    mutationFn: async (data: IEmpresa) => {
      await toast.promise(async () => {
        // Add your business logic for user creation here
      }, {
        loading: "Creando reserva....",
        error: (e: any) =>
          firebaseError[e.message] || e.message || "Hubo un error al crear la reserva",
        success: "Reserva creada con éxito",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"], // Updated query key
      });
    },
    onError: (error: any) => {
      console.log(error);
    },
  });

  const updateMutation = useMutation<void, any, IEmpresa>({
    mutationFn: (data: IEmpresa) => {
      return toast.promise(() => userService.updateData(data), { // Updated service call
        loading: "Actualizando reserva....",
        error: (e: any) =>
          e.message || "Hubo un error al actualizar la reserva",
        success: "Reserva actualizada con éxito",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"], // Updated query key
      });
    },
    onError: (error: any) => {
      console.log(error.message, "ERROR UPDATE");
    },
  });

  return {
    create: createMutation.mutate,
    update: updateMutation.mutate,
    // Add other mutations as needed
  };
}; */
