import { initialUser } from "@/data/usuario/initialData";
import { FaEnvelope, FaLock, FaRuler } from "react-icons/fa";
import { CiWavePulse1 } from "react-icons/ci";
interface Props {
    field: keyof typeof initialUser;
}

export const UserIcons: React.FC<Props> = ({ field, ...props }) => {
    switch (field) {
        case "correo":
            return <FaEnvelope {...props} />;
        case "contrasena":
            return <FaLock {...props} size={18} />;
        case "estado":
            return <CiWavePulse1 {...props} size={18} />;
        case "rol":
            return <FaRuler {...props} size={18} />;
        default:
            null;
    }
};
