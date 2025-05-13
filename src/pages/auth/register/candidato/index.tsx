import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { motion, Variants } from "framer-motion";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import {
    FaAngleRight,
    FaArrowLeft,
    FaArrowRight,
    FaCheck,
    FaHome,
    FaIdCard,
    FaInfoCircle,
    FaSearch,
    FaUser,
} from "react-icons/fa";
import Alert from "@/components/Alert";
import {
    InputText,
    DropDown,
    InputTextArea,
    Password,
    Calendar,
} from "@/components/ui/CustomInput/";
import { BiImage, BiWorld } from "react-icons/bi";
import { FcOk } from "react-icons/fc";
import { routesNames } from "@/routes/routesName";
import { cn } from "@/helpers";
import { IPersona } from "@/types/persona/persona";
import { personSaadToPerson } from "@/helpers";
import { useAuth, useSearchEstudiante } from "@/hooks";
import { tiposDocumentos, sexos, paises, departamentos } from "@/data";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { BackButton, Spinner } from "@/components";
import { PersonaIcons } from "@/views/icons/persona.icons";
import { GeneralIcons } from "@/views/icons";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { IFormPersona } from "@/types";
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
import { useRef } from "react";

const beneficios = [
    {
        titulo: "Desarrolla tu Carrera con Oportunidades Únicas",
        descripcion:
            "Explora oportunidades laborales que impulsarán tu crecimiento profesional y te permitirán avanzar en tu carrera de manera significativa.",
    },
    {
        titulo: "Conecta con Empresas de Alto Calibre",
        descripcion:
            "Establece conexiones valiosas con empresas líderes en tu industria, proporcionándote acceso directo a entornos laborales de alta calidad.",
    },
    {
        titulo: "Personaliza tu Experiencia Laboral",
        descripcion:
            "Adapta tu búsqueda de empleo a tus preferencias y habilidades, recibiendo alertas personalizadas que te mantendrán al tanto de las oportunidades ideales para ti.",
    },
    {
        titulo: "Potencia tu Crecimiento Profesional",
        descripcion:
            "Aprovecha recursos exclusivos y consejos especializados diseñados para impulsar tu desarrollo profesional y construir una carrera exitosa.",
    },
    {
        titulo: "Encuentra un Empleo que te Apasione",
        descripcion:
            "Descubre oportunidades laborales que no solo coincidan con tus habilidades, sino que también te inspiren y motiven a alcanzar tus metas profesionales.",
    },
];

const variants: Variants = {
    open: { opacity: 1, y: 0, x: 0 },
    closed: { opacity: 0, y: "100%", display: "none" },
};

const variant2: Variants = {
    open: { opacity: 0 },
    closed: {
        opacity: 1,
        transition: {
            duration: 1,
        },
    },
};

type SearchForm = {
    ci: string;
};

