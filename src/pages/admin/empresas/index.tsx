import { Column, ColumnEditorOptions, ColumnEvent } from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import {
    DataTable,
    DataTableExpandedRows,
    DataTableRowEvent,
    DataTableValueArray,
} from "primereact/datatable";
import { useState } from "react";
import { Tag } from "primereact/tag";
import {
    FaCheck,
    FaDownload,
    FaEdit,
    FaEllipsisV,
    FaEye,
    FaInfoCircle,
    FaPlus,
} from "react-icons/fa";
import { Button } from "primereact/button";
import { FaTrash } from "react-icons/fa6";
import { routesNames } from "../../../routes/routesName";
import { useNavigate } from "react-router-dom";
import { CustomInputDropDown } from "../../../components/CustomInputText";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../../components/MenuDropdown";
import { useEmpresas } from "../../../hooks/useEmpresas";
import { IEmpresa } from "../../../types/empresa/empresa";
import { estados } from "../../../data/estados";
import FormRegisterEmpresa from "../../../components/bussines/FormRegister";
import { patchFormatPath } from "../../../helpers/patchFormatPath";
import { PatchFormatType } from "../../../types/patch";
import { Dialog } from "primereact/dialog";
import curriculumService from "@/services/curriculumService";

export type SeverityType =
    | "success"
    | "warning"
    | "danger"
    | "info"
    | null
    | undefined;

export type StateValue = {
    severity: SeverityType;
    icon: JSX.Element | null;
};

const states: Record<string, StateValue> = {
    ACTIVO: {
        severity: "success",
        icon: <FaCheck />,
    },
    PENDIENTE: {
        severity: "warning",
        icon: <FaCheck />,
    },
    INACTIVO: {
        severity: "danger",
        icon: <FaCheck />,
    },
    "": {
        severity: null,
        icon: null,
    },
};

