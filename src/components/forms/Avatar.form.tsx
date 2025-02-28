import { cn, fullName } from "@/helpers";
import { useAuth } from "@/hooks";
import { Button } from "primereact/button";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { FaUpload } from "react-icons/fa";
import DefaultAvatar from "@/assets/images/default-avatar.png";
import { useProfile } from "@/hooks/useProfile";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { getUrlImage } from "@/helpers/getUrlImage";

const AvatarForm = () => {
    const { perfil } = useAuth();

    const { profileUpdateAvatarMutation } = useProfile();

    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // const { getRootProps, getInputProps, open } = useDropzone({
    //     accept: {
    //         "image/*": [],
    //     },
    //     noClick: true,
    //     maxSize: 100000 * 10,
    //     maxFiles: 1,
    //     onDropRejected: (rejectedFiles) => {
    //         rejectedFiles.map((file) =>
    //             toast.error(`El archivo: ${file.file.name} no es valido`)
    //         );
    //     },
    //     onDrop: async (acceptedFiles) => {
    //         console.log(acceptedFiles);
    //         const newFile = Object.assign(acceptedFiles[0], {
    //             preview: URL.createObjectURL(acceptedFiles[0]),
    //         }).preview;

    //         setImagePreview(newFile);
    //         try {
    //             await profileUpdateAvatarMutation.mutateAsync(acceptedFiles[0]);
    //         } catch (e) {
    //             setImagePreview(null);
    //         }

    //         /*  setFiles(
    //             //@ts-ignore
    //             acceptedFiles.map((file) =>
    //               Object.assign(file, {
    //                 preview: URL.createObjectURL(file),
    //               })
    //             )
    //           ); */
    //     },
    // });

    const compressImage = async (
        base64String: string,
        quality = 0.7
    ): Promise<string> => {
        return new Promise<string>((resolve, reject) => {
            const img = new Image();
            img.src = base64String;

            img.onload = () => {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");

                if (!ctx) {
                    reject(
                        new Error(
                            "No se pudo obtener el contexto 2D del canvas"
                        )
                    );
                    return;
                }

                const width = img.width;
                const height = img.height;

                // Ajusta el tamaño del canvas
                canvas.width = width;
                canvas.height = height;

                // Dibuja la imagen en el canvas
                ctx.drawImage(img, 0, 0, width, height);

                // Convierte la imagen del canvas a base64 con la calidad especificada
                const compressedBase64 = canvas.toDataURL(
                    "image/jpeg",
                    quality
                );
                resolve(compressedBase64);
            };

            img.onerror = (e) => {
                reject(e);
            };
        });
    };
    const { getRootProps, getInputProps, open } = useDropzone({
        accept: { "image/*": [] },
        noClick: true,
        maxSize: 100000 * 10, // 1MB
        maxFiles: 1,
        onDropRejected: (rejectedFiles) => {
            rejectedFiles.forEach((file) =>
                toast.error(
                    `El archivo: ${file.file.name} no es de formato válido`
                )
            );
        },
        onDrop: (acceptedFiles) => {
            const file = acceptedFiles[0];
            if (!file) return;

            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = async () => {
                const base64String = reader.result as string;
                setImagePreview(base64String);

                try {
                    const compressedBase64 = await compressImage(base64String);
                    await profileUpdateAvatarMutation.mutateAsync(
                        compressedBase64
                    );
                } catch (e) {
                    setImagePreview(null);
                }
            };
        },
    });

    // const imagen = getUrlImage(perfil?.perfil?.foto) || DefaultAvatar;

    // const imagen = perfil?.perfil?.foto || DefaultAvatar;

    const imagen = imagePreview || perfil?.perfil?.foto || DefaultAvatar;

    // useEffect(() => console.log(imagen), [imagen]);

    return (
        <div className="p-4 mb-4 bg-white border border-gray-200 rounded-lg shadow-sm 2xl:col-span-2 dark:border-gray-700 sm:p-6 dark:bg-gray-800">
            <div className="items-center sm:flex xl:block 2xl:flex sm:space-x-4 xl:space-x-0 2xl:space-x-4">
                <div className="flex flex-col gap-2 items-center justify-center">
                    <div
                        {...getRootProps({
                            className: "",
                        })}
                        onClick={open}
                    >
                        <input {...getInputProps()} />
                        <div className="w-28 h-28 rounded-full relative overflow-hidden">
                            <img
                                className="w-full h-full object-contain p-2 rounded-full"
                                src={imagen ?? imagePreview}
                                // {imagePreview || imagen}
                                alt={fullName(perfil)}
                            />

                            <div
                                className={cn([
                                    "bg-black/0  hover:bg-black/50 absolute top-0 left-0 z-10 bottom-0 right-0 transition-colors grid place-content-center",
                                    profileUpdateAvatarMutation.isPending &&
                                        "bg-black/50",
                                ])}
                            >
                                {profileUpdateAvatarMutation.isPending && (
                                    <Loader2 className="animate-spin" />
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-4">
                        <p className=" ">Sube/Cambia tu foto de perfil</p>
                        <Button
                            className="flex gap-2 items-center"
                            onClick={open}
                        >
                            Cambiar Foto <FaUpload />
                        </Button>
                        <p className="text-xs">
                            * La imagen debe pesar como máxmio 1MB
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AvatarForm;

// import { cn, fullName } from "@/helpers";
// import { useAuth } from "@/hooks";
// import { Button } from "primereact/button";
// import { useDropzone } from "react-dropzone";
// import toast from "react-hot-toast";
// import { FaUpload } from "react-icons/fa";
// import DefaultAvatar from "@/assets/images/default-avatar.png";
// import { useProfile } from "@/hooks/useProfile";
// import { useState } from "react";
// import { Loader2 } from "lucide-react";
// import { getUrlImage } from "@/helpers/getUrlImage";
// import profileService from "@/services/profileService";

// const AvatarForm = () => {
//     const { perfil } = useAuth();

//     const { profileUpdateAvatarMutation } = useProfile();

//     const [imagePreview, setImagePreview] = useState<string | null>(null);

//     const { getRootProps, getInputProps, open } = useDropzone({
//         accept: {
//             "image/*": [],
//         },
//         noClick: true,
//         maxSize: 100000 * 10,
//         maxFiles: 1,
//         onDropRejected: (rejectedFiles) => {
//             rejectedFiles.map((file) =>
//                 toast.error(`El archivo: ${file.file.name} no es valido`)
//             );
//         },
//         onDrop: async (acceptedFiles) => {
//             const file = acceptedFiles[0];
//             const reader = new FileReader();

//             reader.onloadend = async () => {
//                 const result = reader.result;
//                 if (typeof result === "string") {
//                     setImagePreview(URL.createObjectURL(file));
//                     try {
//                         await profileService.updateAvatar(result);
//                     } catch (e) {
//                         setImagePreview(null);
//                     }
//                 } else {
//                     console.error(
//                         "El resultado de la lectura del archivo no es una cadena."
//                     );
//                 }
//             };

//             reader.readAsDataURL(file);
//         },
//     });

//     const imagen = getUrlImage(perfil?.perfil?.foto) || DefaultAvatar;

//     return (
//         <div className="p-4 mb-4 bg-white border border-gray-200 rounded-lg shadow-sm 2xl:col-span-2 dark:border-gray-700 sm:p-6 dark:bg-gray-800">
//             <div className="items-center sm:flex xl:block 2xl:flex sm:space-x-4 xl:space-x-0 2xl:space-x-4">
//                 <div className="flex flex-col gap-2 items-center justify-center">
//                     <div
//                         {...getRootProps({
//                             className: "",
//                         })}
//                         onClick={open}
//                     >
//                         <input {...getInputProps()} />
//                         <div className="w-28 h-28 rounded-full relative overflow-hidden">
//                             <img
//                                 className="w-full h-full object-contain p-4"
//                                 src={imagePreview || imagen}
//                                 alt={fullName(perfil)}
//                             />

//                             <div
//                                 className={cn([
//                                     "bg-black/0  hover:bg-black/50 absolute top-0 left-0 z-10 bottom-0 right-0 transition-colors grid place-content-center",
//                                     profileUpdateAvatarMutation.isPending &&
//                                         "bg-black/50",
//                                 ])}
//                             >
//                                 {profileUpdateAvatarMutation.isPending && (
//                                     <Loader2 className="animate-spin" />
//                                 )}
//                             </div>
//                         </div>
//                     </div>
//                     <div className="flex flex-col items-center justify-center gap-4">
//                         <p className=" ">Sube/Cambia tu foto de perfil</p>
//                         <Button
//                             className="flex gap-2 items-center"
//                             onClick={open}
//                         >
//                             Cambiar Foto <FaUpload />
//                         </Button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
// export default AvatarForm;
