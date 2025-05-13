import { useForm, Controller } from "react-hook-form";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { classNames } from "primereact/utils";
import { IFormLogin } from "../types/user";
import { useAuth } from "../hooks/useAuth";
import { IoCloseOutline } from "react-icons/io5";
import CustomInputText, {
    CustomInputPassword,
} from "../components/CustomInputText";

import { useLayoutPage } from "../store/useLayoutPage";

const ModalAuth = () => {
    const { onLogin, isLoading } = useAuth();
    const recordoUsuario = localStorage.getItem("usuario");

    const { toggleAuthModal } = useLayoutPage();

    const {
        register,
        formState: { errors },
        handleSubmit,
        control,
    } = useForm<IFormLogin>({
        mode: "onChange",
        defaultValues: {
            correo: recordoUsuario ? localStorage.usuario : "",
            recordarEmail: !!recordoUsuario,
        },
    });

    const onSubmit = async (data: IFormLogin) => {
        if (data.recordarEmail) {
            console.log("SAVE");
            localStorage.setItem("usuario", data.correo);
        } else {
            localStorage.removeItem("usuario");
        }

        const response = await onLogin(data);

        if (response.usuario.correo) {
            toggleAuthModal(false);
        }
    };

    return (
        <>
            <div className="flex flex-col md:flex-row">
                {/* Login form */}
                <div className="flex items-center justify-center rounded-l-md bg-white md:w-1/2 h-[36rem]  relative">
                    <div
                        className=" md:hidden absolute top-4 right-4 text-black"
                        onClick={() => toggleAuthModal(false)}
                    >
                        <button>
                            <IoCloseOutline size={30} />
                        </button>
                    </div>

                    <div className="w-full mx-8 md:mx-16 relative">
                        <h1 className="!text-2xl !font-semibold">Bienvenido</h1>
                        <small className="text-gray-400">
                            Para explorar nuestro contenido exclusivo, por favor
                            inicia sesión con tu cuenta.
                        </small>

                        <form
                            className="mt-4 p-fluid space-y-5"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <div className="">
                                <CustomInputText
                                    id="correo"
                                    floatLabel={false}
                                    autoComplete="email"
                                    label="Email"
                                    placeholder="Ingrese su email"
                                    {...register("correo", {
                                        required: "El email es requerido",
                                    })}
                                    className={classNames({
                                        "border-red-500":
                                            errors.correo?.message,
                                    })}
                                    error={errors.correo?.message}
                                />
                            </div>
                            <div className="">
                                <CustomInputPassword
                                    {...register("contrasena", {
                                        required: "La contraseña es requerida",
                                    })}
                                    floatLabel={false}
                                    autoComplete="current-password"
                                    type="password"
                                    label="Contraseña"
                                    placeholder="Ingrese su contraseña"
                                    className={classNames({
                                        "border-red-500":
                                            errors?.contrasena?.message,
                                    })}
                                    error={errors.contrasena?.message}
                                />
                            </div>

                            <div className=" flex  items-center justify-between">
                                <Controller
                                    //@ts-ignore
                                    name="terminos"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <div>
                                            <Checkbox
                                                inputId={field.name}
                                                checked={Boolean(field.value)}
                                                inputRef={field.ref}
                                                onChange={(e) =>
                                                    field.onChange(e.checked)
                                                }
                                            />

                                            <label
                                                className="ml-2 "
                                                htmlFor={field.name}
                                            >
                                                Recordarme
                                            </label>
                                        </div>
                                    )}
                                />

                                <a className=" font-semibold text-primary">
                                    Olvidaste tu contrasena?
                                </a>
                            </div>

                            <div className="">
                                <Button
                                    label="Iniciar sesion"
                                    className="w-full"
                                    type="submit"
                                    loading={isLoading}
                                />
                            </div>

                            <div className="text-center">
                                <span className="text-md text-gray-400 font-semibold mr-2">
                                    No tienes una cuenta?
                                </span>
                                <a
                                    //   onClick={() => setModalRegister(true)}
                                    className="text-md font-semibold text-primary"
                                >
                                    Registrate
                                </a>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="hidden md:block md:w-1/2 relative">
                    <img
                        className="w-full h-full bg-center object-cover bg-no-repeat "
                        // src="/upds-trabaja/img/upds.jpg"
                        src={`${import.meta.env.VITE_IMG_SRC}/upds.jpg`}
                    />
                    {/* <img
                        className="w-full h-full bg-center object-cover bg-no-repeat "
                        src="/upds-trabaja-release/img/upds.jpg"
                    /> */}

                    <div
                        className="absolute top-2 right-2 text-white"
                        onClick={() => toggleAuthModal(false)}
                    >
                        <button>
                            <IoCloseOutline size={30} />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ModalAuth;
