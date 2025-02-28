import CustomInputText from "@/components/ui/CustomInput/InputText";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Mail } from "lucide-react";
import { useState } from "react";
import {
    forgotPasswordFormSchema,
    ForgotPasswordForm,
} from "../../../types/auth/form";
import { ForgottenPasswordForm } from "@/components/auth/form-forgot-password";
import { PassOTPForm } from "@/components/auth/form-forgot-otp";
import { NewPassForm } from "@/components/auth/form-reset-password";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { routesNames } from "@/routes";

// export const ForgotPasswordPage = () => {
//     // const [step, setStep] = useState<number>(1);
//     // const [email, setEmail] = useState<string | undefined>(undefined);

//     const [step, setStep] = useState<number>(1);
//     const [email, setEmail] = useState<string | undefined>();
//     const [token, setToken] = useState<string | undefined>();
//     // "alexander.rgareca@gmail.com"

//     return (
//         <>
//             <div className="w-96 items-center">
//                 <p>Has Olvidado tu contraseña?</p>
//                 {/* <ForgottenPasswordForm />
//                  */}
//                 {step === 1 && (
//                     <ForgottenPasswordForm
//                         setStep={setStep}
//                         setEmail={setEmail}
//                     />
//                 )}
//                 {step === 2 && (
//                     // <PassTokenForm setStep={setStep} email={email ?? ""} />
//                     <PassOTPForm
//                         setStep={setStep}
//                         email={email ?? ""}
//                         setToken={setToken}
//                     />
//                 )}
//                 {step === 3 && (
//                     <NewPassForm email={email ?? ""} token={token ?? ""} />
//                 )}
//             </div>
//         </>
//     );
// };

export const ForgotPasswordPage = () => {
    const [step, setStep] = useState<number>(1);
    const [email, setEmail] = useState<string | undefined>();
    const [token, setToken] = useState<string | undefined>();

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg w-full space-y-5 bg-white p-10 rounded-xl shadow-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        ¿Olvidaste tu contraseña?
                    </h2>
                    <p className="mt-6 text-center text-sm text-gray-600">
                        No te preocupes, te ayudaremos a reiniciarla
                    </p>
                </div>

                {step === 1 && (
                    <ForgottenPasswordForm
                        setStep={setStep}
                        setEmail={setEmail}
                    />
                )}
                {step === 2 && (
                    <PassOTPForm
                        setStep={setStep}
                        email={email ?? ""}
                        setToken={setToken}
                    />
                )}
                {step === 3 && (
                    <NewPassForm email={email ?? ""} token={token ?? ""} />
                )}
                <div className="flex items-end justify-end">
                    {/* <a href="/" className="text-blue-900">
                        Volver al inicio
                    </a> */}
                    <Link
                        to={routesNames.INDEX.href}
                        className="text-blue-900 flex flex-row gap-1 items-center"
                    >
                        Volver al inicio
                        <FaHome />
                    </Link>
                </div>
            </div>
        </div>
    );
};
