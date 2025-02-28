import updsApi from "@/api/updsApi";
import { ResetPasswordFormData } from "@/data/usuario/reset-password-schema";
import { PatchFormatType } from "@/types/patch";
import { FormChangePasswordType } from "@/types/user/form";
import { UserType, FormUserType } from "@/updstrabaja/admin/types";

type ParamsUsuario = {
    include?: string;
};

export type ResetPasswordRequestType = {
    email: string;
    token: string;
    newPassword: string;
};

const getAllData = async (params: ParamsUsuario) => {
    const { data } = await updsApi<UserType[]>(`/usuarios`, {
        params,
    });

    return data;
};

const getData = async (id: number, params: ParamsUsuario) => {
    const { data } = await updsApi<UserType>(`/usuarios/${id}`, {
        params,
    });

    return data;
};

const insertData = async (data: FormUserType) => {
    const response = await updsApi.post<UserType>(`/usuarios`, data);
    return response.data;
};

const updateData = async (id: number, data: FormUserType) => {
    const formData = { id, ...data };
    const response = await updsApi.put<UserType>(`/usuarios/${id}`, formData);
    return response.data;
};

const updateState = async (id: number, data: FormUserType) => {
    const response = await updsApi.put<UserType>(
        `/usuarios/${id}/actualizar-estado`,
        data
    );
    return response.data;
};

const deleteData = async (id: number) => {
    const response = await updsApi.delete<UserType>(`/usuarios/${id}`);
    return response.data;
};

const patchData = async (id: number, data: PatchFormatType[]) => {
    const response = await updsApi.patch(`/usuarios/${id}`, data);
    return response.data;
};

const changePassword = async (data: FormChangePasswordType) => {
    const response = await updsApi.put(`/usuarios/cambiar-contrasena`, data);
    return response.data;
};

const requestPasswordReset = async (email: string) => {
    const response = await updsApi.post(
        "/usuarios/forgot-password",
        {
            email: email,
        },
        {
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
    return response.data;
};

const validateResetToken = async (token: string, email: string) => {
    const response = await updsApi.post("/usuarios/validate-token", {
        token: token,
        email: email,
    });
    return response.data;
};

// const resetPassword = async (data: {
//     email: string;
//     token: string;
//     newPassword: string;
// }) => {
//     const response = await updsApi.put("/usuarios/reset-password", data);
//     return response.data;
// };

const resetPassword = async (data: ResetPasswordRequestType) => {
    const response = await updsApi.put("/usuarios/reset-password", data);
    return response.data;
};

export default {
    getAllData,
    getData,
    insertData,
    updateData,
    deleteData,
    patchData,
    updateState,
    changePassword,
    requestPasswordReset,
    validateResetToken,
    resetPassword,
};
