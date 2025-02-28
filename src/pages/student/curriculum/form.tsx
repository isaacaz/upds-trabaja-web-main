import { Button } from "primereact/button";
import { TabPanel, TabView } from "primereact/tabview";
import { Fragment, useEffect, useRef, useState } from "react";
import {
    AutoComplete,
    Calendar,
    DropDown,
    MultiSelect,
    InputTextArea,
    InputText,
    InputNumber,
} from "@/components/ui/CustomInput";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { InputSwitch } from "primereact/inputswitch";
import { IFormCurriculum } from "../../../types/curriculum/curriculum";
import {
    FaAngleDown,
    FaAngleRight,
    FaAngleUp,
    FaArrowLeft,
    FaArrowRight,
    FaBuilding,
    FaCheck,
    FaCity,
    FaGlobe,
    FaPlus,
    FaRegBuilding,
    FaTimes,
    FaUsers,
} from "react-icons/fa";
import toast from "react-hot-toast";
import { cn } from "@/helpers";
import { MagicMotion } from "react-magic-motion";
import { IHabilidad } from "../../../types/curriculum/habilidad";
import CardDetailUser from "../../../components/user/CardDetailUser";
import { Dialog } from "primereact/dialog";
import FormInfoUser from "../../../components/user/FormInfoUser";
import { privacidades } from "../../../data/privacidades";
import { useCurriculums } from "../../../hooks/useCurriculums";
import { paises } from "../../../data/paises";
import { departamentos } from "../../../data/departamentos";
import { IIdioma } from "../../../types/curriculum/idioma";
import { IFormacion } from "../../../types/curriculum/formacion";
import { Slider } from "primereact/slider";
import { Tooltip } from "primereact/tooltip";
import { useCarreras } from "../../../hooks/useCarreras";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../components/BackButton";
import { initialExperienciaLaboral } from "../../../data/experienciaLaboral/initialData";
import { ExperienciaLaboralIcons } from "../../../views/icons/experiencia-laboral.icons";
import { Dropdown } from "primereact/dropdown";
import { contratos } from "@/data";
import { useCategorias, useConvocatorias } from "@/hooks";

const initialHabilidad: IHabilidad = {
    nombre: "",
    aniosExperiencia: 0,
};

const initialIdioma: Partial<IIdioma> = {
    nombre: "",
    habla: 1,
    escritura: 1,
    lectura: 1,
};

const initialFormacion: Partial<IFormacion> = {
    institucion: "",
    carreraCursoSeminario: "",
    nivel: "",
    pais: "Bolivia",
    estadoRegion: "",
    ciudad: "",
    fechaInicio: undefined,
    fechaFin: undefined,
    estudiandoActualmente: false,
};

const niveles = {
    1: "Basico",
    2: "Medio",
    3: "Avanzado",
};

