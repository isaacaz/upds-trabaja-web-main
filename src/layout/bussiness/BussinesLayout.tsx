import { Button } from "primereact/button";
import { MultiSelect } from "primereact/multiselect";
import { Sidebar } from "primereact/sidebar";
import { Slider } from "primereact/slider";
import { useState } from "react";
import { Link, Outlet, useLocation, useSearchParams } from "react-router-dom";
import { routesNames } from "../../routes/routesName";
import { useAuth } from "../../hooks";
import { ProfileAuth } from "../../components/ProfileAuth";
import { AnimatePresence, motion } from "framer-motion";
import MenuToggle from "../../components/NavBarToggle";
import { cn } from "../../helpers/cn";

const navContainer = {
    visible: {
        //x: 0,
        opacity: 1,
        transition: {
            x: { velocity: 100 },
            duration: 0.3,
        },
        //  display: "block",
    },
    hidden: {
        //x: -250,
        opacity: 0,
        transition: {
            x: { velocity: 100 },
            duration: 0.3,
        },
        //   display: "none",
    },
};

const menuLinks = [
    {
        label: "Inicio",
        icon: <></>,
        href: "/",
    },
    {
        label: "Convocatorias",
        icon: <></>,
        href: "/home",
    },
    {
        label: "Mis Curriculums",
        icon: <></>,
        href: "/home/curriculum",
    },
    {
        label: "Mis Postulaciones",
        icon: <></>,
        href: "/home/postulaciones",
    },
    {
        label: "Ajustes",
        icon: <></>,
    },
];

interface Props {
    sticky?: boolean;
}

const BussinesLayout: React.FC<Props> = ({ sticky = true }) => {
    const { usuario, status } = useAuth();
    const [sidebarFilter, setSidebarFilter] = useState(false);

    const [isToggled, setToggle] = useState(false);
    const location = useLocation();
    const pathName = location.pathname.replace("/upds-trabaja", "");
    const activeLinkClassName = "text-primary font-bold";
    const linkClassName = "text-black";

    return (
        <div>
            <div className="antialiased bg-gray-50 dark:bg-[#000f1f] ">
                <motion.nav
                    animate={isToggled ? "open" : "closed"}
                    className={cn([
                        "bg-primary dark:bg-primary-dark transition-all duration-300   px-4 py-5 md:px-4 md:py-8  z-50 ",
                        sticky && "sticky top-0",
                    ])}
                >
                    <div className="flex justify-between items-center ">
                        <div className="md:hidden">
                            <MenuToggle
                                toggle={() => setToggle(!isToggled)}
                                /*   isOpen={isToggled}
                                onClick={() => setToggle(!isToggled)}
                                className={"text-white"}
                                strokeWidth={2}
                                transition={{ ease: "easeOut", duration: 0.2 }} */
                            />
                        </div>

                        <Link
                            to="/"
                            className="flex items-center justify-between mr-4"
                        >
                            {/*  <img
                                src="https://www.upds.edu.bo/wp-content/uploads/2020/12/upds-logo-social-preview.jpg"
                                className="mr-3 h-8 hidden md:block"
                                alt="Upds Logo"
                            /> */}
                            <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
                                UPDS TRABAJA
                            </span>
                        </Link>

                        {status === "autenticado" &&
                        usuario.tipoUsuario == "EMPRESA" ? (
                            <div className="md:flex gap-4 hidden ">
                                <Link to={"/home/empresa"}>
                                    <p className="text-white">TALENTO</p>
                                </Link>

                                <Link
                                    to={
                                        routesNames.EMPRESA.CONVOCATORIAS.INDEX
                                            .href
                                    }
                                >
                                    <p className="text-white">
                                        MIS CONVOCATORIAS
                                    </p>
                                </Link>
                            </div>
                        ) : (
                            <></>
                        )}

                        {status == "autenticado" ? (
                            <ProfileAuth />
                        ) : (
                            <>
                                <Link to={routesNames.AUTH.LOGIN.href}>
                                    <Button
                                        label="Iniciar sesion"
                                        className="hidden md:block"
                                    />
                                </Link>

                                <div className="md:hidden"></div>
                            </>
                        )}
                    </div>
                </motion.nav>

                <AnimatePresence>
                    {isToggled && (
                        <motion.div
                            className="fixed  top-[4.5rem]  md:top-[5.5rem] right-0 left-0 bottom-[-5rem] backdrop-blur-xl bg-white/70 z-50 overflow-y-auto max-h-screen"
                            initial="hidden"
                            animate={isToggled ? "visible" : "hidden"}
                            exit="hidden"
                            variants={navContainer}
                        >
                            <ul className="p-10 flex flex-col gap-4">
                                {menuLinks.map((menu) => (
                                    <li key={menu.label}>
                                        <Link
                                            to={menu.href ?? ""}
                                            className={cn([
                                                linkClassName,
                                                {
                                                    [activeLinkClassName]:
                                                        pathName === menu.href,
                                                },
                                            ])}
                                            onClick={(e) => {
                                                if (!menu.href)
                                                    return e.preventDefault();

                                                setToggle(false);
                                            }}
                                        >
                                            {menu.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>

                <main className="pt-5 relative">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
export default BussinesLayout;
