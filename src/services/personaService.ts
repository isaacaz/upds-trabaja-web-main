import { IFormPersona } from "@/types";
import updsApi from "../api/updsApi";
import { sleep } from "../helpers/sleep";
import { IPersona } from "../types/persona/persona";
import { IPersonaSaad } from "../types/saad/persona/persona";
import { IFormLogin, IResponseLogin } from "../types/user";

const getData = async (id: number, include: string = "") => {
    const { data } = await updsApi<IPersona>(
        `/personas/${id}?include=${include}`
    );

    return data;
};

const insertData = async (data: IPersona) => {
    const response = await updsApi.post<IPersona>(`/personas`, data);
    return response.data;
};

const searchByCiData = async (ci: string) => {
    const { data } = await updsApi<IPersonaSaad>(
        `/auth/register/search?ci=${ci}`
    );
    return data;
};

const updateData = async (id: number, data: IFormPersona) => {
    const response = await updsApi.put<IPersona>(`/personas/${id}`, data);
    return response.data;
};

export default {
    getData,
    insertData,
    searchByCiData,
    updateData,
};
