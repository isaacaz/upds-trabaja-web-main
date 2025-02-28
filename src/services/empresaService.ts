import { IFormEmpresa } from "@/types";
import updsApi from "../api/updsApi";
import { IEmpresa } from "../types/empresa/empresa";
import { PatchFormatType } from "../types/patch";
import { IPersona } from "../types/persona/persona";
import { IFormLogin, IResponseLogin } from "../types/user";

type ParamsEmpresa = {
    include?: string;
};

const getData = async (id: number, params: ParamsEmpresa) => {
    const { data } = await updsApi<IEmpresa>(`/empresas/${id}`, {
        params,
    });

    return data;
};

const getAllData = async (params: ParamsEmpresa) => {
    const { data } = await updsApi<IEmpresa[]>(`/empresas/all`, {
        params,
    });

    return data;
};

const insertData = async (data: IFormEmpresa) => {
    const response = await updsApi.post<IEmpresa>(`/empresas`, data);
    return response.data;
};

const updateData = async (data: IEmpresa) => {
    const response = await updsApi.put<IEmpresa>(`/empresas/${data.id}`, data);
    return response.data;
};
const updateInfo = async (data: IEmpresa) => {
    const response = await updsApi.put<IEmpresa>(`/empresas`, data);
    return response.data;
};

const patchData = async (id: number, data: PatchFormatType[]) => {
    const response = await updsApi.patch(`/empresas/${id}`, data);
    return response.data;
};

export default {
    getAllData,
    getData,
    insertData,
    updateData,
    patchData,
    updateInfo,
};
