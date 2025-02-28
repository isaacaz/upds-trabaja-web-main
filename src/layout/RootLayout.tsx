import { Dialog } from "primereact/dialog";
import { Outlet, useLocation } from "react-router-dom";
import { useLayoutPage } from "../store/useLayoutPage";
import ModalSelectTypeUser from "../components/ModalSelectTypeUser";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import { cn } from "../helpers/cn";
import Login from "../pages/auth/login";

const RootLayout = () => {
    const { authModal, toggleAuthModal, registerModal, toggleRegisterModal } =
        useLayoutPage();

    const { status } = useAuth();
    const location = useLocation();

    const [initialModalRegister, setInitialModalRegister] = useState(true);

    const invalidPaths = ["auth", "reset-password", "forget-password"];
    useEffect(() => {
        const currentPath = location.pathname;
        const isInvalidPath = invalidPaths.some((path) =>
            currentPath.includes(path)
        );

        if (isInvalidPath || status === "autenticado") {
            toggleRegisterModal(false);
            setInitialModalRegister(false);
            return;
        }

        toggleRegisterModal(true);
    }, []);

    return (
        <>
            <Dialog
                visible={authModal}
                onHide={() => toggleAuthModal(false)}
                className="w-full max-w-screen-sm md:max-w-5xl rounded-lg  "
                headerClassName="rounded-lg "
                showHeader={false}
                contentClassName="p-0 rounded-lg  "
                blockScroll
                //   onMaskClick={() => toggleAuthModal(false)}
            >
                <Login modal />
            </Dialog>

            <Dialog
                header={"Registrate"}
                visible={registerModal}
                onHide={() => {
                    toggleRegisterModal(false);
                    setInitialModalRegister(false);
                }}
                className={cn({
                    "p-dialog-maximized ": !initialModalRegister,
                })}
                contentClassName="md:grid md:place-content-center p-10"
                // onMaskClick={() => setModalRegister(false)}
            >
                <ModalSelectTypeUser />
            </Dialog>
            <Outlet />
        </>
    );
};
export default RootLayout;
