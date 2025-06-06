import { IFormEmpresa } from "./../../types/empresa/form.d";
import { initialPerfil } from "./../perfil/initialData";

export const initialEmpresa: IFormEmpresa = {
    nombre: "",
    responsable: "",
    cargoResponsable: "",
    area: "",
    sitioWeb: "",
    direccion: "",
    nit: "",
    fileFoto: null,
    perfil: {
        ...initialPerfil,
    },
    anosAntiguedad: 0,
    fachada: "",
    licenciaFuncionamiento: "",
    nroPersonaCargo: 0,
    idRangoEmpleados: 1
};
