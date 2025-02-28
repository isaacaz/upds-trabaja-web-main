/* import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { FaPlus } from "react-icons/fa";
import { Dialog } from "primereact/dialog";
import { useState } from "react";
import ModalConvocatoria from "../../../components/bussines/convocatoria/ModalConvocatoria";
import { useConvocatorias } from "../../../hooks/useConvocatorias";

const Convocatorias = () => {
    const [idConvocatoria, setIdConvocatoria] = useState<number | undefined>(
        undefined
    );
    const [dialogAnnouncement, setDialogAnnouncement] = useState(false);

    // #region Querys

    const { convocatoriasMeQuery } = useConvocatorias({
        params: {},
    });
    // #endregion Querys

    const hideDialog = () => {
        setIdConvocatoria(undefined);
        setDialogAnnouncement(false);
    };

    const openDialog = (id?: number) => {
        setIdConvocatoria(id);
        setDialogAnnouncement(true);
    };

    return (
        <div className="max-w-7xl mx-auto  ">
            <Dialog
                visible={dialogAnnouncement}
                // maximized
                header="Comunicado"
                contentClassName="px-10"
                onHide={hideDialog}
                pt={{
                    root: {
                        className: "w-[100vw] sm:w-[90vw] md:w-[80vw]",
                    },
                }}
                maximizable
                blockScroll
            >
                <ModalConvocatoria
                    id={idConvocatoria}
                    hideDialog={hideDialog}
                />
            </Dialog>
            <Card>
                TABLA DE CONVOCATORIAS
                {convocatoriasMeQuery.data?.map((conv) => (
                    <div key={conv.id}>{conv.titulo}</div>
                ))}
            </Card>

            <div className="absolute bottom-14 right-20 bg-blue-500 rounded-full ">


                <Button
                    icon={<FaPlus />}
                    onClick={() => openDialog()}
                    rounded
                    tooltip="Crear nuevo"
                    tooltipOptions={{
                        position: "left",
                    }}
                />
            </div>
        </div>
    );
};
export default Convocatorias;
 */

import { Column } from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
import { useState } from "react";
import { Tag } from "primereact/tag";
import {
    FaAppStore,
    FaCheck,
    FaEdit,
    FaEllipsisV,
    FaEye,
    FaFileExcel,
    FaFilePdf,
    FaInfoCircle,
    FaPlus,
    FaTimes,
    FaTrash,
} from "react-icons/fa";
import { Button } from "primereact/button";
import { CiSearch } from "react-icons/ci";
import { routesNames } from "../../../routes/routesName";
import { Link } from "react-router-dom";
import CustomInputText from "../../../components/CustomInputText";

import { IConvocatoria } from "../../../types/convocatoria/convocatoria";
import { useConvocatorias } from "../../../hooks/useConvocatorias";
import { Dialog } from "primereact/dialog";
import ModalConvocatoria from "../../../components/bussines/convocatoria/ModalConvocatoria";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components";
import { MdDangerous } from "react-icons/md";

