import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { CustomInputText, DropDown, InfiniteSlider } from "@/components";
import { FaBriefcase, FaSearch } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import {
    BiChevronRight,
    BiLogoFacebook,
    BiLogoInstagram,
    BiLogoYoutube,
} from "react-icons/bi";
import { routesNames } from "@/routes";
import { testimonials, departamentos } from "@/data";
import { useWindowDimensions } from "@/hooks";
import { shuffleArray } from "@/helpers";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

const Index = () => {
    return (
        <div className="overflow-hidden">
            <Header />

            <Empresas />

            <Testimoniales />

            <Footer />
        </div>
    );
};

const Header = () => {
    const [keywords, setKeywords] = useState("");
    const [departamento, setDepartamento] = useState<null | "">(null);

    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const url = new URLSearchParams();

        keywords && url.append("titulo", keywords);
        departamento && url.append("estadoRegion", departamento);

        url.append("vigente", "true");

        navigate(routesNames.HOME.href + `?${url.toString()}`);
    };
    return (
        <header className="min-h-[calc(100vh-4.5rem)]  grid place-items-center relative -mt-[4.5rem] ">
            <div className="mx-4">
                <h1 className="font-semibold text-5xl md:text-[4rem]  mb-4 flex flex-col md:flex-row  gap-2 text-center  ">
                    Bienvenido a{" "}
                    <span className="text-primary relative heading-title  font-poppins  font-bold ">
                        UPDS Trabaja
                    </span>
                </h1>

                <p className="text-center text-xl">
                    Encuentra oportunidades laborales con nosotros
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="card w-full overflow-hidden  md:rounded-full md:!p-6 flex flex-col md:flex-row mt-14 gap-8 md:gap-4 md:items-center "
                >
                    <div className="flex-1">
                        <CustomInputText
                            className="border-none outline-none  shadow-none flex-1 w-full text-xl"
                            placeholder="Ej: Ingenieros Redes"
                            floatLabel={false}
                            icon={<FaBriefcase className="text-xl mr-4" />}
                            value={keywords}
                            onChange={(e) => setKeywords(e.target.value)}
                        />
                    </div>

                    <div className="flex-1">
                        <DropDown
                            className="border-none outline-none  shadow-none w-full text-xl  "
                            placeholder="Selecciona un departamento"
                            floatLabel={false}
                            icon={<FiMapPin className="text-xl mr-4" />}
                            options={departamentos}
                            showClear
                            pt={{
                                input: {
                                    className: "text-xl",
                                },
                            }}
                            value={departamento}
                            onChange={(e) => setDepartamento(e.value)}
                        />
                    </div>

                    <Button
                        icon={<FaSearch />}
                        rounded
                        className="m-auto rounded-xl md:rounded-full w-full md:w-10 p-6 text-xl md:text-md md:p-1"
                    />
                </form>
            </div>
        </header>
    );
};
const Empresas = () => {
    const { width } = useWindowDimensions();
    const isMobile = width <= 768;
    return (
        <section className="min-h-[calc(100vh)]  grid place-items-center bg-white ">
            <div className="overflow-hidden">
                <h2 className="font-semibold  text-center mb-20 text-4xl">
                    Empresas Afiliadas
                </h2>
                <div className="flex flex-col gap-10 ">
                    <InfiniteSlider
                        uuid={1}
                        width={isMobile ? "14rem" : "20rem"}
                        duration={300}
                        pauseOnHover={false}
                        blurBorders={false}
                        blurBoderColor={"#fff"}
                    >
                        {shuffleArray().map((item, i) => (
                            <InfiniteSlider.Slide key={`slider-bussiness-${i}`}>
                                <img
                                    src={`/upds-trabaja/img/bussiness/bussiness-${item}.png`}
                                    alt="any"
                                    className="w-52"
                                />
                            </InfiniteSlider.Slide>
                        ))}
                    </InfiniteSlider>

                    <InfiniteSlider
                        key={2}
                        uuid={2}
                        width={isMobile ? "14rem" : "20rem"}
                        duration={300}
                        pauseOnHover={false}
                        blurBorders={false}
                        toRight={true}
                        blurBoderColor={"#fff"}
                    >
                        {shuffleArray().map((item, i) => (
                            <InfiniteSlider.Slide key={`slider-bussiness-${i}`}>
                                <img
                                    src={`/upds-trabaja/img/bussiness/bussiness-${item}.png`}
                                    alt="any"
                                    className="w-52"
                                />
                            </InfiniteSlider.Slide>
                        ))}
                    </InfiniteSlider>
                </div>
            </div>
        </section>
    );
};

