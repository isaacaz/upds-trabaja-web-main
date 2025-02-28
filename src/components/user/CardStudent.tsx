import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { type Variants, motion, useInView } from "framer-motion";
import { useMasonryItem } from "react-layout-masonry";
import { Tag } from "primereact/tag";
import { fullName } from "@/helpers/fullName";
import { ICurriculumGral } from "@/types/curriculum/curriculum";
import { CurriculumIcons } from "@/views/icons";
import { getUrlImage } from "@/helpers/getUrlImage";
import DefaultAvatar from "@/assets/images/default-avatar.png";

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

const bgCard = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='593' height='494.2' viewBox='0 0 1080 900'%3E%3Cg fill-opacity='0.06'%3E%3Cpolygon fill='%23444' points='90 150 0 300 180 300'/%3E%3Cpolygon points='90 150 180 0 0 0'/%3E%3Cpolygon fill='%23AAA' points='270 150 360 0 180 0'/%3E%3Cpolygon fill='%23DDD' points='450 150 360 300 540 300'/%3E%3Cpolygon fill='%23999' points='450 150 540 0 360 0'/%3E%3Cpolygon points='630 150 540 300 720 300'/%3E%3Cpolygon fill='%23DDD' points='630 150 720 0 540 0'/%3E%3Cpolygon fill='%23444' points='810 150 720 300 900 300'/%3E%3Cpolygon fill='%23FFF' points='810 150 900 0 720 0'/%3E%3Cpolygon fill='%23DDD' points='990 150 900 300 1080 300'/%3E%3Cpolygon fill='%23444' points='990 150 1080 0 900 0'/%3E%3Cpolygon fill='%23DDD' points='90 450 0 600 180 600'/%3E%3Cpolygon points='90 450 180 300 0 300'/%3E%3Cpolygon fill='%23666' points='270 450 180 600 360 600'/%3E%3Cpolygon fill='%23AAA' points='270 450 360 300 180 300'/%3E%3Cpolygon fill='%23DDD' points='450 450 360 600 540 600'/%3E%3Cpolygon fill='%23999' points='450 450 540 300 360 300'/%3E%3Cpolygon fill='%23999' points='630 450 540 600 720 600'/%3E%3Cpolygon fill='%23FFF' points='630 450 720 300 540 300'/%3E%3Cpolygon points='810 450 720 600 900 600'/%3E%3Cpolygon fill='%23DDD' points='810 450 900 300 720 300'/%3E%3Cpolygon fill='%23AAA' points='990 450 900 600 1080 600'/%3E%3Cpolygon fill='%23444' points='990 450 1080 300 900 300'/%3E%3Cpolygon fill='%23222' points='90 750 0 900 180 900'/%3E%3Cpolygon points='270 750 180 900 360 900'/%3E%3Cpolygon fill='%23DDD' points='270 750 360 600 180 600'/%3E%3Cpolygon points='450 750 540 600 360 600'/%3E%3Cpolygon points='630 750 540 900 720 900'/%3E%3Cpolygon fill='%23444' points='630 750 720 600 540 600'/%3E%3Cpolygon fill='%23AAA' points='810 750 720 900 900 900'/%3E%3Cpolygon fill='%23666' points='810 750 900 600 720 600'/%3E%3Cpolygon fill='%23999' points='990 750 900 900 1080 900'/%3E%3Cpolygon fill='%23999' points='180 0 90 150 270 150'/%3E%3Cpolygon fill='%23444' points='360 0 270 150 450 150'/%3E%3Cpolygon fill='%23FFF' points='540 0 450 150 630 150'/%3E%3Cpolygon points='900 0 810 150 990 150'/%3E%3Cpolygon fill='%23222' points='0 300 -90 450 90 450'/%3E%3Cpolygon fill='%23FFF' points='0 300 90 150 -90 150'/%3E%3Cpolygon fill='%23FFF' points='180 300 90 450 270 450'/%3E%3Cpolygon fill='%23666' points='180 300 270 150 90 150'/%3E%3Cpolygon fill='%23222' points='360 300 270 450 450 450'/%3E%3Cpolygon fill='%23FFF' points='360 300 450 150 270 150'/%3E%3Cpolygon fill='%23444' points='540 300 450 450 630 450'/%3E%3Cpolygon fill='%23222' points='540 300 630 150 450 150'/%3E%3Cpolygon fill='%23AAA' points='720 300 630 450 810 450'/%3E%3Cpolygon fill='%23666' points='720 300 810 150 630 150'/%3E%3Cpolygon fill='%23FFF' points='900 300 810 450 990 450'/%3E%3Cpolygon fill='%23999' points='900 300 990 150 810 150'/%3E%3Cpolygon points='0 600 -90 750 90 750'/%3E%3Cpolygon fill='%23666' points='0 600 90 450 -90 450'/%3E%3Cpolygon fill='%23AAA' points='180 600 90 750 270 750'/%3E%3Cpolygon fill='%23444' points='180 600 270 450 90 450'/%3E%3Cpolygon fill='%23444' points='360 600 270 750 450 750'/%3E%3Cpolygon fill='%23999' points='360 600 450 450 270 450'/%3E%3Cpolygon fill='%23666' points='540 600 630 450 450 450'/%3E%3Cpolygon fill='%23222' points='720 600 630 750 810 750'/%3E%3Cpolygon fill='%23FFF' points='900 600 810 750 990 750'/%3E%3Cpolygon fill='%23222' points='900 600 990 450 810 450'/%3E%3Cpolygon fill='%23DDD' points='0 900 90 750 -90 750'/%3E%3Cpolygon fill='%23444' points='180 900 270 750 90 750'/%3E%3Cpolygon fill='%23FFF' points='360 900 450 750 270 750'/%3E%3Cpolygon fill='%23AAA' points='540 900 630 750 450 750'/%3E%3Cpolygon fill='%23FFF' points='720 900 810 750 630 750'/%3E%3Cpolygon fill='%23222' points='900 900 990 750 810 750'/%3E%3Cpolygon fill='%23222' points='1080 300 990 450 1170 450'/%3E%3Cpolygon fill='%23FFF' points='1080 300 1170 150 990 150'/%3E%3Cpolygon points='1080 600 990 750 1170 750'/%3E%3Cpolygon fill='%23666' points='1080 600 1170 450 990 450'/%3E%3Cpolygon fill='%23DDD' points='1080 900 1170 750 990 750'/%3E%3C/g%3E%3C/svg%3E")`;

