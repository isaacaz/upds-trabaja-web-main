export const routesNames = {
    INDEX: {
        path: "/",
        href: "/",
        name: "Inicio",
    },
    AUTH: {
        LOGIN: {
            path: "login",
            href: "/auth/login",
            name: "Inicio de Sesion",
        },
        REGISTER: {
            CANDIDATO: {
                path: "candidato",
                href: "/auth/register/candidato",
                name: "Registro Candidato",
            },
            EMPRESA: {
                path: "empresa",
                href: "/auth/register/empresa",
                name: "Registro Empresa",
            },
        },
    },

    /* ADMIN */
    HOME: {
        path: "/home",
        href: "/home",
        name: "Inicio",
    },
    CURRICULUM: {
        INDEX: {
            path: "curriculum",
            href: "/home/curriculum",
            name: "Curriculum",
        },
        FORM: {
            path: "form",
            href: "/home/curriculum/form",
            name: "Formulario Curriculum",
        },
    },

    EMPRESA: {
        CONVOCATORIAS: {
            INDEX: {
                path: "convocatorias",
                href: "/home/empresa/convocatorias",
                name: "Convocatorias",
            },
            FORM: {
                path: "form",
                href: "/home/empresa/convocatorias/form",
                name: "Formulario Convocatorias",
            },
        },
        POSTULANTES: {
            INDEX: {
                path: "postulaciones/:id",
                href: "/home/empresa/convocatorias/postulaciones/",
                name: "Postulantes Convocatoria",
            },
        },
    },
    CANDIDATO: {
        CONVOCATORIA: {
            PARAMS: {
                path: "convocatoria/:id",
                href: "/home/convocatoria/",
                name: "Convocatoria",
            },
        },
        CURRICULUM: {
            INDEX: {
                path: "curriculum",
                href: "/home/curriculum",
                name: "Curriculum",
            },
            CREATE_FORM: {
                path: "create",
                href: "/home/curriculum/create",
                name: "Formulario Curriculum",
            },
            EDIT_FORM: {
                path: "edit/:id",
                href: "/home/curriculum/edit/",
                name: "Formulario Edit",
            },
        },
        POSTULACIONES: {
            INDEX: {
                path: "postulaciones",
                href: "/home/postulaciones",
                name: "Mis Postulaciones",
            },
        },
    },
};
