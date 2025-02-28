import { useState } from "react";
import {
    Column,
    ColumnEditorOptions,
    ColumnEvent,
    ColumnFilterElementTemplateOptions,
} from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import {
    DataTable,
    DataTableExpandedRows,
    DataTableValueArray,
} from "primereact/datatable";
import { Tag } from "primereact/tag";
import { FaEdit, FaEllipsisV, FaInfoCircle, FaPlus } from "react-icons/fa";
import { Button } from "primereact/button";
import { FaTrash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { CustomInputDropDown } from "@/components/CustomInputText";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/MenuDropdown";
import { IEmpresa } from "@/types/empresa/empresa";
import { estados } from "@/data/estados";
import FormRegisterEmpresa from "@/updstrabaja/admin/components/business/register-form";
import { patchFormatPath } from "@/helpers/patchFormatPath";
import { PatchFormatType } from "@/types/patch";
import { Dialog } from "primereact/dialog";
import { states, userStates } from "@/data/user-states";
import { useEmpresas } from "@/updstrabaja/admin/hooks";
import { DropDown, InputText } from "@/components";
import UpdateStateUser from "../../components/business/update-state";
import { BusinessType } from "../../types";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { getUrlImage } from "@/helpers/getUrlImage";
import { Image } from "primereact/image";

const Empresas = () => {
    // const navigate = useNavigate();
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

    const { allEmpresasQuery, empresaDeleteMutation, empresaPatchMutation } =
        useEmpresas({
            params: {
                include: "Perfil",
            },
            query: ["allEmpresasQuery"],
        });

    const [globalFilter, setGlobalFilter] = useState("");

    const header = (
        <>
            <div className="flex flex-col gap-6 justify-between">
                <div className="flex justify-between">
                    <h2 className="text-2xl">Empresas</h2>
                </div>

                <div className="flex items-center justify-between">
                    <InputText
                        type="search"
                        onInput={(e: any) =>
                            setGlobalFilter(
                                e.target?.value ? e.target.value : ""
                            )
                        }
                        placeholder="Buscar...."
                    />

                    {/* <Button
                        onClick={() => openDialogEmpresa()}
                        rounded
                        className="flex items-center gap-2"
                    >
                        Crear Nuevo <FaPlus size={15} />
                    </Button> */}
                </div>
            </div>
        </>
    );

    const deleteCurriculum = (id: number) => {
        empresaDeleteMutation.mutate(id);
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
                            onClick={() => openDialogEmpresa(data.id)}
                        >
                            <FaEdit /> Editar
                        </DropdownMenuItem>
                        {/* <DropdownMenuItem
                            className="text-md [&>svg]:mr-2"
                            onClick={() => confirmDelete(data.id)}
                        >
                            <FaTrash /> Eliminar
                        </DropdownMenuItem> */}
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

    const statusFilterTemplate = (
        options: ColumnFilterElementTemplateOptions
    ) => {
        return (
            <DropDown
                value={options.value ?? null}
                options={states}
                floatLabel={false}
                onChange={(e) => options.filterCallback(e.value, options.index)}
                placeholder="Selecciona un estado"
                className="p-column-filter"
                showClear
            />
        );
    };

    const rowExpansionTemplate = (data: BusinessType) => {
        const emptyDocuments = !data.fachada && !data.licenciaFuncionamiento;

        return (
            <div className="p-3">
                <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                    <div className="mb-4 text-sm">
                        <h2 className="text-xl font-bold mb-2">
                            Información de la Empresa
                        </h2>

                        <p>
                            <span className="font-semibold">Sitio Web:</span>{" "}
                            {data.sitioWeb || "No especificado"}
                        </p>
                        <p>
                            <span className="font-semibold">Área:</span>{" "}
                            {data.area || "No especificado"}
                        </p>
                        <p>
                            <span className="font-semibold">Dirección:</span>{" "}
                            {data.direccion || "No especificado"}
                        </p>
                        <p>
                            <span className="font-semibold">NIT:</span>{" "}
                            {data.nit || "No especificado"}
                        </p>

                        <p>
                            <span className="font-semibold">
                                Cargo del Responsable:
                            </span>{" "}
                            {data.cargoResponsable || "No especificado"}
                        </p>
                        <p>
                            <span className="font-semibold">
                                Número de Personas a Cargo:
                            </span>{" "}
                            {data.nroPersonascargo || 0}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-2 ">Documentos</h2>
                        {emptyDocuments && (
                            <p className="text-red-500">
                                No se han subido documentos
                            </p>
                        )}

                        <div className="flex gap-4">
                            {data.fachada && (
                                <Popover>
                                    <PopoverTrigger>
                                        <Button>Fachada</Button>
                                    </PopoverTrigger>
                                    <PopoverContent>
                                        <Image
                                            src={getUrlImage(data.fachada)}
                                            imageClassName="w-40 h-40 object-contain"
                                            preview
                                        />
                                    </PopoverContent>
                                </Popover>
                            )}

                            {data.licenciaFuncionamiento && (
                                <Popover>
                                    <PopoverTrigger>
                                        <Button>
                                            Licencia de Funcionamiento
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent>
                                        <Image
                                            src={getUrlImage(
                                                data.licenciaFuncionamiento
                                            )}
                                            imageClassName="w-40 h-40 object-contain"
                                            preview
                                        />
                                    </PopoverContent>
                                </Popover>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const empresas = allEmpresasQuery.data ?? [];

    const sortedEmpresas = empresas.sort((a, b) => {
        if (
            a.perfil?.usuario?.fechaRegistro &&
            b.perfil?.usuario?.fechaRegistro
        ) {
            return (
                b.perfil.usuario.fechaRegistro.getTime() -
                a.perfil.usuario.fechaRegistro.getTime()
            );
        }
        return 0;
    });

    return (
        <div className="card">
            <DataTable
                value={sortedEmpresas}
                paginator
                loading={allEmpresasQuery.isLoading}
                rows={10}
                rowsPerPageOptions={[5, 10, 25, 50]}
                tableStyle={{ minWidth: "50rem" }}
                dataKey="id"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} registros"
                globalFilter={globalFilter?.trim() || ""}
                emptyMessage="No se han encontrado curriculums"
                header={header}
                // editMode="cell"
                removableSort
                sortField="perfil.usuario.estado"
                sortOrder={-1}
                expandedRows={expandedRows}
                onRowToggle={(e) => setExpandedRows(e.data)}
                rowExpansionTemplate={rowExpansionTemplate}
            >
                <Column expander style={{ width: "3rem" }} />
                <Column field="nombre" header="Empresa" sortable></Column>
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
                    body={(data: IEmpresa) =>
                        data.perfil?.usuario ? (
                            <UpdateStateUser user={data.perfil?.usuario} />
                        ) : (
                            "N/A"
                        )
                    }
                    //                    editor={(options) => estadoEditor(options)}
                    //  onCellEditComplete={onCellEditComplete}
                    filter
                    showFilterMatchModes={false}
                    showFilterOperator={false}
                    showAddButton={false}
                    filterMenuStyle={{ width: "14rem" }}
                    filterElement={statusFilterTemplate}
                ></Column>
                <Column body={actionsTemplate}></Column>
            </DataTable>

            {dialogEmpresa && (
                <Dialog
                    visible={dialogEmpresa}
                    header={"Nueva Empresa"}
                    className="p-fluid w-full md:max-w-5xl h-full"
                    // footer={productDialogFooter}
                    blockScroll
                    onHide={hideDialogEmpresa}
                >
                    <FormRegisterEmpresa
                        id={idEmpresa}
                        onComplete={hideDialogEmpresa}
                    />
                </Dialog>
            )}
        </div>
    );
};

export default Empresas;
