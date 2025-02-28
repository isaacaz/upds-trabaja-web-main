import { forwardRef } from "react";
import { cn } from "@/helpers";
import { Calendar, CalendarProps } from "primereact/calendar";
import { InputPropsBase } from "./Base";

type Props = CalendarProps &
    React.RefAttributes<any> &
    InputPropsBase & {
        iconPost?: "left" | "rigth";
    };

const CustomCalendar: React.FC<Props> = forwardRef<Calendar, Props>(
    (
        {
            label,
            error,
            icon,
            floatLabel = true,
            iconPost = "left",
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
                                "top-0 left-3": iconPost === "left",
                                "top-0 right-4": iconPost === "rigth",
                            },
                        ])}
                    >
                        {icon}
                    </div>
                )}
            </>
        );

        const Input = (
            <Calendar
                {...props}
                ref={ref}
                inputId={props.name}
                locale="es"
                inputClassName={cn([
                    props.className,
                    {
                        "border-red-500": !!error,
                        "pl-10": icon && iconPost == "left",
                        "pr-10": icon && iconPost == "rigth",
                        "opacity-50 ": props.disabled,
                    },
                ])}
            />
        );

        return (
            <div className="">
                {floatLabel ? (
                    <span className="p-float-label ">
                        {Input}
                        <label
                            htmlFor={props.name}
                            className={cn([
                                "",
                                {
                                    "ml-7": icon && iconPost === "left",
                                    "opacity-50 ": props.disabled,
                                },
                            ])}
                        >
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

export default CustomCalendar;
