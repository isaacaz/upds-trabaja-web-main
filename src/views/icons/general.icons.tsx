import {
    FaEnvelope,
    FaGlobeAmericas,
    FaKey,
    FaLock,
    FaMap,
    FaMapMarkerAlt,
    FaMobileAlt,
    FaPhone,
} from "react-icons/fa";

interface Props {
    campo:
        | "keywords"
        | "pais"
        | "departamento"
        | "ciudad"
        | "celular"
        | "telefono"
        | "email"
        | "contrasenia";
}

export const GeneralIcons: React.FC<Props> = ({ campo, ...props }) => {
    switch (campo) {
        case "keywords":
            return <FaKey {...props} />;
        case "pais":
            return <FaGlobeAmericas {...props} />;
        case "departamento":
            return <FaMap {...props} />;
        case "ciudad":
            return <FaMapMarkerAlt {...props} />;
        case "celular":
            return <FaMobileAlt {...props} />;
        case "telefono":
            return <FaPhone {...props} />;
        case "email":
            return <FaEnvelope {...props} />;
        case "contrasenia":
            return <FaLock {...props} />;
        default:
            return null;
    }
};
