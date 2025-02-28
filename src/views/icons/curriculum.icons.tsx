import { initialDataCurriculum } from "@/data/curriculum/initialData";
import React from "react";
import {
    FaBook,
    FaFileContract,
    FaGlobeAmericas,
    FaGraduationCap,
    FaKey,
    FaLock,
    FaMap,
    FaMapMarkerAlt,
} from "react-icons/fa";

import { MdAttachMoney } from "react-icons/md";

interface Props {
    campo: keyof typeof initialDataCurriculum;
}

export const CurriculumIcons: React.FC<Props> = ({ campo, ...props }) => {
    switch (campo) {
        case "titulo":
            return <FaBook {...props} />;
        case "carrera":
            return <FaGraduationCap {...props} />;
        case "contrato":
            return <FaFileContract {...props} />;
            case "paisResidencia":
                return <FaGlobeAmericas {...props} />;
        case "estadoRegion":
            return <FaMap {...props} />;
            case "ciudad":
                return <FaMapMarkerAlt {...props} />;
        case "pretencionSalarial":
            return <MdAttachMoney {...props} size={18} />;
        case "privacidad":
            return <FaLock {...props} />;
        default:
            return null;
    }
};