const ConvocatoriasEmpresa = () => {
    const {
        convocatoriasMeQuery,
        convocatoriaDisableMutation,
        convocatoriaDeleteMutation,
        convocatoriaFinishMutation,
    } = useConvocatorias({
        params: {},
        query: ["convocatoriasMeQuery"],
    });

    const [idConvocatoria, setIdConvocatoria] = useState<number | undefined>(
        undefined
    );
    const [dialogAnnouncement, setDialogAnnouncement] = useState(false);

    const hideDialog = () => {
        setIdConvocatoria(undefined);
        setDialogAnnouncement(false);
    };

    const openDialog = (id?: number) => {
        setIdConvocatoria(id);
        setDialogAnnouncement(true);
    };

    const actions = {
        delete: (id: number) => {
            convocatoriaDeleteMutation.mutate(id);
        },
        disable: (id: number) => {
            convocatoriaDisableMutation.mutate(id);
        },
        finish: (id: number) => {
            convocatoriaFinishMutation.mutate(id);
        },
    };

    const onDisable = (convocatoria: IConvocatoria) => {
        if (
            convocatoria.cantidadPostulantes &&
            convocatoria.cantidadPostulantes > 0
        ) {
            confirmDialog({
                message:
                    "No puedes deshabilitar una convocatoria con postulantes",
                header: "Alerta",
                icon: <FaInfoCircle />,
                acceptLabel: "Ok",

                rejectClassName: "hidden",
                rejectLabel: "",
            });
            return;
        }

        confirmDialog({
            message: "Estas seguro de deshabilitar la convocatoria?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            accept: () => actions["disable"](convocatoria.id),
        });
    };

    const onDelete = (convocatoria: IConvocatoria) => {
        if (
            convocatoria.cantidadPostulantes &&
            convocatoria.cantidadPostulantes > 0
        ) {
            confirmDialog({
                message: "No puedes eliminar una convocatoria con postulantes",
                header: "Alerta",
                icon: <FaInfoCircle />,
                acceptLabel: "Ok",
                rejectClassName: "hidden",
                rejectLabel: "",
            });

            return;
        }

        confirmDialog({
            message: "Estas seguro de eliminar la convocatoria?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            accept: () => actions["delete"](convocatoria.id),
        });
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

    const [globalFilter, setGlobalFilter] = useState<string>("");

    const header = (
        <>
            <div className="flex flex-col gap-6 justify-between">
                <div className="flex justify-between">
                    <h2 className="text-2xl">Mis Convocatorias</h2>
                    {/*  <div className="flex gap-2">
                        <Button
                            rounded
                            severity="success"
                            // onClick={exportExcel}
                            icon={<FaFileExcel size={15} />}
                            tooltip="Exportar datos a excel"
                            tooltipOptions={{
                                position: "top",
                            }}
                        />
                        <Button
                            rounded
                            severity="danger"
                            //onClick={exportPdf}
                            icon={<FaFilePdf size={15} />}
                            tooltip="Exportar datos a pdf"
                            tooltipOptions={{
                                position: "top",
                            }}
                        />
                    </div> */}
                </div>

                <div className="flex items-center justify-between">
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

                    <Button
                        onClick={() => openDialog()}
                        rounded
                        className="flex items-center gap-2"
                    >
                        Crear Nuevo <FaPlus size={15} />
                    </Button>
                </div>
            </div>
        </>
    );

    const deleteConvocatoria = (id: number) => {
        //    postulacionCancelarMutation.mutate(id);
    };

    const confirmDelete = (id: number) => {
        confirmDialog({
            message: "Estas seguro de cancelar tu postulación?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            acceptClassName: "p-button-danger",
            accept: () => deleteConvocatoria(id),
        });
    };

    const actionsTemplateOld = (data: IConvocatoria) => {
        const vigente = new Date() < data.fechaExpiracion;
        const isActive = data.estado == "ACTIVO";

        const isValidCancelation = vigente && isActive;

        return (
            <div>
                <div className="flex gap-2">
                    <Button
                        tooltip="Editar"
                        tooltipOptions={{
                            position: "top",
                        }}
                        icon={<FaEdit />}
                        rounded
                        outlined
                        onClick={() => openDialog(data.id || 0)}
                    />

                    {isValidCancelation && (
                        <Button
                            tooltip="Eliminar Convocatoria"
                            tooltipOptions={{
                                position: "top",
                            }}
                            icon={<FaTrash />}
                            rounded
                            outlined
                            severity="danger"
                            onClick={() => confirmDelete(data.id)}
                        />
                    )}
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

    const actionsTemplate = (data: IConvocatoria) => {
        return (
            <div key={data.id}>
                <DropdownMenu>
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
                            /*         onClick={(event) => menuRight.current?.toggle(event)} */
                        />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent>
                        <DropdownMenuLabel className="text-md">
                            Acciones
                        </DropdownMenuLabel>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            disabled={data.estado != "ACTIVO"}
                            onClick={() => onFinish(data.id || 0)}
                        >
                            <FaAppStore /> Finalizar Convocatoria
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            onClick={() => openDialog(data.id || 0)}
                        >
                            <FaEdit /> Editar
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            disabled={
                                (!!data.cantidadPostulantes &&
                                    data.cantidadPostulantes > 0) ||
                                data.estado !== "ACTIVO"
                            }
                            onClick={() => onDisable(data)}
                        >
                            <FaTimes /> Desactivar
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            onClick={() => onDelete(data)}
                            disabled={
                                data.cantidadPostulantes !== 0 ||
                                data.estado !== "ACTIVO"
                            }
                        >
                            <FaTrash /> Eliminar
                        </DropdownMenuItem>

                        {/*  <DropdownMenuItem className="text-md [&>svg]:mr-2">
                            <FaEye /> Ver Curriculum
                        </DropdownMenuItem>
 */}
                        {/*  <DropdownMenuItem className="text-md [&>svg]:mr-2">
                            <FaDownload /> Descargar Curriculum
                        </DropdownMenuItem> */}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        );
    };

    const convocatorias = convocatoriasMeQuery.data ?? [];

    const acceptedTemplate = (data: IConvocatoria) => {
        const isActive = true;

        return (
            <Tag
                severity={isActive ? "success" : "danger"}
                icon={
                    isActive ? (
                        <FaCheck className="mr-1" />
                    ) : (
                        <FaTimes className="mr-1" />
                    )
                }
                value={isActive ? "Si" : "No"}
                rounded
                className="px-2"
            />
        );
    };

    const stateTemplate = (data: IConvocatoria) => {
        const isActive = data.estado == "ACTIVO";

        return (
            <Tag
                severity={isActive ? "success" : "danger"}
                icon={
                    isActive ? (
                        <FaCheck className="mr-1" />
                    ) : (
                        <FaTimes className="mr-1" />
                    )
                }
                value={data.estado}
                rounded
                className="px-2"
            />
        );
    };

    const dateTemplate = (data: IConvocatoria) => {
        return <p>{data.fechaRegistro.toLocaleDateString("es-Es")}</p>;
    };

    const expiredTemplate = (data: IConvocatoria) => {
        return <p>{data.fechaExpiracion.toLocaleDateString("es-Es")}</p>;
    };
    const postulantesTemplate = (data: IConvocatoria) => {
        return (
            <Link to={routesNames.EMPRESA.POSTULANTES.INDEX.href + data.id}>
                <Button
                    className="inline-flex items-center gap-3"
                    severity="info"
                    tooltip="Ver postulantes"
                    tooltipOptions={{ position: "top" }}
                >
                    {data.cantidadPostulantes} <FaEye />
                </Button>
            </Link>
        );
    };

    return (
        <>
            <div className="max-w-7xl mx-auto">
                <div className="card">
                    <DataTable
                        value={convocatorias}
                        paginator
                        loading={convocatoriasMeQuery.isLoading}
                        rows={5}
                        rowsPerPageOptions={[5, 10, 25, 50]}
                        tableStyle={{ minWidth: "50rem" }}
                        dataKey="id"
                        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                        currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} registros"
                        globalFilter={globalFilter}
                        emptyMessage="No se han encontrado curriculums"
                        header={header}
                        editMode="cell"
                        removableSort
                    >
                        {/*  <Column
                        field="convocatoria.titulo"
                        header="Convocatoria"
                        sortable
                        body={(data: IConvocatoria) => (
                            <Link
                                to={
                                    routesNames.CANDIDATO.CONVOCATORIA.PARAMS
                                        .href + data.convocatoria.id
                                }
                            >
                                {data.convocatoria.titulo}
                            </Link>
                        )}
                    ></Column> */}

                        <Column
                            field="titulo"
                            header="Título"
                            sortable
                        ></Column>
                        <Column
                            field="contrato"
                            header="Contrato"
                            sortable
                        ></Column>
                        <Column
                            field="experienciaMinima"
                            header="Experiencia Mínima"
                            sortable
                            align={"center"}
                            headerClassName="text-center"
                            bodyClassName={"w-[4rem]"}
                        ></Column>
                        <Column
                            field="expiracion"
                            header="Expiración"
                            sortable
                            body={expiredTemplate}
                        ></Column>
                        <Column
                            field="cantidadPostulantes"
                            header="Postulantes"
                            sortable
                            align={"center"}
                            body={postulantesTemplate}
                        ></Column>
                        {/*  <Column
                        field="fechaRegistro"
                        header="Registro"
                        sortable
                        body={dateTemplate}
                    ></Column> */}
                        {/*   <Column
                        field="aceptado"
                        header="Aceptado"
                        sortable
                        body={acceptedTemplate}
                    ></Column> */}
                        <Column
                            field="estado"
                            header="Estado"
                            sortable
                            body={stateTemplate}
                        ></Column>
                        <Column body={actionsTemplate}></Column>
                    </DataTable>
                </div>

                <Dialog
                    visible={dialogAnnouncement}
                    // maximized
                    header="Convocatoria"
                    contentClassName="px-10"
                    onHide={hideDialog}
                    pt={{
                        root: {
                            className: "w-[100vw] sm:w-[90vw] md:w-[80vw]",
                        },
                    }}
                    maximizable
                    blockScroll
                >
                    <ModalConvocatoria
                        id={idConvocatoria}
                        hideDialog={hideDialog}
                    />
                </Dialog>
            </div>
        </>
    );
};

export default ConvocatoriasEmpresa;
