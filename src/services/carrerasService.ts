import updsApi from "../api/updsApi";
import { ICarrera } from "../types/carrera/carrera";

const getAllData = async () => {
    const { data } = await updsApi<ICarrera[]>(`/carreras`);
    return data;
};

export default {
    getAllData,
};