const EmpresasAdmin = () => {
    const navigate = useNavigate();
    const [expandedRows, setExpandedRows] = useState<
        DataTableExpandedRows | DataTableValueArray | undefined
    >(undefined);

    const [idEmpresa, setIdEmpresa] = useState<number | undefined>(undefined);
    const [dialogEmpresa, setDialogEmpresa] = useState(false);

    const hideDialogEmpresa = () => {
        setIdEmpresa(undefined);
        setDialogEmpresa(false);
    };

    const openDialogEmpresa = (id?: number) => {
        setIdEmpresa(id);
        setDialogEmpresa(true);
    };

    const { allEmpresasQuery, empresaUpdateMutation, empresaPatchMutation } =
        useEmpresas({
            params: {
                include: "Perfil",
            },
            query: ["allEmpresasQuery"],
        });

    const [globalFilter, setGlobalFilter] = useState<string>("");

    const stateTemplate = (data: IEmpresa) => {
        const stateStyle = states[data.perfil?.usuario.estado || ""];
        return (
            <Tag
                severity={stateStyle?.severity}
                icon={stateStyle?.icon}
                value={data.perfil?.usuario.estado}
                rounded
                className="px-2"
            />
        );
    };

    const estadoEditor = (options: ColumnEditorOptions) => {
        return (
            <CustomInputDropDown
                value={options.value}
                options={estados}
                placeholder="Selecciona un estado...."
                className="max-w-[15rem]"
                onChange={(e) => {
                    options.editorCallback &&
                        options.editorCallback(e.target.value);
                }}
            />
        );
    };

    const header = (
        <>
            <div className="flex flex-col gap-6 justify-between">
                <div className="flex justify-between">
                    <h2 className="text-2xl">Mis Convocatorias</h2>
                </div>

                <div className="flex items-center justify-between">
                    <p>...</p>

                    <Button
                        onClick={() => openDialogEmpresa()}
                        rounded
                        className="flex items-center gap-2"
                    >
                        Crear Nuevo <FaPlus size={15} />
                    </Button>
                </div>
            </div>
        </>
    );

    const deleteCurriculum = (id: number) => {
        //curriculumDeleteMutation.mutate(id);
    };

    const confirmDelete = (id: number) => {
        confirmDialog({
            message: "Estas seguro de eliminarlo?",
            header: "Confirmación",
            icon: <FaInfoCircle />,
            acceptLabel: "Si",
            acceptClassName: "p-button-danger",
            accept: () => deleteCurriculum(id),
        });
    };

    const onPrint = async (id: number) => {
        await curriculumService.print(id);
    };

    const onView = async (id: number) => {
        await curriculumService.openPdfInNewTab(id);
    };

    const actionsTemplate = (data: IEmpresa) => {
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
                            onClick={() =>
                                navigate(
                                    routesNames.CANDIDATO.CURRICULUM.EDIT_FORM
                                        .href + data.id
                                )
                            }
                        >
                            <FaEdit /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            onClick={() => confirmDelete(data.id)}
                        >
                            <FaTrash /> Eliminar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            onClick={() => onView(data.id)}
                        >
                            <FaEye /> Ver Curriculum
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            onClick={() => onPrint(data.id)}
                        >
                            <FaDownload /> Descargar Curriculum
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        );
    };

    const onCellEditComplete = async (e: ColumnEvent) => {
        const { rowData, newValue, field } = e;
        switch (field) {
            case "perfil.usuario.estado":
                rowData[field] = newValue;

                // eslint-disable-next-line no-case-declarations
                const data: PatchFormatType = {
                    path: patchFormatPath(field),
                    op: "replace",
                    value: newValue,
                };

                empresaPatchMutation.mutate({
                    id: rowData.id,
                    data: [data],
                });
                break;
            default:
                break;
        }
    };

    const dateTemplate = (data: IEmpresa) => {
        return (
            <p>
                {data.perfil?.usuario?.fechaRegistro?.toLocaleDateString(
                    "es-Es"
                )}
            </p>
        );
    };

    const rowExpansionTemplate = (data: IEmpresa) => {
        return (
            <div className="p-3">
                <h5>Orders for {data.nit}</h5>
            </div>
        );
    };

    const empresas = allEmpresasQuery.data ?? [];
    const [activeIndex, setActiveIndex] = useState<number>(0);

    const onRowExpand = (event: DataTableRowEvent) => {
        alert("exapnd");
    };

    const onRowCollapse = (event: DataTableRowEvent) => {
        alert("COLLAPE");
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="card">
                <DataTable
                    value={empresas}
                    paginator
                    loading={allEmpresasQuery.isLoading}
                    rows={5}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    dataKey="id"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} registros"
                    globalFilter={globalFilter}
                    emptyMessage="No se han encontrado empresas"
                    header={header}
                    removableSort
                    expandedRows={expandedRows}
                    onRowToggle={(e) => setExpandedRows(e.data)}
                    onRowExpand={onRowExpand}
                    onRowCollapse={onRowCollapse}
                    rowExpansionTemplate={rowExpansionTemplate}
                >
                    <Column field="nombre" header="Empresa" sortable></Column>
                    <Column expander={true} style={{ width: "15rem" }} />
                    <Column
                        field="responsable"
                        header="Responsable"
                        sortable
                    ></Column>
                    <Column
                        field="perfil.telefonoCelular"
                        header="Celular Resp."
                        sortable
                    ></Column>

                    <Column
                        field="perfil.usuario.fechaRegistro"
                        header="Registro"
                        sortable
                        body={dateTemplate}
                    ></Column>

                    <Column
                        field="perfil.usuario.estado"
                        header="Estado"
                        sortable
                        align={"center"}
                        body={stateTemplate}
                        editor={(options) => estadoEditor(options)}
                        onCellEditComplete={onCellEditComplete}
                    ></Column>
                    <Column body={actionsTemplate}></Column>
                </DataTable>

                {dialogEmpresa && (
                    <Dialog
                        visible={dialogEmpresa}
                        header={"Nueva Empresa"}
                        className="p-fluid w-full md:max-w-5xl h-full"
                        // footer={productDialogFooter}
                        onHide={hideDialogEmpresa}
                    >
                        <FormRegisterEmpresa adminMode id={idEmpresa} />
                    </Dialog>
                )}
            </div>
        </div>
    );
};

export default EmpresasAdmin;
