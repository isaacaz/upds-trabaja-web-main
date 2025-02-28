// use file
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import fileService from "@/services/fileService";

export const useFile = () => {
    const uploadFileMutation = useMutation({
        mutationFn: async (file: File) => {
            return toast.promise(fileService.uploadFIle(file), {
                loading: "Subiendo  archivo....",
                error: (e: any) =>
                    e?.response?.data?.msg ||
                    "Hubo un error al subir el archivo.",
                success: "Archivo subido con éxito",
            });
        },
    });

    return {
        uploadFileMutation,
    };
};
