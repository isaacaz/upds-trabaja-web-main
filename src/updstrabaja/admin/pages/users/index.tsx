import { useCallback, useState } from "react";
import { Column, ColumnFilterElementTemplateOptions } from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
import { FaEdit, FaEllipsisV, FaInfoCircle, FaPlus } from "react-icons/fa";
import { Button } from "primereact/button";
import { FaTrash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/MenuDropdown";
import { UserType } from "@/updstrabaja/admin/types";
import { Dialog } from "primereact/dialog";
import { states } from "@/data/user-states";
import { useUsersNEXT } from "@/updstrabaja/admin/hooks";
import { DropDown, InputText } from "@/components";
import UpdateStateUser from "../../components/business/update-state";
import FormUser from "../../components/users/form";
import { useAuth } from "@/hooks";
import { UpdateRoleUser } from "../../components/business/update-role";

const Users = () => {
    const navigate = useNavigate();
    const { status, onRefresh, token, onLogout, usuario } = useAuth();
    const [idUser, setIdUser] = useState<number | undefined>(undefined);
    const [dialogUser, setDialogUser] = useState(false);

    const hideDialogUser = () => {
        setIdUser(undefined);
        setDialogUser(false);
    };

    const openDialogUser = (id?: number) => {
        setIdUser(id);
        setDialogUser(true);
    };

    const { usersQuery } = useUsersNEXT({
        params: {
            include: "Perfil",
        },
    });

    const [globalFilter, setGlobalFilter] = useState("");

    const header = (
        <>
            <div className="flex flex-col gap-6 justify-between">
                <div className="flex justify-between">
                    <h2 className="text-2xl">Usuarios</h2>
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

                    {usuario.rol == "SUPERADMIN" ? (
                        <Button
                            onClick={() => openDialogUser()}
                            rounded
                            className="flex items-center gap-2"
                        >
                            Crear Nuevo <FaPlus size={15} />
                        </Button>
                    ) : (
                        <></>
                    )}
                </div>
            </div>
        </>
    );

    const deleteCurriculum = (id: number) => {
        //userDeleteMutation.mutate(id);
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

    const actionsTemplate = (data: UserType) => {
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
                            onClick={() => openDialogUser(data.id)}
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

    // reemplazar por el componente
    const roleBody = (data: UserType) => <UpdateRoleUser user={data} />;

    const dateTemplate = (data: UserType) => {
        return <p>{data?.fechaRegistro?.toLocaleDateString("es-Es")}</p>;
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

    // const roleFilterTemplate = (
    //     options: ColumnFilterElementTemplateOptions
    // ) => {
    //     return (
    //         <DropDown
    //             value={options.value ?? null}
    //             options={states}
    //             floatLabel={false}
    //             onChange={(e) => options.filterCallback(e.value, options.index)}
    //             placeholder="Selecciona un estado"
    //             className="p-column-filter"
    //             showClear
    //         />
    //     );
    // };

    const statusBody = (data: UserType) => <UpdateStateUser user={data} />;

    const users = usersQuery.data ?? [];

    return (
        <div className="card">
            <DataTable
                value={users}
                paginator
                loading={usersQuery.isLoading}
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
                <Column field="correo" header="Correo" sortable></Column>
                <Column field="rol" header="Rol" sortable></Column>

                <Column
                    field="perfil.usuario.fechaRegistro"
                    header="Registro"
                    sortable
                    body={dateTemplate}
                ></Column>

                <Column
                    field="estado"
                    header="Estado"
                    sortable
                    align={"center"}
                    body={statusBody}
                    filter
                    showFilterMatchModes={false}
                    showFilterOperator={false}
                    showAddButton={false}
                    filterMenuStyle={{ width: "14rem" }}
                    filterElement={statusFilterTemplate}
                ></Column>
                {/* <Column
                    field="tipoUsuario"
                    header="Tipo"
                    sortable
                    align={"center"}
                    filter
                    body={roleBody}
                ></Column> */}
                {/* Insertar un column body para renderizar el componente SELECT ROL */}
            </DataTable>

            {dialogUser && (
                <Dialog
                    visible={dialogUser}
                    header={"Nuevo Administrador"}
                    className="p-fluid w-full md:max-w-5xl h-full"
                    contentClassName="pt-10"
                    // footer={productDialogFooter}
                    blockScroll
                    onHide={hideDialogUser}
                >
                    <FormUser id={idUser} onComplete={hideDialogUser} />
                </Dialog>
            )}
        </div>
    );
};

export default Users;
