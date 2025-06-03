import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";

import {
    Password,
    InputTextArea,
    InputText,
    DropDown,
} from "@/components/ui/CustomInput";
import { Button } from "primereact/button";
import {
    FaArrowLeft,
    FaArrowRight,
    FaCheck,
    FaIdCard,
    FaInfoCircle,
    FaUser,
} from "react-icons/fa";
import { BiImage } from "react-icons/bi";
import { Checkbox } from "primereact/checkbox";
import { Divider } from "primereact/divider";
import { TabPanel, TabView, TabViewTabChangeEvent } from "primereact/tabview";

import { useEmpresas } from "@/updstrabaja/admin/hooks";

import { paises } from "@/data/paises";
import { departamentos } from "@/data/departamentos";
import { initialEmpresa } from "@/data/empresa/initialData";
import { areasEmpresariales } from "@/data/areas";

import {
    BusinessIcons,
    GeneralIcons,
    PersonaIcons,
    ProfileIcons,
    UserIcons,
} from "@/views/icons";

import { cn } from "@/helpers";
import { FormBusinessType } from "@/updstrabaja/admin/types";
import { states } from "@/data/user-states";

// const validateTelephone = {
//     value: /^[0-9]{7,}$/,
//     message: "Ingrese un número de celular válido con al menos 7 dígitos",
// };
const validateTelephone = {
    value: /^[0-9\s-]{7,}$/,
    message: "Ingrese un número de celular válido con al menos 7 dígitos",
};

const validateEmail = {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Ingrese un correo electrónico válido",
};

type Props = {
    id?: number;
    // onSuccess?: Function;
    // onComplete?: Function;
    // onError?: Function;
    onSuccess?: () => void;
    onComplete?: () => void;
    onError?: () => void;
};

const formSteps = {
    "0": [
        "nombre",
        "fileFoto",
        "nit",
        "area",
        "sitioWeb",
        "perfil.descripcion",
    ],
    "1": [
        "perfil.pais",
        "perfil.estadoRegion",
        "perfil.ciudad",
        "direccion",
        "responsable",
        "cargoResponsable",
        "perfil.telefonoCelular",
        "perfil.telefonoFijo",
    ],
    "2": [
        "nombre",
        "fileFoto",
        "nit",
        "area",
        "sitioWeb",
        "perfil.descripcion",
    ],
};

