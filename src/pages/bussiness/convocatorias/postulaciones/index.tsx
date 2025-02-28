import { Column, ColumnBodyOptions } from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
import { useState } from "react";
import {
    FaCheck,
    FaClock,
    FaEye,
    FaFileExcel,
    FaFilePdf,
    FaInfoCircle,
    FaPlus,
    FaSave,
    FaTimes,
    FaTimesCircle,
} from "react-icons/fa";
import { Button } from "primereact/button";
import { CiSearch } from "react-icons/ci";
import { Link, useParams } from "react-router-dom";
import CustomInputText from "@/components/CustomInputText";
import { IPostulacion } from "@/types/postulacion/postulacion";
import { routesNames } from "@/routes/routesName";
import { useConvocatorias } from "@/hooks/useConvocatorias";
import { fullName } from "@/helpers/fullName";
import BackButton from "@/components/BackButton";
import { DropDown } from "@/components";
import { StateValue } from "@/pages/admin/empresas";
import { Dialog } from "primereact/dialog";
import CurriculumPDF from "@/components/curriculum";
import { useCurriculums, usePostulaciones } from "@/hooks";
import { ICurriculumGral } from "@/types";
import { estados } from "../../../../data/estados";
import curriculumService from "@/services/curriculumService";

const statesPostulations: Record<string, StateValue> = {
    "En Revisión": {
        severity: "warning",
        icon: <FaClock className="mr-1 text-gray-500" />,
    },
    Rechazado: {
        severity: "danger",
        icon: <FaTimes className="mr-1 text-red-500" />,
    },
    Aceptado: {
        severity: "success",
        icon: <FaCheck className="mr-1 text-green-500" />,
    },
    "": {
        severity: null,
        icon: null,
    },
};

