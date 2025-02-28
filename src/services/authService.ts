import { IFormPersona } from "@/types";
import updsApi from "../api/updsApi";
import { IPersona } from "../types/persona/persona";
import { IFormLogin, IResponseLogin } from "../types/user";

const signIn = async (form: IFormLogin) => {
    //@ts-ignore
    delete form.recordarEmail;

    const { data } = await updsApi.post<IResponseLogin>("/auth/login", {
        ...form,
        rol: "xd",
        estado: "xddd",
        tipoUsuario: "xdddd",
    });
    return data.data;
};

const register = async (data: IFormPersona) => {
    const response = await updsApi.post<IResponseLogin>(
        `/auth/register/candidato`,
        data
    );
    return response.data;
};

const refreshSession = async () => {
    console.log("GET PERFIL");
    const { data } = await updsApi<IResponseLogin>("/auth/perfil");
    return data.data;
};

// const resetPassword = async (email: string) => {
//     console.log("Reset password email sent: ");
//     const response = await updsApi.post(
//         "/auth/forgot-password",
//         email,
//         {
//             headers: {
//                 "Content-Type": "application/json",
//             },
//         }
//         //      {
//         //     email: email,
//         // }
//     );
//     return response.data;
// };



export default {
    signIn,
    register,
    refreshSession,
    // resetPassword,
    // validateResetToken,
};
