import { cn } from "@/helpers";
import { AutoComplete, AutoCompleteProps } from "primereact/autocomplete";
import { InputPropsBase } from "./Base";
import { forwardRef } from "react";

type PropsAutoComplete = AutoCompleteProps &
    React.RefAttributes<any> &
    InputPropsBase;

export const CustomAutoComplete = forwardRef<AutoComplete, PropsAutoComplete>(
    (
        { label, error, icon, floatLabel = true, withAsterisk, ...props },
        ref
    ) => {
        const Input = (
            <AutoComplete
                {...props}
                ref={ref}
                inputId={props.name}
                className={cn([
                    props.className,
                    {
                        "border-red-500": !!error,
                    },
                ])}
            />
        );

        return (
            <div className="">
                {floatLabel ? (
                    <span className="p-float-label ">
                        {Input}
                        <label htmlFor={props.name}>
                            {" "}
                            {label}{" "}
                            {withAsterisk && (
                                <span className="text-red-400">*</span>
                            )}
                        </label>
                    </span>
                ) : (
                    <div className="flex flex-col gap-1">
                        <label htmlFor={props.name}>
                            {" "}
                            {label}{" "}
                            {withAsterisk && (
                                <span className="text-red-400">*</span>
                            )}
                        </label>
                        {Input}
                    </div>
                )}

                {error ? <small className="text-red-500">{error}</small> : null}
            </div>
        );
    }
);

export default CustomAutoComplete;
