import { cn } from "@/helpers";
import React from "react";
import { BiError } from "react-icons/bi";

type IconProps = {
    variant: "error" | "success";
};

type ContentProps = React.HTMLProps<HTMLDivElement>;

type AlertProps = React.FC<React.PropsWithChildren> & {
    Icon: React.FC<IconProps>;
    Content: React.FC<React.PropsWithChildren<ContentProps>>;
};

const Alert: AlertProps = (props) => {
    return (
        <div
            className="p-card flex items-center w-full p-4 mb-4 text-gray-500  rounded-lg shadow dark:text-gray-400 "
            role="alert"
        >
            {props.children}
        </div>
    );
};

const Icon: React.FC<IconProps> = ({ variant }) => {
    const getIcon = () => {
        if (variant === "error") {
            return <BiError />;
        }
    };

    return (
        <div
            className={cn([
                "inline-flex items-center justify-center flex-shrink-0 w-8 h-8  ",
                {
                    "text-red-500 bg-red-100 rounded-lg dark:bg-red-800 dark:text-red-200":
                        variant === "error",
                    "text-green-500 bg-green-100 rounded-lg dark:bg-green-800 dark:text-green-200":
                        variant === "success",
                },
            ])}
        >
            {getIcon()}
            <span className="sr-only">{variant} icon</span>
        </div>
    );
};

const Content: React.FC<React.PropsWithChildren<ContentProps>> = ({
    children,
    ...props
}) => {
    return (
        <div {...props} className={cn([props.className, "ms-3 w-full "])}>
            {children}
        </div>
    );
};

Alert.Icon = Icon;
Alert.Content = Content;

export default Alert;
