import updsApi from "@/api/updsApi";
import { PatchFormatType } from "@/types/patch";
import { BusinessType, FormBusinessType } from "@/updstrabaja/admin/types";

type ParamsEmpresa = {
    include?: string;
};

const getAllData = async (params: ParamsEmpresa) => {
    const { data } = await updsApi<BusinessType[]>(`/empresas/all`, {
        params,
    });

    return data;
};

const getData = async (id: number, params: ParamsEmpresa) => {
    const { data } = await updsApi<BusinessType>(`/empresas/${id}`, {
        params,
    });

    return data;
};

const insertData = async (data: FormBusinessType) => {
    const response = await updsApi.post<BusinessType>(`/admin/empresas`, data);
    return response.data;
};

const updateData = async (id: number, data: FormBusinessType) => {
    const formData = { id, ...data };
    const response = await updsApi.put<BusinessType>(
        `/admin/empresas/${id}`,
        formData
    );
    return response.data;
};

const deleteData = async (id: number) => {
    const response = await updsApi.delete<BusinessType>(`/empresas/${id}`);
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
    deleteData,
    patchData,
};
