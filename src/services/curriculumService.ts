import { IReponseData } from "@/types";
import updsApi from "../api/updsApi";
import { ICurriculumGral } from "../types/curriculum/curriculum";

const getAllData = async (include: string = "") => {
    const { data } = await updsApi<ICurriculumGral[]>(
        `/curricula?include=${include}`
    );
    return data;
};

type PropsGetPublicData = {
    keyWords?: string | null;
    carrera?: string | null;
    contrato?: string | null;
    pretencionSalarial?: string | null;
    pais?: string | null;
    departamento?: string | null;
    ciudad?: string | null;
    include?: string | null;
    page?: number;
    pageSize?: number;
};

const getPublicData = async (params: PropsGetPublicData) => {
    const { data } = await updsApi<IReponseData<ICurriculumGral>>(
        `/curricula`,
        {
            params,
        }
    );
    return data;
};

const getMeData = async (params: PropsGetPublicData) => {
    const { data } = await updsApi<ICurriculumGral[]>(`/curricula/me`, {
        params,
    });
    return data;
};

const getData = async (id: number, params: PropsGetPublicData) => {
    const { data } = await updsApi<ICurriculumGral>(`/curricula/${id}`, {
        params,
    });
    return data;
};

const insertData = async (data: ICurriculumGral) => {
    const response = await updsApi.post<ICurriculumGral>(`/curricula`, data);
    return response.data;
};

const updateData = async (data: ICurriculumGral) => {
    const response = await updsApi.put<ICurriculumGral>(
        `/curricula/${data.id}`,
        data
    );
    return response.data;
};

const deleteData = async (id: number) => {
    const response = await updsApi.delete<ICurriculumGral>(`/curricula/${id}`);
    return response.data;
};

const print = async (id: number) => {
    try {
        const response = await updsApi.get(`/curricula/print`, {
            params: {
                id: id,
            },
            responseType: "blob",
        });
        const contentDisposition = response.headers["content-disposition"];
        console.log(contentDisposition);
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `Curriculum.pdf`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("Error al generar el documento:", error);
    }
};

const openPdfInNewTab = async (id: number) => {
    try {
        const response = await updsApi.get(`/curricula/print`, {
            params: { id },
            responseType: "blob",
        });

        const url = window.URL.createObjectURL(
            new Blob([response.data], { type: "application/pdf" })
        );
        window.open(url, "_blank");
    } catch (error) {
        console.error("Error al abrir el documento:", error);
    }
};

export default {
    getAllData,
    getPublicData,
    getMeData,
    getData,
    insertData,
    updateData,
    deleteData,
    print,
    openPdfInNewTab,
};
