import { mountStoreDevtool } from "simple-zustand-devtools";
import { create } from "zustand";

interface ILayoutPageStore {
    authModal: boolean;
    registerModal: boolean;
    toggleAuthModal: (val?: boolean) => void;
    toggleRegisterModal: (val?: boolean) => void;
}

export const useLayoutPage = create<ILayoutPageStore>((set) => ({
    authModal: false,
    registerModal: false,
    toggleAuthModal(val) {
        set((state) => ({
            ...state,
            authModal: val != undefined ? val : !state.authModal,
        }));
    },
    toggleRegisterModal(val) {
        set((state) => ({
            ...state,
            registerModal: val != undefined ? val : !state.registerModal,
        }));
    },
}));
mountStoreDevtool("useLayoutPage", useLayoutPage);
