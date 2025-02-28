import type React from "react";
import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PassTokenForm } from "@/types/auth/form";
import { passTokenFormSchema } from "@/types/auth/form";
import { Button } from "./ui/button";
import { Spinner } from ".";

interface OTPInputProps {
    onSumbitOTP: (token: string) => void;
    message?: string;
}

const OTPInput: React.FC<OTPInputProps> = ({ onSumbitOTP, message }) => {
    const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [loadingRequest, setLoadingRequest] = useState<boolean>(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>(Array(6).fill(null));

    const form = useForm<PassTokenForm>({
        resolver: zodResolver(passTokenFormSchema),
        defaultValues: { token: "" },
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        index: number
    ) => {
        const value = e.target.value.toUpperCase();
        if (value.length <= 1) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);
            if (value && index < 5) {
                setActiveIndex(index + 1);
            }
        }
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (e.key === "Backspace") {
            e.preventDefault();
            const newOtp = [...otp];
            newOtp[index] = "";
            setOtp(newOtp);
            if (index > 0) {
                setActiveIndex(index - 1);
            }
        } else if (e.key === "ArrowLeft" && index > 0) {
            setActiveIndex(index - 1);
        } else if (e.key === "ArrowRight" && index < 5) {
            setActiveIndex(index + 1);
        }
    };

    const handleBoxClick = (index: number) => {
        setActiveIndex(index);
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData
            .getData("text")
            .toUpperCase()
            .slice(0, 6);
        const newOtp = [...otp];
        for (let i = 0; i < 6; i++) {
            newOtp[i] = i < pastedData.length ? pastedData[i] : "";
        }
        setOtp(newOtp);
        setActiveIndex(Math.min(pastedData.length, 5));
    };

    // const handlePropSubmit = () => {
    //     const token = otp.join("");
    //     console.log(token);
    //     onSumbitOTP(token);
    // };

    const handlePropSubmit = form.handleSubmit(async (data) => {
        setLoadingRequest(true);
        // console.log(data.token);
        await onSumbitOTP(data.token);
        setLoadingRequest(false);
    });

    useEffect(() => {
        inputRefs.current[activeIndex]?.focus();
        // console.log(otp);
    }, [activeIndex]);

    useEffect(() => {
        form.setValue("token", otp.join("")); // Sincroniza `otp` con `react-hook-form`
    }, [otp]);

    return (
        <form onSubmit={handlePropSubmit}>
            <div className="flex flex-col items-center">
                <div className="flex gap-2">
                    {otp.map((char, index) => (
                        <div
                            key={index}
                            className={`w-10 h-12 border-2 rounded-md flex items-center justify-center text-lg font-bold cursor-text
              ${index === activeIndex ? "border-primary" : "border-gray-300"}`}
                            onClick={() => handleBoxClick(index)}
                        >
                            <input
                                ref={(el) => (inputRefs.current[index] = el)}
                                id={`otp-input-${index}`}
                                type="text"
                                value={char}
                                onChange={(e) => handleChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                onPaste={handlePaste}
                                className="w-full h-full text-center bg-transparent outline-none uppercase"
                                maxLength={1}
                                autoComplete={
                                    index === 0 ? "one-time-code" : "off"
                                }
                                aria-label={`Character ${
                                    index + 1
                                } of 6-character token`}
                            />
                        </div>
                    ))}
                </div>
                {/* <p className="mt-2 text-sm text-gray-600">
                    Current OTP: {otp.join("")}
                </p> */}
                <p className="mt-2 text-sm text-gray-600">{message}</p>
                {/* <button type="submit">Enviar</button> */}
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
            </div>
        </form>
    );
};

export default OTPInput;
