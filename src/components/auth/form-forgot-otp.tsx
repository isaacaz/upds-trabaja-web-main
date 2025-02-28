import React, { useState } from "react";
import { z } from "zod";
import OTPInput from "../One-Time-Password";
import authService from "@/services/authService";
import userService from "@/services/user-service";

interface PassOTPFormProps {
    setStep: (step: number) => void;
    setToken: (step: string) => void;
    email: string;
}

// export const PassOTPForm: React.FC<PassOTPFormProps> = ({setStep, email})

export const PassOTPForm: React.FC<PassOTPFormProps> = ({
    setStep,
    setToken,
    email,
}) => {
    const [message, setMessage] = useState<string | undefined>();

    const onSubmit = async (token: string) => {
        try {
            await userService.validateResetToken(token, email);
            setToken(token);
            setMessage(undefined);
            setStep(3);
        } catch (error: any) {
            if (
                error.response &&
                error.response.data &&
                error.response.data.message
            ) {
                setMessage(error.response.data.message);
            } else {
                setMessage("Ocurrió un error inesperado. Inténtalo de nuevo.");
            }
        }
    };

    return (
        <>
            <div className="justify-center text-center">
                <p className="text-blue-900">
                    Ingresa el token que fue enviado la dirección de correo
                    electrónico que has proporcionado
                </p>
                <OTPInput onSumbitOTP={onSubmit} message={message} />
            </div>
        </>
    );
};