const FormCurriculum = () => {
    const { id } = useParams<{ id: string }>();

    const [activeIndex, setActiveIndex] = useState<number>(0);

    const dropdownCarrerasRef = useRef<Dropdown>(null);

    const {
        curriculumCreateMutation,
        curriculumUpdateMutation,
        curriculumQuery,
    } = useCurriculums({
        id: Number(id),
        params: {
            include: "ExperienciasLaborales,Formaciones,Idiomas,Habilidades",
        },
    });

    const { categoriasQuery } = useCategorias({
        params: {},
        query: ["categoriasQuery"],
    });

    const categories = categoriasQuery.data;

    const isEdit = !!id || !!curriculumQuery.data?.id;

    const [
        activeAccordionExperienciaLaboral,
        setActiveAccordionExperienciaLaboral,
    ] = useState<number | number[]>(-1);

    const [activeAccordionIdioma, setActiveAccordionIdioma] = useState<
        number | number[]
    >(-1);

    const [activeAccordionHabilidad, setActiveAccordionHabilidad] = useState<
        number | number[]
    >(-1);

    const [activeAccordionFormacion, setActiveAccordionFormacion] = useState<
        number | number[]
    >(-1);

    const { carrerasQuery } = useCarreras({ query: ["carrerasQuery"] });

    const { watch, control, handleSubmit, trigger, setValue, reset } =
        useForm<IFormCurriculum>({
            mode: "onChange",
        });

    const {
        fields: fieldsExperiencia,
        append: appendExperiencia,
        remove: removeExperiencia,
    } = useFieldArray({
        control,
        name: "experienciasLaborales",
    });

    const {
        fields: fieldsHabilidades,
        append: appendHabilidades,
        remove: removeHabilidades,
    } = useFieldArray({
        control,
        name: "habilidades",
    });

    const {
        fields: fieldsIdiomas,
        append: appendIdiomas,
        remove: removeIdiomas,
    } = useFieldArray({
        control,
        name: "idiomas",
    });

    const {
        fields: fieldsFormaciones,
        append: appendFormaciones,
        remove: removeFormaciones,
    } = useFieldArray({
        control,
        name: "formaciones",
    });

    const navigate = useNavigate();

    const onSubmit = async (data: IFormCurriculum) => {
        console.log("Conenido del formulario: ", data);

        if (isEdit) {
            console.log("Manejando actualizacion");
            await curriculumUpdateMutation.mutateAsync(data);
        } else {
            console.log("Manejando creacion");
            await curriculumCreateMutation.mutateAsync(data);
        }

        const redirectUrl = new URLSearchParams(document.location.search).get(
            "redirectTo"
        );

        if (redirectUrl) {
            return navigate(redirectUrl);
        }

        navigate("/home/curriculum");
    };

    const validateValuesFormExperiencia = async () => {
        const promiseValidation = fieldsExperiencia.map(async (item, index) => {
            const fieldValidation: any = Object.keys(
                initialExperienciaLaboral
            ).map((field) => `experienciasLaborales.${index}.${field}`);
            return await trigger(fieldValidation);
        });

        const result = await Promise.all(promiseValidation);
        result.some((x, index) => {
            if (!x) {
                setActiveAccordionExperienciaLaboral(index);
            }

            return !x;
        });
        return !result.includes(false);
    };

    const validateValuesFormHabilidad = async () => {
        const promiseValidation = fieldsHabilidades.map(async (item, index) => {
            const fieldValidation: any = Object.keys(initialHabilidad).map(
                (field) => `habilidades.${index}.${field}`
            );
            return await trigger(fieldValidation);
        });

        const result = await Promise.all(promiseValidation);
        result.some((x, index) => {
            if (!x) {
                setActiveAccordionHabilidad(index);
            }

            return !x;
        });
        return !result.includes(false);
    };

    const validateValuesFormIdioma = async () => {
        const promiseValidation = fieldsIdiomas.map(async (item, index) => {
            const fieldValidation: any = Object.keys(initialIdioma).map(
                (field) => `idiomas.${index}.${field}`
            );
            return await trigger(fieldValidation);
        });

        const result = await Promise.all(promiseValidation);
        result.some((x, index) => {
            if (!x) {
                setActiveAccordionIdioma(index);
            }

            return !x;
        });
        return !result.includes(false);
    };

    const validateValuesFormFormacion = async () => {
        const promiseValidation = fieldsFormaciones.map(async (item, index) => {
            const fieldValidation: any = Object.keys(initialFormacion).map(
                (field) => `formaciones.${index}.${field}`
            );
            return await trigger(fieldValidation);
        });

        const result = await Promise.all(promiseValidation);
        result.some((x, index) => {
            if (!x) {
                setActiveAccordionFormacion(index);
            }

            return !x;
        });
        return !result.includes(false);
    };

    const handleNewExperiencia = async () => {
        const isValid = await validateValuesFormExperiencia();
        if (isValid) {
            setActiveAccordionExperienciaLaboral(fieldsExperiencia.length);
            appendExperiencia(initialExperienciaLaboral);
        } else {
            toast.error("Por favor verifica que todos los campos sean validos");
        }
    };

    const handleNewFormacion = async () => {
        const isValid = await validateValuesFormIdioma();
        if (isValid) {
            setActiveAccordionFormacion(fieldsFormaciones.length);
            appendFormaciones(initialFormacion as IFormacion);
        } else {
            toast.error("Por favor verifica que todos los campos sean validos");
        }
    };

    const handleNewIdioma = async () => {
        const isValid = await validateValuesFormIdioma();
        if (isValid) {
            setActiveAccordionIdioma(fieldsIdiomas.length);
            appendIdiomas(initialIdioma as IIdioma);
        } else {
            toast.error("Por favor verifica que todos los campos sean validos");
        }
    };

    const handleNewHabilidad = async () => {
        const isValid = await validateValuesFormHabilidad();
        if (isValid) {
            setActiveAccordionHabilidad(fieldsHabilidades.length);
            appendHabilidades(initialHabilidad);
        } else {
            toast.error("Por favor verifica que todos los campos sean validos");
        }
    };

    const [modalEditDatosPersonales, setModalEditDatosPersonales] =
        useState(false);

    const toggleModal = () =>
        setModalEditDatosPersonales(!modalEditDatosPersonales);

    const formDatosPersonales = () => {
        return (
            <div className="p-fluid mt-5">
                <CardDetailUser onEdit={toggleModal} />

                <div className="flex justify-between mt-5">
                    {/*    <Button label="Siguiente" className="w-fit" /> */}
                    <div />
                    <Button
                        type="button"
                        className="w-fit flex gap-1 items-center"
                        text
                        onClick={() => {
                            setActiveIndex((index) => index + 1);
                        }}
                    >
                        Siguiente <FaArrowRight />
                    </Button>
                </div>
            </div>
        );
    };

    const formExperienciaLaboral = () => {
        return (
            <div className="p-fluid mt-5">
                <p className="lg:text-xl">
                    Detalla tu historia laboral, destacando los hitos
                    importantes en tus roles anteriores y actuales. Brinda
                    información sobre tus responsabilidades y proyectos
                    significativos.
                </p>

                <div className="mt-10">
                    <div className="flex flex-col gap-2">
                        {fieldsExperiencia.map((item, index) => (
                            <div
                                className={cn([
                                    "overflow-hidden",
                                    {
                                        "h-16":
                                            index !==
                                            activeAccordionExperienciaLaboral,
                                        "h-full":
                                            index ===
                                            activeAccordionExperienciaLaboral,
                                    },
                                ])}
                                key={item.id}
                            >
                                <div
                                    className=" bg-primary p-5 cursor-pointer text-white flex items-center  justify-between rounded-lg rounded-b-none"
                                    onClick={() => {
                                        if (
                                            index ===
                                            activeAccordionExperienciaLaboral
                                        ) {
                                            setActiveAccordionExperienciaLaboral(
                                                -1
                                            );
                                            return;
                                        }
                                        setActiveAccordionExperienciaLaboral(
                                            index
                                        );
                                    }}
                                >
                                    <Fragment key={"exclude"}>
                                        <div className="flex gap-3">
                                            {index ===
                                            activeAccordionExperienciaLaboral ? (
                                                <FaAngleUp size={20} />
                                            ) : (
                                                <FaAngleDown size={20} />
                                            )}

                                            {watch(
                                                `experienciasLaborales.${index}.empresa`
                                            ).toUpperCase() || "Empresa"}
                                        </div>

                                        <Button
                                            type="button"
                                            className="p-0 text-white"
                                            text
                                            icon={<FaTimes size={20} />}
                                            onClick={() =>
                                                removeExperiencia(index)
                                            }
                                        />
                                    </Fragment>
                                </div>

                                <div
                                    className={cn([
                                        "p-fluid card !rounded-t-none !pt-8",
                                        {
                                            visible:
                                                index ===
                                                activeAccordionExperienciaLaboral,
                                        },
                                    ])}
                                >
                                    <div
                                        key={"exclude"}
                                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1"
                                    >
                                        <div className="hidden"></div>
                                        <div className="lg:col-span-2">
                                            <Controller
                                                name={`experienciasLaborales.${index}.empresa`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Empresa"
                                                        icon={<FaBuilding />}
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="lg:col-span-2">
                                            <Controller
                                                name={`experienciasLaborales.${index}.cargo`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Cargo"
                                                        error={error?.message}
                                                        icon={
                                                            <ExperienciaLaboralIcons
                                                                campo={"cargo"}
                                                            />
                                                        }
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="col-span-1 lg:col-span-2">
                                            <Controller
                                                name={`experienciasLaborales.${index}.nombreContactoEmpresa`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Nombre del contacto en la empresa"
                                                        placeholder="Ej: Telefono, Email, Redes Sociales"
                                                        error={error?.message}
                                                        icon={
                                                            <ExperienciaLaboralIcons
                                                                campo={
                                                                    "nombreContactoEmpresa"
                                                                }
                                                            />
                                                        }
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="col-span-1 lg:col-span-2">
                                            <Controller
                                                name={`experienciasLaborales.${index}.contactoEmpresa`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Número de contacto en la empresa"
                                                        placeholder="Ej: Telefono, Email, Redes Sociales"
                                                        error={error?.message}
                                                        icon={
                                                            <ExperienciaLaboralIcons
                                                                campo={
                                                                    "contactoEmpresa"
                                                                }
                                                            />
                                                        }
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="lg:col-span-2">
                                            <Controller
                                                name={`experienciasLaborales.${index}.industria`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <DropDown
                                                        {...field}
                                                        inputRef={field.ref}
                                                        options={categories}
                                                        optionLabel="nombre"
                                                        optionValue="nombre"
                                                        filter
                                                        filterPlaceholder="Buscar Industria..."
                                                        filterClearIcon
                                                        clearIcon
                                                        virtualScrollerOptions={{
                                                            itemSize: 38,
                                                        }}
                                                        label="Industria"
                                                        error={error?.message}
                                                        icon={<FaRegBuilding />}
                                                        withAsterisk
                                                        placeholder="Seleccionar Industria"
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="lg:col-span-2">
                                            <Controller
                                                name={`experienciasLaborales.${index}.nroPersonasAlCargo`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                // defaultValue={0}
                                                defaultValue={
                                                    item.nroPersonasAlCargo ?? 0
                                                }
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputNumber
                                                        {...field}
                                                        value={field.value}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                e.value
                                                            )
                                                        }
                                                        // defaultValue={
                                                        //     // field.value
                                                        //     0
                                                        // }
                                                        icon={<FaUsers />}
                                                        label="Personas al Cargo"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="col-span-1 lg:col-span-2 ">
                                            <Controller
                                                name={`experienciasLaborales.${index}.pais`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                defaultValue="Bolivia"
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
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
                                                        virtualScrollerOptions={{
                                                            itemSize: 38,
                                                        }}
                                                        label="País"
                                                        error={error?.message}
                                                        icon={<FaGlobe />}
                                                        withAsterisk
                                                        placeholder="Seleccionar País"
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="col-span-1">
                                            <Controller
                                                name={`experienciasLaborales.${index}.estadoRegion`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <>
                                                        {watch(
                                                            `experienciasLaborales.${index}.pais`
                                                        ) === "Bolivia" ? (
                                                            <DropDown
                                                                {...field}
                                                                filter
                                                                filterPlaceholder="Buscar Departamento..."
                                                                filterClearIcon
                                                                options={
                                                                    departamentos
                                                                }
                                                                value={
                                                                    field.value ||
                                                                    ""
                                                                }
                                                                label="Departamento"
                                                                error={
                                                                    error?.message
                                                                }
                                                                icon={
                                                                    <FaBuilding />
                                                                }
                                                                withAsterisk
                                                            />
                                                        ) : (
                                                            <InputText
                                                                {...field}
                                                                value={
                                                                    field.value ??
                                                                    ""
                                                                }
                                                                label="Departamento"
                                                                error={
                                                                    error?.message
                                                                }
                                                                icon={
                                                                    <FaBuilding />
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
                                                name={`experienciasLaborales.${index}.ciudad`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Ciudad"
                                                        error={error?.message}
                                                        withAsterisk
                                                        icon={<FaCity />}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="md:col-span-2 lg:col-span-4">
                                            <Controller
                                                name={`experienciasLaborales.${index}.descripcion`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputTextArea
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        rows={5}
                                                        className="max-h-[20rem]"
                                                        autoResize
                                                        label="Descripción"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="">
                                            <Controller
                                                name={`experienciasLaborales.${index}.fechaInicio`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <Calendar
                                                        {...field}
                                                        value={field.value}
                                                        label="Fecha Inicio"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="">
                                            <Controller
                                                name={`experienciasLaborales.${index}.fechaFin`}
                                                control={control}
                                                rules={{
                                                    required: watch(
                                                        `experienciasLaborales.${index}.trabajoActual`
                                                    )
                                                        ? false
                                                        : "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <Calendar
                                                        {...field}
                                                        disabled={watch(
                                                            `experienciasLaborales.${index}.trabajoActual`
                                                        )}
                                                        value={field.value}
                                                        label="Fecha Fin"
                                                        error={error?.message}
                                                        onChange={(e) => {
                                                            if (
                                                                e.value &&
                                                                e.value <
                                                                    new Date()
                                                            ) {
                                                                setValue(
                                                                    `experienciasLaborales.${index}.trabajoActual`,
                                                                    false
                                                                );
                                                            }

                                                            field.onChange(
                                                                e.value
                                                            );
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="col-span-1 md:col-span-2 lg:col-span-2">
                                            <Controller
                                                name={`experienciasLaborales.${index}.trabajoActual`}
                                                control={control}
                                                defaultValue={true}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <div className="flex flex-row  gap-5 mt-2 items-center">
                                                        <label
                                                            htmlFor=""
                                                            className="!m-0"
                                                        >
                                                            Trabajando
                                                            actualmente
                                                        </label>
                                                        {/* @ts-ignore */}
                                                        <InputSwitch
                                                            {...field}
                                                            onChange={(e) => {
                                                                if (e.value) {
                                                                    setValue(
                                                                        `experienciasLaborales.${index}.fechaFin`,
                                                                        null
                                                                    );
                                                                }

                                                                return field.onChange(
                                                                    e.value
                                                                );
                                                            }}
                                                            checked={
                                                                field.value
                                                            }
                                                        />
                                                    </div>
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div
                        className={cn([
                            "grid place-content-center",
                            {
                                "mt-10": fieldsExperiencia.length > 0,
                            },
                        ])}
                    >
                        <Button
                            key="exclude"
                            className=" "
                            raised
                            rounded
                            icon={<FaPlus size={20} />}
                            type="button"
                            //label="Agregar"
                            onClick={handleNewExperiencia}
                        />
                    </div>
                </div>

                <div className="flex justify-between mt-5" key={"exclude"}>
                    <Button
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={() => setActiveIndex((index) => index - 1)}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        type="button"
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={async () => {
                            if (
                                (await validateValuesFormExperiencia()) &&
                                (await validateValuesFormHabilidad())
                            ) {
                                setActiveIndex(
                                    (activeIndex) => activeIndex + 1
                                );
                            }
                        }}
                    >
                        Siguiente <FaArrowRight />
                    </Button>
                </div>
            </div>
        );
    };

    const formHabilidades = () => {
        return (
            <div className="p-fluid mt-5">
                <p className="lg:text-xl">
                    Enumera tus fortalezas y habilidades, tanto técnicas como
                    personales, que aportan valor a tu desempeño profesional.
                    Destaca aquellas competencias que te hacen destacar en tu
                    campo.
                </p>

                <div className="mt-10">
                    <div className="flex flex-col gap-2 ">
                        {fieldsHabilidades.map((item, index) => (
                            <div
                                className={cn([
                                    "overflow-hidden ",
                                    {
                                        "h-16":
                                            index !== activeAccordionHabilidad,
                                        "h-full":
                                            index === activeAccordionHabilidad,
                                    },
                                ])}
                                key={item.id}
                            >
                                <div
                                    className=" bg-primary dark:bg-primary-dark p-5 border border-[#1d5a93] text-white flex items-center  justify-between "
                                    onClick={() => {
                                        if (
                                            index === activeAccordionHabilidad
                                        ) {
                                            setActiveAccordionHabilidad(-1);
                                            return;
                                        }
                                        setActiveAccordionHabilidad(index);
                                    }}
                                >
                                    <Fragment key={"exclude"}>
                                        <div className="flex gap-3">
                                            {index ===
                                            activeAccordionHabilidad ? (
                                                <FaAngleDown size={20} />
                                            ) : (
                                                <FaAngleRight size={20} />
                                            )}

                                            {watch(
                                                `habilidades.${index}.nombre`
                                            ).toUpperCase() || "HABILIDAD"}
                                        </div>

                                        <Button
                                            type="button"
                                            className="!p-0 text-white"
                                            text
                                            icon={<FaTimes size={20} />}
                                            onClick={() =>
                                                removeHabilidades(index)
                                            }
                                        />
                                    </Fragment>
                                </div>

                                <div
                                    className={cn([
                                        "p-fluid card !rounded-t-none",
                                        {
                                            visible:
                                                index ===
                                                activeAccordionExperienciaLaboral,
                                        },
                                    ])}
                                >
                                    <div
                                        key={"exclude"}
                                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1 mt-5"
                                    >
                                        <div className="hidden"></div>
                                        <div className="lg:col-span-2">
                                            <Controller
                                                name={`habilidades.${index}.nombre`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Nombre"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="lg:col-span-2">
                                            <Controller
                                                name={`habilidades.${index}.aniosExperiencia`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputNumber
                                                        {...field}
                                                        value={field.value}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                e.value
                                                            )
                                                        }
                                                        suffix=" Años"
                                                        min={0}
                                                        max={60}
                                                        label="Años de Experiencia"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid place-content-center mt-4">
                        <Button
                            key="exclude"
                            className=" "
                            raised
                            rounded
                            icon={<FaPlus size={20} />}
                            type="button"
                            //label="Agregar"
                            onClick={handleNewHabilidad}
                        />
                    </div>
                </div>

                <div className="flex justify-between mt-5" key={"exclude"}>
                    <Button
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={() => setActiveIndex((index) => index - 1)}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        type="button"
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={async () => {
                            if (
                                (await validateValuesFormExperiencia()) &&
                                (await validateValuesFormHabilidad())
                            ) {
                                setActiveIndex(
                                    (activeIndex) => activeIndex + 1
                                );
                            }
                        }}
                    >
                        Siguiente <FaArrowRight />
                    </Button>
                </div>
            </div>
        );
    };

    const formIdiomas = () => {
        return (
            <div className="p-fluid mt-5">
                <p className="lg:text-xl">
                    Indica los idiomas que conoces y especifica tu nivel de
                    competencia en cada uno. Esto proporcionará información
                    sobre tu experiencia práctica o cualquier contexto
                    específico donde hayas utilizado esos idiomas.
                </p>

                <div>
                    <div className="flex flex-col gap-2">
                        {fieldsIdiomas.map((item, index) => (
                            <div
                                className={cn([
                                    "overflow-hidden",
                                    {
                                        "h-16": index !== activeAccordionIdioma,
                                        "h-full":
                                            index === activeAccordionIdioma,
                                    },
                                ])}
                                key={item.id}
                            >
                                <div
                                    className=" bg-primary p-5 text-white flex items-center  justify-between rounded-lg rounded-b-none"
                                    onClick={() => {
                                        if (index === activeAccordionIdioma) {
                                            setActiveAccordionIdioma(-1);
                                            return;
                                        }
                                        setActiveAccordionIdioma(index);
                                    }}
                                >
                                    <Fragment key={"exclude"}>
                                        <div className="flex gap-3">
                                            {index === activeAccordionIdioma ? (
                                                <FaAngleUp size={20} />
                                            ) : (
                                                <FaAngleDown size={20} />
                                            )}

                                            {watch(
                                                `idiomas.${index}.nombre`
                                            ).toUpperCase() || "Idioma"}
                                        </div>

                                        <Button
                                            type="button"
                                            className="p-0 text-white"
                                            text
                                            icon={<FaTimes size={20} />}
                                            onClick={() => removeIdiomas(index)}
                                        />
                                    </Fragment>
                                </div>

                                <div
                                    className={cn([
                                        "p-fluid card !rounded-t-none ",
                                        {
                                            visible:
                                                index === activeAccordionIdioma,
                                        },
                                    ])}
                                >
                                    <div
                                        key={"exclude"}
                                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-x-20 space-y-1 mt-5"
                                    >
                                        <div className="hidden"></div>
                                        <div className="lg:col-span-4">
                                            <Controller
                                                name={`idiomas.${index}.nombre`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Nombre"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="">
                                            <Controller
                                                name={`idiomas.${index}.habla`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <>
                                                        {/* <InputText
                                                            {...field}
                                                            value={
                                                                field.value ||
                                                                ""
                                                            }
                                                            label="Nivel"
                                                            error={
                                                                error?.message
                                                            }
                                                        /> */}
                                                        <Tooltip
                                                            target={`.slider-nivel-${index}>.p-slider-handle`}
                                                            content={
                                                                niveles[
                                                                    field.value
                                                                ]
                                                            }
                                                            position="top"
                                                            event="both"
                                                            pt={{
                                                                root: {
                                                                    className:
                                                                        "!block !visible !opacity-100",
                                                                },
                                                            }}
                                                        />

                                                        <label
                                                            htmlFor=""
                                                            className="mb-2"
                                                        >
                                                            Nivel Oral
                                                        </label>

                                                        <Slider
                                                            className={`slider-nivel-${index} mt-2`}
                                                            value={field.value}
                                                            onChange={(e) =>
                                                                field.onChange(
                                                                    e.value
                                                                )
                                                            }
                                                            step={1}
                                                            min={1}
                                                            max={3}
                                                            defaultValue={1}
                                                            onMouseDown={() =>
                                                                (document.body.style.userSelect =
                                                                    "none")
                                                            }
                                                            onMouseUp={() =>
                                                                (document.body.style.userSelect =
                                                                    "auto")
                                                            }
                                                            onTouchStart={() =>
                                                                (document.body.style.userSelect =
                                                                    "none")
                                                            }
                                                            onTouchEnd={() =>
                                                                (document.body.style.userSelect =
                                                                    "auto")
                                                            }
                                                        />
                                                    </>
                                                )}
                                            />

                                            {/* <Controller
                                                name={`idiomas.${index}.habla`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <>
                                                        <Tooltip
                                                            target={`.slider-nivel-${index}>.p-slider-handle`}
                                                            content={
                                                                niveles[
                                                                    hablaValue
                                                                ]
                                                            }
                                                            position="top"
                                                            event="both"
                                                            pt={{
                                                                root: {
                                                                    className:
                                                                        "!block !visible !opacity-100",
                                                                },
                                                            }}
                                                        />
                                                        <label
                                                            htmlFor=""
                                                            className="mb-2"
                                                        >
                                                            Nivel Oral
                                                        </label>
                                                        <Slider
                                                            className={`slider-nivel-${index} mt-2`}
                                                            defaultValue={1}
                                                            min={1}
                                                            max={3}
                                                            step={1}
                                                            value={hablaValue}
                                                            onChange={(e) => {
                                                                setHablaValue(
                                                                    e.value
                                                                );
                                                                field.onChange(
                                                                    e.value
                                                                );
                                                            }}
                                                        />
                                                    </>
                                                )}
                                            />*/}
                                        </div>

                                        <div className="">
                                            <Controller
                                                name={`idiomas.${index}.lectura`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <>
                                                        {/* <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Lectura"
                                                        error={error?.message}
                                                    /> */}

                                                        <Tooltip
                                                            target={`.slider-lectura-${index}>.p-slider-handle`}
                                                            content={
                                                                niveles[
                                                                    field.value
                                                                ]
                                                            }
                                                            position="top"
                                                            event="both"
                                                        />

                                                        <label
                                                            htmlFor=""
                                                            className="mb-2"
                                                        >
                                                            Nivel Lectura
                                                        </label>

                                                        <Slider
                                                            className={`slider-lectura-${index} mt-2`}
                                                            value={field.value}
                                                            onChange={(e) =>
                                                                field.onChange(
                                                                    e.value
                                                                )
                                                            }
                                                            step={1}
                                                            min={1}
                                                            max={3}
                                                            defaultValue={1}
                                                            onMouseDown={() =>
                                                                (document.body.style.userSelect =
                                                                    "none")
                                                            }
                                                            onMouseUp={() =>
                                                                (document.body.style.userSelect =
                                                                    "auto")
                                                            }
                                                            onTouchStart={() =>
                                                                (document.body.style.userSelect =
                                                                    "none")
                                                            }
                                                            onTouchEnd={() =>
                                                                (document.body.style.userSelect =
                                                                    "auto")
                                                            }
                                                        />
                                                    </>
                                                )}
                                            />
                                        </div>

                                        <div className="">
                                            <Controller
                                                name={`idiomas.${index}.escritura`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <>
                                                        {/* <InputText
                                                    {...field}
                                                    value={
                                                        field.value || ""
                                                    }
                                                    label="Lectura"
                                                    error={error?.message}
                                                /> */}

                                                        <Tooltip
                                                            target={`.slider-escritura-${index}>.p-slider-handle`}
                                                            content={
                                                                niveles[
                                                                    field.value
                                                                ]
                                                            }
                                                            position="top"
                                                            event="both"
                                                        />

                                                        <label
                                                            htmlFor=""
                                                            className="mb-2"
                                                        >
                                                            Nivel Escritura
                                                        </label>

                                                        <Slider
                                                            className={`slider-escritura-${index} mt-2`}
                                                            value={field.value}
                                                            onChange={(e) =>
                                                                field.onChange(
                                                                    e.value
                                                                )
                                                            }
                                                            step={1}
                                                            min={1}
                                                            max={3}
                                                            defaultValue={1}
                                                            onMouseDown={() =>
                                                                (document.body.style.userSelect =
                                                                    "none")
                                                            }
                                                            onMouseUp={() =>
                                                                (document.body.style.userSelect =
                                                                    "auto")
                                                            }
                                                            onTouchStart={() =>
                                                                (document.body.style.userSelect =
                                                                    "none")
                                                            }
                                                            onTouchEnd={() =>
                                                                (document.body.style.userSelect =
                                                                    "auto")
                                                            }
                                                        />
                                                    </>
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid place-content-center mt-4">
                        <Button
                            key="exclude"
                            className=" "
                            raised
                            rounded
                            icon={<FaPlus size={20} />}
                            type="button"
                            //label="Agregar"
                            onClick={handleNewIdioma}
                        />
                    </div>
                </div>

                <div className="flex justify-between mt-5" key={"exclude"}>
                    <Button
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={() => setActiveIndex((index) => index - 1)}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        type="button"
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={async () => {
                            if (await validateValuesFormIdioma()) {
                                setActiveIndex(
                                    (activeIndex) => activeIndex + 1
                                );
                            }
                        }}
                    >
                        Siguiente <FaArrowRight />
                    </Button>
                </div>
            </div>
        );
    };

    const formFormacion = () => {
        return (
            <div className="p-fluid mt-5">
                <p className="lg:text-xl">
                    Detalla tu historial académico y educativo, incluyendo
                    instituciones, títulos obtenidos, cursos, seminarios, etc.
                </p>

                <div className="mt-10">
                    <div className="flex flex-col gap-2">
                        {fieldsFormaciones.map((item, index) => (
                            <div
                                className={cn([
                                    "overflow-hidden",
                                    {
                                        "h-16":
                                            index !== activeAccordionFormacion,
                                        "h-full":
                                            index === activeAccordionFormacion,
                                    },
                                ])}
                                key={item.id}
                            >
                                <div
                                    className=" bg-primary p-5 cursor-pointer text-white flex items-center  justify-between rounded-lg rounded-b-none"
                                    onClick={() => {
                                        if (
                                            index === activeAccordionFormacion
                                        ) {
                                            setActiveAccordionFormacion(-1);
                                            return;
                                        }
                                        setActiveAccordionFormacion(index);
                                    }}
                                >
                                    <Fragment key={"exclude"}>
                                        <div className="flex gap-3">
                                            {index ===
                                            activeAccordionFormacion ? (
                                                <FaAngleUp size={20} />
                                            ) : (
                                                <FaAngleDown size={20} />
                                            )}

                                            {watch(
                                                `formaciones.${index}.institucion`
                                            ).toUpperCase() || "Institución"}
                                        </div>

                                        <Button
                                            type="button"
                                            className="p-0 text-white"
                                            text
                                            icon={<FaTimes size={20} />}
                                            onClick={() =>
                                                removeFormaciones(index)
                                            }
                                        />
                                    </Fragment>
                                </div>

                                <div
                                    className={cn([
                                        "p-fluid card !rounded-t-none ",
                                        {
                                            visible:
                                                index ===
                                                activeAccordionFormacion,
                                        },
                                    ])}
                                >
                                    <div
                                        key={"exclude"}
                                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1 mt-5"
                                    >
                                        <div className="hidden"></div>
                                        <div className="lg:col-span-2">
                                            <Controller
                                                name={`formaciones.${index}.institucion`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Institución"
                                                        icon={<FaBuilding />}
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <Controller
                                                name={`formaciones.${index}.carreraCursoSeminario`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Carrera/Curso/Seminario"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="">
                                            <Controller
                                                name={`formaciones.${index}.nivel`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <DropDown
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        options={[
                                                            "Capacitación",
                                                            "Tecnicatura",
                                                            "Licenciatura",
                                                            "Maestría",
                                                            "Doctorado",
                                                            "Postgrado",
                                                        ]}
                                                        icon={<FaRegBuilding />}
                                                        label="Nivel de Estudio"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        {/*  <div className="">
                                            <Controller
                                                name={`formaciones.${index}.nroPersonasAlcargo`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                defaultValue={0}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputNumber
                                                        {...field}
                                                        value={field.value}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                e.value
                                                            )
                                                        }
                                                        icon={<FaUsers />}
                                                        label="Personas al Cargo"
                                                        error={error?.message}

                                                    />
                                                )}
                                            />
                                        </div> */}

                                        <div className="col-span-1 ">
                                            <Controller
                                                name={`formaciones.${index}.pais`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                defaultValue="Bolivia"
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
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
                                                        virtualScrollerOptions={{
                                                            itemSize: 38,
                                                        }}
                                                        label="País"
                                                        error={error?.message}
                                                        icon={<FaGlobe />}
                                                        withAsterisk
                                                        placeholder="Seleccionar País"
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="col-span-1">
                                            <Controller
                                                name={`formaciones.${index}.estadoRegion`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <>
                                                        {watch(
                                                            `formaciones.${index}.pais`
                                                        ) === "Bolivia" ? (
                                                            <DropDown
                                                                {...field}
                                                                filter
                                                                filterPlaceholder="Buscar Departamento..."
                                                                filterClearIcon
                                                                options={
                                                                    departamentos
                                                                }
                                                                value={
                                                                    field.value ||
                                                                    ""
                                                                }
                                                                label="Departamento"
                                                                error={
                                                                    error?.message
                                                                }
                                                                icon={
                                                                    <FaBuilding />
                                                                }
                                                                withAsterisk
                                                            />
                                                        ) : (
                                                            <InputText
                                                                {...field}
                                                                value={
                                                                    field.value ??
                                                                    ""
                                                                }
                                                                label="Departamento"
                                                                error={
                                                                    error?.message
                                                                }
                                                                icon={
                                                                    <FaBuilding />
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
                                                name={`formaciones.${index}.ciudad`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Ciudad"
                                                        error={error?.message}
                                                        withAsterisk
                                                        icon={<FaCity />}
                                                    />
                                                )}
                                            />
                                        </div>

                                        {/*    <div className="col-span-1">
                                            <Controller
                                                name={`formaciones.${index}.contactoEmpresa`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <InputText
                                                        {...field}
                                                        value={
                                                            field.value || ""
                                                        }
                                                        label="Contacto Empresa"
                                                        placeholder="Ej: Telefono, Email, Redes Sociales"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>
 */}
                                        <div className="">
                                            <Controller
                                                name={`formaciones.${index}.fechaInicio`}
                                                control={control}
                                                rules={{
                                                    required:
                                                        "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <Calendar
                                                        {...field}
                                                        value={field.value}
                                                        label="Fecha Inicio"
                                                        error={error?.message}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="">
                                            <Controller
                                                name={`formaciones.${index}.fechaFin`}
                                                control={control}
                                                rules={{
                                                    required: watch(
                                                        `formaciones.${index}.estudiandoActualmente`
                                                    )
                                                        ? false
                                                        : "El campo es requerido",
                                                }}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <Calendar
                                                        {...field}
                                                        disabled={watch(
                                                            `formaciones.${index}.estudiandoActualmente`
                                                        )}
                                                        value={field.value}
                                                        label="Fecha Fin"
                                                        error={error?.message}
                                                        onChange={(e) => {
                                                            if (
                                                                e.value &&
                                                                e.value <
                                                                    new Date()
                                                            ) {
                                                                setValue(
                                                                    `formaciones.${index}.estudiandoActualmente`,
                                                                    false
                                                                );
                                                            }

                                                            field.onChange(
                                                                e.value
                                                            );
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="col-span-1">
                                            <Controller
                                                name={`formaciones.${index}.estudiandoActualmente`}
                                                control={control}
                                                defaultValue={true}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <div className="flex flex-col items-center">
                                                        <label htmlFor="">
                                                            Actualmente en
                                                            Formacion
                                                        </label>
                                                        {/* @ts-ignore */}
                                                        <InputSwitch
                                                            {...field}
                                                            onChange={(e) => {
                                                                if (e.value) {
                                                                    setValue(
                                                                        `formaciones.${index}.fechaFin`,
                                                                        null
                                                                    );
                                                                }
                                                                field.onChange(
                                                                    e.value
                                                                );
                                                            }}
                                                            checked={
                                                                field.value
                                                            }
                                                        />
                                                    </div>
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div
                        className={cn([
                            "grid place-content-center",
                            {
                                "mt-10": fieldsFormaciones.length > 0,
                            },
                        ])}
                    >
                        <Button
                            key="exclude"
                            className=" "
                            raised
                            rounded
                            icon={<FaPlus size={20} />}
                            type="button"
                            //label="Agregar"
                            onClick={handleNewFormacion}
                        />
                    </div>
                </div>

                <div className="flex justify-between mt-5" key={"exclude"}>
                    <Button
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={() => setActiveIndex((index) => index - 1)}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        type="button"
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={async () => {
                            if (await validateValuesFormFormacion()) {
                                setActiveIndex(
                                    (activeIndex) => activeIndex + 1
                                );
                            }
                        }}
                    >
                        Siguiente <FaArrowRight />
                    </Button>
                </div>
            </div>
        );
    };

    const formInfoGral = () => {
        return (
            <div className="p-fluid mt-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1">
                    <div className="hidden"></div>
                    <div className="lg:col-span-2">
                        <Controller
                            name="titulo"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Título"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 ">
                        <Controller
                            name={`contrato`}
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    options={contratos}
                                    label="Contrato"
                                    placeholder="Selecciona un Contrato...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="">
                        <Controller
                            name={`pretencionSalarial`}
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            defaultValue={0}
                            render={({ field, fieldState: { error } }) => (
                                <InputNumber
                                    {...field}
                                    label="Pretensión Salarial"
                                    value={field.value || 0}
                                    onChange={(e) => field.onChange(e.value)}
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 ">
                        <Controller
                            name={`carrera`}
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    ref={(e) => {
                                        field.ref(e);

                                        //! FIX: REF DROPDOWN
                                        //@ts-ignore
                                        //    dropdownCarrerasRef.current = e;
                                    }}
                                    label="Carrera"
                                    options={carrerasQuery.data?.sort((c, d) =>
                                        c.nombre.localeCompare(d.nombre)
                                    )}
                                    optionValue="nombre"
                                    optionLabel="nombre"
                                    placeholder="Selecciona la carrera...."
                                    editable
                                    onFocus={() => {
                                        dropdownCarrerasRef.current?.show();
                                    }}
                                    onChange={(e) => {
                                        field.onChange(e);
                                        dropdownCarrerasRef.current?.hide();
                                    }}
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 ">
                        <Controller
                            name={`paisResidencia`}
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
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
                                    virtualScrollerOptions={{
                                        itemSize: 38,
                                    }}
                                    label="País"
                                    error={error?.message}
                                    icon={<FaGlobe />}
                                    withAsterisk
                                    placeholder="Seleccionar País"
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name={`estadoRegion`}
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <>
                                    {watch(`paisResidencia`) === "Bolivia" ? (
                                        <DropDown
                                            {...field}
                                            filter
                                            filterPlaceholder="Buscar Departamento..."
                                            filterClearIcon
                                            options={departamentos}
                                            value={field.value || ""}
                                            label="Departamento"
                                            error={error?.message}
                                            icon={<FaBuilding />}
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
                            name={`ciudad`}
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Ciudad"
                                    error={error?.message}
                                    withAsterisk
                                    icon={<FaCity />}
                                />
                            )}
                        />
                    </div>

                    {/*  <div className="col-span-1">
                        <Controller
                            name="paisResidencia"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Pais"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="estadoRegion"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Departamento"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="ciudad"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="ciudad"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div> */}

                    <div className="lg:col-span-4">
                        <Controller
                            name="presentacionBiografica"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <InputTextArea
                                    {...field}
                                    value={field.value || ""}
                                    rows={5}
                                    className="max-h-[20rem]"
                                    autoResize
                                    label="Presentacion Biografica"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <Controller
                            name={`privacidad`}
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    label="Privacidad"
                                    options={privacidades}
                                    placeholder="privacidad...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="flex justify-between mt-5" key={"exclude"}>
                    <Button
                        text
                        className="w-fit flex gap-1 items-center"
                        onClick={() => setActiveIndex((index) => index - 1)}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        type="submit"
                        className="w-fit flex gap-1 items-center"
                        loading={
                            curriculumUpdateMutation.isPending ||
                            curriculumCreateMutation.isPending
                        }
                    >
                        Finalizar <FaCheck />
                    </Button>
                </div>
            </div>
        );
    };

    useEffect(() => {
        if (curriculumQuery.data) {
            reset(curriculumQuery.data);
        }
    }, [curriculumQuery.data]);

    if (curriculumQuery.isLoading) return <h1>CARGANDO..........</h1>;

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-4">
                <BackButton />
            </div>

            <Dialog
                visible={modalEditDatosPersonales}
                onHide={toggleModal}
                className="w-full max-w-6xl"
                blockScroll
                contentClassName="py-5"
            >
                <FormInfoUser />
            </Dialog>

            {!curriculumQuery.isError ? (
                <form onSubmit={handleSubmit(onSubmit)}>
                    <TabView
                        className=" shadow"
                        activeIndex={activeIndex}
                        onTabChange={(e) => setActiveIndex(e.index)}
                    >
                        <TabPanel
                            header="Datos Personales"
                            disabled
                            pt={{
                                header(options) {
                                    return {
                                        className: options?.props.disabled
                                            ? " !opacity-100"
                                            : "",
                                    };
                                },
                            }}
                        >
                            {formDatosPersonales()}
                        </TabPanel>

                        <TabPanel
                            header="Experiencia Laboral"
                            disabled
                            pt={{
                                header(options) {
                                    return {
                                        className: options?.props.disabled
                                            ? " !opacity-100"
                                            : "",
                                    };
                                },
                            }}
                        >
                            <MagicMotion>
                                {formExperienciaLaboral()}
                            </MagicMotion>
                        </TabPanel>

                        <TabPanel
                            header="Habilidades"
                            disabled
                            pt={{
                                header(options) {
                                    return {
                                        className: options?.props.disabled
                                            ? " !opacity-100"
                                            : "",
                                    };
                                },
                            }}
                        >
                            <MagicMotion>{formHabilidades()}</MagicMotion>
                        </TabPanel>

                        <TabPanel
                            header="Idiomas"
                            disabled
                            pt={{
                                header(options) {
                                    return {
                                        className: options?.props.disabled
                                            ? " !opacity-100"
                                            : "",
                                    };
                                },
                            }}
                        >
                            {formIdiomas()}
                        </TabPanel>

                        <TabPanel
                            header="Formación"
                            disabled
                            pt={{
                                header(options) {
                                    return {
                                        className: options?.props.disabled
                                            ? " !opacity-100"
                                            : "",
                                    };
                                },
                            }}
                        >
                            {formFormacion()}
                        </TabPanel>

                        <TabPanel
                            header="Información"
                            disabled
                            pt={{
                                header(options) {
                                    return {
                                        className: options?.props.disabled
                                            ? " !opacity-100"
                                            : "",
                                    };
                                },
                            }}
                        >
                            {formInfoGral()}
                        </TabPanel>
                    </TabView>
                </form>
            ) : (
                <>
                    <div className="max-w-6xl mx-auto shadow card">
                        <p>HUBO UN ERROR AL OBTENER EL CURRICULUM</p>
                    </div>
                </>
            )}
        </div>
    );
};
export default FormCurriculum;
