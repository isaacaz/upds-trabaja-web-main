import { Column } from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
import { useState } from "react";
import { Tag } from "primereact/tag";
import {
    FaCheck,
    FaEdit,
    FaEllipsisV,
    FaEye,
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

import { usePostulaciones } from "../../../hooks/usePostulaciones";
import { IPostulacion } from "../../../types/postulacion/postulacion";
import { StateValue } from "@/pages/admin/empresas";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components";

const statesPostulations: Record<string, StateValue> = {
    "En Revisión": {
        severity: "warning",
        icon: <FaCheck className="mr-1" />,
    },
    Rechazado: {
        severity: "danger",
        icon: <FaCheck className="mr-1" />,
    },
    Aceptado: {
        severity: "success",
        icon: <FaCheck className="mr-1" />,
    },
    "": {
        severity: null,
        icon: null,
    },
};

const Postulaciones = () => {
    const {
        mePostulacionesQuery,
        postulacionCancelarMutation,
        postulacionDeleteMutation,
    } = usePostulaciones({
        params: {},
        query: ["mePostulacionesQuery"],
    });

    const [globalFilter, setGlobalFilter] = useState<string>("");

    const header = (
        <>
            <div className="flex flex-col md:flex-row justify-between">
                <h2 className="text-2xl">Mis Postulaciones</h2>

                <span className="p-input-icon-left">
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
                </span>
            </div>
        </>
    );

    const cancelPostulation = (id: number) => {
        postulacionCancelarMutation.mutate(id);
    };

    const confirmCancel = (id: number) => {
        confirmDialog({
            message: "Estas seguro de cancelar tu postulacion?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            acceptClassName: "p-button-danger",
            accept: () => cancelPostulation(id),
        });
    };

    const deletePostulation = (id: number) => {
        postulacionDeleteMutation.mutate(id);
    };

    const confirmDelete = (id: number) => {
        confirmDialog({
            message: "Estas seguro de eliminar la postulacion?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            acceptClassName: "p-button-danger",
            accept: () => deletePostulation(id),
        });
    };

    const actionsTemplate = (data: IPostulacion) => {
        const vigente = new Date() < data.convocatoria.fechaExpiracion;
        const isActive = data.estado == "ACTIVO";

        const isValidCancelation = vigente && isActive;

        return (
            <div>
                {/* <div className="flex gap-2">
                    <Button
                        tooltip="Ver"
                        tooltipOptions={{
                            position: "top",
                        }}
                        icon={<FaEye />}
                        rounded
                        outlined
                        //onClick={() => openDialog(data.id || "")}
                    />

                    {isValidCancelation && (
                        <Button
                            tooltip="Cancelar Postulacion"
                            tooltipOptions={{
                                position: "top",
                            }}
                            icon={<FaTimes />}
                            rounded
                            outlined
                            severity="danger"
                            onClick={() => confirmDelete(data.idConvocatoria)}
                        />
                    )}
                </div> */}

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
                            disabled={
                                data.estadoPostulacion !== "En Revisión" ||
                                (data.estadoPostulacion == "En Revisión" &&
                                    data.estado == "CANCELADO")
                            }
                            onClick={() => confirmCancel(data.idConvocatoria)}
                        >
                            <FaTimes /> Cancelar Postulación
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            // onClick={() => onDelete(data)}
                            disabled={data.estadoPostulacion !== "En Revisión"}
                            onClick={() => confirmDelete(data.id)}
                        >
                            <FaTrash /> Eliminar Postulación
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

    const postulaciones = mePostulacionesQuery.data ?? [];

    const postulationStateTemplate = (data: IPostulacion) => {
        const stateStyle = statesPostulations[data.estadoPostulacion || ""];

        return (
            <Tag
                severity={stateStyle.severity}
                icon={stateStyle.icon}
                value={data.estadoPostulacion}
                rounded
                className="px-2"
            />
        );
    };

    const stateTemplate = (data: IPostulacion) => {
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

    const dateTemplate = (data: IPostulacion) => {
        return <p>{data.fechaRegistro.toLocaleDateString("es-Es")}</p>;
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="card">
                <DataTable
                    value={postulaciones}
                    paginator
                    loading={mePostulacionesQuery.isLoading}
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
                    <Column
                        field="convocatoria.titulo"
                        header="Convocatoria"
                        sortable
                        style={{
                            width: 300,
                        }}
                        body={(data: IPostulacion) => (
                            <Link
                                to={
                                    routesNames.CANDIDATO.CONVOCATORIA.PARAMS
                                        .href + data.convocatoria.id
                                }
                                className="max-w-[1rem] text-primary underline"
                            >
                                <p className="text-ellipsis line-clamp-2">
                                    {data.convocatoria.titulo}
                                </p>
                            </Link>
                        )}
                    ></Column>
                    <Column
                        field="curriculum.titulo"
                        header="Curriculum"
                        sortable
                        body={(data: IPostulacion) => (
                            <Link
                                to={
                                    routesNames.CANDIDATO.CURRICULUM.EDIT_FORM
                                        .href + data.curriculum.id
                                }
                                className="text-primary underline"
                            >
                                {data.curriculum.titulo}
                            </Link>
                        )}
                    ></Column>
                    <Column
                        field="estadoPostulacion"
                        header="Estado de Postulación"
                        sortable
                        align={"center"}
                        body={postulationStateTemplate}
                    ></Column>
                    <Column
                        field="fechaRegistro"
                        header="Registro"
                        sortable
                        body={dateTemplate}
                    ></Column>

                    <Column
                        field="estado"
                        header="Vigencia"
                        sortable
                        body={stateTemplate}
                    ></Column>
                    <Column body={actionsTemplate}></Column>
                </DataTable>
            </div>
        </div>
    );
};

export default Postulaciones;