type Props = {
    curriculum: ICurriculumGral;
};

const MAX_HABILITIES = 6;

const CardStudent: React.FC<Props> = ({ curriculum }) => {
    const { column } = useMasonryItem();

    const [maxHabilities, setMaxHabilities] = useState(MAX_HABILITIES);

    const ref = useRef(null);
    const inView = useInView(ref);

    return (
        <Link to={`/home/empresa/candidato/${curriculum.id}`}>
            <motion.div
                variants={variants}
                custom={column}
                initial="inital"
                animate={inView ? "animate" : false}
                exit="exit"
                className="flex flex-col gap-4  p-card  overflow-hidden group/item cursor-pointer"
                ref={ref}
            >
                <div className="dark:!bg-navy-800 shadow-shadow-500 shadow-3xl rounded-primary relative mx-auto flex h-full w-full flex-col  bg-white bg-cover bg-clip-border  dark:text-white dark:shadow-none">
                    <div
                        className="relative mt-1 flex h-32 w-full justify-center rounded-xl bg-cover bg-primary"
                        style={{
                            backgroundImage: bgCard,
                        }}
                    >
                        <Tag
                            className="absolute top-5 left-5"
                            value={curriculum.contrato}
                            severity="success"
                        />

                        <div className="absolute -bottom-12 flex h-[88px] w-[88px] items-center justify-center rounded-full border-[4px] border-white bg-gray-100">
                            <img
                                className="h-full w-full rounded-full"
                                src={
                                    getUrlImage(
                                        curriculum.persona?.perfil?.foto
                                    ) || DefaultAvatar
                                }
                                alt=""
                            />
                        </div>
                    </div>

                    <div className="px-5 ">
                        <div className="mt-16 flex flex-col items-center">
                            <h4 className="text-bluePrimary text-xl font-bold max-w-xs text-center text-ellipsis">
                                {fullName(curriculum.persona)}
                            </h4>
                            <p className="text-center text-base font-normal">
                                {curriculum.titulo}
                            </p>
                        </div>

                        <div className="mt-6 mb-3 flex gap-4   flex-col  items-center justify-evenly">
                            <div className="flex flex-col">
                                <p className=" !text-2xl font-semibold  !m-1 text-center">
                                    Bs. {curriculum.pretencionSalarial}
                                </p>
                                <p className=" text-sm font-normal flex gap-2 items-center ">
                                    <CurriculumIcons campo="pretencionSalarial" />{" "}
                                    Pretención Salarial
                                </p>
                            </div>
                            {/*     <div className="flex flex-col items-center justify-center">
                        <h3 className=" text-2xl font-bold">
                            9.7K
                        </h3>
                        <p className="text-lightSecondary text-sm font-normal">
                            Followers
                        </p>
                    </div> */}
                            <div className="flex flex-col items-center justify-center max-w-[18rem] ">
                                <p className=" !text-xl font-semibold text-center  w-full">
                                    {curriculum.ciudad},{" "}
                                    {`${curriculum.estadoRegion}-${curriculum.paisResidencia}`}
                                </p>
                                <p className="text-sm font-normal flex gap-2 items-center">
                                    <CurriculumIcons campo="ciudad" /> Ubicación
                                </p>
                            </div>
                        </div>

                        <div className="mt-5">
                            <p className="line-clamp-[10] ">
                                {curriculum.presentacionBiografica}
                            </p>
                        </div>

                        <div className="my-5 flex flex-wrap gap-2">
                            {curriculum.habilidades
                                .filter((x) => x.nombre !== "")
                                //     .slice(0, maxHabilities)
                                .map((categoria, index) => (
                                    <>
                                        {index < maxHabilities ? (
                                            <p className="text-sm border  px-3 py-2 rounded-full !m-0 bg-white hover:bg-gray-100 transition-all duration-300">
                                                {categoria.nombre.trim()}
                                            </p>
                                        ) : (
                                            <></>
                                        )}

                                        {index == maxHabilities && (
                                            <>
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();

                                                        setMaxHabilities(
                                                            curriculum
                                                                .habilidades
                                                                .length
                                                        );
                                                    }}
                                                    className=" text-sm text-white border  px-3 py-2 rounded-full !m-0 bg-primary hover:bg-primary/80 transition-all duration-300"
                                                >
                                                    Ver mas
                                                </button>
                                            </>
                                        )}

                                        {curriculum.habilidades.length ==
                                            maxHabilities &&
                                            index >= maxHabilities - 1 &&
                                            curriculum.habilidades.length !=
                                                MAX_HABILITIES && (
                                                <>
                                                    <button
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setMaxHabilities(
                                                                MAX_HABILITIES
                                                            );
                                                        }}
                                                        className="text-sm text-white border  px-3 py-2 rounded-full !m-0 bg-primary hover:bg-primary/80 transition-all duration-300"
                                                    >
                                                        Ver menos
                                                    </button>
                                                </>
                                            )}
                                    </>
                                ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export default CardStudent;
