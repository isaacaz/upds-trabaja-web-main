import { IReponseData } from "@/types";
import updsApi from "../api/updsApi";
import { IConvocatoria } from "../types/convocatoria/convocatoria";

const getAllData = async (include: string = "") => {
    const { data } = await updsApi<IConvocatoria[]>(
        `/convocatoriums?include=${include}`
    );
    return data;
};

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
    page?: number;
    pageSize?: number;
};

const getPublicData = async (params: PropsGetPublicData) => {
    const { data } = await updsApi<IReponseData<IConvocatoria>>(
        `/convocatoriums/public`,
        {
            params,
        }
    );
    return data;
};

const getMeData = async (params: PropsGetPublicData) => {
    const { data } = await updsApi<IConvocatoria[]>(`/convocatoriums/me`, {
        params,
    });
    return data;
};

const getData = async (id: number, params?: PropsGetPublicData) => {
    const { data } = await updsApi<IConvocatoria>(`/convocatoriums/${id}`, {
        params,
    });
    return data;
};

const insertData = async (data: IConvocatoria) => {
    const response = await updsApi.post<IConvocatoria>(`/convocatoriums`, data);
    return response.data;
};

const updateData = async (data: IConvocatoria) => {
    const response = await updsApi.put<IConvocatoria>(
        `/convocatoriums/${data.id}`,
        data
    );
    return response.data;
};

const disabledData = async (id: number) => {
    const response = await updsApi.put<IConvocatoria>(
        `/convocatoriums/deshabilitar/${id}`
    );
    return response.data;
};

const finishData = async (id: number) => {
    const response = await updsApi.put<IConvocatoria>(
        `/convocatoriums/finalizar/${id}`
    );
    return response.data;
};

const deleteData = async (id: number) => {
    const response = await updsApi.delete<IConvocatoria>(
        `/convocatoriums/${id}`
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
    disabledData,
    finishData,
};