const Testimoniales = () => {
    return (
        <section className="min-h-[calc(100vh)] flex justify-center items-center bg-gray-20 mx-2">
            <div className="max-w-6xl w-full">
                <h2 className="font-semibold  text-center mb-20 text-4xl">
                    Testimoniales
                </h2>

                <Swiper
                    spaceBetween={50}
                    slidesPerView={1}
                    autoplay
                    loop
                    pagination
                    modules={[Pagination]}
                >
                    {testimonials.map((testimonial) => (
                        <SwiperSlide key={testimonial.name}>
                            <div className="flex flex-col md:flex-row gap-10  h-full  card">
                                <div className="w-full md:w-96 ">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-full h-full object-cover aspect-square"
                                    />
                                </div>

                                <div className="w-full p-4">
                                    <div className="text-2xl font-semibold mb-4 ">
                                        <span className="border-b-primary border-b ">
                                            {testimonial.name}
                                        </span>
                                    </div>
                                    <div className="text-lg mb-4">
                                        {testimonial.carrer}
                                    </div>

                                    <div className="italic text-gray-700 mb-4">
                                        {testimonial.quote}
                                    </div>

                                    <div className="flex justify-between">
                                        <div></div>
                                        <div className="text-4xl text-primary flex items-end  font-bold">
                                            &ldquo;
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="p-10  md:p-20 md:pb-10 bg-white">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2 lg:col-span-1 mx-auto">
                        <img
                            src="/upds-trabaja/img/logo-light.png"
                            className="w-80"
                            alt="Logo"
                        />
                    </div>

                    <div className="col-span-1 md:col-span-2 lg:col-span-1 footer-contact">
                        <h4 className="mb-2 font-semibold">
                            Información de Contacto
                        </h4>
                        <p>
                            B/ German Bush, Av. Los Sauces{" "}
                            <label> Tarija - Bolivia</label>
                        </p>
                        <p>
                            <strong>Telefono:</strong> 66-12345
                        </p>
                        <p>
                            <strong>Correo:</strong> upds.trabaja@upds.edu.bo
                        </p>
                    </div>

                    <div className="col-span-1 md:col-span-2 lg:col-span-1 footer-links">
                        <h4 className="mb-2 font-semibold">Enlaces</h4>
                        <ul>
                            <li className="flex gap-2 items-center">
                                <BiChevronRight /> <a href="#hero">Inicio</a>
                            </li>
                            <li className="flex gap-2 items-center">
                                <BiChevronRight />{" "}
                                <a href="#hero">Convocatorias</a>
                            </li>

                            <li className="flex gap-2 items-center">
                                <BiChevronRight /> <a href="#hero">Empresas</a>
                            </li>
                            <li className="flex gap-2 items-center">
                                <BiChevronRight />{" "}
                                <a href="/UpdsTrabaja/Home/Login">
                                    Iniciar Sesión
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2 lg:col-span-1 footer-links">
                        <h4 className="mb-2 font-semibold">
                            Nuestras Redes Sociales
                        </h4>
                        {/* <p>
                            Cras fermentum odio eu feugiat lide par naso tierra
                            videa magna derita valies
                        </p> */}
                        <div className="flex gap-2">
                            <a
                                href="https://www.facebook.com/universidadprivadadomingosaviotarija"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="facebook"
                            >
                                <BiLogoFacebook className="text-4xl" />
                            </a>
                            <a
                                href="https://www.instagram.com/upds_tarija/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="instagram"
                            >
                                <BiLogoInstagram className="text-4xl" />
                            </a>
                            <a
                                href="https://www.youtube.com/c/UniversidadPrivadaDomingoSavioUpdsTarija"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="youtube"
                            >
                                <BiLogoYoutube className="text-4xl" />
                            </a>
                        </div>
                    </div>
                </div>

                <p className="text-center text-md !mt-10">
                    &copy; {new Date().getFullYear()} UPDS-Sede Tarija. Todos
                    los derechos reservados. Desarrollado por{" "}
                    <a href="mailto:danteariastaifa@gmail.com">
                        Dante Emanuel Arias Tarifa
                    </a>
                    .
                </p>
            </div>
        </footer>
    );
};

export default Index;
