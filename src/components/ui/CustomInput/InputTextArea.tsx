import { forwardRef } from "react";
import { InputTextarea, InputTextareaProps } from "primereact/inputtextarea";
import { cn } from "@/helpers";
import { InputPropsBase } from "./Base";

type PropsTextArea = InputTextareaProps &
    React.RefAttributes<HTMLTextAreaElement> &
    InputPropsBase;

const InputTextArea: React.FC<PropsTextArea> = forwardRef(
    (
        { label, error, icon, floatLabel = true, withAsterisk, ...props },
        ref
    ) => {
        const Input = (
            <>
                <InputTextarea
                    {...props}
                    ref={ref}
                    className={cn([
                        props.className,
                        {
                            "border-red-500": !!error,
                            "pl-8": icon,
                        },
                    ])}
                />

                {icon && (
                    <div className="absolute top-0 left-3   items-center justify-center flex h-full">
                        {icon}
                    </div>
                )}
            </>
        );

        return (
            <div>
                {floatLabel ? (
                    <span className="p-float-label ">
                        {Input}
                        <label
                            htmlFor={props.name}
                            className={cn([
                                "",
                                {
                                    "ml-5": icon,
                                },
                            ])}
                        >
                            {label}{" "}
                            {withAsterisk && (
                                <span className="text-red-400">*</span>
                            )}
                        </label>
                    </span>
                ) : (
                    <>
                        <label htmlFor={props.name}>
                            {" "}
                            {label}{" "}
                            {withAsterisk && (
                                <span className="text-red-400">*</span>
                            )}
                        </label>
                        {/*      {Input} */}
                    </>
                )}
                {error ? <small className="text-red-500">{error}</small> : null}
            </div>
        );
    }
);

export default InputTextArea;
