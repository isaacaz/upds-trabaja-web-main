import { Link, Navigate, RouteObject } from "react-router-dom";
import { AdminLayout } from "../layout/admin";
import Login from "../pages/auth/login";
import { IUsuario } from "../types/user";
import StudentLayout from "../layout/student/StudentLayout";
import HomeStudent from "../pages/student/home";
import Index from "../pages";
import Curriculum from "../pages/student/curriculum";
import { routesNames } from "./routesName";
import FormCurriculum from "../pages/student/curriculum/form";
import RegisterCandidato from "../pages/auth/register/candidato";
import RegisterEmpresa from "../pages/auth/register/empresa";
import Inactivo from "../pages/inactivo";
import BussinesLayout from "../layout/bussiness/BussinesLayout";
import Convocatorias from "../pages/bussiness/convocatorias";
import FormConvocatoria from "../pages/bussiness/convocatorias/form";
import HomeBussiness from "../pages/bussiness/home";
import DetalleConvocatoria from "../pages/student/convocatoria/[id]";
import Postulaciones from "../pages/student/postulaciones";
import MainLayout from "../layout/MainLayout";
import PostulacionesConvocatoria from "../pages/bussiness/convocatorias/postulaciones";
import RootLayout from "../layout/RootLayout";
import DetalleCandidato from "../pages/bussiness/candidato/[id]";

import Empresas from "@/updstrabaja/admin/pages/empresas";
import Candidatos from "@/updstrabaja/admin/pages/candidates";
import Usuarios from "@/updstrabaja/admin/pages/users";
import ProfileStudent from "@/pages/student/profile";
import ProfileBussiness from "@/pages/bussiness/profile";
import ResetPassword from "@/updstrabaja/pages/reset-password/[token]";
import ForgetPassword from "@/updstrabaja/pages/forget-password";
import TestForm from "@/updstrabaja/pages/test-form";
import { ForgotPasswordPage } from "@/pages/auth/forgot/ForgotPasswordPage";

const unprotectedRoutes: RouteObject[] = [
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "",
                element: <Index />,
            },
        ],
    },
    {
        path: "/home",
        element: <StudentLayout />,
        children: [
            {
                path: "",
                element: <HomeStudent />,
            },
        ],
    },
    {
        path: "/inactivo",
        element: <Inactivo />,
    },
    {
        path: "/olvidado",
        element: <ForgotPasswordPage />,
    },
];

const adminRoutes: RouteObject[] = [
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            {
                path: "",
                element: (
                    <>
                        INICIO ADMINISTRADOR
                        <Link to={"/"}>INDEX </Link>
                    </>
                ),
            },
            {
                path: "empresas",
                element: <Empresas />,
            },
            {
                path: "candidatos",
                element: <Candidatos />,
            },
            {
                path: "usuarios",
                element: <Usuarios />,
            },
        ],
    },
    {
        path: "/*",
        element: <Navigate to="/admin" />,
    },
];

const studentRoutes: RouteObject[] = [
    {
        path: "/home",
        element: <StudentLayout />,
        children: [
            {
                path: "",
                element: <HomeStudent />,
            },
            {
                path: routesNames.CANDIDATO.CONVOCATORIA.PARAMS.path,
                element: <DetalleConvocatoria />,
            },
            {
                path: routesNames.CANDIDATO.CURRICULUM.INDEX.path,
                children: [
                    {
                        path: "",
                        element: <Curriculum />,
                    },
                    {
                        path: routesNames.CANDIDATO.CURRICULUM.CREATE_FORM.path,
                        element: <FormCurriculum />,
                    },
                    {
                        path: routesNames.CANDIDATO.CURRICULUM.EDIT_FORM.path,
                        element: <FormCurriculum />,
                    },
                ],
            },
            {
                path: routesNames.CANDIDATO.POSTULACIONES.INDEX.path,
                children: [
                    {
                        path: "",
                        element: <Postulaciones />,
                    },
                ],
            },
        ],
    },
    {
        element: <StudentLayout sticky={false} />,
        children: [
            {
                path: "perfil",
                element: <ProfileStudent />,
            },
        ],
    },

    {
        path: "/*",
        element: <Navigate to="/home" />,
    },
];

const bussinesRoutes: RouteObject[] = [
    {
        path: "/home/empresa",
        element: <BussinesLayout />,
        children: [
            {
                path: "",
                element: <HomeBussiness />,
            },
            {
                path: "convocatorias",
                children: [
                    {
                        path: "",
                        element: <Convocatorias />,
                    },
                    {
                        path: routesNames.EMPRESA.CONVOCATORIAS.FORM.path,
                        element: <FormConvocatoria />,
                    },
                    {
                        path: routesNames.EMPRESA.POSTULANTES.INDEX.path,
                        element: <PostulacionesConvocatoria />,
                    },
                ],
            },
            {
                path: "candidato/:id",
                element: <DetalleCandidato />,
            },
        ],
    },
    {
        element: <BussinesLayout sticky={false} />,
        children: [
            {
                path: "perfil",
                element: <ProfileBussiness />,
            },
        ],
    },
    {
        path: "/*",
        element: <Navigate to="/home/empresa" />,
    },
];

const authRoutes: RouteObject[] = [
    {
        path: "/auth",
        /*     element: (
      <>
        LAYOUT AUTH <Outlet />{" "}
      </>
    ), */
        children: [
            {
                path: "login",
                element: <Login />,
            },
            {
                path: "register",
                children: [
                    {
                        path: "candidato",
                        element: <RegisterCandidato />,
                    },
                    {
                        path: "empresa",
                        element: <RegisterEmpresa />,
                    },
                ],
            },
        ],
    },
    {
        path: "/forget-password",
        element: <ForgetPassword />,
    },
    {
        path: "/reset-password/:token",
        element: <ResetPassword />,
    },
    {
        path: "/test-form",
        element: <TestForm />,
    },
];

const builderRoutes = (isLogged: boolean, user: IUsuario): RouteObject[] => {
    if (!isLogged) {
        return [
            {
                path: "",
                //element: <MainLayout />,
                //children: estaLogeado ? rutasProtegidas : rutasAuth,
                //      element: <TestHistor />,
                children: [...unprotectedRoutes, ...authRoutes],
            },
        ];
    }

    if (user.tipoUsuario === "ADMINISTRADOR") {
        return [
            {
                path: "",
                //element: <MainLayout />,
                //      element: <TestHistor />,
                children: [...unprotectedRoutes, ...adminRoutes],
            },
        ];
    }

    if (user.tipoUsuario === "EMPRESA") {
        return [
            {
                path: "",
                //element: <MainLayout />,
                //      element: <TestHistor />,
                children: [...unprotectedRoutes, ...bussinesRoutes],
            },
        ];
    }

    if (user.tipoUsuario === "CANDIDATO") {
        return [
            {
                path: "",
                //element: <MainLayout />,
                //      element: <TestHistor />,
                children: [...studentRoutes, ...unprotectedRoutes],
            },
        ];
    }

    return [
        {
            path: "",
            //      element: <TestHistor />,
            children: [...unprotectedRoutes, ...authRoutes],
        },
    ];
};

const router = (isLogged: boolean, user: IUsuario): RouteObject[] => {
    return [
        {
            element: <RootLayout />,
            children: builderRoutes(isLogged, user),
        },
    ];
};

export default router;
