import { initialEmpresa } from "@/data/empresa/initialData";
import { BiWorld } from "react-icons/bi";
import { BsBuilding, BsCreditCard2Front } from "react-icons/bs";
import {
    FaBriefcase,
    FaFlag,
    FaMapMarkedAlt,
} from "react-icons/fa";
import { LiaUserAltSolid } from "react-icons/lia";

interface Props {
    campo: keyof typeof initialEmpresa;
}

export const BusinessIcons: React.FC<Props> = ({ campo, ...props }) => {
    switch (campo) {
        case "nombre":
            return <BsBuilding {...props} />;
        case "sitioWeb":
            return <BiWorld {...props} />;
        case "area":
            return <FaFlag {...props} />;
        case "direccion":
            return <FaMapMarkedAlt {...props} />;
        case "nit":
            return <BsCreditCard2Front {...props} />;
        case "responsable":
            return <LiaUserAltSolid {...props} size={18} />;
        case "cargoResponsable":
            return <FaBriefcase {...props} />;
        default:
            return null;
    }
};
