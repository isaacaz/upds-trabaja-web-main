import { FaCheck } from "react-icons/fa";

export type SeverityType =
    | "success"
    | "warning"
    | "danger"
    | "info"
    | null
    | undefined;

export type StateValue = {
    severity: SeverityType;
    icon: JSX.Element | null;
};

type StateType = "ACTIVO" | "PENDIENTE" | "INACTIVO" | "";

export const userStates: Record<StateType, StateValue> = {
    ACTIVO: {
        severity: "success",
        icon: <FaCheck />,
    },
    PENDIENTE: {
        severity: "warning",
        icon: <FaCheck />,
    },
    INACTIVO: {
        severity: "danger",
        icon: <FaCheck />,
    },
    "": {
        severity: null,
        icon: null,
    },
};

export const states = [
    {
        value: "ACTIVO",
        label: "Activo",
    },
    {
        value: "PENDIENTE",
        label: "Pendiente",
    },
    {
        value: "INACTIVO",
        label: "Inactivo",
    },
];
