import Masonry from "react-layout-masonry";
import { Sidebar } from "primereact/sidebar";
import { useEffect, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Button } from "primereact/button";
import {
    AnimatePresence,
    type Variants,
    motion,
    useInView,
} from "framer-motion";
import CardJob2 from "../../../components/job/CardJob";
import { Accordion, AccordionTab } from "primereact/accordion";
import CustomInputText, {
    CustomInputDropDown,
} from "../../../components/CustomInputText";
import { FaBuilding, FaCity, FaGlobe } from "react-icons/fa";
import { paises } from "../../../data/paises";
import { departamentos } from "../../../data/departamentos";
import { TriStateCheckbox } from "primereact/tristatecheckbox";
import { aniosExperiencia } from "../../../data/aniosExperiencia";
import { contratos } from "../../../data/contratos";
import { rangoSueldos } from "../../../data/rangoSueldos";
import { periodos } from "../../../data/periodos";
import { useConvocatorias } from "../../../hooks/useConvocatorias";
import { MdFilterListOff, MdOutlineFilterList } from "react-icons/md";
import CardJobSkeleton from "../../../components/job/CardJobSkeleton";
import NoData from "../../../components/NoData";
import ErrorData from "../../../components/ErrorData";
import InfiniteScroll from "react-infinite-scroll-component";
import { useWindowDimensions } from "@/hooks";
import { useInView as useInViewObserver } from "react-intersection-observer";
import { determineColumnsSkeleton } from "@/helpers/determineColumnsSkeleton";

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

