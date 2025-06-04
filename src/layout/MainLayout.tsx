import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { useAuth } from "../hooks";
import MenuToggle from "../components/NavBarToggle";
import { routesNames } from "../routes/routesName";
import { ProfileAuth } from "../components/ProfileAuth";
import { cn } from "../helpers/cn";
import { Button } from "primereact/button";
import { PiSignIn } from "react-icons/pi";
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
        label: "Empresas",
        icon: <></>,
    },
];

const MainLayout = () => {
    const [isToggled, setToggle] = useState(false);

    const location = useLocation();
    const { status, usuario } = useAuth();

    const pathName = location.pathname.replace("/upds-trabaja", "");

    // const pathName = location.pathname.replace("/upds-trabaja-release", "");

    const activeLinkClassName = "text-primary font-bold";
    const linkClassName =
        "text-black hover:text-primary/80 transition-all duration-300";

    const controls = useAnimation();

    const [isOutsideViewPort, setisOutsideViewPort] = useState(false);

    const handleScroll = () => {
        const scrollPosition = window.scrollY;
        const vh = window.innerHeight - 100;
        if (scrollPosition > vh) {
            setisOutsideViewPort(true);
            controls.start({ opacity: 0, y: -50 });
        } else {
            setisOutsideViewPort(false);
            controls.start({ opacity: 1, y: 0 });
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className="bg-header">
            <div className="antialiased  dark:bg-[#000f1f] ">
                <motion.nav
                    animate={isToggled ? "open" : "closed"}
                    className={cn([
                        " dark:bg-primary-dark transition-all duration-300   px-4 py-5 md:px-4 md:py-8  z-50  sticky top-0 bg-white/80 backdrop-filter backdrop-blur-2xl",
                        {
                            "bg-primary": isOutsideViewPort,
                        },
                    ])}
                    /*  style={{
                        backgroundColor: "#ee5522",
                        backgroundImage: ``,
                        backgroundAttachment: "fixed",
                        backgroundSize: "cover",
                    }} */
                >
                    <div className="flex justify-between items-center ">
                        <div className="md:hidden">
                            <MenuToggle
                                toggle={() => setToggle(!isToggled)}
                                className={cn([
                                    "stroke-white",
                                    {
                                        "stroke-gray-500": !isOutsideViewPort,
                                    },
                                ])}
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
                            <h1
                                className={cn([
                                    "self-center text-2xl font-semibold whitespace-nowrap text-primary",
                                    {
                                        "text-white": isOutsideViewPort,
                                    },
                                ])}
                            >
                                UPDS TRABAJA
                            </h1>
                        </Link>

                        <div className="hidden md:flex gap-4  ">
                            {usuario.tipoUsuario != "EMPRESA" && (
                                <Link to={routesNames.HOME.href}>
                                    <p
                                        className={cn([
                                            "text-primary hover:text-primary/70 transition-all duration-300",
                                            {
                                                "text-white  hover:text-white/80":
                                                    isOutsideViewPort,
                                            },
                                        ])}
                                    >
                                        CONVOCATORIAS
                                    </p>
                                </Link>
                            )}

                            {usuario.tipoUsuario == "CANDIDATO" && (
                                <Link to={"/home/curriculum"}>
                                    <p
                                        className={cn([
                                            "text-primary hover:text-primary/70 transition-all duration-300",
                                            {
                                                "text-white  hover:text-white/80":
                                                    isOutsideViewPort,
                                            },
                                        ])}
                                    >
                                        MI CURRICULUM
                                    </p>
                                </Link>
                            )}

                            {usuario.tipoUsuario == "CANDIDATO" && (
                                <Link to={"/home/postulaciones"}>
                                    <p
                                        className={cn([
                                            "text-primary hover:text-primary/70 transition-all duration-300",
                                            {
                                                "text-white  hover:text-white/80":
                                                    isOutsideViewPort,
                                            },
                                        ])}
                                    >
                                        MIS POSTULACIONES
                                    </p>
                                </Link>
                            )}

                            {usuario.tipoUsuario == "EMPRESA" && (
                                <Link to={"/home/empresa"}>
                                    <p
                                        className={cn([
                                            "text-primary hover:text-primary/70 transition-all duration-300",
                                            {
                                                "text-white  hover:text-white/80":
                                                    isOutsideViewPort,
                                            },
                                        ])}
                                    >
                                        TALENTO
                                    </p>
                                </Link>
                            )}

                            {usuario.tipoUsuario == "EMPRESA" && (
                                <Link to={"/home/empresa/convocatorias"}>
                                    <p
                                        className={cn([
                                            "text-primary hover:text-primary/70 transition-all duration-300",
                                            {
                                                "text-white  hover:text-white/80":
                                                    isOutsideViewPort,
                                            },
                                        ])}
                                    >
                                        MIS CONVOCATORIAS
                                    </p>
                                </Link>
                            )}
                        </div>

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

                                <Link to={routesNames.AUTH.LOGIN.href}>
                                    <Button className="w-fit flex gap-2 items-center">
                                        <PiSignIn />
                                        Iniciar sesion
                                    </Button>
                                </Link>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>

                <main className="">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
export default MainLayout;
