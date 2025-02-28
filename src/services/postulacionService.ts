import updsApi from "../api/updsApi";
import { IFormPostulacion } from "../types/postulacion/forms";
import { IPostulacion } from "../types/postulacion/postulacion";

type PropsGetPublicData = {
    titulo?: string | null;
    contrato?: string | null;
    vigente?: string | null;
    remoto?: string | null;
    rangoSueldo?: string | null;
    experienciaMinima?: string | null;
    periodo?: string | null;
    pais?: string | null;
    departamento?: string | null;
    ciudad?: string | null;
    include?: string;
};

const getAllData = async (params: PropsGetPublicData) => {
    const { data } = await updsApi<IPostulacion[]>(`/postulaciones`, {
        params,
    });
    return data;
};

const getPublicData = async (params: PropsGetPublicData) => {
    const { data } = await updsApi<IPostulacion[]>(`/postulaciones/public`, {
        params,
    });
    return data;
};

const getMeData = async (params: PropsGetPublicData) => {
    const { data } = await updsApi<IPostulacion[]>(`/postulaciones/me`, {
        params,
    });
    return data;
};

const getData = async (id: number, params?: PropsGetPublicData) => {
    const { data } = await updsApi<IPostulacion>(`/postulaciones/${id}`, {
        params,
    });
    return data;
};

const insertData = async (data: IFormPostulacion) => {
    const response = await updsApi.post<IFormPostulacion>(
        `/postulaciones`,
        data
    );
    return response.data;
};

const updateData = async (data: IPostulacion) => {
    const response = await updsApi.put<IPostulacion>(
        `/postulaciones/${data.id}`,
        data
    );
    return response.data;
};

const deleteData = async (id: number) => {
    const response = await updsApi.delete<IPostulacion>(`/postulaciones/${id}`);
    return response.data;
};

const cancelarPostulacion = async (id: number) => {
    const response = await updsApi.put<IPostulacion>(
        `/postulaciones/cancelar-postulacion/${id}`
    );
    return response.data;
};

const aceptarPostulaciones = async (data: {
    idConvocatoria: number;
    postulaciones: number[];
}) => {
    const response = await updsApi.post<IPostulacion>(
        `/postulaciones/aceptar-postulaciones/${data.idConvocatoria}`,
        data.postulaciones
    );
    return response.data;
};
const cancelarPostulaciones = async (data: {
    idConvocatoria: number;
    postulaciones: number[];
    type: "aceptar" | "cancelar";
}) => {
    const response = await updsApi.post<IPostulacion>(
        `/postulaciones/cancelar-postulaciones/${data.idConvocatoria}`,
        data.postulaciones
    );
    return response.data;
};

const aceptarCancelarPostulaciones = async (data: {
    idConvocatoria: number;
    postulaciones: number[];
    type: "aceptar" | "cancelar";
}) => {
    const response = await updsApi.post<IPostulacion>(
        `/postulaciones/${data.type}-postulaciones/${data.idConvocatoria}`,
        data.postulaciones
    );
    return response.data;
};

export type ActualizarEstadoPostulacionType = {
    idConvocatoria: number;
    idPostulacion: number;
    estado: string;
};

const actualizarEstadoPostulacion = async (
    data: ActualizarEstadoPostulacionType
) => {
    const response = await updsApi.put<IPostulacion>(
        `/postulaciones/actualizar-estado-postulacion/${data.idConvocatoria}`,
        data
    );
    return response.data;
};

const getPostulantesByConvocatoria = async (
    id: number,
    params?: PropsGetPublicData
) => {
    const response = await updsApi<IPostulacion[]>(
        `/postulaciones/convocatoria/${id}`,
        { params }
    );
    return response.data;
};

export default {
    getAllData,
    getPublicData,
    getMeData,
    getData,
    insertData,
    updateData,
    deleteData,
    cancelarPostulacion,
    getPostulantesByConvocatoria,
    aceptarPostulaciones,
    cancelarPostulaciones,
    aceptarCancelarPostulaciones,
    actualizarEstadoPostulacion,
};
