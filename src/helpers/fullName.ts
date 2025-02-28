import { IPersona } from "../types/persona/persona";

export const fullName = (person?: IPersona | null) =>
    person ? `${person?.nombre} ${person?.apellido}` : "N/D";