const HomeStudent = () => {
    const [sidebarFilter, setSidebarFilter] = useState(false);

    const [searchParams, setSearchParams] = useSearchParams();

    const { width } = useWindowDimensions();

    const columns = determineColumnsSkeleton(width);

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

    const titulo = getSearchParam("titulo");
    const contrato = getSearchParam("contrato");
    const vigente = getSearchParam("vigente");
    const remoto = getSearchParam("remoto");
    const rangoSueldo = getSearchParam("rangoSueldo");
    const experienciaMinima = getSearchParam("experienciaMinima");
    const periodo = getSearchParam("periodo");
    const pais = getSearchParam("pais");
    const departamento = getSearchParam("estadoRegion");
    const ciudad = getSearchParam("ciudad");

    const { publicConvocatoriasQuery } = useConvocatorias({
        params: {
            titulo,
            contrato,
            vigente,
            remoto,
            rangoSueldo,
            experienciaMinima,
            periodo,
            pais,
            estadoRegion: departamento,
            ciudad,
            include: "Empresa,Categorias",
        },
        query: ["publicConvocatoriasQuery"],
    });

    const ref = useRef(null);
    const inView = useInView(ref);

    const { ref: refInfiniteScroll, inView: inViewInfiniteScroll } =
        useInViewObserver({
            rootMargin: "1000px",
        });

    const convocatorias =
        publicConvocatoriasQuery.data?.pages.flatMap((x) => x.items) ?? [];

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
                                            label="Título"
                                            className="w-full"
                                            value={titulo || ""}
                                            placeholder="Ej. Desarrollador Web"
                                            onChange={(e) =>
                                                setSearchParams((prev) => {
                                                    prev.set(
                                                        "titulo",
                                                        e.target.value
                                                    );
                                                    return prev;
                                                })
                                            }
                                        />
                                    </div>

                                    <CustomInputDropDown
                                        floatLabel={false}
                                        value={
                                            experienciaMinima
                                                ? Number(experienciaMinima)
                                                : null
                                        }
                                        showClear
                                        label="Experiencia Mínima"
                                        options={aniosExperiencia}
                                        placeholder="Selecciona la experiencia mínima...."
                                        onChange={(e) =>
                                            setSearchParams((prev) => {
                                                prev.set(
                                                    "experienciaMinima",
                                                    e.value
                                                );
                                                return prev;
                                            })
                                        }
                                    />

                                    <div className="flex justify-between items-center">
                                        <label htmlFor="" className="">
                                            Remoto
                                        </label>
                                        <TriStateCheckbox
                                            value={
                                                remoto
                                                    ? remoto === "true"
                                                    : null
                                            }
                                            onChange={(e) => {
                                                setSearchParams((prev) => {
                                                    prev.set(
                                                        "remoto",
                                                        e.value + ""
                                                    );
                                                    return prev;
                                                });
                                            }}
                                        />
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <label htmlFor="" className="">
                                            Vigente
                                        </label>
                                        <TriStateCheckbox
                                            value={
                                                vigente
                                                    ? vigente === "true"
                                                    : null
                                            }
                                            onChange={(e) => {
                                                setSearchParams((prev) => {
                                                    prev.set(
                                                        "vigente",
                                                        e.value + ""
                                                    );
                                                    return prev;
                                                });
                                            }}
                                        />
                                    </div>
                                </div>
                            </AccordionTab>

                            <AccordionTab
                                header="Detalles "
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
                                        value={contrato}
                                        options={contratos}
                                        label="Contrato"
                                        showClear
                                        icon={<FaGlobe />}
                                        placeholder="Seleccionar Contrato"
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set("contrato", e.value);
                                                return prev;
                                            });
                                        }}
                                    />

                                    <CustomInputDropDown
                                        floatLabel={false}
                                        value={rangoSueldo}
                                        label="Rango de sueldo"
                                        showClear
                                        options={rangoSueldos}
                                        placeholder="Selecciona un rango de sueldos...."
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set(
                                                    "rangoSueldo",
                                                    e.value
                                                );
                                                return prev;
                                            });
                                        }}
                                    />
                                    <CustomInputDropDown
                                        floatLabel={false}
                                        showClear
                                        value={periodo}
                                        label="Periodo"
                                        options={
                                            contrato == "Contratista"
                                                ? periodos
                                                : []
                                        }
                                        panelFooterTemplate={
                                            <small className="px-4 py-2 text-red-400">
                                                {contrato != "Contratista"
                                                    ? "Selecciona un contrato de tipo Contrato"
                                                    : "daw"}
                                            </small>
                                        }
                                        placeholder="Selecciona el periodo...."
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set("periodo", e.value);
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
                                        icon={<FaGlobe />}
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
                                        icon={<FaBuilding />}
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
                                        icon={<FaCity />}
                                        placeholder="Ej. Bermejo"
                                    />
                                </div>
                            </AccordionTab>
                        </Accordion>

                        {/* <div className="pt-5">
                            <p>Trabajo:</p>
                            <div className="flex flex-col gap-10">
                                <div className="flex flex-col gap-4">
                                    <label htmlFor="">
                                        Pretension Salarial
                                    </label>
                                    {/*  <Slider

                                        value={pretensionSalarial}
                                        className="w-full"
                                        range
                                        onChange={(e) => {
                                            setSearchParams((prev) => {
                                                prev.set(
                                                    "pretensionSalarial",
                                                    typeof e.value == "number"
                                                        ? e.value.toString()
                                                        : e.value?.join(",")
                                                );
                                                return prev;
                                            });
                                        }}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="categoria">
                                        Categoría Laboral
                                    </label>
                                    <MultiSelect
                                        id="categoria"
                                        className="w-full"
                                        options={[
                                            "Técnico",
                                            "Profesional",
                                            "Gerencial",
                                            "Operativo",
                                        ]}
                                        display="chip"
                                        placeholder="Selecciona una categoría"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="nivel">
                                        Nivel de Experiencia
                                    </label>
                                    <MultiSelect
                                        id="nivel"
                                        className="w-full"
                                        options={[
                                            "Principiante",
                                            "Intermedio",
                                            "Avanzado",
                                        ]}
                                        display="chip"
                                        placeholder="Selecciona un nivel"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="tipoContrato">
                                        Tipo de Contrato
                                    </label>
                                    <MultiSelect
                                        id="tipoContrato"
                                        className="w-full"
                                        options={[
                                            "Tiempo completo",
                                            "Medio tiempo",
                                            "Contrato temporal",
                                        ]}
                                        display="chip"
                                        placeholder="Selecciona un tipo de contrato"
                                    />
                                </div>
                            </div>
                        </div> */}
                    </nav>
                </div>
            </div>
        );
    };

    const renderContent = () => {
        if (
            publicConvocatoriasQuery.isLoading ||
            publicConvocatoriasQuery.isPending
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

        if (publicConvocatoriasQuery.isError) {
            return (
                <div className="min-h-[calc(100vh-10rem)] grid place-items-center">
                    <ErrorData />
                </div>
            );
        }

        if (convocatorias.length == 0) {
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
                        {convocatorias.map((convocatoria, i) => (
                            <CardJob2
                                convocatoria={convocatoria}
                                key={i + "xd"}
                            />
                        ))}

                        {publicConvocatoriasQuery.isFetchingNextPage &&
                            Array.from({ length: columns }).map((_, i) => (
                                <div
                                    key={`skeleton-${i}`}
                                    className="masonry-skeleton-container"
                                >
                                    <CardJobSkeleton />
                                </div>
                            ))}

                        {publicConvocatoriasQuery.hasNextPage && (
                            <div
                                className="masonry-skeleton-container"
                                ref={refInfiniteScroll}
                            ></div>
                        )}
                    </Masonry>
                </AnimatePresence>

                {!publicConvocatoriasQuery.hasNextPage && (
                    <p className="p-8 text-center">
                        No hay mas convocatorias disponibles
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
        const vigenteParam = searchParams.get("vigente");
        const estadoRegionParam = searchParams.get("estadoRegion");
        console.log("🚀 ~ useEffect ~ estadoRegionParam:", estadoRegionParam);
        console.log("🚀 ~ useEffect ~ vigenteParam:", vigenteParam);
        console.log("🚀 ~ useEffect ~ searchParams:", searchParams);

        if (vigenteParam === null) {
            setSearchParams((prev) => {
                prev.set("vigente", "true");
                return prev;
            });
        }
    }, []);

    useEffect(() => {
        console.log(
            "🚀 ~ useEffect ~ inViewInfiniteScroll:",
            inViewInfiniteScroll
        );
        if (inViewInfiniteScroll) {
            publicConvocatoriasQuery.fetchNextPage();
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

                {/* MAIN CONTENT */}
            </main>
        </>
    );
};
export default HomeStudent;
