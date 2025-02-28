import Masonry from "react-layout-masonry";
import { Sidebar } from "primereact/sidebar";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "primereact/button";
import {
    AnimatePresence,
    type Variants,
    motion,
    useInView,
} from "framer-motion";
import { Accordion, AccordionTab } from "primereact/accordion";
import CustomInputText, {
    CustomInputDropDown,
    CustomInputNumber,
} from "../../../components/CustomInputText";
import { paises } from "../../../data/paises";
import { departamentos } from "../../../data/departamentos";
import { contratos } from "../../../data/contratos";
import { useCurriculums } from "../../../hooks/useCurriculums";
import CardStudent from "../../../components/user/CardStudent";
import { MdFilterListOff, MdOutlineFilterList } from "react-icons/md";
import { Dropdown } from "primereact/dropdown";
import { useCarreras, useWindowDimensions } from "@/hooks";
import { CardJobSkeleton, ErrorData, NoData } from "@/components";
import { useInView as useInViewObserver } from "react-intersection-observer";
import { determineColumnsSkeleton } from "@/helpers/determineColumnsSkeleton";
import { CurriculumIcons, GeneralIcons } from "../../../views/icons";

const variants: Variants = {
    inital: {
        opacity: 0,
        y: 10,
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1,
            bounce: 0,
            delay: 1,
        },
    },
    exit: {
        opacity: 0,
        y: -10,
        transition: {
            duration: 0.8,
        },
    },
};

