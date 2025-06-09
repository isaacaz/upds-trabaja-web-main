import { Controller, useForm } from "react-hook-form";
import { Button } from "primereact/button";
import { FaGlobe, FaSave } from "react-icons/fa";
import {
    InputText,
    DropDown,
    InputTextArea,
    Calendar,
} from "@/components/ui/CustomInput/";
import { useAuth, useEmpresas, usePersonas } from "@/hooks";
import { sexos, paises, estadosCiviles } from "@/data";
import { PersonaIcons } from "@/views/icons/persona.icons";
import { IEmpresa, IFormEmpresa, IFormPersona } from "@/types";
import { InputSwitch } from "primereact/inputswitch";
import { areasEmpresariales } from "@/data/areas";
import { BiWorld } from "react-icons/bi";
import { Divider } from "primereact/divider";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { Circle } from "lucide-react";
import { useCategorias } from "@/hooks";

const FormBussinesInfo = () => {
    const { perfil, onRefresh } = useAuth();
    console.log("🚀 ~ FormBussinesData ~ perfil:", perfil);

    // const client = useQueryClient();

    const bussines = perfil as unknown as IEmpresa;

    const { empresaUpdateInfoMutation } = useEmpresas({
        params: {},
    });
    const { handleSubmit, control } = useForm<IEmpresa>({
        mode: "onChange",
        defaultValues: {
    ...bussines,
    nit: bussines?.nit ?? "", // fuerza "" si es undefined o null
}

    });

    const { categoriasQuery } = useCategorias({
                params: {},
                query: ["categoriasQuery"],
            });

    const categorias = categoriasQuery.data

    const onSubmit = async (data: IEmpresa) => {
        console.log("🚀 ~ onSubmit ~ data:", data);
        if (!perfil?.id) return;

        await empresaUpdateInfoMutation.mutateAsync(data);
        onRefresh();
    };

    return (
        <div className="">
            <div className="mb-5">
                <h3 className="mb-2 text-xl font-semibold dark:text-white">
                    Datos Personales
                </h3>
                <small>
                    Mantén tus datos personales actualizados para garantizar una
                    mejor experiencia. La información precisa es esencial para
                    brindarte el mejor servicio posible.
                </small>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
                <>
                    <div className="grid md:grid-cols-2 space-y-1 mt-10 gap-8">
                        <div className="hidden"></div>

                        <div className=" ">
                            <Controller
                                name="nombre"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="Nombre"
                                        icon={<PersonaIcons campo="nombre" />}
                                        error={error?.message}
                                    />
                                )}
                            />
                        </div>

                        <div className=" ">
                            <Controller
                                name="nit"
                                control={control}
                                // rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="NIT"
                                        icon={<PersonaIcons campo="nombre" />}
                                        error={error?.message}
                                    />
                                )}
                            />
                        </div>

                        <div className=" ">
                            <Controller
                                name="area"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <DropDown
                                        {...field}
                                        inputRef={field.ref}
                                        options={categorias}
                                        optionLabel="nombre"
                                        optionValue="nombre"
                                        filter
                                        filterPlaceholder="Buscar rubro..."
                                        filterClearIcon
                                        clearIcon
                                        label="Rubro"
                                        virtualScrollerOptions={{
                                            itemSize: 38,
                                        }}
                                        error={error?.message}
                                        icon={<FaGlobe />}
                                        placeholder="Seleccionar rubro"
                                    />
                                )}
                            />
                        </div>

                        <div>
                            <Controller
                                name="sitioWeb"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="Sitio web"
                                        error={error?.message}
                                        icon={<BiWorld />}
                                    />
                                )}
                            />
                        </div>

                        {/*    <div className="col-span-2 ">
                            <Controller
                                name="perfil.descripcion"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputTextArea
                                        {...field}
                                        value={field.value || ""}
                                        label="Descripcion"
                                        icon={<PersonaIcons campo="nombre" />}
                                        error={error?.message}
                                        rows={5}
                                        className="max-h-60"
                                    />
                                )}
                            />
                        </div>
 */}
                        <div className="md:col-span-2">
                            <Controller
                                name="direccion"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputTextArea
                                        {...field}
                                        value={field.value || ""}
                                        label="Dirección"
                                        error={error?.message}
                                        rows={5}
                                        className="max-h-60"
                                    />
                                )}
                            />
                        </div>

                        <Divider className="md:col-span-2 !mb-3" />

                        <div className="">
                            <Controller
                                name="responsable"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="Responsable"
                                        error={error?.message}
                                        icon={<PersonaIcons campo="nombre" />}
                                        withAsterisk
                                    />
                                )}
                            />
                        </div>

                        <div className="">
                            <Controller
                                name="cargoResponsable"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <InputText
                                        {...field}
                                        value={field.value || ""}
                                        label="Cargo Responsable"
                                        error={error?.message}
                                        icon={
                                            <PersonaIcons campo="profesionOcupacion" />
                                        }
                                        withAsterisk
                                    />
                                )}
                            />
                        </div>
                    </div>

                    <div className="flex justify-between">
                        <div></div>

                        <Button className="w-fit flex gap-1 items-center mt-5">
                            Guardar <FaSave />
                        </Button>
                    </div>
                </>
            </form>
        </div>
    );
};
export default FormBussinesInfo;
