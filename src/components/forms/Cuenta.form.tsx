import { Controller, useForm } from "react-hook-form";
import { Password } from "..";
import { Button } from "primereact/button";
import { FaSave } from "react-icons/fa";
import { useUser } from "@/hooks/use-user";
import { FormChangePasswordType } from "@/types/user/form";

const CuentaForm = () => {
    const { handleSubmit, control, watch, reset } =
        useForm<FormChangePasswordType>({
            mode: "onChange",
        });

    const { userChangePasswordMutation } = useUser();

    const onSubmit = async (data: FormChangePasswordType) => {
        console.log("🚀 ~ CuentaForm ~ data:", data);

        await userChangePasswordMutation.mutateAsync(data);

        reset();
    };

    const validPassword =
        watch("nuevaContrasena") === watch("confirmarContrasena")
            ? ""
            : "Las contraseñas no coinciden";

    console.log("XDDDDDDD");
    return (
        <div className="">
            <div className="mb-5">
                <h3 className="mb-2 text-xl font-semibold dark:text-white">
                    Seguridad
                </h3>
                <small>
                    Cambia tu contraseña periódicamente y asegúrate de que sea
                    única y fuerte. No compartas tu contraseña con nadie y evita
                    usar la misma contraseña en varios lugares.
                </small>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
                <div className="grid md:grid-cols-2 space-y-1 mt-10 gap-8">
                    <div className="hidden"></div>

                    <div className="md:col-span-2">
                        <Controller
                            name="contrasenaActual"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <Password
                                    {...field}
                                    value={field.value || ""}
                                    label="Contraseña actual"
                                    error={error?.message}
                                    //   icon={<GeneralIcons campo="celular" />}
                                    withAsterisk
                                    feedback={false}
                                    toggleMask
                                    className="[&_i]:top-[40%]"
                                />
                            )}
                        />
                    </div>

                    <div className="">
                        <Controller
                            name="nuevaContrasena"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                validate: (value) => {
                                    return (
                                        watch("contrasenaActual") !== value ||
                                        "Las nueva contraseña no debe ser la misma que la actual"
                                    );
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <Password
                                    {...field}
                                    value={field.value || ""}
                                    label="Contraseña nueva"
                                    error={error?.message}
                                    toggleMask
                                    className="[&_i]:top-[40%]"
                                    promptLabel="Escribe una contraseña"
                                    weakLabel="Muy simple"
                                    mediumLabel="Algo complejo"
                                    strongLabel="Muy segura"
                                    //   icon={<GeneralIcons campo="celular" />}
                                    withAsterisk
                                />
                            )}
                        />
                    </div>

                    <div className="">
                        <Controller
                            name="confirmarContrasena"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                /*  validate: (value) => {
                                    return (
                                        watch("newPassword") === value ||
                                        "Las contraseñas con coinciden"
                                    );
                                }, */
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <Password
                                    {...field}
                                    value={field.value || ""}
                                    label="Contraseña nueva"
                                    error={error?.message || validPassword}
                                    //   icon={<GeneralIcons campo="celular" />}
                                    withAsterisk
                                    feedback={false}
                                    toggleMask
                                    className="[&_i]:top-[40%]"
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="mt-5">
                    {userChangePasswordMutation.isError && (
                        <p className="text-red-400">
                            {userChangePasswordMutation.error.response?.data
                                ?.msg || "Error grave"}
                        </p>
                    )}

                    <div className="flex justify-between">
                        <div></div>

                        <Button className="w-fit flex gap-1 items-center ">
                            Guardar <FaSave />
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
};
export default CuentaForm;