const PostulacionesConvocatoria = () => {
    const { id } = useParams<{ id: string }>();
    const [modalCurriculum, setModalCurriculum] = useState(false);
    const [idCurriculum, setIdCurriculum] = useState<number | undefined>(
        undefined
    );

    const [loadingVista, setLoadingVista] = useState<boolean>(false);

    const [idPostulacion, setIdPostulacion] = useState<number | undefined>(
        undefined
    );

    const { postulacionActualizarEstadoPostulacionMutation } =
        usePostulaciones();

    const {
        convocatoriaQuery,
        postulacionesByConvocatoriaQuery,
        convocatoriaFinishMutation,
    } = useConvocatorias({
        id: Number(id),
        params: {
            include: "Convocatoria,Curriculum",
        },
        query: ["postulacionesByConvocatoriaQuery", "convocatoriaQuery"],
    });

    const { curriculumQuery } = useCurriculums({
        id: idCurriculum,
        params: {
            include:
                "ExperienciasLaborales,Formaciones,Idiomas,Habilidades,Persona",
        },
    });

    const [globalFilter, setGlobalFilter] = useState<string>("");

    const actions = {
        finish: (id: number) => {
            convocatoriaFinishMutation.mutate(id);
        },
    };

    const onFinish = (id: number) => {
        confirmDialog({
            message: "Estas seguro de finalizar la convocatoria?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            accept: () => actions["finish"](id),
        });
    };

    const exportPdf = () => {
        if (!postulacionesByConvocatoriaQuery.data?.length) return;
        const newPostulacionesExport = postulaciones.map((post) => ({
            cod: post.id,
            candidato: fullName(post.curriculum.persona),
            telefono:
                post.curriculum.persona?.perfil?.telefonoCelular ||
                "FIX TELEFONO",
            registro: post.fechaRegistro.toLocaleDateString(),
            ["estado postulacion"]: post.estadoPostulacion,
        }));

        import("jspdf").then((jsPDF) => {
            import("jspdf-autotable").then(() => {
                const filename =
                    postulacionesByConvocatoriaQuery.data[0].convocatoria
                        .titulo;

                //@ts-expect-error
                const doc = new jsPDF.default("landscape", 0);
                const exportColumns = Object.keys(
                    newPostulacionesExport[0]
                ).map((key) => ({ dataKey: key, title: key.toUpperCase() }));
                doc.text("Convocatoria - " + filename, 7, 15);
                //@ts-expect-error
                doc.autoTable(exportColumns, newPostulacionesExport, {
                    startY: 20,
                    margin: { horizontal: 7 },
                    styles: { columnWidth: "wrap" },
                    columnStyles: { text: { columnWidth: "auto" } },
                });
                const extension = ".pdf";

                doc.save(
                    filename + "_export_" + new Date().getTime() + extension
                );
            });
        });
    };

    const exportExcel = () => {
        if (!postulacionesByConvocatoriaQuery.data?.length) return;

        import("xlsx").then((xlsx) => {
            const newPostulacionesExport = postulaciones.map((post) => ({
                cod: post.id,
                candidato: fullName(post.curriculum.persona),
                telefono:
                    post.curriculum.persona?.perfil?.telefonoCelular ||
                    "FIX TELEFONO",
                ["estado postulacion"]: post.estadoPostulacion,
            }));

            const title =
                postulacionesByConvocatoriaQuery.data[0].convocatoria.titulo;

            const worksheet = xlsx.utils.json_to_sheet(newPostulacionesExport, {
                //@ts-expect-error
                origin: 1,
            });

            xlsx.utils.sheet_add_aoa(worksheet, [[`POSTULANTES A: ${title}`]], {
                origin: 0,
            });

            const workbook = {
                Sheets: { data: worksheet },
                SheetNames: ["data"],
            };

            const excelBuffer = xlsx.write(workbook, {
                bookType: "xlsx",
                type: "array",
            });

            saveAsExcelFile(excelBuffer, title);
        });
    };

    const saveAsExcelFile = (buffer: any, fileName: string) => {
        import("file-saver").then((module) => {
            if (module && module.default) {
                const EXCEL_TYPE =
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
                const EXCEL_EXTENSION = ".xlsx";
                const data = new Blob([buffer], {
                    type: EXCEL_TYPE,
                });

                module.default.saveAs(
                    data,
                    fileName +
                        "_export_" +
                        new Date().getTime() +
                        EXCEL_EXTENSION
                );
            }
        });
    };

    const titleConvocatoria =
        postulacionesByConvocatoriaQuery.data &&
        postulacionesByConvocatoriaQuery.data[0]?.convocatoria?.titulo;

    const idConvocatoria = Number(
        postulacionesByConvocatoriaQuery.data &&
            postulacionesByConvocatoriaQuery.data[0]?.convocatoria?.id
    );

    const header = (
        <div className="flex flex-col gap-6 ">
            <div className="flex flex-col md:flex-row justify-between ">
                {!postulacionesByConvocatoriaQuery.isLoading ? (
                    <>
                        {postulacionesByConvocatoriaQuery.data?.length == 0 ? (
                            <h2 className="text-2xl">
                                No hay postulantes en la convocatoria
                            </h2>
                        ) : (
                            <h2 className="text-2xl">
                                Postulantes a {titleConvocatoria}{" "}
                            </h2>
                        )}
                    </>
                ) : (
                    <h2 className="text-2xl">
                        Postulantes a {titleConvocatoria}{" "}
                    </h2>
                )}

                <div className="flex gap-2">
                    <Button
                        rounded
                        severity="success"
                        onClick={exportExcel}
                        icon={<FaFileExcel size={15} />}
                        tooltip="Exportar datos a excel"
                        tooltipOptions={{
                            position: "top",
                        }}
                    />
                    <Button
                        rounded
                        severity="danger"
                        onClick={exportPdf}
                        icon={<FaFilePdf size={15} />}
                        tooltip="Exportar datos a pdf"
                        tooltipOptions={{
                            position: "top",
                        }}
                    />
                </div>
            </div>

            <div className="flex justify-between gap-2 flex-wrap">
                <CustomInputText
                    floatLabel={false}
                    className="w-full"
                    icon={<CiSearch className="text-xl" />}
                    type="search"
                    placeholder="Buscar..."
                    onInput={(e) => {
                        const target = e.target as HTMLInputElement;
                        setGlobalFilter(target.value);
                    }}
                />

                <div>
                    {convocatoriaQuery.data?.estado === "ACTIVO" && (
                        <Button onClick={() => onFinish(Number(id))}>
                            <FaSave className="mr-2" /> Finalizar Convocatoria
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );

    const openModalCurriculum = (
        idCurriculum: number,
        idPostulacion: number
    ) => {
        setModalCurriculum(true);
        setIdCurriculum(idCurriculum);
        setIdPostulacion(idPostulacion);
    };

    const closeModalCurriculum = () => {
        setModalCurriculum(false);
        setIdCurriculum(undefined);
        setIdPostulacion(undefined);
    };

    const deleteCurriculum = (id: number) => {
        //postulacionCancelarMutation.mutate(id);
    };

    const confirmDelete = (id: number) => {
        confirmDialog({
            message: "Estas seguro de cancelar tu postulacion?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            acceptClassName: "p-button-danger",
            accept: () => deleteCurriculum(id),
        });
    };

    const actionsTemplate = (data: IPostulacion) => {
        const vigente = new Date() < data.convocatoria?.fechaExpiracion;
        const isActive = data.estado == "ACTIVO";

        const isValidCancelation = vigente && isActive;

        const handleViewCurriculum = async (id: number) => {
            setLoadingVista(true);
            await curriculumService.openPdfInNewTab(id);
            setLoadingVista(false);
        };

        return (
            <div>
                <div className="flex gap-2">
                    <Button
                        tooltip="Ver"
                        tooltipOptions={{
                            position: "top",
                        }}
                        icon={<FaEye />}
                        rounded
                        outlined
                        disabled={loadingVista}
                        onClick={() =>
                            // openModalCurriculum(data.idCurriculum, data.id)

                            handleViewCurriculum(data.idCurriculum)
                        }
                    />
                </div>

                {/*  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            tooltip="Acciones"
                            tooltipOptions={{
                                position: "top",
                            }}
                            icon={<FaEllipsisV />}
                            rounded
                            outlined
                            text

                        />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuLabel className="text-md">
                            Acciones
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            onClick={() => confirmDelete(data.id)}
                        >
                            <FaTimes /> Cancelar postulacion
                        </DropdownMenuItem>

                        <DropdownMenuItem className="text-md [&>svg]:mr-2">
                            <FaEye /> Ver Postulacion
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu> */}
            </div>
        );
    };

    const postulaciones = postulacionesByConvocatoriaQuery.data ?? [];

    const AcceptedTemplate = (data: IPostulacion) => {
        const [accepted, setAccepted] = useState(data.estadoPostulacion);
        if (!data.estadoPostulacion) return <p>S/N</p>;

        const estadoConvocatoria = convocatoriaQuery.data?.estado;

        return (
            <DropDown
                value={accepted}
                className="max-w-[10rem] w-full"
                valueTemplate={(x) => (
                    <p className="flex items-center">
                        {statesPostulations[x.value || ""].icon} {x.value}
                    </p>
                )}
                disabled={
                    data.estadoPostulacion !== "En Revisión" &&
                    estadoConvocatoria !== "ACTIVO"
                }
                options={[
                    {
                        label: "En Revisión",
                        value: "En Revisión",
                        disabled: true,
                    },
                    {
                        label: "Aceptado",
                        value: "Aceptado",
                    },
                    {
                        label: "Rechazado",
                        value: "Rechazado",
                    },
                ]}
                onChange={(e) => {
                    setAccepted(e.value);

                    if (e.value) {
                        postulacionActualizarEstadoPostulacionMutation.mutate({
                            idConvocatoria: data.idConvocatoria,
                            idPostulacion: data.id,
                            estado: e.value,
                        });
                    }
                }}
            />
        );
    };

    const dateTemplate = (data: IPostulacion) => {
        return <p>{data.fechaRegistro.toLocaleDateString("es-Es")}</p>;
    };

    const candidatoTemplate = (data: IPostulacion) => {
        return <p>{fullName(data.curriculum.persona)}</p>;
    };

    const locationTemplate = (data: IPostulacion) => {
        return (
            <p>
                {data.curriculum.ciudad}, {data.curriculum.estadoRegion}-
                {data.curriculum.paisResidencia}
            </p>
        );
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-4">
                <BackButton />
            </div>

            <div className="card">
                <DataTable
                    value={postulaciones}
                    paginator
                    //      loading={mePostulacionesQuery.isLoading}
                    rows={5}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    dataKey="id"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} registros"
                    globalFilter={globalFilter}
                    emptyMessage="No se han encontrado registros"
                    header={header}
                    editMode="cell"
                    removableSort
                    frozenWidth="2"
                >
                    <Column
                        field="curriculum.persona.nombre"
                        header="Candidato"
                        sortable
                        body={candidatoTemplate}
                    ></Column>
                    <Column
                        field="curriculum.ciudad"
                        header="Ubicación"
                        sortable
                        body={locationTemplate}
                    ></Column>

                    <Column
                        field="fechaRegistro"
                        header="Registro"
                        sortable
                        body={dateTemplate}
                    ></Column>

                    <Column
                        field="estadoPostulacion"
                        header="Estado Postulación"
                        sortable
                        align={"center"}
                        body={(x) => <AcceptedTemplate {...x} />}
                    ></Column>

                    <Column
                        frozen
                        alignFrozen="right"
                        body={actionsTemplate}
                    ></Column>
                </DataTable>
            </div>

            {curriculumQuery.data && (
                <Dialog
                    visible={modalCurriculum}
                    onHide={closeModalCurriculum}
                    className=" w-full max-w-4xl "
                    header={
                        <div className="flex gap-2">
                            <Button
                                label="Aceptar"
                                severity="success"
                                disabled={
                                    postulacionesByConvocatoriaQuery.data?.find(
                                        (x) => x.id == idPostulacion
                                    )?.estadoPostulacion == "Aceptado"
                                }
                                onClick={() => {
                                    if (!idPostulacion) return;

                                    postulacionActualizarEstadoPostulacionMutation.mutate(
                                        {
                                            idConvocatoria,
                                            idPostulacion,
                                            estado: "Aceptado",
                                        }
                                    );
                                }}
                            />
                            <Button
                                label="Rechazar"
                                severity="danger"
                                disabled={
                                    postulacionesByConvocatoriaQuery.data?.find(
                                        (x) => x.id == idPostulacion
                                    )?.estadoPostulacion == "Rechazado"
                                }
                                onClick={() => {
                                    if (!idPostulacion) return;

                                    postulacionActualizarEstadoPostulacionMutation.mutate(
                                        {
                                            idConvocatoria,
                                            idPostulacion,
                                            estado: "Rechazado",
                                        }
                                    );
                                }}
                            />
                        </div>
                    }
                >
                    <CurriculumPDF curriculum={curriculumQuery.data} />
                </Dialog>
            )}
        </div>
    );
};

export default PostulacionesConvocatoria;
