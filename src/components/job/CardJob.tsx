import { Tag } from "primereact/tag";
import {
    FaClock,
    FaHome,
    FaMapMarkerAlt,
    FaMoneyBillAlt,
} from "react-icons/fa";
import { useEffect, useRef } from "react";
import { type Variants, motion, useInView } from "framer-motion";
import { useMasonryItem } from "react-layout-masonry";
import { IConvocatoria } from "../../types/convocatoria/convocatoria";
import Divider from "../Divider";
import { routesNames } from "../../routes/routesName";
import { getRemainingTime } from "../../helpers/getRemainingTime";
import ProtectedLink from "../ProtectedLink";
import { getUrlImage } from "@/helpers/getUrlImage";
import DefaultBussines from "@/assets/images/default-bussines.png";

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

type Props = {
    convocatoria: IConvocatoria;
};

const CardJob2: React.FC<Props> = ({ convocatoria }) => {
    const { column } = useMasonryItem();

    const ref = useRef(null);
    const inView = useInView(ref);

    const vigente = convocatoria.estado == "ACTIVO";

    const getUrlImageAndClean = (url: string | undefined) => {
        if (!url) {
            return undefined;
        }

        const prefix = "undefined/file/resource/";
        if (url.startsWith(prefix)) {
            return url.replace(prefix, "");
        }

        return url;
    };

    // useEffect(
    //     () =>
    //         console.log(
    //             "URL IMAGEN",
    //             getUrlImage(convocatoria.empresa?.perfil?.foto)
    //         ),
    //     []
    // );

    return (
        <>
            <ProtectedLink
                to={
                    routesNames.CANDIDATO.CONVOCATORIA.PARAMS.href +
                    convocatoria.id
                }
                auth
            >
                <motion.div
                    variants={variants}
                    custom={column}
                    initial="inital"
                    animate={inView ? "animate" : false}
                    exit="exit"
                    className="flex flex-col gap-4  p-card overflow-hidden group/item cursor-pointer"
                    ref={ref}
                >
                    <div
                        className="relative shadow-2xl bg-primary/80 group-hover/item:bg-primary transition-all duration-300"
                        style={{
                            overflow: "hidden",
                            clipPath:
                                "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 1.5rem))",
                            position: "relative",
                            zIndex: 0,
                            height: "14rem",
                            display: "flex",
                        }}
                    >
                        <div className="w-40 h-40 rounded-full m-auto ">
                            <img
                                alt="Company Logo"
                                className="w-full h-full object-contain group-hover/item:opacity-50 transition-all duration-300  p-4 rounded-full"
                                src={
                                    getUrlImageAndClean(
                                        convocatoria.empresa?.perfil?.foto
                                    ) ?? DefaultBussines
                                }
                                //  src="https://userscontent2.emaze.com/images/c4d1c55e-76d8-4f4c-839d-3646dd08af14/280fc7607fe6f404e330c49679c614fd.png"
                            />
                        </div>

                        <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl text-white text-center font-bold group-hover/item:opacity-100 opacity-0  transition-all duration-300">
                            Ver Convocatoria
                        </p>

                        {!vigente ? (
                            <Tag
                                className="absolute top-5 left-5"
                                value="No vigente"
                                severity="danger"
                            />
                        ) : (
                            <Tag
                                className="absolute top-5 left-5"
                                value={`Finaliza en ${getRemainingTime(
                                    convocatoria.fechaExpiracion
                                )}`}
                            />
                        )}
                    </div>

                    <div className="flex flex-col gap-0 px-5 pb-5">
                        <p className="font-semibold ">
                            {convocatoria?.empresa?.nombre}
                        </p>

                        <p className="text-xl">{convocatoria.titulo}</p>
                        <Divider />

                        <div className="flex flex-col">
                            <p className="flex gap-3">
                                <FaMoneyBillAlt className="text-primary" />{" "}
                                {convocatoria.rangoSueldos}
                            </p>
                            <p className="flex gap-3">
                                <FaMapMarkerAlt className="text-primary" />
                                {convocatoria.ciudad},{" "}
                                {convocatoria.estadoRegion}
                                {"-"}
                                {`${convocatoria.pais}`}
                            </p>
                            <p className="flex gap-3">
                                <FaClock className="text-primary" />

                                {convocatoria.experienciaMinima == 0
                                    ? "Sin experiencia"
                                    : `${convocatoria.experienciaMinima} años de experiencia`}
                            </p>

                            {convocatoria.teletrabajo && (
                                <p className="flex gap-3">
                                    <FaHome className="text-primary" /> Remoto
                                </p>
                            )}
                        </div>

                        <Divider />

                        <div className="flex gap-2 flex-wrap">
                            {convocatoria.keywords
                                .filter((x) => x !== "")
                                .slice(0, 4)
                                .map((keyword, index) => (
                                    <p
                                        key={`keyword-${keyword}-${index}`}
                                        className="text-sm border  px-3 py-2 rounded-full !m-0 bg-white hover:bg-gray-100 transition-all duration-300"
                                    >
                                        {keyword.trim()}
                                    </p>
                                ))}

                            {convocatoria.categorias
                                .filter((x) => x.nombre !== "")
                                .slice(0, 4)
                                .map((categoria, index) => (
                                    <p
                                        key={`categoria-${categoria}-${index}`}
                                        className="text-sm border  px-3 py-2 rounded-full !m-0 bg-white hover:bg-gray-100 transition-all duration-300"
                                    >
                                        {categoria.nombre.trim()}
                                    </p>
                                ))}
                        </div>
                    </div>
                </motion.div>
            </ProtectedLink>
        </>
    );
};

export default CardJob2;
