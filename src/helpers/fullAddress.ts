import { ICurriculumGral } from "@/types";
import { IPersona } from "../types/persona/persona";
import { ProfileType } from "@/updstrabaja/admin/types";

type FullAddress = ICurriculumGral | ProfileType;

export const fullAddress = (data?: FullAddress | null) => {
    if (!data) return "N/D";
    if ("paisResidencia" in data)
        return `${data?.ciudad}, ${data?.estadoRegion}-${data?.paisResidencia}`;
    else return `${data?.ciudad}, ${data?.estadoRegion}-${data?.pais}`;
};
