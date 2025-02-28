import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import {
    type ResetPasswordFormData,
    resetPasswordSchema,
} from "@/data/usuario/reset-password-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "..";
import { useUser } from "@/hooks/use-user";
import { AlertSuccessfulPwReset } from "./alert-success";
import { Eye, EyeOff } from "lucide-react";

interface NewPassFormProps {
    email: string;
    token: string;
}

export const NewPassForm: React.FC<NewPassFormProps> = ({ email, token }) => {
    const [loadingRequest, setLoadingRequest] = useState<boolean>(false);
    const [isOpenAlert, setOpenAlert] = useState<boolean>(false);
    // const [showPassword, setShowPassword] = useState<boolean>(false);
    // const [showConfirmPassword, setShowConfirmPassword] =
    //     useState<boolean>(false);
    const { resetPasswordMutation } = useUser();

    const form = useForm<ResetPasswordFormData>({
        mode: "onChange",
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (data: ResetPasswordFormData) => {
        setLoadingRequest(true);
        const Params = {
            email: email,
            token: token,
            newPassword: data.password,
        };
        try {
            await resetPasswordMutation.mutateAsync(Params);
            setOpenAlert(true);
            setLoadingRequest(false);
        } catch (error) {
            setLoadingRequest(false);
        }
    };

    // const togglePasswordVisibility = () => setShowPassword(!showPassword);
    // const toggleConfirmPasswordVisibility = () =>
    //     setShowConfirmPassword(!showConfirmPassword);

    return (
        <>
            <div>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nueva Contraseña</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                placeholder=""
                                                {...field}
                                                type={"password"}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormDescription />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="confirmPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Confirmar Contraseña</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                placeholder=""
                                                {...field}
                                                type={"password"}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormDescription />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit">
                            {loadingRequest ? (
                                <>
                                    <Spinner />
                                    <span>Confirmando...</span>
                                </>
                            ) : (
                                <>
                                    <span>Confirmar</span>
                                </>
                            )}
                        </Button>
                    </form>
                </Form>
            </div>
            <AlertSuccessfulPwReset isOpenAlert={isOpenAlert} />
        </>
    );
};
