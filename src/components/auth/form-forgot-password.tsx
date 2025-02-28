import CustomInputText from "@/components/ui/CustomInput/InputText";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Mail } from "lucide-react";
import { useState } from "react";

import {
    ForgotPasswordForm,
    forgotPasswordFormSchema,
} from "@/types/auth/form.ts";
import { useAuth } from "@/hooks";
import { useUser } from "@/hooks/use-user";
// import { type } from "../../types/layout/layout";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Spinner } from "..";

interface ForgottenPasswordFormProps {
    setStep: (step: number) => void;
    setEmail: (step: string) => void;
}

export const ForgottenPasswordForm: React.FC<ForgottenPasswordFormProps> = ({
    setStep,
    setEmail,
}) => {
    const form = useForm<ForgotPasswordForm>({
        resolver: zodResolver(forgotPasswordFormSchema),
        defaultValues: { email: "" },
    });

    const [loading, setLoading] = useState<boolean>(false);

    const { forgotPasswordMutation } = useUser();

    const onSubmit = async (data: ForgotPasswordForm) => {
        setLoading(true);
        setEmail(data.email);
        try {
            await forgotPasswordMutation.mutateAsync(data);
            setLoading(false);
            setStep(2);
        } catch (error) {
            setLoading(false);
        }
    };

    return (
        <>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="rounded-md shadow-sm -space-y-px">
                    <div>
                        <p className="text-blue-900">
                            Ingresa la dirección de correo vinculada a tu cuenta
                            UPDS-TRABAJA
                        </p>
                        <label htmlFor="email-address" className="sr-only">
                            Dirección de correo electrónico
                        </label>
                        <Input
                            {...form.register("email")}
                            id="email-address"
                            type="email"
                            autoComplete="email"
                            className="mb-3"
                        />
                        {form.formState.errors.email && (
                            <span style={{ color: "red" }}>
                                {form.formState.errors.email.message}
                            </span>
                        )}
                        {/* {form.formState.errors.email && (
                        <span>{form.formState.errors.email.message}</span>
                    )} */}
                    </div>
                </div>
                <div>
                    <Button
                        type="submit"
                        className="w-full mt-2"
                        // className="group relative mt-5 w-full flex justify-center py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        {/* <span className="absolute left-0 inset-y-0 flex items-center pl-3"> */}
                        {/* <Mail
                            className="h-5 w-5 text-white"
                            aria-hidden="true"
                        /> */}
                        {loading ? (
                            <>
                                <Spinner />
                                <span>Enviando...</span>
                            </>
                        ) : (
                            <>
                                <Mail /> <span>Enviar Solicitud</span>
                            </>
                        )}
                    </Button>
                </div>
                {/* <button type="submit">Enviar</button> */}
            </form>
        </>
    );
};
