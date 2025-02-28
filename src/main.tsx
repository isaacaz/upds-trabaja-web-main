import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./styles/layout/layout.scss";
import "./styles/main.css";
import "./index.css";
import "./styles.css";
import "react-quill/dist/quill.core.css";
import "react-quill/dist/quill.bubble.css";
import "react-quill/dist/quill.snow.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { addLocale } from "primereact/api";

const queryClient = new QueryClient();

addLocale("es", {
    firstDayOfWeek: 1,
    dayNames: [
        "Domingo",
        "Lunes",
        "Martes",
        "Miércoles",
        "Jueves",
        "Viernes",
        "Sábado",
    ],
    dayNamesShort: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
    dayNamesMin: ["D", "L", "M", "X", "J", "V", "S"],
    monthNames: [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
    ],
    monthNamesShort: [
        "ene",
        "feb",
        "mar",
        "abr",
        "may",
        "jun",
        "jul",
        "ago",
        "sep",
        "oct",
        "nov",
        "dic",
    ],
    today: "Hoy",
    clear: "Limpiar",
});

ReactDOM.createRoot(document.getElementById("root")!).render(
    <>
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    </>
);
