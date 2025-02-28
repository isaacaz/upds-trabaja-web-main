import { type FC, useMemo, useRef } from "react";
import { type Variants, motion, useInView } from "framer-motion";
import { useMasonryItem } from "react-layout-masonry";

interface CardProps {
    url: string;
}

const variants: Variants = {
    inital: () => ({
        y: 50,
        opacity: 0,
    }),
    animate: (column: number) => ({
        y: 0,
        opacity: 1,
        transition: {
            duration: 1,
            delay: column * 0.2,
        },
    }),
    exit: (column: number) => ({
        y: -50,
        opacity: 0,
        transition: {
            duration: 1,
            delay: column * 0.2,
        },
    }),
};

const Card: FC<CardProps> = ({ url }) => {
    const { column } = useMasonryItem();

    const ref = useRef(null);
    const inView = useInView(ref);

    return (
        <motion.div
            variants={variants}
            custom={column}
            initial="inital"
            animate={inView ? "animate" : false}
            exit="exit"
            className="flex flex-col gap-4"
            ref={ref}
        >
            <img
                className="rounded-md shadow-md max-w-full h-full"
                src={url}
                alt=""
            />
            <div className="flex flex-col !m-0">
                <span className="text-lg">XDDDDD </span>
                <span className="text-sm text-slate-500">UPDS</span>
            </div>
        </motion.div>
    );
};

export default Card;
