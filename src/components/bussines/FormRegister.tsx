import { useState, useEffect } from "react";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import {
    FaArrowLeft,
    FaArrowRight,
    FaBuilding,
    FaCheck,
    FaCity,
    FaEnvelope,
    FaGlobe,
    FaIdCard,
    FaInfoCircle,
    FaLock,
    FaMobileAlt,
    FaPhone,
    FaRegBuilding,
    FaUser,
} from "react-icons/fa";
import { cn } from "@/helpers";
import { Controller, useForm } from "react-hook-form";
import { BsBuilding, BsCreditCard2Front } from "react-icons/bs";
import { BiImage, BiWorld } from "react-icons/bi";
import { Checkbox } from "primereact/checkbox";
import { useEmpresas } from "../../hooks/useEmpresas";
import { paises } from "../../data/paises";
import { departamentos } from "../../data/departamentos";
import { areasEmpresariales } from "@/data/areas";
import { IFormEmpresa } from "@/types";
import { PersonaIcons } from "@/views/icons/persona.icons";
import { GeneralIcons } from "@/views/icons";
import { Divider } from "primereact/divider";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { initialEmpresa } from "@/data/empresa/initialData";
import { useFile } from "@/hooks/use-file";
import { DevTool } from "@hookform/devtools";
import { getUrlImage } from "@/helpers/getUrlImage";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
// import { Spinner } from "../Spinner";
import { Spinner } from "@/components";
import { useCategorias } from "@/hooks";

import {
    InputText,
    DropDown,
    InputTextArea,
    Password,
    InputNumber,
} from "@/components/ui/CustomInput/";
import { Select } from "../ui/select";
import { useRangosEmpleados } from "@/hooks/useRangoEmpleados";
const validateTelephone = {
    value: /^[0-9]{7,}$/,
    message: "Ingrese un número de celular válido con al menos 7 dígitos",
};
const validateEmail = {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Ingrese un correo electrónico válido",
};

type Props = {
    adminMode?: boolean;
    id?: number;
};

