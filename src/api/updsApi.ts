import axios from "axios";
import { useAuthStore } from "../store";
import { toast } from "react-hot-toast";
import { parseISO } from "date-fns";

const updsApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        "Access-Control-Allow-Origin": "*",
    },
});

//const isoDateFormat = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d*)?$/;
const isoDateFormat =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d*)?(?:[-+]\d{2}:?\d{2}|Z)?$/;

function isIsoDateString(value: any): boolean {
    return value && typeof value === "string" && isoDateFormat.test(value);
}

export function handleDates(body: any) {
    if (body === null || body === undefined || typeof body !== "object")
        return body;

    for (const key of Object.keys(body)) {
        const value = body[key];
        if (isIsoDateString(value)) body[key] = parseISO(value);
        else if (typeof value === "object") handleDates(value);
    }
}

updsApi.interceptors.request.use(
    (config) => {
        const { token } = useAuthStore.getState();

        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        console.log({
            msg: "error",
            error,
        });

        console.log(error?.code);
        if (error?.code === "ERR_NETWORK") {
            console.log("XDD");
            throw new Error(
                "Error de conexión. Si el error persiste contacta con un administrador"
            );
        }

        return Promise.reject(error);
    }
);

updsApi.interceptors.response.use((originalResponse) => {
    handleDates(originalResponse.data);
    return originalResponse;
});

updsApi.interceptors.response.use(
    (config) => {
        return config;
    },
    (error) => {
        console.log({
            msg: "error",
            error,
        });

        if (error?.code === "ERR_NETWORK") {
            throw new Error(
                "Ups. Algo salio mal, si el error persiste contacte con un administrador"
            );
        }

        if (error?.response?.status == 401) {
            console.log("BORRAR TOKEN authStore");
            useAuthStore.getState().setLogout();
        } else if (error?.response?.status == 500) {
            toast.error(
                "Ups. Algo salio mal, si el error persiste contacte con un administrador"
            );
        }

        return Promise.reject(error);
    }
);

export default updsApi;
