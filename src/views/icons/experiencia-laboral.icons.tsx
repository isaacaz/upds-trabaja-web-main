import { BsFillPersonFill } from "react-icons/bs";
import * as ReactIcons from "react-icons/fa";
import { initialExperienciaLaboral } from "../../data/experienciaLaboral/initialData";

type Props = {
    campo: keyof typeof initialExperienciaLaboral;
};

export const ExperienciaLaboralIcons: React.FC<Props> = ({
    campo,
    ...props
}) => {
    switch (campo) {
        case "empresa":
            return <ReactIcons.FaBuilding {...props} />;
        case "cargo":
            return <ReactIcons.FaUserTie {...props} />;
        case "nombreContactoEmpresa":
            return <ReactIcons.FaUser {...props} />;
        case "contactoEmpresa":
            return <ReactIcons.FaPhone {...props} />;
        case "industria":
            return <ReactIcons.FaIndustry {...props} />;
        case "descripcion":
            return <ReactIcons.FaFileAlt {...props} />;
        case "fechaInicio":
        case "fechaFin":
            return <ReactIcons.FaCalendarAlt {...props} />;
        case "trabajoActual":
            return <BsFillPersonFill {...props} />;
        case "nroPersonasAlCargo":
            return <ReactIcons.FaUsers {...props} />;
        case "pais":
        case "estadoRegion":
            return <ReactIcons.FaGlobe {...props} />;
        case "ciudad":
            return <ReactIcons.FaMapMarkerAlt {...props} />;
        default:
            return null;
    }
};
