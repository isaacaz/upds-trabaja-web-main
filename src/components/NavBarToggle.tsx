import * as React from "react";
import { motion } from "framer-motion";

const Path = (props: any) => (
    <motion.path
        fill="transparent"
        strokeWidth="2"
        className={"stroke-white"}
        strokeLinecap="round"
        {...props}
    />
);

type Props = {
    toggle: () => void;
} & any;

export const MenuToggle = ({ toggle, ...props }: Props) => (
    <button onClick={toggle} className="grid place-items-center">
        <svg viewBox="0 0 20 20" className="w-6 h-6">
            <Path
                variants={{
                    closed: { d: "M 2 2.5 L 20 2.5" },
                    open: { d: "M 3 16.5 L 17 2.5" },
                }}
                {...props}
            />
            <Path
                d="M 2 9.423 L 20 9.423"
                variants={{
                    closed: { opacity: 1 },
                    open: { opacity: 0 },
                }}
                transition={{ duration: 0.1 }}
                {...props}
            />
            <Path
                variants={{
                    closed: { d: "M 2 16.346 L 20 16.346" },
                    open: { d: "M 3 2.5 L 17 16.346" },
                }}
                {...props}
            />
        </svg>
    </button>
);

export default MenuToggle;
