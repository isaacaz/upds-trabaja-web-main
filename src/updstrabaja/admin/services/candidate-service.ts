import updsApi from "@/api/updsApi";
import { PatchFormatType } from "@/types/patch";
import { CandidateType } from "@/updstrabaja/admin/types";

type ParamsUsuario = {
    include?: string;
};

const getAllData = async (params: ParamsUsuario) => {
    const { data } = await updsApi<CandidateType[]>(`/personas`, {
        params,
    });

    return data;
};

const getData = async (id: number, params: ParamsUsuario) => {
    const { data } = await updsApi<CandidateType>(`/personas/${id}`, {
        params,
    });

    return data;
};

/* const insertData = async (data: FormCandidateType) => {
    const response = await updsApi.post<CandidateType>(`/admin/personas`, data);
    return response.data;
};

const updateData = async (id: number, data: FormCandidateType) => {
    const formData = { id, ...data };
    const response = await updsApi.put<CandidateType>(`/personas/${id}`, formData);
    return response.data;
}; */

const deleteData = async (id: number) => {
    const response = await updsApi.delete<CandidateType>(`/personas/${id}`);
    return response.data;
};

const patchData = async (id: number, data: PatchFormatType[]) => {
    const response = await updsApi.patch(`/personas/${id}`, data);
    return response.data;
};

export default {
    getAllData,
    getData,
    /*     insertData,
    updateData, */
    deleteData,
    patchData,
};
