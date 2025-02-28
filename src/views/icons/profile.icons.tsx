
import { initialPerfil } from "@/data/perfil/initialData";
import {
    FaMobileAlt, FaPhone,
} from "react-icons/fa";


interface Props {
    field: keyof typeof initialPerfil
}
 
export const ProfileIcons: React.FC<Props> = ({ field, ...props }) => {
    switch (field) {
        case "telefonoCelular":
            return <FaMobileAlt {...props} />;
        case "telefonoFijo":
            return <FaPhone {...props} size={18} />;
      
        default:
            null;
    }
};
