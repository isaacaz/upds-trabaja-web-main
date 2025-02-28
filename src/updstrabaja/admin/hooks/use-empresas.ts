import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { IEmpresa } from "@/types/empresa/empresa";
import { PatchFormatType } from "@/types/patch";
import fileService from "@/services/fileService";
import { FormBusinessType } from "../types";
import empresaService from "@/updstrabaja/admin/services/empresa-service";

type QueryType = "allEmpresasQuery" | "empresasQuery" | "empresaQuery";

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

type UpdateEmpresaType = {
    id: number;
    data: FormBusinessType;
};

export const useEmpresas = ({ params, id, query }: HookProps) => {
    const client = useQueryClient();

    const allEmpresasQuery = useQuery({
        queryKey: ["empresas", "all", params],
        queryFn: () => empresaService.getAllData(params),
        enabled: !!query?.includes("allEmpresasQuery"),
    });

    const empresaQuery = useQuery({
        queryKey: ["empresas", id, params],
        queryFn: () => empresaService.getData(id || 0, params),
        enabled: !!id && !!query?.includes("empresaQuery"),
    });

    const empresaCreateMutation = useMutation({
        mutationFn: (data: FormBusinessType) => {
            const createEmpresa = async () => {
                const urlFile = data.fileFoto
                    ? await fileService.uploadFIle(data.fileFoto)
                    : "";

                const formData = {
                    ...data,
                    perfil: {
                        ...data.perfil,
                        foto: urlFile,
                    },
                };
                const response = await empresaService.insertData(formData);

                return response;
            };

            return toast.promise(createEmpresa(), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg || "Hubo un error al crear la empresa",
                success: "Empresa creada con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(
                "🚀 ~ useEmpresas ~ empresaCreateMutation ~ onError ~ e:",
                e
            );
            return e.response.data.msg || "Hubo un error al crear la empresa";
        },
    });

    const empresaUpdateMutation = useMutation({
        mutationFn: (data: UpdateEmpresaType) => {
            return toast.promise(
                empresaService.updateData(data.id, data.data),
                {
                    loading: "Actualizando....",
                    error: (e: any) =>
                        e.response.data.msg ||
                        "Hubo un error al actualizar la empresa",
                    success: "Empresa actualizada con éxito",
                }
            );
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(
                "🚀 ~ useEmpresas ~ empresaUpdateMutation ~ onError ~ e:",
                e
            );
            return e.response.data.msg || "Hubo un error al crear la empresa";
        },
    });

    const empresaDeleteMutation = useMutation({
        mutationFn: (id: number) => {
            return toast.promise(empresaService.deleteData(id), {
                loading: "Eliminando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al eliminar la empresa",
                success: "Empresa eliminada con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(
                "🚀 ~ useEmpresas ~ empresaDeleteMutation ~ onError ~ e:",
                e
            );
            return (
                e.response.data.msg || "Hubo un error al eliminar la empresa"
            );
        },
    });

    const empresaPatchMutation = useMutation({
        mutationFn: (data: PatchEmpresa) => {
            return toast.promise(empresaService.patchData(data.id, data.data), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al actualizar la empresa",
                success: "Empresa actualizada con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(
                "🚀 ~ useEmpresas ~ empresaPatchMutation ~ onError ~ e:",
                e
            );
            return (
                e.response.data.msg || "Hubo un error al actualizar la empresa"
            );
        },
    });

    return {
        allEmpresasQuery,
        empresaQuery,
        empresaCreateMutation,
        empresaUpdateMutation,
        empresaDeleteMutation,
        empresaPatchMutation,
    };
};

/* const useEmpresaMutations = (client: any): EmpresaMutations => { // Updated function name
  const createMutation = useMutation<void, any, IEmpresa>({
    mutationFn: async (data: IEmpresa) => {
      await toast.promise(async () => {
        // Add your business logic for empresa creation here
      }, {
        loading: "Creando reserva....",
        error: (e: any) =>
          firebaseError[e.message] || e.message || "Hubo un error al crear la reserva",
        success: "Reserva creada con éxito",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["empresas"], // Updated query key
      });
    },
    onError: (error: any) => {
      console.log(error);
    },
  });

  const updateMutation = useMutation<void, any, IEmpresa>({
    mutationFn: (data: IEmpresa) => {
      return toast.promise(() => empresaService.updateData(data), { // Updated service call
        loading: "Actualizando reserva....",
        error: (e: any) =>
          e.message || "Hubo un error al actualizar la reserva",
        success: "Reserva actualizada con éxito",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["empresas"], // Updated query key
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
