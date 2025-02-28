import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiHome, BiLogOut } from "react-icons/bi";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import { Avatar } from "primereact/avatar";
import { useAuth } from "../hooks";
import { routesNames } from "../routes/routesName";
import { confirmDialog } from "primereact/confirmdialog";

import { MenuItem } from "primereact/menuitem";
import { FaUser } from "react-icons/fa";
import { NotificationPopup } from "./ui/NotificationPopup";
import { useProfile } from "@/hooks/useProfile";

const adminRoles = ["SUPERADMIN", "ADMIN"];

export const ProfileAuth = () => {
    const { onLogout, usuario, status, perfil } = useAuth();

    const navigate = useNavigate();

    const menu = useRef<Menu>(null);

    if (status !== "autenticado") return null;

    const items: MenuItem[] = [
        {
            label: `${usuario.correo}`,
            items: [
                {
                    label: "Perfil",
                    icon: <FaUser className="mr-2" size={18} />,
                    command: () => {
                        navigate("/perfil");
                    },
                },
                {
                    label: "Dashboard",
                    icon: <BiHome className="mr-2" size={18} />,
                    command: () => {
                        navigate("/admin");
                    },
                    visible: adminRoles.includes(usuario.rol),
                },
                {
                    label: "Cerrar Sesión",
                    icon: <BiLogOut className="mr-2" size={18} />,
                    command: () => {
                        confirmLogout();
                    },
                },
            ],
        },
    ];

    const accept = () => {
        onLogout();
        navigate("/");
    };

    const confirmLogout = () => {
        confirmDialog({
            message: "Estas seguro de terminar la sesión?",
            header: "Confirmación",
            acceptLabel: "Si",
            accept,
        });
    };

    return (
        <>
            <Menu model={items} popup ref={menu} className="w-auto p-4" />

            {status === "autenticado" ? (
                <div className="flex gap-4 items-center">
                    <div>
                        <NotificationPopup />
                    </div>

                    <div>
                        <Avatar
                            label={`${usuario.correo.split("")[0]}`}
                            style={{
                                backgroundColor: "#2196F3",
                                color: "#ffffff",
                            }}
                            shape="circle"
                            onClick={(e) => menu?.current?.toggle(e)}
                            className="md:w-12 md:h-12"
                            image={perfil?.perfil?.foto ?? undefined}
                        />
                    </div>
                </div>
            ) : (
                <Link to={routesNames.AUTH.LOGIN.href}>
                    <Button
                        label="Iniciar Sesion"
                        rounded
                        className="border-none font-light line-height-2 "
                    ></Button>
                </Link>
            )}
        </>
    );
};
