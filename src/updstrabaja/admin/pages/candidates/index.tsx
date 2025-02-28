import { useState } from "react";
import {
    Column,
    ColumnEditorOptions,
    ColumnEvent,
    ColumnFilterElementTemplateOptions,
} from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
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
import { CandidateType } from "@/updstrabaja/admin/types";
import { estados } from "@/data/estados";
import FormRegisterCandidate from "@/updstrabaja/admin/components/business/register-form";
import { patchFormatPath } from "@/helpers/patchFormatPath";
import { PatchFormatType } from "@/types/patch";
import { Dialog } from "primereact/dialog";
import { states, userStates } from "@/data/user-states";
import { useCandidates } from "@/updstrabaja/admin/hooks";
import { DropDown, InputText } from "@/components";
import UpdateStateUser from "../../components/business/update-state";
import { fullAddress } from "@/helpers/fullAddress";

const Candidates = () => {
    const navigate = useNavigate();

    const [idCandidate, setIdCandidate] = useState<number | undefined>(
        undefined
    );
    const [dialogCandidate, setDialogCandidate] = useState(false);

    const hideDialogCandidate = () => {
        setIdCandidate(undefined);
        setDialogCandidate(false);
    };

    const openDialogCandidate = (id?: number) => {
        setIdCandidate(id);
        setDialogCandidate(true);
    };

    const { candidatesQuery } = useCandidates();

    const [globalFilter, setGlobalFilter] = useState("");

    const stateTemplate = (data: CandidateType) => {
        //const stateStyle = userStates[data?.perfil?.usuario?.estado|| ""];
        const stateStyle = userStates["ACTIVO"];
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
                    <h2 className="text-2xl">Candidatos</h2>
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
                        onClick={() => openDialogCandidate()}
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
        //candidateDeleteMutation.mutate(id);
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

    const actionsTemplate = (data: CandidateType) => {
        /*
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
                            />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuLabel className="text-md">
                                    Acciones
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    className="text-md [&>svg]:mr-2"
                                    onClick={() => openDialogCandidate(data.id)}
                                >
                                    <FaEdit /> Editar
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    className="text-md [&>svg]:mr-2"
                                    onClick={() => confirmDelete(data.id)}
                                >
                                    <FaTrash /> Eliminar
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
        */
        return null;
    };

    const onCellEditComplete = async (e: ColumnEvent) => {
        const { rowData, newValue, field } = e;
        switch (field) {
            case "perfil.usuario.estado":
                rowData[field] = newValue;

                const data: PatchFormatType = {
                    path: patchFormatPath(field),
                    op: "replace",
                    value: newValue,
                };

                /*   candidatePatchMutation.mutate({
                    id: rowData.id,
                    data: [data],
                }); */
                break;
            default:
                break;
        }
    };

    const dateTemplate = (data: CandidateType) => {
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

    const candidates = candidatesQuery.data ?? [];

    return (
        <div className="card">
            <DataTable
                value={candidates}
                paginator
                loading={candidatesQuery.isLoading}
                rows={10}
                rowsPerPageOptions={[5, 10, 25, 50]}
                tableStyle={{ minWidth: "50rem" }}
                dataKey="id"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} registros"
                globalFilter={globalFilter?.trim() || ""}
                emptyMessage="No se han encontrado curriculums"
                header={header}
                editMode="cell"
                removableSort
                sortField="perfil.usuario.estado"
                sortOrder={-1}
            >
                <Column field="nombre" header="Nombre" sortable></Column>

                <Column
                    field="nroDocumento"
                    header="Doc. Identidad"
                    sortable
                ></Column>

                <Column
                    field="perfil.telefonoCelular"
                    header="Celular"
                    sortable
                ></Column>

                <Column
                    field="perfil.ciudad"
                    header="Ubicación"
                    body={(data: CandidateType) => fullAddress(data.perfil)}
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
                    body={(data: CandidateType) =>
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

            {dialogCandidate && (
                <Dialog
                    visible={dialogCandidate}
                    header={"Nueva Candidatura"}
                    className="p-fluid w-full md:max-w-5xl h-full"
                    // footer={productDialogFooter}
                    blockScroll
                    onHide={hideDialogCandidate}
                >
                    <FormRegisterCandidate
                        id={idCandidate}
                        onComplete={hideDialogCandidate}
                    />
                </Dialog>
            )}
        </div>
    );
};

export default Candidates;
