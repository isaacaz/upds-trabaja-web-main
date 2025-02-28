import {
    FaUser,
    FaCalendar,
    FaMotorcycle,
    FaCar,
    FaGlobe,
    FaIdCard,
    FaPhone,
    FaBriefcase,
    FaUsers,
    FaEdit,
} from "react-icons/fa";
import { LiaTransgenderSolid } from "react-icons/lia";
import { BiSolidHeart } from "react-icons/bi";
import { BsCardHeading } from "react-icons/bs";

import { Button } from "primereact/button";
import { usePersonas } from "../../hooks/usePersonas";
import { useAuth } from "@/hooks";

interface Props {
    onEdit?: () => void;
}

const CardDetailUser: React.FC<Props> = ({ onEdit }) => {
    const { perfil } = useAuth();

    const { personaQuery } = usePersonas({
        id: Number(perfil?.id),
        params: {
            include: "Perfil",
        },
    });

    if (personaQuery.isLoading) return "CARGANDO";
    if (personaQuery.isError) return "ERROR";
    if (personaQuery.isPending) return "PENDIENTE";

    const {
        nombre,
        apellido,
        direccion,
        estadoCivil,
        fechaNacimiento,
        perfil: perfilInfo,
        licenciaMotocicleta,
        licenciaVehiculo,
        nacionalidad,
        nroDocumento,
        profesionOcupacion,
        sexo,
        tipoDocumento,
    } = personaQuery.data;

    const {
        ciudad,
        descripcion,
        estadoRegion,
        fechaActualizacion,
        fechaRegistro,
        foto,
        pais,
        telefonoCelular,
        telefonoFijo,
    } = perfilInfo;

    return (
        <>
            <div className="card">
                <div>
                    <div className="m-auto w-full">
                        <div>
                            <div className="flex justify-between items-center mb-5">
                                <div className="flex items-center gap-2 ">
                                    <FaIdCard size={30} />
                                    <h3 className="font-semibold !m-0">
                                        Datos Personales
                                    </h3>
                                </div>

                                <Button
                                    text
                                    icon={<FaEdit size={20} />}
                                    rounded
                                    type="button"
                                    onClick={() => onEdit && onEdit()}
                                />
                            </div>

                            <div className="grid sm:grid-cols-2 gap-x-20 gap-y-4">
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaUser />
                                        Nombre:
                                    </div>

                                    {` ${nombre}`}
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaUsers />
                                        Apellidos:
                                    </div>
                                    {`${apellido}`}
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <BsCardHeading />
                                        Número de Documento:
                                    </div>
                                    {`${nroDocumento}`}
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaCalendar />
                                        Fecha de Nacimiento:
                                    </div>
                                    {`${fechaNacimiento.toLocaleDateString()}`}
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <LiaTransgenderSolid />
                                        Sexo:
                                    </div>
                                    {` ${sexo}`}
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <BiSolidHeart />
                                        Estado Civil:
                                    </div>
                                    {`${estadoCivil}`}
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaGlobe />
                                        Nacionalidad:
                                    </div>
                                    {`${nacionalidad}`}
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaBriefcase />
                                        Profesión/Ocupación:
                                    </div>
                                    {`${profesionOcupacion ?? "N/A"}`}
                                </div>

                                <div className="flex justify-between items-center ">
                                    <div className="flex gap-2 items-center">
                                        <FaMotorcycle />
                                        Licencia de Motocicleta:
                                    </div>
                                    {licenciaMotocicleta ? "Sí" : "No"}
                                </div>

                                <div className="flex justify-between items-center ">
                                    <div className="flex gap-2 items-center">
                                        <FaCar />
                                        Licencia de Vehículo:
                                    </div>
                                    {licenciaVehiculo ? "Sí" : "No"}
                                </div>
                            </div>
                        </div>

                        {/* Detalles de Perfil */}
                        <div className="mt-10">
                            <div className="flex items-center gap-2 mb-5">
                                <FaIdCard size={30} />
                                <h3 className="font-semibold !m-0">Info</h3>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-x-20 gap-y-4">
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaGlobe />
                                        Ciudad:
                                    </div>
                                    {ciudad}
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaGlobe />
                                        País:
                                    </div>
                                    {pais}
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaGlobe />
                                        Estado/Región:
                                    </div>
                                    {estadoRegion}
                                </div>

                                <div className="flex justify-between items-center gap-2">
                                    <div className="flex gap-2 items-center">
                                        <FaGlobe />
                                        Descripción:
                                    </div>
                                    <p className="line-clamp-2">
                                        {" "}
                                        {descripcion || "N/A"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10">
                            <div className="flex items-center gap-2 mb-5">
                                <FaIdCard size={30} />
                                <h3 className="font-semibold !m-0">
                                    Información de Contacto
                                </h3>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-x-20">
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaPhone />
                                        Teléfono Celular:
                                    </div>
                                    {telefonoCelular}
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2 items-center">
                                        <FaPhone />
                                        Teléfono Fijo:
                                    </div>
                                    {telefonoFijo ?? "N/A"}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CardDetailUser;
