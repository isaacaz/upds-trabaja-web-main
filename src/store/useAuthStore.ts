import { create } from "zustand";
import { mountStoreDevtool } from "simple-zustand-devtools";
import { persist, createJSONStorage } from "zustand/middleware";
import { IPerfil, IResponseLogin, IUsuario } from "../types/user";
import { IPersona } from "@/types";

export type TStatus = "autenticado" | "no autenticado" | "pendiente" | null;

interface IAuthStore {
    status: TStatus;
    usuario: IUsuario;
    perfil: IPersona | null;
    token: string | null;
    // setToken: (token: string) => void
    setUser: (usuario: IUsuario) => void;
    setLogin: (data: IResponseLogin["data"]) => void;
    setLogout: () => void;
    setStatus: (status: TStatus) => void;
    updateAvatar: (avatar: string) => void;
}

const initialState: Omit<
    IAuthStore,
    | "setLogin"
    | "setToken"
    | "setUser"
    | "setLogout"
    | "setStatus"
    | "updateAvatar"
> = {
    status: null,
    token: null,
    usuario: {} as IUsuario,
    perfil: {} as IPersona,
};

export const useAuthStore = create<IAuthStore>()(
    persist(
        (set) => ({
            ...initialState,
            //    setToken: (token: string) => set((state) => ({ ...state, token })),
            setUser: (usuario: IUsuario) =>
                set((state) => ({ ...state, usuario: usuario })),
            setLogin: (data: IResponseLogin["data"]) =>
                set((state) => ({
                    ...state,
                    status: "autenticado",
                    usuario: data.usuario,
                    perfil: data.perfil,
                    token: data.token,
                })),
            setLogout: () => {
                return set(() => ({
                    ...initialState,
                    status: "no autenticado",
                }));
            },
            updateAvatar: (foto: string) =>
                set((state) => ({
                    ...state,
                    perfil: {
                        ...state.perfil!,
                        id: state.perfil!.id as number,
                        perfil: {
                            ...state.perfil!.perfil,
                            foto,
                        },
                    },
                })),
            setStatus: (status) => set((state) => ({ ...state, status })),
        }),
        {
            name: "authStore",
            storage: createJSONStorage(() => localStorage),
            partialize: ({ token }) => ({ token }),
        }
    )
);

mountStoreDevtool("authStore", useAuthStore);
