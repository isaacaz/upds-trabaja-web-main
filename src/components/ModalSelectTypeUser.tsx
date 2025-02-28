import { Button } from "primereact/button";
import { IoBusiness } from "react-icons/io5";
import { RiUser2Fill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { routesNames } from "../routes/routesName";
import { useLayoutPage } from "../store/useLayoutPage";

const ModalSelectTypeUser = () => {
    const { toggleRegisterModal } = useLayoutPage();
    return (
        <>
            <div className="max-w-4xl">
                <div className=" mb-5">
                    <p className="md:text-xl">
                        Por favor, seleccione el tipo de usuario con el que
                        desea registrarse
                    </p>
                </div>

                <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 ">
                    <Link
                        to={routesNames.AUTH.REGISTER.CANDIDATO.href}
                        className="!text-inherit"
                        onClick={() => toggleRegisterModal(false)}
                    >
                        <div className="h-full group/item flex flex-col items-center space-y-4 border-dashed border-2 p-5 hover:border-blue-500 transition-all duration-300 cursor-pointer rounded-lg">
                            <span className="relative flex shrink-0 overflow-hidden pt-2 md:pt-10 pb-2">
                                <RiUser2Fill className="group-hover/item:text-primary transition-all duration-300  w-24 h-24 md:w-32 md:h-32" />
                            </span>

                            <p className=" font-semibold text-2xl md:text-3xl pt-5 flex-1 ">
                                Candidato
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 text-center flex-1   md:text-lg">
                                Acceda a oportunidades de trabajo exclusivas.
                            </p>

                            <Button
                                label="Escoger"
                                severity="secondary"
                                className="w-full  group-hover/item:bg-primary"
                            />
                        </div>
                    </Link>

                    <Link
                        to={routesNames.AUTH.REGISTER.EMPRESA.href}
                        className="!text-inherit"
                        onClick={() => toggleRegisterModal(false)}
                    >
                        <div className="h-full group/item flex flex-col items-center space-y-4 border-dashed border-2 p-4 hover:border-blue-500 transition-all duration-300 cursor-pointer rounded-lg">
                            <span className="relative flex shrink-0 overflow-hidden pt-2 md:pt-10 pb-2 ">
                                <IoBusiness
                                    //       size={50}

                                    className="group-hover/item:text-primary transition-all duration-300 w-24 h-24  md:w-32 md:h-32"
                                />
                            </span>

                            <p className=" font-semibold text-2xl md:text-3xl pt-5 ">
                                Empresa
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 text-center flex-1   md:text-lg">
                                Publique oportunidades y conéctese con los
                                estudiantes.
                            </p>
                            <Button
                                severity="secondary"
                                label="Escoger"
                                className="w-full group-hover/item:bg-primary"
                            />
                        </div>
                    </Link>
                </div>

                <div className="mt-5">
                    <p className="text-cpenter md:text-lg">
                        Si ya tienes una cuenta inicia sesion{" "}
                        <Link
                            to={routesNames.AUTH.LOGIN.href}
                            className="hover:underline transition-all duration-300"
                            onClick={() => toggleRegisterModal(false)}
                        >
                            aqui
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
};
export default ModalSelectTypeUser;
