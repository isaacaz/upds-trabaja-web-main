import { BiCalendar, BiChat, BiHomeAlt } from "react-icons/bi";
import { AiOutlineInfoCircle, AiOutlineUnorderedList } from "react-icons/ai";
import { IoNotifications } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { AppMenuItem } from "../types/layout/layout";
import { FcBusiness } from "react-icons/fc";
import { FaBusinessTime } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";

export const menu: AppMenuItem[] = [
    {
        label: "Inicio",
        items: [{ label: "Dashboard", icon: <BiHomeAlt />, to: "/admin" }],
    },
    {
        label: "Admin",
        items: [
            {
                label: "Empresas",
                icon: <FaBusinessTime />,
                to: "/admin/empresas",
            },
            {
                label: "Candidatos",
                icon: <FaUser />,
                to: "/admin/candidatos",
            },
        ],
    },
    {
        label: "Administracion",
        superadmin: true,
        items: [
            {
                label: "Usuarios",
                icon: <FiUsers />,
                to: "/admin/usuarios",
            },
        ],
    },
];

export default menu;
