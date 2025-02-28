import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Tag } from "primereact/tag";
import {
    FaClock,
    FaHome,
    FaMapMarkerAlt,
    FaMoneyBillAlt,
} from "react-icons/fa";
import { FiActivity, FiMapPin, FiType } from "react-icons/fi";
import { useRef } from "react";
import { type Variants, motion, useInView } from "framer-motion";
import { useMasonryItem } from "react-layout-masonry";

import Divider from "../Divider";

import { getRemainingTime } from "../../helpers/getRemainingTime";
import { Skeleton } from "primereact/skeleton";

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

const CardJobSkeleton = () => {
    const { column } = useMasonryItem();

    const ref = useRef(null);
    const inView = useInView(ref);

    return (
        <>
            <motion.div
                variants={variants}
                custom={column}
                initial="inital"
                animate={inView ? "animate" : false}
                exit="exit"
                className="flex flex-col gap-4  p-card overflow-hidden group/item cursor-pointer"
                ref={ref}
            >
                <Skeleton height="14rem" />

                <div className="flex flex-col gap-0 px-5 pb-5">
                    <Skeleton width="15rem" className="mb-3" />

                    <Skeleton />

                    <Divider />

                    <div className="flex flex-col">
                        <div className="flex gap-3">
                            <FaMoneyBillAlt className="text-primary" />{" "}
                            <Skeleton width="8rem" className="mb-3" />
                        </div>
                        <div className="flex gap-3">
                            <FaMapMarkerAlt className="text-primary" />
                            <Skeleton width="10rem" className="mb-3" />
                        </div>
                        <div className="flex gap-3">
                            <FaClock className="text-primary" />
                            <Skeleton width="8rem" className="mb-3" />
                        </div>
                    </div>

                    <Divider />

                    <Skeleton className="mb-3" height="6rem" />
                </div>
            </motion.div>
        </>
    );
};

export default CardJobSkeleton;
