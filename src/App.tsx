import { useEffect } from "react";
import {
    Navigate,
    RouterProvider,
    createBrowserRouter,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { PrimeReactProvider } from "primereact/api";
import router from "./routes/router";
import { AppConfig, LayoutProvider } from "./layout/admin";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useAuth } from "./hooks";
import { ConfirmDialog } from "primereact/confirmdialog";

const App = () => {
    const { status, onRefresh, token, onLogout, usuario } = useAuth();

    useEffect(() => {
        /*  onAuthStateChanged(FirebaseAuth, async (user) => {
      if (!user) return onLogout();
      onRefresh(user);
    }); */
    }, []);

    useEffect(() => {
        (async () => {
            /*    if (!localStorage.getItem("authStore")) {
        setStatus("no autenticado");
      }

      const authStore = JSON.parse(localStorage.authStore);

      if (!authStore || !authStore.state || !authStore.state.token) {
        setStatus("no autenticado");
      } */

            if (!token) {
                onLogout();
                return;
            }
            /* console.log(authStore);
      console.log(authStore.state.token); */

            onRefresh();
            /*  await sleep();

      setUser({
        name: "Dante",
        email: "date@",
        id: "xdd",
        account: {
          rol: "student",
          state: true,
          urlimg: "",
        },
      });
      setStatus("authenticated"); */
        })();
    }, []);

    if (!status || status === "pendiente") return <h1>Cargando...</h1>;

    // const routTest = router(status === "autenticado", usuario);

    // console.log(routTest);
    return (
        <>
            <PrimeReactProvider
                value={{
                    ripple: true,
                    locale: "es",
                    pt: {
                        button: {
                            root: {
                                /*    className: "[&>svg]:mr-2", */
                            },
                            icon: {
                                className: "ml-4",
                            },
                        },
                        datatable: {
                            header: {
                                className: "bg-transparent",
                            },
                            rowGroupHeader: {
                                className: "bg-transparent",
                            },
                            headerRow: {
                                className: "bg-transparent",
                            },
                            rowGroupHeaderName: {
                                className: "bg-transparent",
                            },
                            thead: {},
                            column: {
                                headerCell: {
                                    className: "bg-transparent ",
                                },
                            },
                        },
                        menu: {
                            menuitem: {
                                className:
                                    "[&>.p-menuitem-link]:p-3 text-red-400 [&>.p-menuitem-link]:hover:bg-gray-200 [&>.p-menuitem-link]:text-black [&>.p-menuitem-link]:dark:text-white [&>.p-menuitem-link>svg]:mr-2",
                            },
                        },
                    },
                }}
            >
                <LayoutProvider>
                    <RouterProvider
                        router={createBrowserRouter(
                            [
                                ...router(status === "autenticado", usuario),
                                {
                                    path: "/*",
                                    element: <Navigate to="/" />,
                                },
                            ],
                            {
                                // Comentar el basename upds-trabaja de vite.config y app.tsx para hacer pruebas en desarrollo
                                basename: "/upds-trabaja",
                                // basename: "/",
                            }
                        )}
                    />

                    {/*  <AppConfig /> */}
                    <Toaster />
                    <ConfirmDialog />

                    {/*
                    <ModalSelectTypeUser /> */}
                </LayoutProvider>
            </PrimeReactProvider>

            <ReactQueryDevtools
                initialIsOpen={false}
                buttonPosition="bottom-left"
            />
        </>
    );
};

export default App;