const HomeBussines = () => {
    const [sidebarFilter, setSidebarFilter] = useState(false);
    const dropdownCarrerasRef = useRef<Dropdown>(null);

    const [searchParams, setSearchParams] = useSearchParams();

    function getSearchParam<T = string>(
        key: string,
        type: "string" | "array" = "string"
    ): T | null {
        if (type == "array") {
            if (searchParams.get(key)) {
                return (searchParams.get(key)?.split(",") || []) as any;
            }
            return [] as any;
        } else if (type === "string") {
            return (
                searchParams.get(key) ? searchParams.get(key) : null
            ) as any;
        }

        return null;
    }

    const keyWords = getSearchParam("keyWords");
    const carrera = getSearchParam("carrera");
    const contrato = getSearchParam("contrato");
    const pretencionSalarial = getSearchParam("pretencionSalarial");
    const pais = getSearchParam("pais");
    const departamento = getSearchParam("estadoRegion");
    const ciudad = getSearchParam("ciudad");

    const { width } = useWindowDimensions();
    const columns = determineColumnsSkeleton(width);

    const { publicCurriculumsQuery } = useCurriculums({
        params: {
            keyWords,
            carrera,
            contrato,
            pretencionSalarial,
            pais,
            departamento,
            ciudad,
            include: "Persona,Habilidades",
        },
        query: ["publicCurriculumsQuery"],
    });
    const { carrerasQuery } = useCarreras({ query: ["carrerasQuery"] });

    const ref = useRef(null);
    const inView = useInView(ref);

    const { ref: refInfiniteScroll, inView: inViewInfiniteScroll } =
        useInViewObserver({
            rootMargin: "1000px",
        });

    const curriculos =
        publicCurriculumsQuery.data?.pages.flatMap((x) => x.items) ?? [];

    const filterContent = () => {
        return (
            <div className="flex flex-col flex-grow overflow-y-auto ">
                <div className="flex flex-col flex-grow md:px-4 mt-5">
                    <div className="mb-4">
                        <h1 className="hidden md:block text-4xl font-semibold mb-4">
                            Filtros
                        </h1>

                        <Button
                            className="w-full flex gap-2 items-center justify-center"
                            severity="secondary"
                            onClick={() => setSearchParams()}
                        >
                            <MdFilterListOff /> Limpiar Filtros
                        </Button>
                    </div>

                    <nav className="flex-1 space-y-1 bg-white p-fluid">
                        <Accordion multiple activeIndex={[0, 1, 2]}>
                            <AccordionTab
                                header="Información General"
                                pt={{
                                    headerAction: {
                                        className: "bg-transparent border-none",
                                    },

                                    content: {
                                        className: "border-none",
                                    },
                                }}
                            >
                                <div className="flex flex-col gap-3">
                                    <div>
                                        <CustomInputText
                                            floatLabel={false}
                                            label="Palabras Clave"
                                            className="w-full"
                                            value={keyWords || ""}
                                            icon={
                                                <GeneralIcons campo="keywords" />
                                            }
                                            placeholder="Ej. Experto"
                                            onChange={(e) =>
                                                setSearchParams((prev) => {
                                                    prev.set(
                                                        "keyWords",
                                                        e.target.value
                                                    );
                                                    return prev;
                                                })
                                            }
                                        />
                                    </div>

                                    <CustomInputDropDown
                                        floatLabel={false}
                                        ref={dropdownCarrerasRef}
                                        value={carrera}
                                        label="Carrera"
                                        options={carrerasQuery.data}
                                        optionValue="nombre"
                                        optionLabel="nombre"
                                        showClear
                                        panelClassName="max-w-xs"
                                        pt={{
                                            item: {
                                                className: " text-ellipsis",
                                            },
                                        }}
                                        icon={
                                            <CurriculumIcons campo="carrera" />
                                        }
                                        filter
                                        filterInputAutoFocus={false}
                                        placeholder="Selecciona la carrera...."
                                        editable
                                        onFocus={() => {
                                            dropdownCarrerasRef.current?.show();
                                        }}
                                        onChange={(e) => {
                                            dropdownCarrerasRef.current?.hide();

                                            setSearchParams((prev) => {
                                                prev.set(
                                                    "carrera",
                                                    e.target.value
                                                );
                                                return prev;
                                            });
                                        }}
                                    />

                                    <CustomInputDropDown
                                        floatLabel={false}
                                        value={contrato}
                                        options={contratos}
                                        label="Contrato"
                                        showClear
                                        icon={
                                            <CurriculumIcons campo="contrato" />
                                        }
                                        placeholder="Seleccionar Contrato"
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set("contrato", e.value);
                                                return prev;
                                            });
                                        }}
                                    />

                                    <CustomInputNumber
                                        floatLabel={false}
                                        value={
                                            Number(pretencionSalarial) || null
                                        }
                                        icon={
                                            <CurriculumIcons campo="pretencionSalarial" />
                                        }
                                        label="Pretención Salarial Mínima"
                                        placeholder="Ej: Bs. 5000"
                                        prefix="Bs. "
                                        maxFractionDigits={7}
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set(
                                                    "pretencionSalarial",
                                                    e.value + ""
                                                );
                                                return prev;
                                            });
                                        }}
                                    />
                                </div>
                            </AccordionTab>

                            <AccordionTab
                                header="Ubicación"
                                pt={{
                                    headerAction: {
                                        className: "bg-transparent border-none",
                                    },

                                    content: {
                                        className: "border-none",
                                    },
                                }}
                            >
                                <div className="flex flex-col gap-3">
                                    <CustomInputDropDown
                                        floatLabel={false}
                                        value={pais}
                                        options={paises}
                                        optionLabel="nombre"
                                        optionValue="nombre"
                                        filter
                                        showClear
                                        filterPlaceholder="Buscar País..."
                                        virtualScrollerOptions={{
                                            itemSize: 38,
                                        }}
                                        label="País"
                                        icon={
                                            <CurriculumIcons campo="paisResidencia" />
                                        }
                                        placeholder="Seleccionar País"
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set("pais", e.value);
                                                return prev;
                                            });
                                        }}
                                    />

                                    <CustomInputDropDown
                                        floatLabel={false}
                                        value={departamento}
                                        options={departamentos}
                                        editable
                                        showClear
                                        label="Departamento"
                                        icon={
                                            <CurriculumIcons campo="estadoRegion" />
                                        }
                                        placeholder="Seleccionar Departamento"
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set(
                                                    "estadoRegion",
                                                    e.value
                                                );
                                                return prev;
                                            });
                                        }}
                                    />

                                    <CustomInputText
                                        floatLabel={false}
                                        value={ciudad || ""}
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set(
                                                    "ciudad",
                                                    e.target.value
                                                );
                                                return prev;
                                            });
                                        }}
                                        label="Ciudad"
                                        icon={
                                            <CurriculumIcons campo="ciudad" />
                                        }
                                        placeholder="Ej. Bermejo"
                                    />
                                </div>
                            </AccordionTab>
                        </Accordion>
                    </nav>
                </div>
            </div>
        );
    };

    const renderContent = () => {
        if (
            publicCurriculumsQuery.isLoading ||
            publicCurriculumsQuery.isPending
        ) {
            return (
                <div className="flex flex-wrap gap-8">
                    <div className="flex-1">
                        <CardJobSkeleton />
                    </div>
                    <div className="flex-1">
                        <CardJobSkeleton />
                    </div>
                    <div className="flex-1">
                        <CardJobSkeleton />
                    </div>
                    <div className="flex-1">
                        <CardJobSkeleton />
                    </div>
                </div>
            );
        }

        if (publicCurriculumsQuery.isError) {
            return (
                <div className="min-h-[calc(100vh-10rem)] grid place-items-center">
                    <ErrorData />
                </div>
            );
        }

        if (curriculos.length == 0) {
            return (
                <div className="min-h-[calc(100vh-10rem)] grid place-items-center">
                    <NoData />
                </div>
            );
        }
        return (
            <>
                <AnimatePresence mode="popLayout">
                    <Masonry
                        columns={{
                            640: 1,
                            748: 2,
                            1124: 3,
                            1536: 4,
                            1920: 5,
                        }}
                        as={motion.div}
                        variants={variants}
                        initial="initial"
                        animate={inView ? "animate" : false}
                        exit="exit"
                        className="gap-6"
                        columnProps={{
                            className: "gap-y-8",
                        }}
                    >
                        {curriculos.map((curriculum, i) => (
                            <CardStudent
                                curriculum={curriculum}
                                key={i + "xd"}
                            />
                        ))}

                        {publicCurriculumsQuery.isFetchingNextPage &&
                            Array.from({ length: columns }).map((_, i) => (
                                <div
                                    key={`skeleton-${i}`}
                                    className="masonry-skeleton-container"
                                >
                                    <CardJobSkeleton />
                                </div>
                            ))}

                        {publicCurriculumsQuery.hasNextPage && (
                            <div
                                className="masonry-skeleton-container text-transparent"
                                ref={refInfiniteScroll}
                            >
                                final content
                            </div>
                        )}
                    </Masonry>
                </AnimatePresence>

                {!publicCurriculumsQuery.hasNextPage && (
                    <p className="p-8 text-center">
                        No hay mas curriculums disponibles
                    </p>
                )}
            </>
        );
    };

    useEffect(() => {
        for (const [key, value] of searchParams) {
            if (
                !value ||
                value == null ||
                value == "null" ||
                value == undefined ||
                value == "undefined"
            ) {
                setSearchParams((prev) => {
                    prev.delete(key);

                    return prev;
                });
            }
        }
    }, [searchParams, setSearchParams]);

    useEffect(() => {
        if (inViewInfiniteScroll) {
            publicCurriculumsQuery.fetchNextPage();
        }
    }, [inViewInfiniteScroll]);
    return (
        <>
            <aside className="fixed top-[7.5rem] md:left-[1rem] z-40 overflow-y-scroll  w-96 h-[calc(100vh-8rem)]  p-card transition-transform -translate-x-full   md:translate-x-0  rounded  shadow-lg ">
                {filterContent()}
            </aside>

            <Sidebar
                visible={sidebarFilter}
                onHide={() => setSidebarFilter(false)}
                className="w-96"
                blockScroll
                header={<h1 className=" text-3xl font-semibold ">Filtros</h1>}
            >
                <aside
                    className=" overflow-y-scroll"
                    aria-label="Sidenav"
                    id="drawer-navigation"
                >
                    {filterContent()}
                </aside>
            </Sidebar>

            <main className="md:ml-[26rem]  h-full mx-4">
                <div className="mb-4 md:hidden">
                    <Button
                        className="flex gap-2"
                        text
                        onClick={() => setSidebarFilter(true)}
                    >
                        <MdOutlineFilterList size={20} /> Filtrar
                    </Button>
                </div>

                {renderContent()}
            </main>
        </>
    );
};
export default HomeBussines;
