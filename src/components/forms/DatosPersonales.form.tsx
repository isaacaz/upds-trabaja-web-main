import { Controller, useForm } from "react-hook-form";
import { Button } from "primereact/button";
import { FaSave } from "react-icons/fa";
import {
    InputText,
    DropDown,
    InputTextArea,
    Calendar,
} from "@/components/ui/CustomInput/";
import { useAuth, usePersonas } from "@/hooks";
import { sexos, paises, estadosCiviles } from "@/data";
import { PersonaIcons } from "@/views/icons/persona.icons";
import { IFormPersona } from "@/types";
import { InputSwitch } from "primereact/inputswitch";

const DatosPersonalesForm = () => {
    const { perfil, onRefresh } = useAuth();

    const { personaUpdateMutation } = usePersonas({
        params: {},
    });
    const { handleSubmit, control } = useForm<IFormPersona>({
        mode: "onChange",
        defaultValues: {
            ...perfil,
        },
    });

    const onSubmit = async (data: IFormPersona) => {
        console.log("🚀 ~ onSubmit ~ data:", data);
        if (!perfil?.id) return;

        await personaUpdateMutation.mutateAsync({
            id: perfil.id,
            data,
        });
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

                        <div className="col-span-1  ">
                            <InputText
                                value={perfil?.nombre}
                                label="Nombre"
                                icon={<PersonaIcons campo="nombre" />}
                                disabled
                            />
                        </div>

                        <div className="col-span-1 ">
                            <InputText
                                value={perfil?.apellido}
                                label="Apellidos"
                                icon={<PersonaIcons campo="apellido" />}
                                disabled
                            />
                        </div>

                        <div className="">
                            <InputText
                                value={perfil?.tipoDocumento}
                                label="Tipo Documento"
                                icon={<PersonaIcons campo="tipoDocumento" />}
                                disabled
                            />
                        </div>

                        <div className="">
                            <InputText
                                value={perfil?.nroDocumento}
                                label="Documento de identidad"
                                icon={<PersonaIcons campo="nroDocumento" />}
                                disabled
                            />
                        </div>

                        <div className=" ">
                            <Controller
                                name="fechaNacimiento"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <Calendar
                                        {...field}
                                        value={field.value}
                                        label="Fecha Nacimiento"
                                        error={error?.message}
                                        icon={
                                            <PersonaIcons campo="fechaNacimiento" />
                                        }
                                    />
                                )}
                            />
                        </div>

                        <div className=" ">
                            <Controller
                                name="nacionalidad"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <DropDown
                                        {...field}
                                        inputRef={field.ref}
                                        options={paises}
                                        optionLabel="nacionalidad"
                                        optionValue="nacionalidad"
                                        filter
                                        filterPlaceholder="Buscar Nacionalidad..."
                                        filterClearIcon
                                        clearIcon
                                        virtualScrollerOptions={{
                                            itemSize: 38,
                                        }}
                                        label="Nacionalidad"
                                        error={error?.message}
                                        icon={
                                            <PersonaIcons campo="nacionalidad" />
                                        }
                                    />
                                )}
                            />
                        </div>

                        <div className=" ">
                            <Controller
                                name="sexo"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <DropDown
                                        {...field}
                                        options={sexos}
                                        label="Sexo"
                                        error={error?.message}
                                        icon={<PersonaIcons campo="sexo" />}
                                    />
                                )}
                            />
                        </div>

                        <div className="">
                            <Controller
                                name="estadoCivil"
                                control={control}
                                rules={{ required: "El campo es requerido" }}
                                render={({ field, fieldState: { error } }) => (
                                    <DropDown
                                        {...field}
                                        options={estadosCiviles}
                                        label="Estado Civil"
                                        error={error?.message}
                                        placeholder="Seleccionar Estado Civil"
                                        icon={
                                            <PersonaIcons campo="estadoCivil" />
                                        }
                                        /*    icon={<BsCreditCard2Front />} */
                                    />
                                )}
                            />
                        </div>

                        <div className="col-span-1">
                            <Controller
                                name="licenciaVehiculo"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <div className="flex items-center gap-4  justify-between">
                                        <label
                                            htmlFor=""
                                            className="flex gap-2 items-center"
                                        >
                                            <PersonaIcons campo="licenciaVehiculo" />
                                            Licencia Vehiculo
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

                        <div className="col-span-1">
                            <Controller
                                name="licenciaMotocicleta"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <div className="flex items-center gap-4 justify-between">
                                        <label
                                            htmlFor=""
                                            className="flex gap-2 items-center"
                                        >
                                            <PersonaIcons campo="licenciaMotocicleta" />
                                            Licencia Vehiculo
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
export default DatosPersonalesForm;
