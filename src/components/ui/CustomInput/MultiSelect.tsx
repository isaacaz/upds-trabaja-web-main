import { forwardRef } from "react";
import { MultiSelect, MultiSelectProps } from "primereact/multiselect";
import { cn } from "@/helpers";

type InputPropsBase = {
    error?: string | boolean;
    label?: string;
    iconPos?: "rigth" | "left";
    floatLabel?: boolean;
    icon?: JSX.Element | JSX.Element[];
    withAsterisk?: boolean;
};
type Props = MultiSelectProps & React.RefAttributes<any> & InputPropsBase;

const CustomMultiSelect = forwardRef<MultiSelect, Props>(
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
            //@ts-ignore
            <MultiSelect
                {...props}
                ref={ref}
                inputId={props.name}
                className={cn([
                    props.className,
                    {
                        "border-red-500": !!error,
                        "pl-7": icon && iconPos == "left",
                        "pr-10": icon && iconPos == "rigth",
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
                        {Icon}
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
                        <div className="relative">
                            {Input}
                            {Icon}
                        </div>
                    </div>
                )}

                {error ? <small className="text-red-500">{error}</small> : null}
            </div>
        );
    }
);
export default CustomMultiSelect;
