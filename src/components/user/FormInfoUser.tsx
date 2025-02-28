import { Controller, useForm } from "react-hook-form";
import CustomInputText, { CustomInputDropDown } from "../CustomInputText";
import { IPerfil } from "../../types/user";
import { InputSwitch } from "primereact/inputswitch";
import { Calendar } from "primereact/calendar";
import { Dialog } from "primereact/dialog";
import { useEffect, useState } from "react";
import { sexos } from "../../data/sexo";
import { tiposDocumentos } from "../../data/tiposDocumentos";
import { usePersonas } from "../../hooks/usePersonas";
import { Button } from "primereact/button";
import { IPersona } from "../../types/persona/persona";
import { useAuth } from "@/hooks";
import ProfileTabs from "@/pages/student/profile/profile-tabs";

const FormInfoUser = () => {
    const { control, reset, handleSubmit } = useForm<IPersona>({
        mode: "onChange",
    });

    const { perfil } = useAuth();

    const { personaQuery } = usePersonas({
        id: Number(perfil?.id),
        params: {
            include: "Perfil",
        },
    });

    const onSubmit = (data: IPersona) => {
        //   personaUpdateMutation.mutate(data);
    };

    useEffect(() => {
        if (personaQuery.data) {
            reset(personaQuery.data);
        }
    }, [personaQuery.data]);

    if (personaQuery.isLoading) return <h1>RGANDOCA</h1>;
    return (
        <>
            <ProfileTabs />
            {/* <form className="p-fluid mt-5" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1">
                    <div className="hidden"></div>

                    <div className="col-span-1">
                        <img
                            className="w-40 h-40 "
                            src="https://th.bing.com/th/id/R.b2b34517339101a111716be1c203f354?rik=e5WHTShSpipi3Q&pid=ImgRaw&r=0"
                            alt=""
                        />
                    </div>

                    <div className=" md:col-span-1 lg:col-span-3 flex flex-col gap-8">
                        <Controller
                            name="nombre"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Nombre"
                                    error={error?.message}
                                />
                            )}
                        />

                        <Controller
                            name="apellido"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Apellido"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>



                    <div className="lg:col-span-2">
                        <Controller
                            name="tipoDocumento"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputDropDown
                                    {...field}
                                    label="Tipo de Documento"
                                    options={tiposDocumentos}
                                    placeholder="Selecciona el tipo de documento"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="nroDocumento"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Numero de Documento"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 ">
                        <Controller
                            name="sexo"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputDropDown
                                    {...field}
                                    label="Sexo"
                                    options={sexos}
                                    placeholder="Selecciona tu sexo "
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="fechaNacimiento"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <Calendar
                                    {...field}
                                    value={field.value}
                                    //label="fechaNacimiento"
                                    //error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="nacionalidad"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="nacionalidad"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="estadoCivil"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="estadoCivil"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="profesionOcupacion"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="profesionOcupacion"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-2">
                        <Controller
                            name="direccion"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="direccion"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-2 flex justify-evenly">
                        <div className="col-span-1">
                            <Controller
                                name="licenciaVehiculo"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <div className="flex flex-col items-center">
                                        <label htmlFor="">
                                            licenciaVehiculos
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
                                    <div className="flex flex-col items-center">
                                        <label htmlFor="">
                                            licenciaMotocicleta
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
                    </div>

                    <div className="col-span-1 lg:col-span-4">
                        <hr className="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700 " />
                    </div>


                    <div className="lg:col-span-2">
                        <Controller
                            name="perfil.descripcion"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Descripcion"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>
                    <div className="col-span-1">
                        <Controller
                            name="perfil.pais"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Pais"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="perfil.ciudad"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Ciudad"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="perfil.estadoRegion"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Estado Region"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="perfil.telefonoCelular"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="telfCelular"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="perfil.telefonoFijo"
                            control={control}
                            rules={{ required: "Required" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="telfOficina"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>
                </div>

                <Button label="Actualizar Cambios" className="mt-5" />
            </form> */}
        </>
    );
};
export default FormInfoUser;
