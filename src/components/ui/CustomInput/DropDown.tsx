import { forwardRef, useRef } from "react";
import { cn } from "@/helpers";
import { Dropdown, DropdownProps } from "primereact/dropdown";
import { InputPropsBase } from "./Base";

type Props = DropdownProps &
    React.RefAttributes<HTMLInputElement> &
    InputPropsBase;

const DropDown = forwardRef<Dropdown, Props>(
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
        const refDropdown = useRef<Dropdown>(null);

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
                ref={(e) => {
                    //@ts-expect-error
                    refDropdown.current = e;

                    if (ref) {
                        if (typeof ref === "function") {
                            ref(e);
                        } else if (ref.hasOwnProperty("current")) {
                            ref.current = e;
                        }
                    }
                }}
                inputId={props.name}
                showOnFocus
                filterInputAutoFocus={!props.editable}
                emptyMessage="No hay resultados"
                onFocus={() => {
                    props.editable && refDropdown.current?.show();
                }}
                onChange={(e) => {
                    props.editable && refDropdown.current?.hide();
                    props.onChange && props.onChange(e);
                }}
                className={cn([
                    props.className,
                    {
                        "border-red-500": !!error,
                        "pl-8": icon && iconPos == "left",
                        "pr-10": icon && iconPos == "rigth",
                        "opacity-50 ": props.disabled,
                    },
                ])}
                panelFooterTemplate={
                    props.panelFooterTemplate
                        ? props.panelFooterTemplate
                        : props.editable && (
                              <p className="p-2  border-t">
                                  {" "}
                                  Estas son solo sugerencias
                              </p>
                          )
                }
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
                                        "opacity-50 ": props.disabled,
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

export default DropDown;
