import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { firebaseError } from "../firebase/errors";
import empresaService from "../services/empresaService";
import { IEmpresa } from "../types/empresa/empresa";
import { PatchFormatType } from "../types/patch";
import fileService from "@/services/fileService";
import { IFormEmpresa } from "@/types";

type QueryType = "allEmpresasQuery" | "empresasQuery" | "empresaQuery";

interface HookProps {
    id?: number;
    params: {
        include?: string;
    };
    query?: QueryType[];
}

interface EmpresaMutations {
    create: (data: IEmpresa) => Promise<void>;
    update: (data: IEmpresa) => Promise<void>;
    // Add other mutation types as needed
}

type PatchEmpresa = {
    id: number;
    data: PatchFormatType[];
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
        enabled: !!id, // TODO: ADD !!query?.includes("empresaQuery"),
    });

    const empresaCreateMutation = useMutation({
        mutationFn: async (data: IFormEmpresa) => {
            const createEmpresa = async () => {
                const urlFile = data.fileFoto
                    ? await fileService.uploadFIle(data.fileFoto)
                    : "";

                await empresaService.insertData({
                    ...data,
                    perfil: {
                        ...data.perfil,
                        foto: urlFile,
                    },
                });

                return true;
            };

            return toast.promise(createEmpresa(), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al crear el usuario. Si el error persiste contacta con un administrador",
                success: "Usuario creado con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    const empresaUpdateInfoMutation = useMutation({
        mutationFn: (data: IEmpresa) => {
            return toast.promise(empresaService.updateInfo(data), {
                loading: "Actualizando datos....",
                error: (e: any) =>
                    e?.response?.data?.msg ||
                    "Hubo un error al actualizar los datos.",
                success: "Datos actualizados con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    const empresaUpdateMutation = useMutation({
        mutationFn: (data: IEmpresa) => {
            return toast.promise(empresaService.updateData(data), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al crear el usuario. Si el error persiste contacta con un administrador",
                success: "Usuario creado con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    const empresaPatchMutation = useMutation({
        mutationFn: (data: PatchEmpresa) => {
            return toast.promise(empresaService.patchData(data.id, data.data), {
                loading: "Registrando....",
                error: (e: any) =>
                    e.response.data.msg ||
                    "Hubo un error al crear el usuario. Si el error persiste contacta con un administrador",
                success: "Usuario creado con éxito",
            });
        },
        onSuccess: (x, y) => {
            client.invalidateQueries({
                queryKey: ["empresas"],
            });
        },
        onError: (e: any) => {
            console.log(e);
            return e.response.data.msg || "Hubo un error al crear la reserva";
        },
    });

    return {
        allEmpresasQuery,
        empresaQuery,
        empresaCreateMutation,
        empresaUpdateMutation,
        empresaPatchMutation,
        empresaUpdateInfoMutation,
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