export default function RegisterCandidato() {
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

    const { personaCiSearchMutation } = useSearchEstudiante();
    const { personaRegisterMutation, setLogin } = useAuth();
    const navigate = useNavigate();
    const [termsOpen, setTermsOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(true);

    const {
        register: registerSearch,
        formState: { errors: errorsSearch },
        handleSubmit: handleSubmitSearch,
    } = useForm<SearchForm>({
        mode: "onChange",
    });

    const onSubmitSearchUser = async (data: SearchForm) => {
        // Incluir lógica para closeDialog
        const response = await personaCiSearchMutation.mutateAsync(data.ci);

        if (response.id) {
            setIsOpen(false);
        }
    };

    const {
        handleSubmit,
        control,
        watch,
        trigger,
        reset,
        setError,
        setValue,
        formState,
    } = useForm<IFormPersona>({
        mode: "onChange",
        defaultValues: {
            licenciaMotocicleta: false,
            licenciaVehiculo: false,
        },
    });

    const onSubmit = async (data: IFormPersona) => {
        await personaRegisterMutation.mutateAsync(data);
        await setTermsOpen(false);
        setActiveIndex(3);
    };

    const onLogin = async () => {
        if (!personaRegisterMutation.data?.data)
            return navigate(routesNames.AUTH.LOGIN.href);

        await setLogin(personaRegisterMutation.data.data);
        window.location.reload();
    };

    const errorSearchUser = (personaCiSearchMutation.error as any)?.response
        ?.data;

    const formSearchUser = () => {
        return (
            <form
                className=" w-full max-w-2xl p-5"
                onSubmit={handleSubmitSearch(onSubmitSearchUser)}
            >
                <div className="mb-14 flex items-center justify-between">
                    <img
                        src={"/upds-trabaja/img/logo-light.png"}
                        alt="Logo"
                        height={100}
                        width={100}
                    />

                    <Link
                        to={routesNames.INDEX.href}
                        className="flex gap-1 items-center text-primary dark:text-white"
                    >
                        Volver al inicio
                        <FaHome />
                    </Link>
                </div>

                <p>
                    Para ser parte de nuestra comunidad de candidatos, necesitas
                    estar registrado en la UPDS. ¡Hazlo ahora y descubre
                    oportunidades unicas!
                </p>

                <div className="">
                    <InputText
                        {...registerSearch("ci", {
                            required: "El ci es requerido",
                            minLength: {
                                value: 6,
                                message:
                                    "El ci debe tener al menos 6 caracteres",
                            },
                        })}
                        error={errorsSearch?.ci?.message}
                        className="w-full"
                        floatLabel={false}
                        iconPos="rigth"
                        icon={<FaSearch />}
                        placeholder="Ingresa tu Documento de Identidad"
                    />
                </div>

                <div className="mt-10">
                    {personaCiSearchMutation.isError && (
                        <Alert>
                            <Alert.Icon variant="error" />
                            <Alert.Content className="text-sm font-normal flex justify-between items-center ">
                                {errorSearchUser?.msg ||
                                    "Hubo un error. Si persiste contacta con un administrador"}

                                {errorSearchUser.code ==
                                    "DUPLICATE_DOCUMENT" && (
                                    <Link to={routesNames.AUTH.LOGIN.href}>
                                        <Button
                                            type="button"
                                            size="small"
                                            label="Iniciar sesión aquí"
                                            outlined
                                        />
                                    </Link>
                                )}
                            </Alert.Content>
                        </Alert>
                    )}

                    <div className="flex justify-between">
                        <div></div>
                        <Button
                            className="w-fit flex gap-1 items-center dark:text-white"
                            text
                            loading={personaCiSearchMutation.isPending}
                        >
                            Buscar
                            <FaAngleRight size={15} />
                        </Button>
                    </div>
                </div>
            </form>
        );
    };

    const formDatosPersonales = () => {
        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-8 space-y-1 mt-10">
                    <div className="hidden"></div>

                    <div className="col-span-1 md:col-span-4 flex flex-col gap-8 ">
                        <Controller
                            name="nombre"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Nombre"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="nombre" />}
                                    withAsterisk
                                    disabled
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 md:col-span-4 flex flex-col gap-8">
                        <Controller
                            name="apellido"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Apellidos"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="apellido" />}
                                    disabled
                                />
                            )}
                        />
                    </div>

                    {/*     <div className="col-span-1 md:col-span-3 flex flex-col row-span-2 gap-8">
                        <Controller
                            name="nombre"
                            control={control}
                            rules={{ required: true }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    disabled
                                    value={field.value || ""}
                                    label="Nombre"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="nombre" />}
                                />
                            )}
                        />

                        <Controller
                            name="apellido"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    disabled
                                    label="Apellidos"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="apellido" />}
                                />
                            )}
                        />
                    </div> */}

                    <div className="md:col-span-2">
                        <Controller
                            name="tipoDocumento"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    options={tiposDocumentos}
                                    label="Tipo Documento"
                                    error={error?.message}
                                    disabled
                                    icon={
                                        <PersonaIcons campo="tipoDocumento" />
                                    }
                                    /*    icon={<BsCreditCard2Front />} */
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="nroDocumento"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Documento de identidad"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="nroDocumento" />}
                                    disabled
                                />
                            )}
                        />
                    </div>

                    <div className=" smm:col-span-2 md:col-span-1">
                        <Controller
                            name="fechaNacimiento"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <Calendar
                                    {...field}
                                    value={field.value}
                                    label="Fecha Nacimiento"
                                    error={error?.message}
                                    icon={
                                        <PersonaIcons campo="fechaNacimiento" />
                                    }
                                />
                            )}
                        />
                    </div>

                    <div className=" smm:col-span-2 md:col-span-1">
                        <Controller
                            name="sexo"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    options={sexos}
                                    label="Sexo"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="sexo" />}
                                />
                            )}
                        />
                    </div>

                    <div className="  smm:col-span-4 md:col-span-2">
                        <Controller
                            name="nacionalidad"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    inputRef={field.ref}
                                    options={paises}
                                    optionLabel="nacionalidad"
                                    optionValue="nacionalidad"
                                    filter
                                    filterPlaceholder="Buscar Nacionalidad..."
                                    filterClearIcon
                                    clearIcon
                                    virtualScrollerOptions={{ itemSize: 38 }}
                                    label="Nacionalidad"
                                    error={error?.message}
                                    icon={<PersonaIcons campo="nacionalidad" />}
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
                                "apellido",
                                "tipoDocumento",
                                "nroDocumento",
                                "fechaNacimiento",
                                "sexo",
                                "nacionalidad",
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1 mt-10">
                    <div className="hidden"></div>

                    <div className="smm:col-span-4 md:col-span-2">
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
                                    label="País Residencia"
                                    error={error?.message}
                                    icon={<GeneralIcons campo="pais" />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <div className="smm:col-span-2 md:col-span-1">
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

                    <div className="smm:col-span-2 md:col-span-1">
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
                                    icon={<GeneralIcons campo="ciudad" />}
                                    withAsterisk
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
                                    value={field.value || ""}
                                    label="Dirección"
                                    error={error?.message}
                                    rows={5}
                                    className="max-h-60"
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.telefonoCelular"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Celular"
                                    error={error?.message}
                                    icon={<GeneralIcons campo="celular" />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.telefonoFijo"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Teléfono"
                                    error={error?.message}
                                    icon={<GeneralIcons campo="telefono" />}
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
                                "perfil.descripcion",
                                "perfil.pais",
                                "perfil.ciudad",
                                "perfil.estadoRegion",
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 space-y-1 mt-10">
                    <div className="hidden"></div>
                    <div className="md:col-span-2">
                        <Controller
                            name="perfil.usuario.correo"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Correo Electrónico"
                                    error={error?.message}
                                    icon={<GeneralIcons campo="email" />}
                                    withAsterisk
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
                                    icon={<GeneralIcons campo="contrasenia" />}
                                    withAsterisk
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
                                    icon={<GeneralIcons campo="contrasenia" />}
                                    withAsterisk
                                />
                                /*      <Password
                      {...field}
                      promptLabel="Escribe una contraseña"
                      weakLabel="Muy simple"
                      mediumLabel="Algo complejo"
                      strongLabel="Muy segura"
                    /> */
                            )}
                        />
                    </div>

                    {/* <div className="col-span-full">
                        <Controller
                            //@ts-ignore
                            name="terminos"
                            control={control}
                            rules={{
                                required: "Acepta los términos y condiciones",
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
                    </div> */}
                    {/* Alert Dialog */}
                </div>

                {/* <div className="mt-5"></div> */}

                {/*   {empresaCreateMutation.isError && (
              <p className="text-red-400">
                {empresaCreateMutation.error.response?.data?.msg || "Error grave"}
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
                        //disabled={empresaCreateMutation.isPending}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    {/* <Button
                        disabled={personaRegisterMutation.isPending}
                        className="w-fit flex gap-1 items-center "
                    >
                        Finalizar <FaCheck />
                    </Button> */}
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
                                                const isValid = await trigger([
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
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>
                                                Terminos y Condiciones de Uso
                                            </AlertDialogTitle>
                                            <AlertDialogDescription>
                                                Para continuar con su registro,
                                                debe leer y aceptar los
                                                siguientes terminos y
                                                condiciones:
                                            </AlertDialogDescription>
                                            <div
                                                className="max-h-96 overflow-y-auto p-4 border rounded mb-4 space-y-4"
                                                onScroll={(e) => {
                                                    const target =
                                                        e.currentTarget;
                                                    if (
                                                        target.scrollTop +
                                                            target.clientHeight >=
                                                        target.scrollHeight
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
                                                    Resolución Ministerial N°
                                                    340/00 de fecha 15 de
                                                    septiembre de 2000, ofrece a
                                                    su comunidad el portal{" "}
                                                    <span className="font-bold">
                                                        UPDS-TRABAJA
                                                    </span>
                                                    , un espacio informativo
                                                    donde se difunden
                                                    oportunidades laborales y
                                                    profesionales dirigidas a
                                                    graduados de la universidad
                                                    y empresas legalmente
                                                    constituidas.
                                                </p>
                                                <p>
                                                    Es importante señalar que la
                                                    Universidad no participa en
                                                    los procesos de
                                                    reclutamiento, selección ni
                                                    contratación de personal.
                                                    Asimismo, no garantiza la
                                                    concreción de relaciones
                                                    laborales entre las empresas
                                                    oferentes y los postulantes.
                                                </p>
                                                <p>
                                                    <span className="font-bold">
                                                        UPDS-TRABAJA
                                                    </span>{" "}
                                                    tiene un carácter
                                                    estrictamente informativo y
                                                    funciona sin fines de lucro,
                                                    en el marco de nuestro
                                                    compromiso de apoyar el
                                                    crecimiento profesional de
                                                    nuestra comunidad.
                                                </p>

                                                <h4 className="font-semibold">
                                                    Términos y Condiciones de
                                                    Uso de la Bolsa de Trabajo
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
                                                            y asegurar que se
                                                            cumplan los
                                                            lineamientos
                                                            establecidos. Las{" "}
                                                            <span className="font-bold">
                                                                Empresas
                                                            </span>
                                                            , que cuenten con
                                                            una vacante laboral
                                                            y deseen difundirla,
                                                            deben ser aliadas de
                                                            la Universidad
                                                            Privada Domingo
                                                            Savio.
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <h5 className="font-bold">
                                                            Confidencialidad y
                                                            uso de datos
                                                        </h5>
                                                        <p>
                                                            Los datos de los
                                                            usuarios serán
                                                            tratados con
                                                            estricta
                                                            confidencialidad.
                                                            Sólo se compartirán
                                                            aquellos datos que
                                                            el usuario decida
                                                            hacer públicos al
                                                            momento de
                                                            registrarse y
                                                            aceptar estos
                                                            Términos de Uso. En
                                                            caso de que el
                                                            usuario divulgue
                                                            información personal
                                                            a terceros a través
                                                            de la plataforma, la
                                                            Universidad no se
                                                            hace responsable del
                                                            uso de dicha
                                                            información.
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <h5 className="font-bold">
                                                            Seguridad
                                                        </h5>
                                                        <p>
                                                            La plataforma de la
                                                            UPDS aplicará
                                                            mecanismos de
                                                            seguridad de la
                                                            información
                                                            ampliamente
                                                            aceptados en la
                                                            industria, tales
                                                            como firewalls,
                                                            autenticaciones de
                                                            acceso y
                                                            encriptación, con el
                                                            fin de evitar
                                                            accesos no
                                                            autorizados. El
                                                            usuario acepta que
                                                            UPDS recoja datos
                                                            necesarios para la
                                                            autenticación y el
                                                            control de
                                                            seguridad.
                                                        </p>
                                                    </li>
                                                </ol>

                                                <h5 className="font-bold">
                                                    4. Prohibiciones generales
                                                </h5>
                                                <ul className="list-disc list-inside pl-4">
                                                    <li>
                                                        No suplantar identidad
                                                        de usuarios.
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
                                                        falsa ni crear cuentas
                                                        para terceros.
                                                    </li>
                                                    <li>
                                                        No publicar contenido
                                                        ofensivo, violento o
                                                        discriminatorio.
                                                    </li>
                                                    <li>
                                                        No compartir material
                                                        publicitario no
                                                        autorizado.
                                                    </li>
                                                    <li>
                                                        No publicar anuncios o
                                                        mensajes con fines
                                                        ilícitos, engañosos o
                                                        contrarios a la ley.
                                                    </li>
                                                    <li>
                                                        No copiar ni lucrar con
                                                        los contenidos de la
                                                        plataforma ni apoyar
                                                        negocios que compitan
                                                        deslealmente.
                                                    </li>
                                                    <li>
                                                        No usar marcas o signos
                                                        distintivos de la{" "}
                                                        <span className="underline">
                                                            UPDS
                                                        </span>
                                                        .
                                                    </li>
                                                </ul>

                                                <h5 className="font-bold">
                                                    5. Exención de
                                                    responsabilidad y limitación
                                                    de garantía
                                                </h5>
                                                <p>
                                                    La UPDS ofrece este servicio
                                                    con la diligencia razonable
                                                    desde el punto de vista
                                                    académico e institucional;
                                                    no garantiza la veracidad,
                                                    vigencia ni verificación
                                                    individual de cada perfil
                                                    registrado. El uso del
                                                    sistema se realiza bajo la
                                                    responsabilidad de cada
                                                    usuario. La UPDS no
                                                    garantiza la obtención de
                                                    empleo a través de esta
                                                    plataforma y no será
                                                    responsable por daños
                                                    derivados del uso indebido
                                                    del sistema o de la
                                                    información contenida en el
                                                    mismo.
                                                </p>

                                                <h5 className="font-bold">
                                                    6. Baja del perfil y
                                                    deshabilitación de cuenta
                                                </h5>
                                                <p>
                                                    El usuario podrá cancelar su
                                                    cuenta en cualquier momento
                                                    a través de la opción
                                                    “Eliminar Cuenta”. La
                                                    Universidad podrá
                                                    inhabilitar un perfil de
                                                    usuario cuando se detecten
                                                    incumplimientos a estos
                                                    Términos de Uso. Durante
                                                    este tiempo, la información
                                                    no será visible ni accesible
                                                    para terceros.
                                                </p>

                                                <h5 className="font-bold">
                                                    7. Modificaciones y
                                                    actualizaciones
                                                </h5>
                                                <p>
                                                    Los servicios podrán ser
                                                    actualizados por la
                                                    universidad y sus usuarios
                                                    deberán revisar
                                                    periódicamente los términos.
                                                </p>

                                                <h5 className="font-bold">
                                                    8. Aceptación
                                                </h5>
                                                <p>
                                                    Al registrarse y utilizar la
                                                    presente plataforma, el
                                                    usuario declara haber leído,
                                                    comprendido y aceptado de
                                                    forma expresa y voluntaria
                                                    los términos y condiciones
                                                    de uso.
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
                                                onClick={handleSubmit(onSubmit)}
                                                className="flex items-center gap-2 bg-red-600 hover:bg-red-400"
                                                disabled={
                                                    personaRegisterMutation.isPending ||
                                                    Boolean(!field.value)
                                                }
                                            >
                                                {personaRegisterMutation.isPending ? (
                                                    <>
                                                        <Spinner />
                                                        <span>
                                                            Validando...
                                                        </span>
                                                    </>
                                                ) : (
                                                    <>
                                                        Finalizar <FaCheck />
                                                    </>
                                                )}
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </>
                        )}
                    />
                </div>
            </>
        );
    };

    const formRegistro = () => {
        return (
            <div className="min-h-screen grid grid-cols-1 sm:grid-cols-4 ">
                <div className=" hidden sm:block sm:col-span-1 bg-gradient-to-br from-primario-800 via-primario-600 to-primario-600 min-h-screen  items-center justify-center ">
                    <div className="flex justify-between items-center px-6 pb-10 pt-5">
                        <h1 className="text-xl text-white">UPDS TRABAJA</h1>
                        <BackButton
                            to={routesNames.INDEX.href}
                            className="text-white"
                        />
                    </div>

                    <div>
                        <Swiper
                            spaceBetween={50}
                            slidesPerView={1}
                            autoplay={{
                                delay: 6500,
                                disableOnInteraction: false,
                            }}
                            loop
                            pagination={{
                                dynamicBullets: true,
                            }}
                            modules={[Pagination, Autoplay]}
                            grabCursor
                        >
                            {beneficios.map((beneficio) => (
                                <SwiperSlide key={beneficio.titulo}>
                                    <div className="card-glass  p-10 w-[90%] mx-auto">
                                        <h2 className="text-lg mb-4 font-semibold text-white">
                                            {beneficio.titulo}
                                        </h2>
                                        <p
                                            className="text-white"
                                            style={{
                                                textWrap: "balance",
                                            }}
                                        >
                                            {beneficio.descripcion}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>

                <div className="bg-white dark:bg-primary-dark p-4 sm:px-10   col-span-3 sm:col-span-3 grid sm:place-items-center">
                    <div className="bg-white dark:bg-primary-dark px-2 py-10  w-full mx-auto max-w-4xl">
                        <ol className="flex items-center w-full text-sm font-medium text-center text-gray-500 dark:text-gray-400 sm:text-base ">
                            <li
                                className={cn([
                                    `cursor-pointer flex md:w-full items-center  sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`,
                                    {
                                        "text-blue-600 dark:text-blue-500": [
                                            0, 3,
                                        ].includes(activeIndex),
                                    },
                                ])}
                            >
                                <span className="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                                    <FaIdCard className="mr-2" />
                                    Datos
                                    <span className="hidden sm:inline-flex sm:ms-2">
                                        Personales
                                    </span>
                                </span>
                            </li>

                            <li
                                className={cn([
                                    `cursor-pointer flex md:w-full items-center  sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`,
                                    {
                                        "text-blue-600 dark:text-blue-500": [
                                            1, 3,
                                        ].includes(activeIndex),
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
                                className={cn([
                                    `cursor-pointer `,
                                    {
                                        "text-blue-600 dark:text-blue-500": [
                                            2, 3,
                                        ].includes(activeIndex),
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
                                <h3>Datos Personales</h3>

                                {formDatosPersonales()}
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
                                <h3>Información General</h3>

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
                                <h3>Cuenta</h3>

                                {formCuenta()}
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
                                <FcOk size={60} />

                                <p className="font-semibold text-3xl !mt-5">
                                    Registrado con éxito
                                </p>

                                <p className="text-lg ">
                                    Tu registro se ha completado con éxito.
                                    Explora las ofertas de trabajo y haz que tu
                                    búsqueda de empleo sea un paso más fácil y
                                    emocionante.
                                </p>

                                <Button
                                    type="button"
                                    onClick={onLogin}
                                    size="large"
                                    className="font-semibold mt-8"
                                    label="Iniciar sesión"
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        );
    };

    useEffect(() => {
        if (personaCiSearchMutation?.data) {
            console.log(personSaadToPerson(personaCiSearchMutation.data));
            reset(personSaadToPerson(personaCiSearchMutation.data));
        }
    }, [personaCiSearchMutation?.data]);

    useEffect(() => {
        if (personaRegisterMutation.error) {
            if (
                personaRegisterMutation.error.response?.data?.field == "correo"
            ) {
                setError("perfil.usuario.correo", {
                    type: "custom",
                    message: personaRegisterMutation.error.response?.data?.msg,
                });
            }
            if (
                personaRegisterMutation.error.response?.data?.field ==
                "nroDocumento"
            ) {
                setActiveIndex(0);
                setError("nroDocumento", {
                    type: "custom",
                    message: personaRegisterMutation.error.response?.data?.msg,
                });
            }
        }
    }, [personaRegisterMutation.isError]);

    return (
        <div>
            <motion.div
                animate={isOpen ? "open" : "closed"}
                variants={variant2}
                className="min-h-screen md:flex "
            >
                {formRegistro()}
            </motion.div>

            <motion.div
                animate={isOpen ? "open" : "closed"}
                variants={variants}
                className="grid place-items-center min-h-screen bg-white dark:bg-primary-dark absolute top-0 bottom-0 left-0 right-0 z-50"
                transition={{
                    duration: 0.5,
                }}
            >
                {formSearchUser()}
            </motion.div>
        </div>
    );
}

/* import InputText from "../../../components/InputText";

const Register = () => {
  return (
    <div className="grid place-items-center min-h-screen bg-white">
      <div className=" w-full max-w-2xl p-fluid p-5">
        <h1>Registrarse</h1>

        <InputText label="CI" />
      </div>
    </div>
  );
};
export default Register; */
