import { estadosCiviles } from "../data/estadosCiviles";
import { paises } from "../data/paises";
import { sexos } from "../data/sexo";
import { tiposDocumentos } from "../data/tiposDocumentos";
import { IPersonaSaad } from "../types/saad/persona/persona";

export const personSaadToPerson = (person: IPersonaSaad) => {
    const {
        nombre,
        apellidoMaterno,
        apellidoPaterno,
        celular,
        ciudad,
        direccion,
        idEstadoCivil,
        idSexo,
        idTipoDocumento,
        documentoIdentidad,
        email1,
        fechaNacimiento,
        id,
        pais,
    } = person;
    return {
        nombre,
        apellido: `${apellidoPaterno} ${apellidoMaterno}`.trim(),
        direccion,
        fechaNacimiento,
        nroDocumento: documentoIdentidad,
        idEstudiante: id,
        estadoCivil:
            estadosCiviles.find((x) => x.id == idEstadoCivil)?.value ?? "",
        nacionalidad: paises.find((x) => x.id == pais.id)?.nacionalidad ?? "",
        tipoDocumento:
            tiposDocumentos.find((x) => x.id == idTipoDocumento)?.value ?? "",
        sexo: sexos.find((x) => x.id == idSexo)?.value ?? "",
        perfil: {
            descripcion: "",
            telefonoCelular: celular,
            pais: pais.nombre !== "No Definido" ? pais.nombre : "",
            estadoRegion:
                ciudad?.provincia?.departamento?.nombre !== "No Definido"
                    ? ciudad?.provincia?.departamento?.nombre
                    : "",
            ciudad: ciudad.nombre !== "No Definido" ? ciudad.nombre : "",
            usuario: {
                correo: email1,
            },
        },
    };
};
