import { Button } from "primereact/button";
import { ProgressSpinner } from "primereact/progressspinner";
import { Controller, useForm } from "react-hook-form";
import { InputSwitch } from "primereact/inputswitch";

import { IConvocatoria } from "../../../types/convocatoria/convocatoria";
import {
    AutoComplete,
    Calendar,
    DropDown,
    MultiSelect,
    InputTextArea,
    InputText,
} from "@/components/ui/CustomInput";
import { useCategorias } from "../../../hooks/useCategorias";
import { contratos } from "../../../data/contratos";
import { rangoSueldos } from "../../../data/rangoSueldos";
import { aniosExperiencia } from "../../../data/aniosExperiencia";
import { periodos } from "../../../data/periodos";

import { cn } from "@/helpers";
import { useConvocatorias } from "../../../hooks/useConvocatorias";
import { useEffect, useMemo, useState } from "react";
import { FaTimes, FaTrashRestore } from "react-icons/fa";
import { useAuth } from "../../../hooks";
import { addDays } from "date-fns";
import { paises } from "../../../data/paises";
import { departamentos } from "../../../data/departamentos";
import { Chips } from "primereact/chips";

interface Props {
    id: number | undefined;
    hideDialog: () => void;
}

const initialConvocatoria = {
    id: 0,
    titulo: "",
    contrato: "",
    descripcion: "",
    rangoSueldos: "",
    experienciaMinima: null,
    periodo: "",
    pais: "Bolivia",
    estadoRegion: null,
    ciudad: "",
    correoEnvioPostulaciones: "",
    estado: "",
    idEmpresa: 0,
    fechaExpiracion: addDays(new Date(), 5),
    teletrabajo: false,
    postulaciones: [],
    categorias: [],
    keywords: [],
};

