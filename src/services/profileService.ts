import updsApi from "../api/updsApi";
import { PatchFormatType } from "../types/patch";
import { FormProfileType, ProfileType } from "@/updstrabaja/admin/types";

type ParamsProfile = {
    include?: string;
};

const getData = async (id: number, params: ParamsProfile) => {
    const { data } = await updsApi<ProfileType>(`/perfils/${id}`, {
        params,
    });

    return data;
};

const getAllData = async (params: ParamsProfile) => {
    const { data } = await updsApi<ProfileType[]>(`/perfils/all`, {
        params,
    });

    return data;
};

const insertData = async (data: FormProfileType) => {
    const response = await updsApi.post<ProfileType>(`/perfils`, data);
    return response.data;
};

const updateData = async (id: number, data: FormProfileType) => {
    const response = await updsApi.put<ProfileType>(`/perfils/${id}`, {
        id,
        ...data,
    });
    return response.data;
};

const patchData = async (id: number, data: PatchFormatType[]) => {
    const response = await updsApi.patch(`/perfils/${id}`, data);
    return response.data;
};

const updateAvatar = async (foto: string) => {
    const response = await updsApi.put(`/perfils/actualizar-foto/`, {
        foto,
    });

    return response.data;
};

export default {
    getAllData,
    getData,
    insertData,
    updateData,
    patchData,
    updateAvatar,
};