const FormRegisterEmpresa: React.FC<Props> = (props) => {
    const { id, onComplete, onError, onSuccess } = props;

    const navigate = useNavigate();
    const [activeIndex, setActiveIndex] = useState<number>(0);

    const { empresaQuery, empresaCreateMutation, empresaUpdateMutation } =
        useEmpresas({
            id: Number(id),
            params: {
                include: "Perfil",
            },
            query: ["empresaQuery"],
        });

    const isEdit = !!id || !!empresaQuery.data?.id;

    const defaultValues = {
        ...initialEmpresa,
        perfil: {
            ...initialEmpresa.perfil,
            pais: "Bolivia",
            telefonoCelular: "",
            telefonoFijo: "",
            usuario: {
                estado: "ACTIVO",
            },
        },
    };

    const {
        watch,
        control,
        handleSubmit,
        trigger,
        reset,
        setError,
        setValue,
        formState: { errors },
    } = useForm<FormBusinessType>({
        mode: "onChange",
        defaultValues,
        //     resolver: zodResolver(UserSchema),
    });

    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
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
        onDrop: (acceptedFiles) => {
            const newFile = Object.assign(acceptedFiles[0], {
                preview: URL.createObjectURL(acceptedFiles[0]),
            });
            setValue("fileFoto", newFile);
            /*  setFiles(
                //@ts-ignore
                acceptedFiles.map((file) =>
                  Object.assign(file, {
                    preview: URL.createObjectURL(file),
                  })
                )
              ); */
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

    const onSubmit = async (data: FormBusinessType) => {
        /*         const stepsValidations = await Promise.all(
            Object.keys(formSteps).map((x) => validateForm(+x))
        );
        console.log("🚀 ~ onSubmit ~ stepsValidations:", stepsValidations);

        console.log("🚀 ~ onSubmit ~ data:", data);

        const res = UserSchema.parse(data);
        console.log("🚀 ~ onSubmit ~ res:", res);
        return; */
        console.log("🚀 ~ onSubmit ~ data:", data);
        if (!isEdit) {
            const resp = await empresaCreateMutation.mutateAsync(data);

            if (resp) onSuccess && onSuccess();
            else onError && onError();
        } else {
            if (!id) return;

            const resp = await empresaUpdateMutation.mutateAsync({
                id,
                data,
            });

            if (resp) onSuccess && onSuccess();
            else onError && onError();
        }

        onComplete && onComplete();
    };

    const formDatosEmpresa = () => {
        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-8 space-y-1 ">
                    <div className="hidden"></div>

                    <div className="col-span-1 md:col-span-3 flex flex-col gap-8 ">
                        <Controller
                            name="nombre"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Empresa"
                                    error={error?.message}
                                    icon={<BusinessIcons campo="nombre" />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <div
                        {...getRootProps({
                            className:
                                "dropzone  bg-red-400 col-span-1 row-span-2  dark:!bg-transparent  mx-auto  w-44 md:w-36 h-44 md:h-36 rounded-full grid place-items-center order-first md:order-none",
                        })}
                        onClick={open}
                    >
                        <input {...getInputProps()} />
                        {watch("fileFoto") || watch("perfil.foto") ? (
                            <div className="  w-40 h-40 md:w-32 md:h-32  ">
                                <img
                                    className="w-full h-full  object-cover  rounded-full"
                                    src={
                                        (watch("fileFoto") as any)?.preview ??
                                        import.meta.env.VITE_API_BASE_URL +
                                            "/resources/" +
                                            watch("perfil.foto")
                                    }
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
                                        "transition-all duration-300 text-xs !mx-2  group-hover/item:animate-pulse",
                                        {
                                            "text-lg font-bold": isDragActive,
                                        },
                                    ])}
                                >
                                    Arrasta la imagen, o haz click para
                                    seleccionar
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="col-span-1 md:col-span-3 flex flex-col gap-8">
                        <Controller
                            name="nit"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="NIT"
                                    error={error?.message}
                                    icon={<BusinessIcons campo="nit" />}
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
                                    options={areasEmpresariales.sort()}
                                    filter
                                    filterPlaceholder="Buscar Área..."
                                    filterClearIcon
                                    clearIcon
                                    label="Área"
                                    virtualScrollerOptions={{ itemSize: 38 }}
                                    error={error?.message}
                                    icon={<BusinessIcons campo="area" />}
                                    placeholder="Seleccionar Área"
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2 lg:col-span-4">
                        <Controller
                            name="sitioWeb"
                            control={control}
                            rules={{
                                pattern: {
                                    value: /^(ftp|http|https):\/\/[^ "]+$/,
                                    message: "La url no es válida ",
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Sitio web"
                                    error={error?.message}
                                    icon={<BusinessIcons campo="sitioWeb" />}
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1">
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
                                            icon={
                                                <GeneralIcons campo="departamento" />
                                            }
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
                                    label="Dirección"
                                    error={error?.message}
                                    rows={5}
                                    className="max-h-60"
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <Divider className="md:col-span-4 !mb-3" />

                    <div className="md:col-span-2">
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
                                    label="Cargo Responsable"
                                    error={error?.message}
                                    icon={
                                        <PersonaIcons campo="profesionOcupacion" />
                                    }
                                    withAsterisk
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
                                    icon={
                                        <ProfileIcons field="telefonoCelular" />
                                    }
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
                                    icon={<ProfileIcons field="telefonoFijo" />}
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

    const formCuenta = () => {
        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 space-y-2 ">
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
                                    icon={<UserIcons field="correo" />}
                                />
                            )}
                        />
                    </div>

                    <div className="">
                        <Controller
                            name="perfil.usuario.contrasena"
                            control={control}
                            rules={
                                !isEdit
                                    ? {
                                          required: "El campo es requerido",
                                          minLength: {
                                              value: 6,
                                              message:
                                                  "La contraseña debe tener al menos 6 caracteres",
                                          },
                                      }
                                    : {}
                            }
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
                                    withAsterisk={!isEdit}
                                    icon={<UserIcons field="contrasena" />}
                                />
                            )}
                        />
                    </div>

                    <div className="">
                        <Controller
                            //@ts-ignore
                            name="perfil.usuario.repetirContrasena"
                            control={control}
                            rules={
                                !isEdit
                                    ? {
                                          required: "El campo es requerido",
                                          validate: (value) => {
                                              return (
                                                  watch(
                                                      "perfil.usuario.contrasena"
                                                  ) === value ||
                                                  "Las contraseñas con coinciden"
                                              );
                                          },
                                      }
                                    : {}
                            }
                            render={({ field, fieldState: { error } }) => (
                                <Password
                                    {...field}
                                    type="password"
                                    //@ts-ignore
                                    value={field.value}
                                    label="Confirmar Contraseña"
                                    error={error?.message}
                                    feedback={false}
                                    toggleMask
                                    className="[&_i]:top-[40%]"
                                    withAsterisk={!isEdit}
                                    icon={<UserIcons field="contrasena" />}
                                />
                            )}
                        />
                    </div>

                    <Divider className="md:col-span-2 !mb-3" />

                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.usuario.estado"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    inputRef={field.ref}
                                    options={states}
                                    label="Estado"
                                    error={error?.message}
                                    icon={<UserIcons field="estado" />}
                                    placeholder="Seleccionar Estado"
                                />
                            )}
                        />
                    </div>

                    {/*   {!adminMode && (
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

                <div className="mt-5"></div>

                {empresaCreateMutation.isError && (
                    <p className="text-red-400">
                        {empresaCreateMutation.error.response?.data?.msg ||
                            "Error grave"}
                    </p>
                )}

                <div className="flex justify-between ">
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

                    <Button
                        disabled={
                            empresaCreateMutation.isPending ||
                            empresaUpdateMutation.isPending
                        }
                        className="w-fit flex gap-1 items-center "
                    >
                        {isEdit ? "Actualizar" : "Registrar"} <FaCheck />
                    </Button>
                </div>
            </>
        );
    };

    const validateForm = async (stepForm: number) => {
        const steps = Object.keys(formSteps);
        if (!steps.includes(stepForm + "")) return;
        const newStep = stepForm.toString() as keyof typeof formSteps;
        return await trigger(formSteps[newStep] as any, { shouldFocus: true });
    };

    const onTabChange = async (e: TabViewTabChangeEvent) => {
        console.log(e.index, activeIndex);
        if (e.index < activeIndex) return setActiveIndex(e.index);
        if (await validateForm(activeIndex)) setActiveIndex(e.index);
    };

    useEffect(() => {
        if (empresaQuery.data) {
            reset(empresaQuery.data);
        }
    }, [empresaQuery.data]);

    return (
        <form
            className="bg-white dark:bg-primary-dark px-2 pb-10  w-full mx-auto max-w-4xl"
            onSubmit={handleSubmit(onSubmit)}
        >
            <TabView
                scrollable
                activeIndex={activeIndex}
                onTabChange={onTabChange}
                pt={{
                    nav: {
                        className: "justify-between [&>li]:w-full text-center",
                    },
                    panelContainer: {
                        className: "mt-4",
                    },
                    navContainer: {
                        className: "sticky top-0 right-0 z-50",
                    },
                }}
            >
                <TabPanel
                    header="Datos de Empresa"
                    leftIcon={<FaIdCard className="mr-2" />}
                >
                    {formDatosEmpresa()}
                </TabPanel>

                <TabPanel
                    header="Información General"
                    leftIcon={<FaInfoCircle className="mr-2" />}
                >
                    {formInformacionGeneral()}
                </TabPanel>
                <TabPanel
                    header="Cuenta"
                    leftIcon={<FaUser className="mr-2" />}
                >
                    {formCuenta()}
                </TabPanel>
            </TabView>
        </form>
    );
};

export default FormRegisterEmpresa;
