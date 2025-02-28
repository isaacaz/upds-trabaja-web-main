import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";

import {
    Password,
    InputTextArea,
    InputText,
    DropDown,
} from "@/components/ui/CustomInput";
import { Button } from "primereact/button";
import {
    FaArrowLeft,
    FaArrowRight,
    FaCheck,
    FaIdCard,
    FaInfoCircle,
    FaUser,
} from "react-icons/fa";
import { BiImage } from "react-icons/bi";
import { Checkbox } from "primereact/checkbox";
import { Divider } from "primereact/divider";
import { TabPanel, TabView, TabViewTabChangeEvent } from "primereact/tabview";

import { useEmpresas, useUpdateUser } from "@/updstrabaja/admin/hooks";

import { paises } from "@/data/paises";
import { departamentos } from "@/data/departamentos";
import { initialEmpresa } from "@/data/empresa/initialData";
import { areasEmpresariales } from "@/data/areas";

import {
    BusinessIcons,
    GeneralIcons,
    PersonaIcons,
    ProfileIcons,
    UserIcons,
} from "@/views/icons";

import { cn } from "@/helpers";
import { FormUserType } from "@/updstrabaja/admin/types";
import { states } from "@/data/user-states";
import { useUserNEXT, useCreateUser } from "@/updstrabaja/admin/hooks";

const validateTelephone = {
    value: /^[0-9]{7,}$/,
    message: "Ingrese un número de celular válido con al menos 7 dígitos",
};

const validateEmail = {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Ingrese un correo electrónico válido",
};

type Props = {
    id?: number;
    onSuccess?: () => void;
    onComplete?: () => void;
    onError?: () => void;
};

const FormUser: React.FC<Props> = (props) => {
    const { id, onComplete, onError, onSuccess } = props;

    const [activeIndex, setActiveIndex] = useState<number>(0);

    const { usersQuery } = useUserNEXT(Number(id), {
        params: {
            include: "Perfil",
        },
        options: {
            enabled: !!id,
        },
    });

    const { createUserMutation } = useCreateUser();
    const { updateUserMutation } = useUpdateUser();

    const isEdit = !!id || !!usersQuery.data?.id;

    const defaultValues = {};

    const {
        control,
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = useForm<FormUserType>({
        mode: "onChange",
        defaultValues,
    });

    useEffect(() => {
        if (createUserMutation.error) {
            if (createUserMutation.error.response?.data?.field == "correo") {
                setError("correo", {
                    type: "custom",
                    message: createUserMutation.error.response?.data?.msg,
                });
            }
        }
    }, [createUserMutation.isError]);

    const onSubmit = async (data: FormUserType) => {
        if (!isEdit) {
            const resp = await createUserMutation.mutateAsync(data);

            if (resp) onSuccess && onSuccess();
            else onError && onError();
        } else {
            if (!id) return;

            const resp = await updateUserMutation.mutateAsync({
                id,
                data,
            });

            if (resp) onSuccess && onSuccess();
            else onError && onError();
        }

        onComplete && onComplete();
    };

    const formCuenta = () => {
        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 space-y-2 ">
                    <div className="hidden"></div>

                    <div className="md:col-span-2">
                        <Controller
                            name="correo"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                // pattern: validateEmail,
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <InputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Correo"
                                    error={error?.message}
                                    withAsterisk
                                    icon={<UserIcons field="correo" />}
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="contrasena"
                            control={control}
                            rules={
                                !isEdit
                                    ? {
                                          required: "El campo es requerido",
                                          minLength: {
                                              value: 6,
                                              message:
                                                  "La contraseña debe tener al menos 6 caracteres",
                                          },
                                      }
                                    : {}
                            }
                            render={({ field, fieldState: { error } }) => (
                                <Password
                                    {...field}
                                    type="password"
                                    value={field.value || ""}
                                    label="Contraseña"
                                    error={error?.message}
                                    toggleMask
                                    className="[&_i]:top-[40%]"
                                    promptLabel="Escribe una contraseña"
                                    weakLabel="Muy simple"
                                    mediumLabel="Algo complejo"
                                    strongLabel="Muy segura"
                                    withAsterisk={!isEdit}
                                    icon={<UserIcons field="contrasena" />}
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="rol"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    inputRef={field.ref}
                                    options={[
                                        "ADMIN",
                                        "SUPERADMIN",
                                        // "ALGUN OTRO",
                                    ]}
                                    label="Rol"
                                    error={error?.message}
                                    icon={<UserIcons field="rol" />}
                                    placeholder="Seleccionar Rol"
                                />
                            )}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Controller
                            name="estado"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <DropDown
                                    {...field}
                                    inputRef={field.ref}
                                    options={states}
                                    label="Estado"
                                    error={error?.message}
                                    icon={<UserIcons field="estado" />}
                                    placeholder="Seleccionar Estado"
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="mt-5"></div>

                {createUserMutation.isError && (
                    <p className="text-red-400">
                        {createUserMutation.error.response?.data?.msg ||
                            "Error grave"}
                    </p>
                )}

                <div className="flex justify-between ">
                    <Button
                        className="w-fit flex gap-1 items-center "
                        type="button"
                        text
                        onClick={() => {
                            setActiveIndex((index) => index - 1);
                        }}
                        disabled={createUserMutation.isPending}
                    >
                        <FaArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        disabled={
                            createUserMutation.isPending ||
                            updateUserMutation.isPending
                        }
                        className="w-fit flex gap-1 items-center "
                    >
                        {isEdit ? "Actualizar" : "Registrar"} <FaCheck />
                    </Button>
                </div>
            </>
        );
    };

    useEffect(() => {
        if (usersQuery.data) {
            reset(usersQuery.data);
        }
    }, [usersQuery.data]);

    return (
        <form
            className="bg-white dark:bg-primary-dark px-2 pb-10  w-full mx-auto max-w-4xl"
            onSubmit={handleSubmit(onSubmit)}
        >
            {formCuenta()}
        </form>
    );
};

export default FormUser;
