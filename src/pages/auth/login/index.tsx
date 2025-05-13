import { useForm, Controller } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { IoCloseOutline } from "react-icons/io5";
import { FaEnvelope, FaHome, FaLock } from "react-icons/fa";
import { InputText, Password } from "@/components";
import { routesNames } from "@/routes";
import { useAuth } from "@/hooks";
import { IFormLogin } from "@/types";
import { useLayoutPage } from "@/store/useLayoutPage";
import { cn } from "@/helpers";

type Props = {
    modal?: boolean;
};

const Login: React.FC<Props> = ({ modal }) => {
    const { onLogin, isLoading } = useAuth();

    const recordoUsuario = localStorage.getItem("usuario");
    const { toggleRegisterModal, toggleAuthModal } = useLayoutPage();
    const navigate = useNavigate();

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
            localStorage.setItem("usuario", data.correo);
        } else {
            localStorage.removeItem("usuario");
        }

        try {
            const response = await onLogin(data);
            if (modal) {
                toggleAuthModal(false);
            }

            if (response.usuario.tipoUsuario === "ADMINISTRADOR") {
                return navigate("/admin", {
                    replace: true,
                });
            } else if (response.usuario.tipoUsuario === "EMPRESA") {
                return navigate("/home/empresa?vigente=true", {
                    replace: true,
                });
            }

            return navigate("/home?vigente=true");
        } catch (e: any) {
            if (e?.response?.data?.code === "INACTIVE_ACCOUNT") {
                navigate("/inactivo");
            }
        }
    };

    return (
        <>
            <div className="flex flex-col md:flex-row ">
                <div
                    className="flex items-center justify-center rounded-l-md bg-white md:w-1/2   relative p-5  "
                    style={{
                        minHeight: modal ? "" : "100vh",
                    }}
                >
                    {modal && (
                        <div
                            className=" md:hidden absolute top-4 right-4 text-gray-400"
                            onClick={() => toggleAuthModal(false)}
                        >
                            <button>
                                <IoCloseOutline size={30} />
                            </button>
                        </div>
                    )}

                    <div
                        className={cn([
                            "w-full mx-4 md:mx-16 relative max-w-xl ",
                            {
                                "md:mx-8": modal,
                            },
                        ])}
                        /*   style={{
                            overflow: "hidden",
                            clipPath:
                                "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 1.5rem))",
                            position: "relative",
                            zIndex: 0,
                            height: "14rem",
                        }} */
                    >
                        {!modal && (
                            <div className="flex justify-end mb-10">
                                <Link to={routesNames.INDEX.href}>
                                    <Button
                                        icon={<FaHome />}
                                        label="Inicio"
                                        outlined
                                        className="[&>svg]:mr-2"
                                    />
                                </Link>
                            </div>
                        )}

                        <img
                            src="/upds-trabaja/img/logo-light.png"
                            alt="Imagen"
                            className="w-32 h-32 object-cover mx-auto my-5"
                        />

                        <h1 className="text-2xl md:text-5xl font-semibold">
                            Bienvenido
                        </h1>

                        <small className="text-gray-400 text-lg">
                            Para explorar nuestro contenido exclusivo, por favor
                            inicia sesión con tu cuenta.
                        </small>

                        <form
                            className="mt-4 p-fluid space-y-5"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <div className="">
                                <InputText
                                    id="correo"
                                    floatLabel={false}
                                    autoComplete="email"
                                    label="Email"
                                    placeholder="Ingrese su email"
                                    {...register("correo", {
                                        required: "El email es requerido",
                                    })}
                                    error={errors.correo?.message}
                                    icon={<FaEnvelope />}
                                />
                            </div>
                            <div className="">
                                <Password
                                    {...register("contrasena", {
                                        required: "La contraseña es requerida",
                                    })}
                                    floatLabel={false}
                                    autoComplete="current-password"
                                    type="password"
                                    label="Contraseña"
                                    placeholder="Ingrese su contraseña"
                                    className={" [&_i]:top-[40%]"}
                                    error={errors.contrasena?.message}
                                    icon={<FaLock />}
                                    feedback={false}
                                    toggleMask
                                />
                            </div>

                            <div className=" flex  items-center justify-between">
                                <Controller
                                    //@ts-ignore
                                    name="terminos"
                                    control={control}
                                    render={({ field }) => (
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

                                <button
                                    type="button"
                                    className=" font-semibold text-primary"
                                    onClick={() => navigate("/olvidado")}
                                >
                                    Olvidaste tu contraseña?
                                </button>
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
                                <span className="text-md text-gray-400  mr-2">
                                    No tienes una cuenta?
                                </span>
                                <button
                                    type="button"
                                    onClick={() => toggleRegisterModal(true)}
                                    className="text-md font-semibold text-primary"
                                >
                                    Registrate
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="hidden md:block md:w-1/2 relative bg-black">
                    <div className="bg-black bg-opacity-10 h-full relative">
                        <img
                            // src="/upds-trabaja/img/upds.jpg"
                            src={`${import.meta.env.VITE_IMG_SRC}/upds.jpg`}
                            alt="Imagen"
                            className="w-full h-full object-cover opacity-100"
                        />
                        {modal && (
                            <div
                                className="absolute top-2 right-2 text-white"
                                onClick={() => toggleAuthModal(false)}
                            >
                                <button>
                                    <IoCloseOutline size={30} />
                                </button>
                            </div>
                        )}
                    </div>

                    {/*  <div className="absolute inset-0 flex items-center justify-center text-white">
                        <div className=" px-20 flex flex-col gap-5">
                            <h1 className="text-3xl font-semibold text-gray-100">
                                Abriendo Puertas a Oportunidades Laborales
                            </h1>

                            <p
                                className=" text-gray-100 text-balance"
                                style={{
                                    textWrap: "balance",
                                }}
                            >
                                Explora oportunidades laborales exclusivas en
                                nuestra plataforma, creada por la Universidad
                                Privada Domingo Savio. Encuentra empleo con
                                empresas asociadas y lleva tu carrera al
                                siguiente nivel. Bienvenido a UPDSTrabaja, donde
                                tu éxito profesional comienza con cada
                                oportunidad.
                            </p>
                        </div>
                    </div> */}
                </div>
            </div>
        </>
    );
};

export default Login;
