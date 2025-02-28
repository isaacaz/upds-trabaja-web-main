import React from "react";
import { initialPersona } from "@/data/persona/initialData";
import {
    FaBirthdayCake,
    FaBriefcase,
    FaCar,
    FaFileAlt,
    FaFlag,
    FaHeart,
    FaIdCard,
    FaMapMarkedAlt,
    FaMotorcycle,
    FaUser,
    FaUserAlt,
    FaVenusMars,
} from "react-icons/fa";
import { LiaUserAltSolid } from "react-icons/lia";
import { initialPerfil } from "@/data/perfil/initialData";

interface Props {
    campo: keyof typeof initialPersona;
}

export const PersonaIcons: React.FC<Props> = ({ campo, ...props }) => {
    switch (campo) {
        case "nombre":
            return <FaUser {...props} />;
        case "apellido":
            return <LiaUserAltSolid {...props} size={18} />;
        case "nroDocumento":
            return <FaIdCard {...props} />;
        case "tipoDocumento":
            return <FaFileAlt {...props} />;
        case "sexo":
            return <FaVenusMars {...props} />;
        case "estadoCivil":
            return <FaHeart {...props} />;
        case "nacionalidad":
            return <FaFlag {...props} />;
        case "fechaNacimiento":
            return <FaBirthdayCake {...props} />;
        case "direccion":
            return <FaMapMarkedAlt {...props} />;
        case "profesionOcupacion":
            return <FaBriefcase {...props} />;
        case "licenciaMotocicleta":
            return <FaMotorcycle {...props} />;
        case "licenciaVehiculo":
            return <FaCar {...props} />;
        default:
            null;
    }
};