const FormRegisterEmpresa: React.FC<Props> = ({ adminMode, id }) => {
    const navigate = useNavigate();
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
    const [termsOpen, setTermsOpen] = useState(false);

    const fileFachada = useFile();
    const fileLicencia = useFile();

    const [fachadaPreview, setFachadaPreview] = useState<string | null>(null);
    const [licenciaPreview, setLicenciaPreview] = useState<string | null>(null);

    const { empresaQuery, empresaCreateMutation } = useEmpresas({
        id: Number(id),
        params: {
            include: "Perfil",
        },
    });

    const { categoriasQuery } = useCategorias({
            params: {},
            query: ["categoriasQuery"],
        });

    const { rangosEmpleadosQuery } = useRangosEmpleados({
        params: {},
        query: ["rangosEmpleadosQuery"],
    });

    const categorias = categoriasQuery.data;




    const rangosEmpleados = rangosEmpleadosQuery.data;

    const defaultValues = {
        ...initialEmpresa,
        perfil: {
            ...initialEmpresa.perfil,
            pais: "Bolivia",
            telefonoCelular: "",
            telefonoFijo: "",
        },
    };

    const { watch, control, handleSubmit, trigger, reset, setError, setValue } =
        useForm<IFormEmpresa>({
            mode: "onChange",
            defaultValues,
        });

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

    // const {
    //     getRootProps: getRootPropsFachada,
    //     getInputProps: getInputPropsFachada,
    //     open: openFachada,
    //     isDragActive: isDragActiveFachada,
    // } = useDropzone({
    //     accept: {
    //         "image/*": [],
    //     },
    //     noClick: true,
    //     maxSize: 100000 * 30,
    //     maxFiles: 1,
    //     onDropRejected: (rejectedFiles) => {
    //         rejectedFiles.map((file) =>
    //             toast.error(
    //                 `El archivo: ${file.file.name} no es de formato valido`
    //             )
    //         );
    //     },
    //     onDrop: async (acceptedFiles) => {
    //         const newFile = Object.assign(acceptedFiles[0], {
    //             preview: URL.createObjectURL(acceptedFiles[0]),
    //         });

    //         setValue("fachada", newFile.preview);

    //         console.log(newFile);

    //         // const uploadFile = await fileFachada.uploadFileMutation.mutateAsync(
    //         //     newFile
    //         // );
    //         // setValue("fachada", uploadFile);
    //     },
    // });

    const {
        getRootProps: getRootPropsFachada,
        getInputProps: getInputPropsFachada,
        open: openFachada,
        isDragActive: isDragActiveFachada,
    } = useDropzone({
        accept: {
            "image/*": [],
        },
        noClick: true,
        maxSize: 100000 * 30,
        maxFiles: 1,
        onDropRejected: (rejectedFiles) => {
            rejectedFiles.map((file) =>
                toast.error(
                    `El archivo: ${file.file.name} no es de formato valido`
                )
            );
        },
        onDrop: async (acceptedFiles) => {
            const file = acceptedFiles[0];
            if (!file) return;

            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = async () => {
                const base64String = reader.result as string;
                setValue("fachada", base64String);
                setFachadaPreview(base64String);
                console.log("Fachada", watch("fachada"));

                // try {
                //     const compressedBase64 = await compressImage(base64String);
                //     // await profileUpdateAvatarMutation.mutateAsync(
                //     //     compressedBase64
                //     // );
                // } catch (e) {
                //     // setImagePreview(null);
                // }
            };
        },
    });

    // const {
    //     getRootProps: getRootPropsLicencia,
    //     getInputProps: getInputPropsLicencia,
    //     open: openLicencia,
    //     isDragActive: isDragActiveLicencia,
    // } = useDropzone({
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
    //         const newFile = Object.assign(acceptedFiles[0], {
    //             preview: URL.createObjectURL(acceptedFiles[0]),
    //         });

    //         setValue("licenciaFuncionamiento", newFile.preview);

    //         const uploadFile =
    //             await fileLicencia.uploadFileMutation.mutateAsync(newFile);
    //         setValue("licenciaFuncionamiento", uploadFile);
    //     },
    // });

    const {
        getRootProps: getRootPropsLicencia,
        getInputProps: getInputPropsLicencia,
        open: openLicencia,
        isDragActive: isDragActiveLicencia,
    } = useDropzone({
        accept: {
            "image/*": [],
        },
        noClick: true,
        maxSize: 100000 * 10,
        maxFiles: 1,
        onDropRejected: (rejectedFiles) => {
            rejectedFiles.map((file) =>
                toast.error(`El archivo: ${file.file.name} no es valido`)
            );
        },
        onDrop: async (acceptedFiles) => {
            const file = acceptedFiles[0];
            if (!file) return;

            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = async () => {
                const base64String = reader.result as string;
                setValue("licenciaFuncionamiento", base64String);
                setLicenciaPreview(base64String);
                console.log(
                    "licenciaFuncionamiento",
                    watch("licenciaFuncionamiento")
                );

                // try {
                //     const compressedBase64 = await compressImage(base64String);
                //     // await profileUpdateAvatarMutation.mutateAsync(
                //     //     compressedBase64
                //     // );
                // } catch (e) {
                //     // setImagePreview(null);
                // }
            };
        },
    });

    useEffect(() => {
        if (empresaCreateMutation.error) {
            if (empresaCreateMutation.error.response?.data?.field == "correo") {
                setError("perfil.usuario.correo", {
                    type: "custom",
                    message: empresaCreateMutation.error.response?.data?.msg,
                });
            }
            if (empresaCreateMutation.error.response?.data?.field == "nit") {
                setActiveIndex(0);
                setError("nit", {
                    type: "custom",
                    message: empresaCreateMutation.error.response?.data?.msg,
                });
            }
        }
    }, [empresaCreateMutation.isError]);

    const onSubmit = async (data: IFormEmpresa) => {
        try {
            const resp = await empresaCreateMutation.mutateAsync(data);
            await setTermsOpen(false);

            if (resp) {
                if (!adminMode) navigate("/inactivo");
            }
        } catch (error) {
            await setTermsOpen(false);
        }
    };

    const formDatosEmpresa = () => {
        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-8 space-y-1 mt-10">
                    <div className="hidden"></div>

                    <div className="col-span-1 md:col-span-2 flex flex-col gap-8 ">
                        <Controller
                            name="nombre"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Nombre de Empresa o Razón Social"
                                    error={error?.message}
                                    icon={<BsBuilding />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    {/*      <div
                        {...getRootProps({
                            className:
                                "dropzone !z-[999999999] bg-red-400 col-span-1 row-span-2  dark:!bg-transparent  mx-auto  w-44 md:w-46 h-44 md:h-36 rounded-full grid place-items-center order-first md:order-none",
                        })}
                        onClick={open}
                    >
                        <input {...getInputProps()} />
                        {watch("fileFoto") ? (
                            <div className="  w-44 h-44 md:w-36 md:h-36  ">
                                <img
                                    className="w-full h-full  object-cover  rounded-full"
                                    src={(watch("fileFoto") as any).preview}
                                    alt=""
                                />
                            </div>
                        ) : (
                            <div className="text-center flex flex-col items-center justify-center   group/item ">
                                <div>
                                    <BiImage
                                        size={30}
                                        className={cn([
                                            //"group-hover/item:animate-bounce group-hover/item:w-20 group-hover/item:h-20 transition-all duration-300",
                                            {
                                                "animate-bounce w-20 h-20 transition-all duration-300 delay-75":
                                                    isDragActive,
                                            },
                                        ])}
                                    />
                                </div>
                                <p
                                    className={cn([
                                        "transition-all duration-300 text-xs !mx-2  group-hover/item:font-semibold",
                                        {
                                            "text-lg font-bold": isDragActive,
                                        },
                                    ])}
                                >
                                    Arrasta los archivos aqui, o haz click para
                                    seleccionar
                                </p>
                            </div>
                        )}
                    </div> */}

                    <div className="col-span-1 md:col-span-2 flex flex-col gap-8">
                        <Controller
                            name="nit"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="NIT (Opcional)"
                                    error={error?.message}
                                    icon={<BsCreditCard2Front />}
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2 lg:col-span-4">
                        <Controller
                            name="area"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    inputRef={field.ref}
                                    options={categorias?.sort()}
                                    optionLabel="nombre"
                                    optionValue="nombre"
                                    filter
                                    filterPlaceholder="Buscar rubro..."
                                    filterClearIcon
                                    clearIcon
                                    label="Rubro"
                                    virtualScrollerOptions={{ itemSize: 38 }}
                                    error={error?.message}
                                    icon={<FaGlobe />}
                                    placeholder="Seleccionar Área"
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2 lg:col-span-4">
                        <Controller
                            name="sitioWeb"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Sitio web"
                                    error={error?.message}
                                    icon={<BiWorld />}
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-4">
                        <Controller
                            name="perfil.descripcion"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <InputTextArea
                                    {...field}
                                    value={field.value || ""}
                                    label="Descripción"
                                    error={error?.message}
                                    rows={5}
                                    className="max-h-60"
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="flex justify-between">
                    <div></div>

                    <Button
                        className="w-fit flex gap-1 items-center mt-5"
                        type="button"
                        text
                        onClick={async () => {
                            const x = await trigger([
                                "nombre",
                                "nit",
                                "area",
                                "sitioWeb",
                                "perfil.descripcion",
                            ]);

                            if (x) {
                                setActiveIndex((index) => index + 1);
                            }
                        }}
                    >
                        Continuar <FaArrowRight />
                    </Button>
                </div>
            </>
        );
    };

    const formInformacionGeneral = () => {
        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1 mt-8">
                    <div className="hidden"></div>

                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.pais"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    inputRef={field.ref}
                                    options={paises}
                                    optionLabel="nombre"
                                    optionValue="nombre"
                                    filter
                                    filterPlaceholder="Buscar País..."
                                    filterClearIcon
                                    clearIcon
                                    virtualScrollerOptions={{ itemSize: 38 }}
                                    label="País"
                                    error={error?.message}
                                    icon={<GeneralIcons campo="pais" />}
                                    withAsterisk
                                    placeholder="Seleccionar País"
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="perfil.estadoRegion"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <>
                                    {watch("perfil.pais") === "Bolivia" ? (
                                        <DropDown
                                            {...field}
                                            filter
                                            filterPlaceholder="Buscar Departamento..."
                                            filterClearIcon
                                            options={departamentos}
                                            value={field.value || ""}
                                            label="Departamento"
                                            error={error?.message}
                                            icon={
                                                <GeneralIcons campo="departamento" />
                                            }
                                            withAsterisk
                                        />
                                    ) : (
                                        <InputText
                                            {...field}
                                            value={field.value ?? ""}
                                            label="Departamento"
                                            error={error?.message}
                                            icon={<FaBuilding />}
                                            withAsterisk
                                        />
                                    )}
                                </>
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="perfil.ciudad"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Ciudad"
                                    error={error?.message}
                                    withAsterisk
                                    icon={<GeneralIcons campo="ciudad" />}
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-4">
                        <Controller
                            name="direccion"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputTextArea
                                    {...field}
                                    value={field.value}
                                    label="Dirección de la empresa"
                                    error={error?.message}
                                    rows={5}
                                    className="max-h-60"
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <Divider className="md:col-span-4 !mb-3" />

                    <div className="md:col-span-4">
                        <Controller
                            name="responsable"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Responsable"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="nombre" />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="cargoResponsable"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Cargo del responsable"
                                    error={error?.message}
                                    icon={
                                        <PersonaIcons campo="profesionOcupacion" />
                                    }
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    {/* <div className="md:col-span-2">
                        <Controller
                            name="nroPersonaCargo"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputNumber
                                    {...field}
                                    onChange={(e) => field.onChange(e.value)}
                                    value={field.value || undefined}
                                    label="Personas a Cargo"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="nombre" />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div> */}

                    {/* SELECTOR */}
                    <div className="md:col-span-2">
                        <Controller
                            name="idRangoEmpleados"
                            control={control}
                            // rules={
                            defaultValue={1}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    inputRef={field.ref}
                                    options={rangosEmpleados}
                                    optionLabel="rango"
                                    optionValue="id"
                                    filter
                                    filterPlaceholder="Buscar Rango..."
                                    filterClearIcon
                                    clearIcon
                                    virtualScrollerOptions={{
                                        itemSize: 38,
                                    }}
                                    label="Tamaño de la empresa"
                                    error={error?.message}
                                    icon={<FaRegBuilding />}
                                    withAsterisk
                                    placeholder="Seleccionar Industria"
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.telefonoCelular"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                pattern: validateTelephone,
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Celular"
                                    error={error?.message}
                                    icon={<FaMobileAlt />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.telefonoFijo"
                            control={control}
                            rules={{
                                pattern: validateTelephone,
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Teléfono"
                                    error={error?.message}
                                    icon={<FaPhone />}
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="flex justify-between">
                    <Button
                        className="w-fit flex gap-1 items-center mt-5"
                        type="button"
                        text
                        onClick={() => {
                            setActiveIndex((index) => index - 1);
                        }}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        className="w-fit flex gap-1 items-center mt-5"
                        type="button"
                        text
                        onClick={async () => {
                            const x = await trigger([
                                "perfil.pais",
                                "perfil.ciudad",
                                "perfil.estadoRegion",
                                "direccion",
                                "perfil.telefonoCelular",
                                "perfil.telefonoFijo",
                            ]);

                            if (x) {
                                setActiveIndex((index) => index + 1);
                            }
                        }}
                    >
                        Continuar <FaArrowRight />
                    </Button>
                </div>
            </>
        );
    };

    const formInformacionAdicional = () => {
        return (
            <>
                <div className="grid grid-cols-2 gap-10 mt-10">
                    <div>
                        <p>Imagen representativa de la empresa (OPCIONAL)</p>
                        <div
                            {...getRootPropsFachada({
                                className:
                                    "dropzone dark:!bg-transparent  mx-auto rounded-xl grid place-items-center order-first md:order-none h-64",
                            })}
                            onClick={openFachada}
                        >
                            <input {...getInputPropsFachada()} />
                            {watch("fachada") ? (
                                <div className="  h-64  ">
                                    {fachadaPreview ? (
                                        <img
                                            className="w-full h-full  object-cover  "
                                            src={
                                                // fileFachada.uploadFileMutation
                                                //     .isSuccess
                                                //     ? getUrlImage(watch("fachada"))
                                                //     :
                                                // getUrlImage(watch("fachada"))
                                                // watch("fachada")
                                                fachadaPreview
                                            }
                                            alt="imagen de la fachada"
                                        />
                                    ) : (
                                        <></>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center flex flex-col items-center justify-center   group/item ">
                                    <div>
                                        <BiImage
                                            size={30}
                                            className={cn([
                                                //"group-hover/item:animate-bounce group-hover/item:w-20 group-hover/item:h-20 transition-all duration-300",
                                                {
                                                    "animate-bounce w-20 h-20 transition-all duration-300 delay-75":
                                                        isDragActiveFachada,
                                                },
                                            ])}
                                        />
                                    </div>
                                    <p
                                        className={cn([
                                            "transition-all duration-300 text-xs !mx-2  group-hover/item:font-semibold",
                                            {
                                                "text-lg font-bold":
                                                    isDragActiveFachada,
                                            },
                                        ])}
                                    >
                                        Arrasta los archivos aqui, o haz click
                                        para seleccionar
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <p>Licencia de funcionamiento (OPCIONAL)</p>

                        <div
                            {...getRootPropsLicencia({
                                className:
                                    "dropzone dark:!bg-transparent  mx-auto rounded-xl grid place-items-center order-first md:order-none h-64",
                            })}
                            onClick={openLicencia}
                        >
                            <input {...getInputPropsLicencia()} />
                            {watch("licenciaFuncionamiento") ? (
                                <div className="  h-64  ">
                                    {licenciaPreview ? (
                                        <img
                                            className="w-full h-full  object-cover  "
                                            src={
                                                // fileLicencia.uploadFileMutation
                                                //     .isSuccess
                                                //     ? getUrlImage(
                                                //           watch(
                                                //               "licenciaFuncionamiento"
                                                //           )
                                                //       )
                                                //     : watch(
                                                //           "licenciaFuncionamiento"
                                                //       )
                                                licenciaPreview
                                            }
                                            alt=""
                                        />
                                    ) : (
                                        <></>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center flex flex-col items-center justify-center   group/item ">
                                    <div>
                                        <BiImage
                                            size={30}
                                            className={cn([
                                                //"group-hover/item:animate-bounce group-hover/item:w-20 group-hover/item:h-20 transition-all duration-300",
                                                {
                                                    "animate-bounce w-20 h-20 transition-all duration-300 delay-75":
                                                        isDragActiveLicencia,
                                                },
                                            ])}
                                        />
                                    </div>
                                    <p
                                        className={cn([
                                            "transition-all duration-300 text-xs !mx-2  group-hover/item:font-semibold",
                                            {
                                                "text-lg font-bold":
                                                    isDragActiveLicencia,
                                            },
                                        ])}
                                    >
                                        Arrasta los archivos aqui, o haz click
                                        para seleccionar
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex justify-between">
                    <Button
                        className="w-fit flex gap-1 items-center mt-5"
                        type="button"
                        text
                        onClick={() => {
                            setActiveIndex((index) => index - 1);
                        }}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        className="w-fit flex gap-1 items-center mt-5"
                        type="button"
                        text
                        onClick={async () => {
                            const x = await trigger([
                                "perfil.pais",
                                "perfil.ciudad",
                                "perfil.estadoRegion",
                                "direccion",
                                "perfil.telefonoCelular",
                                "perfil.telefonoFijo",
                            ]);

                            if (x) {
                                setActiveIndex((index) => index + 1);
                            }
                        }}
                    >
                        Continuar <FaArrowRight />
                    </Button>
                </div>
            </>
        );
    };

    const formCuenta = () => {
        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 space-y-2 mt-10">
                    <div className="hidden"></div>
                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.usuario.correo"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                pattern: validateEmail,
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Correo Electrónico"
                                    error={error?.message}
                                    withAsterisk
                                    icon={<FaEnvelope />}
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-1">
                        <Controller
                            name="perfil.usuario.contrasena"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                minLength: {
                                    value: 6,
                                    message:
                                        "La contraseña debe tener al menos 6 caracteres",
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <Password
                                    {...field}
                                    type="password"
                                    value={field.value || ""}
                                    label="Contraseña"
                                    error={error?.message}
                                    toggleMask
                                    className="[&_i]:top-[40%]"
                                    promptLabel="Escribe una contraseña"
                                    weakLabel="Muy simple"
                                    mediumLabel="Algo complejo"
                                    strongLabel="Muy segura"
                                    withAsterisk
                                    icon={<FaLock />}
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-1">
                        <Controller
                            //@ts-ignore
                            name="perfil.usuario.repetirContrasena"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                validate: (value) => {
                                    return (
                                        watch("perfil.usuario.contrasena") ===
                                            value ||
                                        "Las contraseñas no coinciden"
                                    );
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <Password
                                    {...field}
                                    type="password"
                                    //@ts-ignore
                                    value={field.value || ""}
                                    label="Confirmar Contraseña"
                                    error={error?.message}
                                    feedback={false}
                                    toggleMask
                                    className="[&_i]:top-[40%]"
                                    withAsterisk
                                    icon={<FaLock />}
                                />
                            )}
                        />
                    </div>

                    {/* {!adminMode && (
                        <div>
                            <Controller
                                //@ts-ignore
                                name="terminos"
                                control={control}
                                rules={{
                                    required:
                                        "Acepta los terminos y condiciones",
                                }}
                                render={({ field, fieldState }) => (
                                    <>
                                        <Checkbox
                                            inputId={field.name}
                                            checked={Boolean(field.value)}
                                            inputRef={field.ref}
                                            onChange={(e) =>
                                                field.onChange(e.checked)
                                            }
                                        />

                                        <label
                                            className="ml-2 "
                                            htmlFor={field.name}
                                        >
                                            He leído y acepto los{" "}
                                            <a
                                                target="__blank"
                                                href="google.com"
                                                className="!underline"
                                            >
                                                {" "}
                                                Terminos y condiciones
                                            </a>
                                        </label>
                                    </>
                                )}
                            />
                        </div>
                    )} */}
                </div>

                {/* <div className="mt-5"></div> */}

                {/* {empresaCreateMutation.isError && (
                    <p className="text-red-400">
                        {empresaCreateMutation.error.response?.data?.msg ||
                            "Error grave"}
                    </p>
                )} */}

                <div className="flex justify-between mt-5">
                    <Button
                        className="w-fit flex gap-1 items-center "
                        type="button"
                        text
                        onClick={() => {
                            setActiveIndex((index) => index - 1);
                        }}
                        disabled={empresaCreateMutation.isPending}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    {/* <Button
                        disabled={empresaCreateMutation.isPending}
                        className="w-fit flex gap-1 items-center "
                    >
                        {adminMode ? "Registrar" : "Finalizar"} <FaCheck />
                    </Button> */}

                    {adminMode ? (
                        <Button
                            disabled={empresaCreateMutation.isPending}
                            className="w-fit flex gap-1 items-center "
                        >
                            {adminMode ? "Registrar" : "Finalizar"} <FaCheck />
                        </Button>
                    ) : (
                        <Controller
                            //@ts-ignore
                            name="terminos"
                            control={control}
                            rules={{
                                required: "Acepta los términos y condiciones",
                            }}
                            render={({ field, fieldState }) => (
                                <>
                                    <AlertDialog open={termsOpen}>
                                        <AlertDialogTrigger asChild>
                                            {/* Confirmar */}
                                            <Button
                                                className="w-fit flex gap-1 items-center"
                                                // onClick={() => setTermsOpen(true)}
                                                onClick={async () => {
                                                    const isRepetirContrasenaValid =
                                                        await trigger(
                                                            "perfil.usuario.repetirContrasena" as any
                                                        );
                                                    const isValid =
                                                        await trigger([
                                                            "perfil.usuario.correo",
                                                            "perfil.usuario.contrasena",
                                                        ]);

                                                    if (
                                                        isValid &&
                                                        isRepetirContrasenaValid
                                                    ) {
                                                        setTermsOpen(true);
                                                    } else {
                                                        toast.error(
                                                            "Por favor completa correctamente todos los campos requeridos"
                                                        );
                                                    }
                                                }}
                                                // onMouseEnter={() => {
                                                //     console.log(
                                                //         control._formValues
                                                //     );
                                                //     console.log(control._state);
                                                //     console.log(formState.isValid);
                                                //     console.log(
                                                //         formState.validatingFields
                                                //     );
                                                //     console.log(formState.errors);
                                                //     console.log(
                                                //         watch(
                                                //             "perfil.usuario.contrasena"
                                                //         ) ===
                                                //             "perfil.usuario.repetirContrasena"
                                                //     );
                                                // }}
                                            >
                                                Confirmar
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent className="max-w-4xl w-11/12 max-h-[90vh] overflow-hidden">
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>
                                                    Términos y Condiciones de
                                                    Uso
                                                </AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Para continuar con su
                                                    registro, debe leer y
                                                    aceptar los siguientes
                                                    términos y condiciones:
                                                </AlertDialogDescription>
                                                <div
                                                    className="h-[50vh] md:h-[60vh] overflow-y-auto p-4 border rounded mb-4 space-y-4 text-justify"
                                                    onScroll={(e) => {
                                                        const target =
                                                            e.currentTarget;
                                                        if (
                                                            target.scrollTop +
                                                                target.clientHeight >=
                                                            target.scrollHeight -
                                                                10 // Adding a small buffer
                                                        ) {
                                                            setHasScrolledToBottom(
                                                                true
                                                            );
                                                        }
                                                    }}
                                                >
                                                    <h3 className="font-bold text-lg">
                                                        UPDS – TRABAJA
                                                    </h3>

                                                    <h4 className="font-semibold">
                                                        ¿Quiénes somos?
                                                    </h4>
                                                    <p>
                                                        La Universidad Privada
                                                        Domingo Savio, con
                                                        Resolución Ministerial
                                                        N° 340/00 de fecha 15 de
                                                        septiembre de 2000,
                                                        ofrece a su comunidad el
                                                        portal{" "}
                                                        <span className="font-bold">
                                                            UPDS-TRABAJA
                                                        </span>
                                                        , un espacio informativo
                                                        donde se difunden
                                                        oportunidades laborales
                                                        y profesionales
                                                        dirigidas a graduados de
                                                        la universidad y
                                                        empresas legalmente
                                                        constituidas.
                                                    </p>
                                                    <p>
                                                        Es importante señalar
                                                        que la Universidad no
                                                        participa en los
                                                        procesos de
                                                        reclutamiento, selección
                                                        ni contratación de
                                                        personal. Asimismo, no
                                                        garantiza la concreción
                                                        de relaciones laborales
                                                        entre las empresas
                                                        oferentes y los
                                                        postulantes.
                                                    </p>
                                                    <p>
                                                        <span className="font-bold">
                                                            UPDS-TRABAJA
                                                        </span>{" "}
                                                        tiene un carácter
                                                        estrictamente
                                                        informativo y funciona
                                                        sin fines de lucro, en
                                                        el marco de nuestro
                                                        compromiso de apoyar el
                                                        crecimiento profesional
                                                        de nuestra comunidad.
                                                    </p>

                                                    <h4 className="font-semibold">
                                                        Términos y Condiciones
                                                        de Uso de la Bolsa de
                                                        Trabajo
                                                    </h4>

                                                    <ol className="list-decimal pl-6 space-y-4">
                                                        <li>
                                                            <h5 className="font-bold">
                                                                Usuarios
                                                            </h5>
                                                            <p>
                                                                La Universidad
                                                                Privada Domingo
                                                                Savio tiene la
                                                                función de
                                                                administrar la
                                                                página web{" "}
                                                                <span className="font-bold">
                                                                    UPDS TRABAJA
                                                                </span>{" "}
                                                                y asegurar que
                                                                se cumplan los
                                                                lineamientos
                                                                establecidos.
                                                                Las{" "}
                                                                <span className="font-bold">
                                                                    Empresas
                                                                </span>
                                                                , que cuenten
                                                                con una vacante
                                                                laboral y deseen
                                                                difundirla,
                                                                deben ser
                                                                aliadas de la
                                                                Universidad
                                                                Privada Domingo
                                                                Savio.
                                                            </p>
                                                        </li>
                                                        <li>
                                                            <h5 className="font-bold">
                                                                Confidencialidad
                                                                y uso de datos
                                                            </h5>
                                                            <p>
                                                                Los datos de los
                                                                usuarios serán
                                                                tratados con
                                                                estricta
                                                                confidencialidad.
                                                                Sólo se
                                                                compartirán
                                                                aquellos datos
                                                                que el usuario
                                                                decida hacer
                                                                públicos al
                                                                momento de
                                                                registrarse y
                                                                aceptar estos
                                                                Términos de Uso.
                                                                En caso de que
                                                                el usuario
                                                                divulgue
                                                                información
                                                                personal a
                                                                terceros a
                                                                través de la
                                                                plataforma, la
                                                                Universidad no
                                                                se hace
                                                                responsable del
                                                                uso de dicha
                                                                información.
                                                            </p>
                                                        </li>
                                                        <li>
                                                            <h5 className="font-bold">
                                                                Seguridad
                                                            </h5>
                                                            <p>
                                                                La plataforma de
                                                                la UPDS aplicará
                                                                mecanismos de
                                                                seguridad de la
                                                                información
                                                                ampliamente
                                                                aceptados en la
                                                                industria, tales
                                                                como firewalls,
                                                                autenticaciones
                                                                de acceso y
                                                                encriptación,
                                                                con el fin de
                                                                evitar accesos
                                                                no autorizados.
                                                                El usuario
                                                                acepta que UPDS
                                                                recoja datos
                                                                necesarios para
                                                                la autenticación
                                                                y el control de
                                                                seguridad.
                                                            </p>
                                                        </li>
                                                    </ol>

                                                    <h5 className="font-bold">
                                                        4. Prohibiciones
                                                        generales
                                                    </h5>
                                                    <ul className="list-disc list-inside pl-4">
                                                        <li>
                                                            No suplantar
                                                            identidad de
                                                            usuarios.
                                                        </li>
                                                        <li>
                                                            No utilizar la
                                                            plataforma con una
                                                            identidad de usuario
                                                            falsa.
                                                        </li>
                                                        <li>
                                                            No proporcionar
                                                            información personal
                                                            falsa ni crear
                                                            cuentas para
                                                            terceros.
                                                        </li>
                                                        <li>
                                                            No publicar
                                                            contenido ofensivo,
                                                            violento o
                                                            discriminatorio.
                                                        </li>
                                                        <li>
                                                            No compartir
                                                            material
                                                            publicitario no
                                                            autorizado.
                                                        </li>
                                                        <li>
                                                            No publicar anuncios
                                                            o mensajes con fines
                                                            ilícitos, engañosos
                                                            o contrarios a la
                                                            ley.
                                                        </li>
                                                        <li>
                                                            No copiar ni lucrar
                                                            con los contenidos
                                                            de la plataforma ni
                                                            apoyar negocios que
                                                            compitan
                                                            deslealmente.
                                                        </li>
                                                        <li>
                                                            No usar marcas o
                                                            signos distintivos
                                                            de la{" "}
                                                            <span className="underline">
                                                                UPDS
                                                            </span>
                                                            .
                                                        </li>
                                                    </ul>

                                                    <h5 className="font-bold">
                                                        5. Exención de
                                                        responsabilidad y
                                                        limitación de garantía
                                                    </h5>
                                                    <p>
                                                        La UPDS ofrece este
                                                        servicio con la
                                                        diligencia razonable
                                                        desde el punto de vista
                                                        académico e
                                                        institucional; no
                                                        garantiza la veracidad,
                                                        vigencia ni verificación
                                                        individual de cada
                                                        perfil registrado. El
                                                        uso del sistema se
                                                        realiza bajo la
                                                        responsabilidad de cada
                                                        usuario. La UPDS no
                                                        garantiza la obtención
                                                        de empleo a través de
                                                        esta plataforma y no
                                                        será responsable por
                                                        daños derivados del uso
                                                        indebido del sistema o
                                                        de la información
                                                        contenida en el mismo.
                                                    </p>

                                                    <h5 className="font-bold">
                                                        6. Baja del perfil y
                                                        deshabilitación de
                                                        cuenta
                                                    </h5>
                                                    <p>
                                                        El usuario podrá
                                                        cancelar su cuenta en
                                                        cualquier momento a
                                                        través de la opción
                                                        “Eliminar Cuenta”. La
                                                        Universidad podrá
                                                        inhabilitar un perfil de
                                                        usuario cuando se
                                                        detecten incumplimientos
                                                        a estos Términos de Uso.
                                                        Durante este tiempo, la
                                                        información no será
                                                        visible ni accesible
                                                        para terceros.
                                                    </p>

                                                    <h5 className="font-bold">
                                                        7. Modificaciones y
                                                        actualizaciones
                                                    </h5>
                                                    <p>
                                                        Los servicios podrán ser
                                                        actualizados por la
                                                        universidad y sus
                                                        usuarios deberán revisar
                                                        periódicamente los
                                                        términos.
                                                    </p>

                                                    <h5 className="font-bold">
                                                        8. Aceptación
                                                    </h5>
                                                    <p>
                                                        Al registrarse y
                                                        utilizar la presente
                                                        plataforma, el usuario
                                                        declara haber leído,
                                                        comprendido y aceptado
                                                        de forma expresa y
                                                        voluntaria los términos
                                                        y condiciones de uso.
                                                    </p>
                                                </div>
                                                <div className="col-span-full">
                                                    <Checkbox
                                                        disabled={
                                                            !hasScrolledToBottom
                                                        }
                                                        inputId={field.name}
                                                        checked={Boolean(
                                                            field.value
                                                        )}
                                                        inputRef={field.ref}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                e.checked
                                                            )
                                                        }
                                                    />
                                                    <label
                                                        className="ml-2 "
                                                        htmlFor={field.name}
                                                    >
                                                        He leído y acepto los
                                                        Términos y Condiciones
                                                        de Uso
                                                    </label>
                                                </div>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel
                                                    onClick={() => {
                                                        field.onChange(false);
                                                        setTermsOpen(false);
                                                    }}
                                                >
                                                    Cancelar
                                                </AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={handleSubmit(
                                                        onSubmit
                                                    )}
                                                    className="flex items-center gap-2 bg-blue-900 hover:bg-blue-700"
                                                    disabled={
                                                        empresaCreateMutation.isPending ||
                                                        Boolean(!field.value)
                                                    }
                                                >
                                                    {empresaCreateMutation.isPending ? (
                                                        <>
                                                            <Spinner />
                                                            <span>
                                                                Validando...
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            Finalizar{" "}
                                                            <FaCheck />
                                                        </>
                                                    )}
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </>
                            )}
                        />
                    )}

                    {/* <Button
                        disabled={empresaCreateMutation.isPending}
                        className="w-fit flex gap-1 items-center "
                    >
                        {adminMode ? "Registrar" : "Finalizar"} <FaCheck />
                    </Button> */}
                </div>

                {/*  <Button
            label="Actualizar Cambios"
            className="mt-5"
          /> */}
            </>
        );
    };

    useEffect(() => {
        if (empresaQuery.data) {
            reset(empresaQuery.data);
        }
    }, [empresaQuery.data]);

    return (
        <div className="bg-white dark:bg-primary-dark p-4 sm:px-10   col-span-3 sm:col-span-3 grid sm:place-items-center">
            <div className="bg-white dark:bg-primary-dark px-2 py-10  w-full mx-auto max-w-4xl">
                <ol className="flex items-center w-full text-sm font-medium text-center text-gray-500 dark:text-gray-400 sm:text-base ">
                    <li
                        onClick={() => setActiveIndex(0)}
                        className={cn([
                            `cursor-pointer flex md:w-full items-center  sm:after:content-[''] after:w-full after:h-[0.5px] after:bg-gray-200 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`,
                            {
                                "text-blue-600 dark:text-blue-500":
                                    activeIndex == 0,
                            },
                        ])}
                    >
                        <span className="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                            <FaIdCard className="mr-2" />
                            Datos
                            <span className="hidden sm:inline-flex sm:ms-2">
                                Empresa
                            </span>
                        </span>
                    </li>

                    {/*  <li
                        onClick={() => setActiveIndex(1)}
                        className={cn([
                            `cursor-pointer flex md:w-full items-center  sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`,
                            {
                                "text-blue-600 dark:text-blue-500":
                                    activeIndex == 1,
                            },
                        ])}
                    >
                        <span className="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                            <FaIdCard className="mr-2" />
                            Datos
                            <span className="hidden sm:inline-flex sm:ms-2">
                                Responsable
                            </span>
                        </span>
                    </li> */}

                    <li
                        onClick={() => setActiveIndex(1)}
                        className={cn([
                            `cursor-pointer flex md:w-full items-center  sm:after:content-[''] after:w-full after:h-[0.5px] after:bg-gray-200 after:border-b after:border-gray-200  after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`,
                            {
                                "text-blue-600 dark:text-blue-500":
                                    activeIndex == 1,
                            },
                        ])}
                    >
                        <span className="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                            <FaInfoCircle className="mr-2" />
                            Información
                            <span className="hidden sm:inline-flex sm:ms-2">
                                General
                            </span>
                        </span>
                    </li>

                    <li
                        onClick={() => setActiveIndex(2)}
                        className={cn([
                            `cursor-pointer flex md:w-full items-center  sm:after:content-[''] after:w-full after:h-[0.5px] after:bg-gray-200 after:border-b after:border-gray-200  after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`,
                            {
                                "text-blue-600 dark:text-blue-500":
                                    activeIndex == 2,
                            },
                        ])}
                    >
                        <span className="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                            <FaInfoCircle className="mr-2" />
                            Recursos
                            <span className="hidden sm:inline-flex sm:ms-2">
                                Adicionales
                            </span>
                        </span>
                    </li>

                    <li
                        onClick={() => setActiveIndex(3)}
                        className={cn([
                            `cursor-pointer  `,
                            {
                                "text-blue-600 dark:text-blue-500":
                                    activeIndex == 3,
                            },
                        ])}
                    >
                        <span className="flex items-center sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                            <FaUser className="mr-2" />
                            Cuenta
                        </span>
                    </li>
                </ol>

                <form
                    className="p-fluid mt-5"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div
                        className={cn([
                            "mt-10",
                            {
                                block: activeIndex == 0,
                                hidden: activeIndex != 0,
                            },
                        ])}
                    >
                        <h3 className="text-xl font-semibold">
                            Datos de Empresa
                        </h3>

                        {formDatosEmpresa()}
                    </div>

                    <div
                        className={cn([
                            "mt-10",
                            {
                                block: activeIndex == 1,
                                hidden: activeIndex != 1,
                            },
                        ])}
                    >
                        <h3 className="text-xl font-semibold">
                            Información General de la Empresa
                        </h3>

                        {formInformacionGeneral()}
                    </div>

                    <div
                        className={cn([
                            "mt-10",
                            {
                                block: activeIndex == 2,
                                hidden: activeIndex != 2,
                            },
                        ])}
                    >
                        <h3 className="text-xl font-semibold">
                            Recursos adicionales (OPCIONAL)
                        </h3>

                        {formInformacionAdicional()}
                    </div>

                    <div
                        className={cn([
                            "mt-10",
                            {
                                block: activeIndex == 3,
                                hidden: activeIndex != 3,
                            },
                        ])}
                    >
                        <h3 className="text-xl font-semibold">Cuenta</h3>

                        {formCuenta()}
                    </div>
                </form>

                <DevTool control={control} />
            </div>
        </div>
    );
};

export default FormRegisterEmpresa;