const ModalConvocatoria = ({ id, hideDialog }: Props) => {
    const { usuario } = useAuth();

    const { categoriasQuery } = useCategorias({
        params: {},
        query: ["categoriasQuery"],
    });

    const {
        convocatoriaQuery,
        convocatoriaCreateMutation,
        convocatoriaUpdateMutation,
    } = useConvocatorias({
        id,
        params: {
            include: "Categorias",
        },
        query: ["convocatoriaQuery"],
    });

    const isEdit = !!id || !!convocatoriaQuery.data?.id;

    const defaultValues = !id
        ? {
              ...initialConvocatoria,
              correoEnvioPostulaciones: usuario.correo,
          }
        : {};

    const { handleSubmit, reset, control, watch, getValues, setValue } =
        useForm<IConvocatoria>({
            mode: "onChange",
            defaultValues,
        });

    const onSubmit = async (data: IConvocatoria) => {
        console.log("🚀 ~ onSubmit ~ data:", data);

        if (isEdit) {
            await convocatoriaUpdateMutation.mutateAsync(data);
        } else {
            await convocatoriaCreateMutation.mutateAsync(data);
        }
        hideDialog();
    };

    useEffect(() => {
        if (convocatoriaQuery.data) {
            console.log(
                "🚀 ~ useEffect ~ convocatoriaQuery.data:",
                convocatoriaQuery.data
            );
            reset(convocatoriaQuery.data);
        }
    }, [convocatoriaQuery.data]);

    useEffect(() => {
        const contrato = getValues("contrato");
        if (contrato !== "Consultaría") {
            //@ts-expect-error
            setValue("periodo", undefined);
        }
    }, [watch("contrato")]);

    if (convocatoriaQuery.isLoading) return <h1>LOADER</h1>;
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-fluid flex-col space-y-4 my-8 "
        >
            <div className="p-fluid mt-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1">
                    <div className="hidden"></div>
                    <div className="lg:col-span-2">
                        <Controller
                            name="titulo"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value ?? ""}
                                    label="Título del empleo"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name={`contrato`}
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    label="Contrato"
                                    options={contratos}
                                    placeholder="Contrato...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="rangoSueldos"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    label="Rango de sueldo"
                                    options={rangoSueldos}
                                    placeholder="Selecciona un rango de sueldos...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="span-1 md:col-span-1 lg:col-span-2">
                        <Controller
                            name={`experienciaMinima`}
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    label="Experiencia Mínima"
                                    options={aniosExperiencia}
                                    placeholder="Selecciona la experiencia mínima...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 md:col-span-2 ">
                        <Controller
                            name={`periodo`}
                            control={control}
                            rules={{
                                required:
                                    watch("contrato") == "Consultaría"
                                        ? "El campo es requerido"
                                        : false,
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    disabled={
                                        watch("contrato") !== "Consultaría"
                                    }
                                    label="Periodo"
                                    options={periodos}
                                    placeholder="Selecciona el periodo...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <Controller
                            name="categorias"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <MultiSelect
                                    {...field}
                                    value={field.value}
                                    disabled={categoriasQuery.isLoading}
                                    filter
                                    showClear
                                    showSelectAll={false}
                                    display="chip"
                                    optionLabel="nombre"
                                    options={categoriasQuery.data}
                                    label="Categorías"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <Controller
                            name="descripcion"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                minLength: {
                                    value: 10,
                                    message:
                                        "La descripción debe tener al menos 10 caracteres",
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputTextArea
                                    {...field}
                                    id={field.name}
                                    rows={5}
                                    className="max-h-[20rem]"
                                    autoResize
                                    label="Descripción del empleo"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 lg:col-span-2">
                        <Controller
                            name="pais"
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
                                    virtualScrollerOptions={{ itemSize: 38 }}
                                    label="País"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="estadoRegion"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <>
                                    {watch("pais") === "Bolivia" ? (
                                        <DropDown
                                            {...field}
                                            filter
                                            filterPlaceholder="Buscar Departamento..."
                                            filterClearIcon
                                            options={departamentos}
                                            value={field.value || ""}
                                            label="Departamento"
                                            error={error?.message}
                                        />
                                    ) : (
                                        <InputText
                                            {...field}
                                            value={field.value ?? ""}
                                            label="Departamento"
                                            error={error?.message}
                                        />
                                    )}
                                </>
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="ciudad"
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
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-2">
                        <Controller
                            name="fechaExpiracion"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <Calendar
                                    {...field}
                                    value={field.value || ""}
                                    onChange={(e) =>
                                        e.value && field.onChange(e.value)
                                    }
                                    showTime
                                    hourFormat="24"
                                    dateFormat="dd/mm/yy"
                                    minDate={new Date()}
                                    hideOnDateTimeSelect
                                    label="Expiración de convocatoria"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-1">
                        <Controller
                            name="correoEnvioPostulaciones"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                pattern: /^\S+@\S+$/i,
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Correo para envío de postulaciones"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>
                    <div className="col-span-1">
                        <Controller
                            name="teletrabajo"
                            control={control}
                            defaultValue={false}
                            render={({ field }) => (
                                <div className="flex items-center gap-3">
                                    <label htmlFor="" className="text-md">
                                        Teletrabajo
                                    </label>
                                    <InputSwitch
                                        inputId={field.name}
                                        checked={field.value}
                                        inputRef={field.ref}
                                        onChange={(e) =>
                                            field.onChange(e.value)
                                        }
                                    />
                                </div>
                            )}
                        />
                    </div>
                    <div className="lg:col-span-3 md:col-span-2">
                        <Controller
                            name="keywords"
                            control={control}
                            render={({ field, fieldState }) => (
                                <>
                                    <span className="p-float-label">
                                        <Chips
                                            id={field.name}
                                            name={field.name}
                                            value={field.value}
                                            maxLength={8}
                                            max={8}
                                            onChange={(e) =>
                                                field.onChange(e.value)
                                            }
                                            tooltip="Preseiona enter para insertar una palabra clave"
                                            tooltipOptions={{
                                                position: "top",
                                            }}
                                            className={cn({
                                                "p-invalid": fieldState.error,
                                            })}
                                            separator=","
                                            placeholder="Ej. 🙌Buen ambiente, ⏰Horario Flexible, 📈Empresa en crecimiento"
                                        />
                                        <label htmlFor="Palabras Clave">
                                            Palabras Clave
                                        </label>
                                    </span>
                                </>
                            )}
                        />
                    </div>
                </div>
            </div>
            <div className="flex justify-end">
                {/* <div className="flex gap-2">
                    <Button
                        type="button"
                        label="Cerrar"
                        className="w-fit"
                        text
                        severity="danger"
                        icon={<FaTimes />}
                    />
                    <Button
                        type="button"
                        label="Limpiar Campos"
                        className="w-fit"
                        text
                        severity="secondary"
                        icon={<FaTrashRestore />}
                    />
                </div> */}
                <Button
                    type="submit"
                    label="Guardar"
                    className="w-fit"
                    /*  loading={
                announcementCreateMutation.isPending ||
                announcementUpdateMutation.isPending
            } */
                />
            </div>
        </form>
    );
};

export default ModalConvocatoria;
