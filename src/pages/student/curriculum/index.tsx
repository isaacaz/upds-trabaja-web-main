import { Column, ColumnEditorOptions, ColumnEvent } from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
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
    FaTimes,
} from "react-icons/fa";
import { Button } from "primereact/button";
import { CiSearch } from "react-icons/ci";
import { FaTrash } from "react-icons/fa6";
import { ICurriculumGral } from "../../../types/curriculum/curriculum";
import { useCurriculums } from "../../../hooks/useCurriculums";
import { routesNames } from "../../../routes/routesName";
import { Link, useNavigate } from "react-router-dom";
import CustomInputText, {
    CustomInputDropDown,
} from "../../../components/CustomInputText";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../../components/MenuDropdown";
import { IoRefresh } from "react-icons/io5";
import { privacidades } from "../../../data/privacidades";
import curriculumService from "@/services/curriculumService";

const Curriculums = () => {
    const navigate = useNavigate();

    const {
        meCurriculumsQuery,
        curriculumDeleteMutation,
        curriculumUpdateMutation,
    } = useCurriculums({
        params: {},
        query: ["meCurriculumsQuery"],
    });

    const [globalFilter, setGlobalFilter] = useState<string>("");

    const stateTemplate = (data: ICurriculumGral) => {
        //const isActive = data.state;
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
                value={isActive ? "Activo" : "Inactivo"}
                rounded
                className="px-2"
            />
        );
    };

    const privacityTemplate = (data: ICurriculumGral) => {
        return (
            <p className="max-w-[15rem]">
                {privacidades.find((x) => x.value == data.privacidad)?.label}
                {/* <CustomInputDropDown
                value={data.privacidad}
                options={privacidades}
                placeholder="Selecciona la privacidad...."
                className="max-w-[15rem]"
            /> */}
            </p>
        );
    };

    const privacityEditor = (options: ColumnEditorOptions) => {
        return (
            <CustomInputDropDown
                value={options.value}
                options={privacidades}
                placeholder="Selecciona la privacidad...."
                className="max-w-[15rem]"
                onChange={(e) =>
                    options.editorCallback &&
                    options.editorCallback(e.target.value)
                }
            />
        );
    };

    const header = (
        <>
            <div className="flex flex-col gap-6 justify-between">
                <div className="flex justify-between">
                    <h2 className="text-2xl">Mis Curriculums</h2>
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
                    <Link
                        to={routesNames.CANDIDATO.CURRICULUM.CREATE_FORM.href}
                    >
                        <Button rounded className="flex items-center gap-2">
                            Crear Nuevo <FaPlus size={15} />
                        </Button>
                    </Link>
                </div>
            </div>
        </>
    );

    const deleteCurriculum = (id: number) => {
        curriculumDeleteMutation.mutate(id);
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

    const actionsTemplate = (data: ICurriculumGral) => {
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

    const curriculums = meCurriculumsQuery.data ?? [];

    const onCellEditComplete = async (e: ColumnEvent) => {
        const {
            rowData,
            newValue,
            field,
            value,
            originalEvent: event,
            newRowData,
        } = e;

        switch (field) {
            case "quantity":
            case "privacidad":
                if (value !== newValue) {
                    rowData[field] = newValue;
                    curriculumUpdateMutation
                        .mutateAsync(newRowData)
                        .catch(() => (rowData[field] = value));
                }

                break;

            default:
                if (newValue.trim().length > 0) rowData[field] = newValue;
                else event.preventDefault();
                break;
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="card">
                <DataTable
                    value={curriculums}
                    paginator
                    loading={meCurriculumsQuery.isLoading}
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
                    <Column field="titulo" header="Título" sortable></Column>
                    <Column field="carrera" header="Carrera" sortable></Column>
                    <Column
                        field="pretencionSalarial"
                        header="Pretención Salarial"
                        sortable
                    ></Column>

                    <Column
                        field="privacidad"
                        header="Privacidad"
                        sortable
                        body={privacityTemplate}
                        editor={(options) => privacityEditor(options)}
                        onCellEditComplete={onCellEditComplete}
                    ></Column>
                    <Column
                        field="estado"
                        header="Estado"
                        sortable
                        body={stateTemplate}
                    ></Column>
                    <Column body={actionsTemplate}></Column>
                </DataTable>

                {/*  {dialogCharges && (
          <Dialog
            visible={dialogCharges}
            style={{ width: "32rem" }}
            breakpoints={{ "960px": "75vw", "641px": "90vw" }}
            header={idCharges ? "Editar Cobro" : "Nuevo Cobro"}
            modal
            className="p-fluid"
            // footer={productDialogFooter}
            blockScroll
            onHide={hideDialog}
          >
            <ModalCharges
              id={idCharges}
              hideDialog={hideDialog}
            />
          </Dialog>
        )}

        {dialogAnnouncement && (
          <Dialog
            visible={dialogAnnouncement}
            style={{ width: "32rem" }}
            breakpoints={{ "960px": "75vw", "641px": "90vw" }}
            header={"Nuevo Anuncio"}
            className="p-fluid"
            // footer={productDialogFooter}
            onHide={hideDialogAnnouncement}
          >
            <ModalAnnouncement
              idCharge={idCharges}
              hideDialog={hideDialogAnnouncement}
            />
          </Dialog>
        )} */}
            </div>
        </div>
    );
};

export default Curriculums;
