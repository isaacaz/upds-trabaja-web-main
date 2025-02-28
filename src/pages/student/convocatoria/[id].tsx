import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    Link,
    ScrollRestoration,
    useLocation,
    useNavigate,
    useParams,
} from "react-router-dom";
import {
    FaAngleLeft,
    FaBan,
    FaClock,
    FaFileContract,
    FaInfoCircle,
    FaMapMarkerAlt,
    FaMedal,
    FaMoneyBillAlt,
    FaPaperPlane,
    FaPlus,
    FaWifi,
} from "react-icons/fa";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import {
    DropDown,
    InputNumber,
    InputTextArea,
} from "@/components/ui/CustomInput";
import { IFormPostulacion } from "@/types";
import { usePostulaciones, useCurriculums, useConvocatorias } from "@/hooks";
import { getErrorResponse, getRemainingTime } from "@/helpers";
import { routesNames } from "@/routes";
import { Divider } from "primereact/divider";
import DefaultBussines from "@/assets/images/default-bussines.png";
import { getUrlImage } from "@/helpers/getUrlImage";

const DetalleConvocatoria = () => {
    const { id } = useParams<{ id: string }>();
    const [modalPostulacion, setModalPostulacion] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const { convocatoriaQuery } = useConvocatorias({
        id: Number(id),
        params: {
            include: "Empresa,Categorias",
        },
        query: ["convocatoriaQuery"],
    });

    const { postulacionCancelarMutation } = usePostulaciones({
        params: {},
    });
    const { meCurriculumsQuery } = useCurriculums({
        params: {},
        query: ["meCurriculumsQuery"],
    });
    const { postulacionCreateMutation } = usePostulaciones({
        params: {},
        query: [],
    });

    const { control, setValue, getValues, handleSubmit, watch, reset } =
        useForm<IFormPostulacion>({
            mode: "onChange",
            defaultValues: {
                idConvocatoria: Number(id),
            },
        });

    const onSubmit = async (data: IFormPostulacion) => {
        await postulacionCreateMutation.mutateAsync(data);
        toggleModal();
        reset();
    };

    useEffect(() => {
        const idCurriculum = getValues("idCurriculum");
        if (idCurriculum && meCurriculumsQuery.data) {
            const curriculum = meCurriculumsQuery.data.find(
                (x) => x.id == idCurriculum
            );

            setValue("pretencionSalarial", curriculum?.pretencionSalarial ?? 0);
            setValue(
                "cartaPresentacion",
                curriculum?.presentacionBiografica ?? ""
            );
        }
    }, [watch("idCurriculum")]);

    const toggleModal = () => {
        setModalPostulacion(!modalPostulacion);
    };

    const getUrlImageAndClean = (url: string | undefined) => {
        if (!url) {
            return undefined; // Manejo de casos en los que la URL no está definida
        }

        // Si la URL contiene la secuencia inicial a eliminar, quítala
        const prefix = "undefined/file/resource/";
        if (url.startsWith(prefix)) {
            return url.replace(prefix, "");
        }

        // Devuelve la URL sin modificaciones si no contiene la secuencia inicial
        return url;
    };

    if (convocatoriaQuery.isLoading) return <h1>CARGANDO</h1>;
    if (convocatoriaQuery.isPending) return <h1>PENDIENTE</h1>;
    if (convocatoriaQuery.isError) return <h1>ERROR</h1>;

    const convocatoria = convocatoriaQuery.data;

    const vigente = convocatoria.estado == "ACTIVO";
    const yaPostulo = convocatoria.yaPostulo ?? false;

    const getTag = () => {
        if (convocatoria.postulacion?.estadoPostulacion == "Aceptado") {
            return (
                <Tag
                    className="text-sm"
                    severity="success"
                    value="Tu postulación ha sido aprobada, la empresa se pondrá en contacto"
                />
            );
        }

        if (yaPostulo) {
            return (
                <Tag
                    className="text-sm"
                    severity="success"
                    value="Ya te has postulado "
                />
            );
        }

        if (vigente) {
            return (
                <Tag
                    value={
                        <p className="flex gap-2 items-center text-sm">
                            <FaClock /> La convocatoria finaliza en{" "}
                            {getRemainingTime(convocatoria.fechaExpiracion)}
                        </p>
                    }
                />
            );
        }

        return (
            <Tag
                className="text-sm"
                severity="danger"
                value="La convocatoria ya no acepta postulaciones"
            />
        );
    };

    const getButtonForm = () => {
        if (
            !vigente ||
            ["Aceptado", "Rechazado"].includes(
                convocatoria.postulacion?.estadoPostulacion || ""
            )
        )
            return null;

        if (yaPostulo)
            return (
                <Button
                    severity="danger"
                    className="flex gap-2"
                    onClick={() => confirmcancelar(convocatoria.id)}
                >
                    <FaBan /> Cancelar Postulación
                </Button>
            );

        return (
            <Button
                disabled={postulacionCreateMutation.isPending}
                className="flex gap-2"
                onClick={toggleModal}
            >
                <FaPaperPlane /> Postularme
            </Button>
        );
    };

    const cancelarPostulacion = (id: number) => {
        postulacionCancelarMutation.mutate(id);
    };

    const confirmcancelar = (id: number) => {
        confirmDialog({
            message: "Estas seguro de cancelar tu postulacion?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            acceptClassName: "p-button-danger",
            accept: () => cancelarPostulacion(id),
        });
    };

    const formularioPostulacion = () => {
        return (
            <form
                className="p-fluid flex-col space-y-8"
                onSubmit={handleSubmit(onSubmit)}
            >
                <Controller
                    control={control}
                    name="idCurriculum"
                    rules={{ required: "El campo es requerido" }}
                    render={({ field, fieldState: { error } }) => (
                        <>
                            <DropDown
                                {...field}
                                options={meCurriculumsQuery.data}
                                optionLabel="titulo"
                                optionValue="id"
                                label="Curriculum"
                                placeholder="Selecciona un curriculum"
                                error={error?.message}
                                panelFooterTemplate={
                                    <>
                                        <div className="m-2">
                                            <Link
                                                to={
                                                    routesNames.CANDIDATO
                                                        .CURRICULUM.CREATE_FORM
                                                        .href +
                                                    "?redirectTo=" +
                                                    location.pathname
                                                }
                                            >
                                                <Button
                                                    severity="success"
                                                    className="w-full flex items-center gap-2 justify-center"
                                                >
                                                    <FaPlus /> Crear Curriculum
                                                </Button>
                                            </Link>
                                        </div>
                                    </>
                                }
                            />
                        </>
                    )}
                />

                {!!watch("idCurriculum") && (
                    <>
                        <Controller
                            control={control}
                            name="pretencionSalarial"
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <>
                                    <InputNumber
                                        {...field}
                                        value={field.value}
                                        onChange={(e) =>
                                            field.onChange(e.value)
                                        }
                                        label="Pretensión Salarial"
                                        placeholder="Ej. 4500 Bs"
                                        error={error?.message}
                                    />
                                </>
                            )}
                        />

                        <Controller
                            control={control}
                            name="cartaPresentacion"
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <>
                                    <InputTextArea
                                        {...field}
                                        label="Carta de presentacion"
                                        error={error?.message}
                                        rows={5}
                                        className="max-h-60"
                                        autoResize
                                    />
                                </>
                            )}
                        />
                    </>
                )}

                {postulacionCreateMutation.isError && (
                    <small className="text-red-400">
                        {getErrorResponse(
                            postulacionCreateMutation.error?.response?.data?.msg
                        )}
                    </small>
                )}

                <Button
                    type="submit"
                    className="flex gap-2 items-center justify-center"
                >
                    <FaPaperPlane /> Postular Ahora
                </Button>
            </form>
        );
    };

    return (
        <>
            <ScrollRestoration />
            <Dialog
                visible={modalPostulacion}
                header="Postulacion"
                onHide={toggleModal}
                contentClassName="py-5"
                pt={{
                    root: {
                        className: "w-[100vw] sm:w-[40vw]",
                    },
                }}
            >
                {formularioPostulacion()}
            </Dialog>

            <div className="mx-5 md:mx-10">
                <div className="mb-4">
                    <Button
                        onClick={() => navigate(-1)}
                        className="text-xl"
                        text
                    >
                        <FaAngleLeft size={20} /> Regresar
                    </Button>
                </div>

                <div className="md:flex gap-10 ">
                    <div className="md:w-96 card">
                        <div className="flex md:flex-col items-center gap-5">
                            <img
                                alt="Company Logo"
                                className="w-28 h-28 md:w-40 md:h-40 object-contain md:m-auto group-hover/item:opacity-0 transition-all duration-300 rounded-full"
                                src={
                                    getUrlImageAndClean(
                                        convocatoria.empresa?.perfil?.foto
                                    ) ?? DefaultBussines
                                }
                            />

                            <div>
                                <h1 className="!text-xl !font-semibold !mb-2">
                                    {convocatoria?.empresa?.nombre}
                                </h1>

                                <div className="flex gap-3 items-center">
                                    <FaMapMarkerAlt />
                                    <p className="text-gray-500 dark:text-gray-300">
                                        {convocatoria?.empresa?.perfil?.ciudad},{" "}
                                        {"    "}
                                        {convocatoria?.empresa?.perfil?.pais}-
                                        {
                                            convocatoria?.empresa?.perfil
                                                ?.estadoRegion
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="my-5 flex flex-col gap-5">
                            {convocatoria?.empresa?.sitioWeb && (
                                <div>
                                    <label className="text-gray-500 dark:text-gray-300">
                                        Sitio Web
                                    </label>
                                    <p className="font-semibold">
                                        <a
                                            type=""
                                            href={`https://${convocatoria.empresa.sitioWeb}`}
                                            target="__blank"
                                        >
                                            {convocatoria.empresa.sitioWeb}
                                        </a>
                                    </p>
                                </div>
                            )}

                            <div>
                                <label className="text-gray-500 dark:text-gray-300">
                                    Correo Electronico
                                </label>
                                <p className="font-semibold">
                                    <a
                                        type=""
                                        href={`mailto:${convocatoria.correoEnvioPostulaciones}`}
                                        target="__blank"
                                    >
                                        {convocatoria.correoEnvioPostulaciones}
                                    </a>
                                </p>
                            </div>

                            <div>
                                <label className="text-gray-500 dark:text-gray-300">
                                    Dirección
                                </label>
                                <p className="font-semibold">
                                    {convocatoria?.empresa?.direccion}
                                </p>
                            </div>

                            <div>
                                <label className="text-gray-500 dark:text-gray-300">
                                    Celular
                                </label>
                                <p className="font-semibold">
                                    {
                                        convocatoria?.empresa?.perfil
                                            ?.telefonoCelular
                                    }
                                </p>
                            </div>

                            {convocatoria?.empresa?.perfil?.telefonoFijo && (
                                <div>
                                    <label className="text-gray-500 dark:text-gray-300">
                                        Telefono
                                    </label>
                                    <p className="font-semibold">
                                        {
                                            convocatoria.empresa.perfil
                                                .telefonoFijo
                                        }
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex-1 card h-full md:!px-20 md:!py-16">
                        <p className="!font-semibold text-2xl  md:text-4xl">
                            {" "}
                            {convocatoria?.titulo}
                        </p>

                        <Divider />

                        <div className="flex flex-wrap gap-2">
                            {getTag()}

                            {yaPostulo && !vigente && (
                                <Tag
                                    className="text-sm"
                                    severity="danger"
                                    value="La convocatoria ya no acepta postulaciones"
                                />
                            )}
                        </div>

                        <div className="flex flex-wrap flex-col gap-10 md:gap-10 md:flex-row justify-evenly my-16">
                            <div className="flex flex-col  gap-3 i items-center md:flex-[0_0_15rem]">
                                <label className="text-2xl text-gray-500 dark:text-gray-300">
                                    {convocatoria.rangoSueldos} Bs
                                </label>
                                <div className="flex flex-col  items-center">
                                    <label>
                                        <FaMoneyBillAlt
                                            size={30}
                                            className="text-primary"
                                        />
                                    </label>
                                    <p className="text-center font-semibold">
                                        Sueldo
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 items-center md:flex-[0_0_20rem]">
                                <label className="text-2xl text-gray-500 dark:text-gray-300 max-w-sm text-center">
                                    {" "}
                                    {convocatoria?.ciudad}, {"    "}
                                    {convocatoria?.pais}-
                                    {convocatoria?.estadoRegion}
                                </label>
                                <div className="flex flex-col  items-center">
                                    <label>
                                        <FaMapMarkerAlt
                                            size={30}
                                            className="text-primary"
                                        />
                                    </label>
                                    <p className="text-center font-semibold">
                                        Ubicación
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 items-center md:flex-[0_0_15rem]">
                                <label className="text-2xl text-gray-500 dark:text-gray-300 max-w-sm">
                                    {convocatoria?.experienciaMinima} años
                                </label>
                                <div className="flex flex-col  items-center">
                                    <label>
                                        <FaMedal
                                            size={30}
                                            className="text-primary"
                                        />
                                    </label>
                                    <p className="text-center font-semibold">
                                        Experiencia Mínima
                                    </p>
                                </div>
                            </div>

                            {convocatoria.teletrabajo && (
                                <div className="flex flex-col gap-3 items-center md:flex-[0_0_15rem]">
                                    <label className="text-2xl text-gray-500 dark:text-gray-300 max-w-sm">
                                        100%
                                    </label>
                                    <div className="flex flex-col  items-center">
                                        <label>
                                            <FaWifi
                                                size={30}
                                                className="text-primary"
                                            />
                                        </label>
                                        <p className="text-center font-semibold">
                                            Remoto
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mb-10">
                            <p className="flex gap-2 items-center">
                                <FaFileContract />
                                <span className="font-semibold">
                                    Contrato:{" "}
                                </span>{" "}
                                {convocatoria.contrato}
                            </p>

                            {convocatoria.periodo && (
                                <p className="flex gap-2 items-center">
                                    <FaFileContract />
                                    <span className="font-semibold">
                                        {" "}
                                        Periodo:{" "}
                                    </span>{" "}
                                    {convocatoria.periodo}
                                </p>
                            )}
                        </div>

                        <div className="flex gap-2 flex-wrap">
                            {convocatoria?.categorias
                                .filter((x) => x.nombre !== "")
                                .slice(0, 3)
                                .map((categoria, index) => (
                                    <p
                                        key={`categoria-${categoria}-${index}`}
                                        className="text-sm border  px-3 py-2 rounded-full !m-0 bg-white hover:bg-gray-100 transition-all duration-300"
                                    >
                                        {categoria.nombre.trim()}
                                    </p>
                                ))}
                        </div>

                        <Divider />

                        <p className="!my-10">{convocatoria.descripcion}</p>

                        <div className="flex justify-end">
                            {getButtonForm()}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DetalleConvocatoria;
