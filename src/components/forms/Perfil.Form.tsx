import { Controller, useForm } from "react-hook-form";
import { Button } from "primereact/button";
import { FaSave } from "react-icons/fa";
import {
    InputText,
    DropDown,
    InputTextArea,
} from "@/components/ui/CustomInput/";
import { useAuth } from "@/hooks";
import { paises, departamentos } from "@/data";
import { GeneralIcons } from "@/views/icons";
import { IFormPersona, IPerfilDetalle } from "@/types";
import { IFormPerfil } from "@/types/perfil";
import { initialPerfil } from "@/data/perfil/initialData";
import { useProfile } from "@/hooks/useProfile";
import { FormProfileType } from "@/updstrabaja/admin/types";

const PerfilForm = () => {
    const { perfil, onRefresh } = useAuth();

    const perfilData = perfil?.perfil || initialPerfil;

    const { profileUpdateMutation } = useProfile();

    const {
        id,
        descripcion,
        pais,
        estadoRegion,
        ciudad,
        telefonoCelular,
        telefonoFijo,
        foto,
    } = perfilData;

    const defaultValues: IFormPerfil = {
        descripcion,
        pais,
        estadoRegion,
        ciudad,
        telefonoCelular,
        telefonoFijo,
        foto,
    };
    const { handleSubmit, control, watch } = useForm<FormProfileType>({
        mode: "onChange",
        defaultValues,
    });

    const onSubmit = async (data: FormProfileType) => {
        console.log("🚀 ~ onSubmit ~ data:", data);

        if (!perfilData.id) return;

        await profileUpdateMutation.mutateAsync({
            id: perfilData.id,
            data,
        });
        onRefresh();
    };

    return (
        <div className="">
            <div className="mb-5">
                <h3 className="mb-2 text-xl font-semibold dark:text-white">
                    Información General
                </h3>
                <small>
                    Completa la información general para personalizar tu
                    experiencia. Asegúrate de proporcionar detalles precisos,
                    como tu ubicacion y telefonos de contacto para que para que
                    podamos ofrecerte servicios adaptados a tus necesidades y
                    ubicación.
                </small>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
                <>
                    <div className="grid md:grid-cols-2 space-y-1 mt-10 gap-8">
                        <div className="hidden"></div>

                        <div className=" md:col-span-2">
                            <Controller
                                name="pais"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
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
                                        virtualScrollerOptions={{
                                            itemSize: 38,
                                        }}
                                        label="País Residencia"
                                        error={error?.message}
                                        icon={<GeneralIcons campo="pais" />}
                                        withAsterisk
                                    />
                                )}
                            />
                        </div>

                        <div className=" md:col-span-1">
                            <Controller
                                name="estadoRegion"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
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
                                                icon={
                                                    <GeneralIcons campo="departamento" />
                                                }
                                                withAsterisk
                                            />
                                        ) : (
                                            <InputText
                                                {...field}
                                                value={field.value ?? ""}
                                                label="Departamento"
                                                error={error?.message}
                                                icon={
                                                    <GeneralIcons campo="departamento" />
                                                }
                                                withAsterisk
                                            />
                                        )}
                                    </>
                                )}
                            />
                        </div>

                        <div className=" md:col-span-1">
                            <Controller
                                name="ciudad"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="Ciudad"
                                        error={error?.message}
                                        icon={<GeneralIcons campo="ciudad" />}
                                        withAsterisk
                                    />
                                )}
                            />
                        </div>

                        <div className="md:col-span-1">
                            <Controller
                                name="telefonoCelular"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="Celular"
                                        error={error?.message}
                                        icon={<GeneralIcons campo="celular" />}
                                        withAsterisk
                                    />
                                )}
                            />
                        </div>

                        <div className="md:col-span-1">
                            <Controller
                                name="telefonoFijo"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="Teléfono"
                                        error={error?.message}
                                        icon={<GeneralIcons campo="telefono" />}
                                    />
                                )}
                            />
                        </div>

                        <div className="md:col-span-2">
                            <Controller
                                name="descripcion"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <InputTextArea
                                        {...field}
                                        value={field.value || ""}
                                        label="Descripcion"
                                        error={error?.message}
                                        rows={5}
                                        className="max-h-60"
                                    />
                                )}
                            />
                        </div>
                    </div>

                    <div className="flex justify-between">
                        <div />
                        <Button className="w-fit flex gap-1 items-center mt-5">
                            Guardar <FaSave />
                        </Button>
                    </div>
                </>
            </form>
        </div>
    );
};
export default PerfilForm;
