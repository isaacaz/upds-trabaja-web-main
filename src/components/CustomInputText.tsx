import { InputText, InputTextProps } from "primereact/inputtext";
import { cn } from "@/helpers";
import { forwardRef } from "react";
import { Dropdown, DropdownProps } from "primereact/dropdown";
import { FaSearch } from "react-icons/fa";
import { InputTextarea, InputTextareaProps } from "primereact/inputtextarea";
import { Password, PasswordProps } from "primereact/password";
import { MultiSelect, MultiSelectProps } from "primereact/multiselect";
import { Calendar, CalendarProps } from "primereact/calendar";
import { AutoComplete, AutoCompleteProps } from "primereact/autocomplete";
import { InputNumber, InputNumberProps } from "primereact/inputnumber";

type InputPropsBase = {
    error?: string | boolean;
    label?: string;
    iconPos?: "rigth" | "left";
    floatLabel?: boolean;
    icon?: JSX.Element | JSX.Element[];
    withAsterisk?: boolean;
};

type Props = InputTextProps &
    React.RefAttributes<HTMLInputElement> &
    InputPropsBase;

const CustomInputText: React.FC<Props> = forwardRef(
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
                <InputText
                    {...props}
                    ref={ref}
                    id={props.name}
                    className={cn([
                        props.className,
                        {
                            "border-red-500": !!error,
                            "pl-10": icon && iconPos == "left",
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

type PropsNumber = InputNumberProps & React.RefAttributes<any> & InputPropsBase;

export const CustomInputNumber: React.FC<PropsNumber> = forwardRef(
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

type PropsPassword = PasswordProps & React.RefAttributes<any> & InputPropsBase;

export const CustomInputPassword: React.FC<PropsPassword> = forwardRef(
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
                <Password
                    {...props}
                    //ref={ref}
                    inputRef={ref}
                    id={props.name}
                    inputClassName={cn([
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
                    <div className="relative">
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

type PropsTextArea = InputTextareaProps &
    React.RefAttributes<HTMLTextAreaElement> &
    InputPropsBase;

export const CustomInputTextArea: React.FC<PropsTextArea> = forwardRef(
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

type PropsDropwdown = DropdownProps &
    React.RefAttributes<HTMLInputElement> &
    InputPropsBase;

export const CustomInputDropDown = forwardRef<Dropdown, PropsDropwdown>(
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
            <Dropdown
                {...props}
                ref={ref}
                inputId={props.name}
                showOnFocus
                emptyMessage="No hay resultados"
                className={cn([
                    props.className,
                    {
                        "border-red-500": !!error,
                        "pl-8": icon && iconPos == "left",
                        "pr-10": icon && iconPos == "rigth",
                    },
                ])}
            />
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

type PropsMultiSelect = MultiSelectProps &
    React.RefAttributes<any> &
    InputPropsBase;

export const CustomInputMultiSelect = forwardRef<MultiSelect, PropsMultiSelect>(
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

type PropsAutoComplete = AutoCompleteProps &
    React.RefAttributes<any> &
    InputPropsBase;

export const CustomInputAutoComplete = forwardRef<
    AutoComplete,
    PropsAutoComplete
>(({ label, error, icon, floatLabel = true, withAsterisk, ...props }, ref) => {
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
});

type PropsCalendar = CalendarProps & React.RefAttributes<any> & InputPropsBase;

export const CustomInputCalendar = forwardRef<Calendar, PropsCalendar>(
    (
        { label, error, icon, floatLabel = true, withAsterisk, ...props },
        ref
    ) => {
        const Input = (
            <Calendar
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
export default CustomInputText;
