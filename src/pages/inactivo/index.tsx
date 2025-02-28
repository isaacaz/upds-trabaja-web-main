import { Button } from "primereact/button";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";
import { routesNames } from "../../routes/routesName";
import { useAuth } from "@/hooks";

const urls = {};
const Inactivo = () => {
    const { usuario } = useAuth();

    return (
        <div className="p-card flex items-center justify-center min-h-screen min-w-screen overflow-hidden">
            <div className="flex flex-col items-center justify-center">
                <img
                    src="/upds-trabaja/img/logo-light.png"
                    alt="Logo Upds"
                    className="mb-5 w-32 flex-shrink-0"
                />
                <div className="flex items-center justify-center flex-col">
                    <div
                        className="w-full surface-card py-8 px-5 sm:px-8 flex flex-col items-center"
                        style={{ borderRadius: "53px" }}
                    >
                        <svg
                            className="fill-green-500 w-20 h-20"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                            ></path>
                        </svg>

                        <p className="text-900 font-bold text-5xl mb-2 ">
                            ¡Gracias por unirte a nosotros!
                        </p>

                        <div className="text-600 mb-5  md:text-center text-lg max-w-4xl">
                            Actualmente, tu cuenta está pendiente de aprobación
                            por parte de un administrador. Estaremos en contacto
                            pronto. ¡Gracias por tu comprensión!
                        </div>

                        <Link to={"/"}>
                            <Button
                                icon={<FaHome className="mr-2" />}
                                label="Volver al inicio"
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Inactivo;
