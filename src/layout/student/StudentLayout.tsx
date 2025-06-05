import { Link, Outlet, useLocation } from "react-router-dom";
import { routesNames } from "../../routes/routesName";
import { ProfileAuth } from "../../components/ProfileAuth";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MenuToggle } from "../../components/NavBarToggle";
import { useAuth } from "../../hooks";
import { cn } from "../../helpers/cn";
import { Button } from "primereact/button";
import { ScrollTop } from "primereact/scrolltop";
import { FaAngleUp, FaArrowUp } from "react-icons/fa";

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
const StudentLayout: React.FC<Props> = ({ sticky = true }) => {
    const [isToggled, setToggle] = useState(false);
    /* const [prevScrollPos, setPrevScrollPos] = useState(0);
    const [visible, setVisible] = useState(true);

    const handleScroll = () => {
        const currentScrollPos = window.pageYOffset;
        setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
        setPrevScrollPos(currentScrollPos);
    }; */

    const { status, usuario } = useAuth();

    const location = useLocation();
    const pathName = location.pathname.replace("/upds-trabaja", "");
    // const pathName = location.pathname.replace("/upds-trabaja-release", "");

    const activeLinkClassName = "text-primary font-bold";
    const linkClassName = "text-black";

    /*  useEffect(() => {
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [prevScrollPos]); */
    return (
        <div>
            <div className="antialiased bg-gray-50 dark:bg-[#000f1f] ">
                <motion.nav
                    animate={isToggled ? "open" : "closed"}
                    className={cn([
                        "  bg-primary dark:bg-primary-dark transition-all duration-300   px-4 py-5   z-50  ",
                        {
                            "sticky top-0 ": sticky,
                            /*              hidden: !visible, */
                        },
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
                        usuario.tipoUsuario == "CANDIDATO" ? (
                            <div className="md:flex gap-4 hidden ">
                                <Link to={routesNames.HOME.href}>
                                    <p className="text-white">CONVOCATORIAS</p>
                                </Link>
                                <Link
                                    to={
                                        routesNames.CANDIDATO.CURRICULUM.INDEX
                                            .href
                                    }
                                >
                                    <p className="text-white">MI CURRICULUM</p>
                                </Link>
                                <Link
                                    to={
                                        routesNames.CANDIDATO.POSTULACIONES
                                            .INDEX.href
                                    }
                                >
                                    <p className="text-white">
                                        {" "}
                                        MIS POSTULACIONES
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

                    <ScrollTop
                        threshold={1000}
                        className="w-10 h-10 border bg-primary text-white"
                        icon={<FaAngleUp size={20} />}
                    />
                </main>
            </div>
        </div>
    );
};

export default StudentLayout;
