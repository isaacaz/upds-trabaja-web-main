import updsApi from "../api/updsApi";
import { ICategoria } from "../types/categoria/categoria";

const getAllData = async () => {
  const { data } = await updsApi<ICategoria[]>(`/categorias`);
  return data
};

const getData = async (id: number, include: string = "") => {
  const { data } = await updsApi<ICategoria>(`/categorias/${id}?include=${include}`);
  return data
};


const insertData = async (data: ICategoria) => {
  const response = await updsApi.post<ICategoria>(`/categorias`, data);
  return response.data
};

const updateData = async (data: ICategoria) => {
  const response = await updsApi.put<ICategoria>(`/categorias/${data.id}`, data);
  return response.data
};


export default {
  getAllData,
  getData,
  insertData,
  updateData
};
