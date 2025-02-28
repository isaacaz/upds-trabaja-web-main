import { BackButton } from "@/components";
import FormRegisterEmpresa from "@/components/bussines/FormRegister";
import { routesNames } from "@/routes";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const beneficios = [
    {
        titulo: "Descubre Oportunidades Ilimitadas para Tu Empresa",
        descripcion:
            "Explora una bolsa de trabajo que ofrece una variedad excepcional de talento, desde profesionales experimentados hasta talento emergente.",
    },
    {
        titulo: "Optimiza Tu Estrategia de Contratación",
        descripcion:
            "Encuentra la combinación perfecta de habilidades y personalidades para fortalecer y diversificar tu equipo, todo en un solo lugar.",
    },
    {
        titulo: "Aumenta la Eficiencia en tu Búsqueda de Talento",
        descripcion:
            "Simplifica tu proceso de contratación y ahorra tiempo al acceder a una amplia gama de perfiles que se ajustan a tus necesidades empresariales.",
    },
    {
        titulo: "Encuentra la Complementación Ideal para tu Empresa",
        descripcion:
            "Descubre perfiles que se alineen no solo con las habilidades necesarias, sino también con la cultura y valores de tu empresa.",
    },
    {
        titulo: "Potencia tu Crecimiento Empresarial con la Bolsa de Trabajo",
        descripcion:
            "Accede a un conjunto dinámico de talento que impulsará el crecimiento de tu empresa, desde roles fundamentales hasta posiciones ejecutivas.",
    },
];

export default function RegisterEmpresa() {
    return (
        <div className="bg-white">
            <div className="min-h-screen grid grid-cols-1 sm:grid-cols-4 ">
                <div className=" hidden sm:block sm:col-span-1 bg-gradient-to-br from-primario-800 via-primario-600 to-primario-600 min-h-screen  items-center justify-center ">
                    <div className="flex justify-between items-center px-6 pb-10 pt-5">
                        <h1 className="text-xl text-white">UPDS TRABAJA</h1>
                        <BackButton
                            to={routesNames.INDEX.href}
                            className="text-white"
                        />
                    </div>

                    <div>
                        <Swiper
                            spaceBetween={50}
                            slidesPerView={1}
                            autoplay={{
                                delay: 6500,
                                disableOnInteraction: false,
                            }}
                            loop
                            pagination={{
                                dynamicBullets: true,
                            }}
                            modules={[Pagination, Autoplay]}
                            grabCursor
                        >
                            {beneficios.map((beneficio) => (
                                <SwiperSlide key={beneficio.titulo}>
                                    <div className="card-glass h-72 p-10 w-[90%] mx-auto">
                                        <h2 className="text-lg mb-4 font-semibold text-white">
                                            {beneficio.titulo}
                                        </h2>
                                        <p
                                            className="text-white"
                                            style={{
                                                textWrap: "balance",
                                            }}
                                        >
                                            {beneficio.descripcion}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>

                <FormRegisterEmpresa />
            </div>
        </div>
    );
}
