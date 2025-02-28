import { cn } from "@/helpers";
import { forwardRef } from "react";
import { InputNumber, InputNumberProps } from "primereact/inputnumber";
import { InputPropsBase } from "./Base";

type Props = InputNumberProps & React.RefAttributes<any> & InputPropsBase;

const CustomInputNumber: React.FC<Props> = forwardRef(
    (
        {
            label,
            error,
            icon,
            floatLabel = true,
            iconPos = "left",
            withAsterisk,
            ...props
        },
        ref
    ) => {
        const Icon = (
            <>
                {icon && (
                    <div
                        className={cn([
                            "absolute   items-center justify-center flex h-full",
                            {
                                "top-0 left-3": iconPos === "left",
                                "top-0 right-4": iconPos === "rigth",
                            },
                        ])}
                    >
                        {icon}
                    </div>
                )}
            </>
        );

        const Input = (
            <>
                <InputNumber
                    {...props}
                    inputRef={ref}
                    id={props.name}
                    inputClassName={cn([
                        props.className,
                        {
                            "border-red-500": !!error,
                            "pl-9": icon && iconPos == "left",
                            "pr-10": icon && iconPos == "rigth",
                        },
                    ])}
                />
            </>
        );

        return (
            <div className="">
                {floatLabel ? (
                    <div className="relative bf-red-400">
                        <span className="p-float-label ">
                            {Input}
                            <label
                                htmlFor={props.name}
                                className={cn([
                                    "",
                                    {
                                        "ml-7": icon && iconPos === "left",
                                    },
                                ])}
                            >
                                {label}{" "}
                                {withAsterisk && (
                                    <span className="text-red-400">*</span>
                                )}
                            </label>
                            {Icon}
                        </span>
                    </div>
                ) : (
                    <div>
                        <label htmlFor={props.name}>
                            {" "}
                            {label}{" "}
                            {withAsterisk && (
                                <span className="text-red-400">*</span>
                            )}
                        </label>
                        <div className="relative">
                            {Input}
                            {Icon}
                        </div>
                    </div>
                )}
                {typeof error === "string" ? (
                    <small className="text-red-500">{error}</small>
                ) : null}
            </div>
        );
    }
);

export default CustomInputNumber;
