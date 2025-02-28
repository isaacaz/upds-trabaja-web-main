import { ScrollRestoration, useParams } from "react-router-dom";
import BackButton from "../../../components/BackButton";
import { FaBusinessTime, FaMapMarkerAlt } from "react-icons/fa";
import { TbSchool } from "react-icons/tb";

import { useCurriculums } from "../../../hooks/useCurriculums";

import { Rating } from "primereact/rating";
import { fullName } from "../../../helpers/fullName";
import { getRangeDates } from "@/helpers/getRangeDates";
import { getUrlImage } from "@/helpers/getUrlImage";
import DefaultAvatar from "@/assets/images/default-avatar.png";

const DetalleCandidato = () => {
    const { id } = useParams<{ id: string }>();
    const { curriculumQuery } = useCurriculums({
        id: Number(id) || 0,
        params: {
            include:
                "ExperienciasLaborales,Formaciones,Idiomas,Habilidades,Persona",
        },
    });

    if (curriculumQuery.isLoading) return <h1>CARGANDO</h1>;
    if (curriculumQuery.isPending) return <h1>isPending</h1>;
    if (curriculumQuery.isError) return <h1>isError</h1>;

    const curriculum = curriculumQuery.data ?? {};

    return (
        <>
            <ScrollRestoration />
            <div className="mx-5 md:mx-10">
                <div className="mb-4">
                    <BackButton />
                </div>

                <div className="md:flex gap-10 ">
                    <div className="md:w-[30rem] card md:!p-10 ">
                        <div className="flex md:flex-col items-center gap-5">
                            <img
                                alt="User Logo"
                                className="w-28 h-28 md:w-40 md:h-40 object-contain md:m-auto group-hover/item:opacity-0 transition-all duration-300 rounded-full"
                                src={
                                    getUrlImage(
                                        curriculum.persona?.perfil?.foto
                                    ) || DefaultAvatar
                                }
                            />

                            <div>
                                <h1 className="!text-xl !font-semibold !mb-2">
                                    {fullName(curriculum.persona)}
                                </h1>

                                <div className="flex gap-3 items-center justify-center">
                                    <FaMapMarkerAlt />
                                    <p className="text-gray-500 dark:text-gray-300">
                                        Bolivia Tarija
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="my-5">
                            <p>{curriculum.presentacionBiografica}</p>
                        </div>

                        <div className="my-5 flex flex-col gap-5">
                            {true && (
                                <div>
                                    <label className="text-gray-500 dark:text-gray-300">
                                        Carrera
                                    </label>
                                    <p className="font-semibold">
                                        {curriculum.carrera}
                                    </p>
                                </div>
                            )}

                            {true && (
                                <div>
                                    <label className="text-gray-500 dark:text-gray-300">
                                        Pretención Salarial
                                    </label>
                                    <p className="font-semibold">
                                        Bs. {curriculum.pretencionSalarial}
                                    </p>
                                </div>
                            )}

                            <div>
                                <label className="text-gray-500 dark:text-gray-300">
                                    Correo Electrónico
                                </label>
                                <p className="font-semibold">
                                    <a
                                        type=""
                                        href={`mailto:empresa@gmail.com`}
                                        target="__blank"
                                    >
                                        {
                                            curriculum.persona?.perfil?.usuario
                                                .correo
                                        }
                                    </a>
                                </p>
                            </div>

                            <div>
                                <label className="text-gray-500 dark:text-gray-300">
                                    Dirección
                                </label>
                                <p className="font-semibold">
                                    {curriculum.persona?.direccion}
                                </p>
                            </div>

                            <div>
                                <label className="text-gray-500 dark:text-gray-300">
                                    Celular
                                </label>
                                <p className="font-semibold">
                                    {
                                        curriculum.persona?.perfil
                                            ?.telefonoCelular
                                    }
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 card h-full md:!px-20 md:!py-16">
                        <div>
                            <h1 className="text-3xl mb-8 font-semibold">
                                Experiencia Laboral
                            </h1>
                            {curriculum.experienciasLaborales.length == 0 && (
                                <p>Sin experiencia </p>
                            )}
                            <ol className="relative border-s border-gray-200 dark:border-gray-700">
                                {curriculum.experienciasLaborales.map(
                                    (expLab) => (
                                        <li
                                            className="mb-10 ms-6"
                                            key={`${expLab.empresa}-${expLab.id}`}
                                        >
                                            <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -start-3 ring-8 ring-white dark:ring-gray-900 dark:bg-blue-900">
                                                <FaBusinessTime />
                                            </span>

                                            <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
                                                {getRangeDates(
                                                    expLab.fechaInicio,
                                                    expLab.trabajoActual
                                                        ? null
                                                        : expLab.fechaFin
                                                )}
                                            </time>
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                {expLab.empresa}
                                            </h3>
                                            <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">
                                                {expLab.descripcion}
                                            </p>
                                        </li>
                                    )
                                )}
                            </ol>
                        </div>

                        <div>
                            <h1 className="text-3xl mb-8 font-semibold">
                                Formación
                            </h1>

                            {curriculum.formaciones.length == 0 && (
                                <p>Sin formación </p>
                            )}

                            <ol className="relative border-s border-gray-200 dark:border-gray-700">
                                {curriculum.formaciones.map((formacion) => (
                                    <li
                                        className="mb-10 ms-6"
                                        key={`${formacion.institucion}-${formacion.id}`}
                                    >
                                        <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -start-3 ring-8 ring-white dark:ring-gray-900 dark:bg-blue-900">
                                            <TbSchool />
                                        </span>

                                        <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
                                            {getRangeDates(
                                                formacion.fechaInicio,
                                                formacion.estudiandoActualmente
                                                    ? null
                                                    : formacion.fechaFin
                                            )}
                                        </time>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                            {formacion.institucion}
                                        </h3>
                                        <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">
                                            {formacion.carreraCursoSeminario}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div>
                            <h1 className="text-3xl mb-8 font-semibold">
                                Habilidades
                            </h1>

                            {curriculum.habilidades.length == 0 && (
                                <p>Sin habilidades </p>
                            )}

                            <ol className="flex flex-wrap gap-5 mb-10">
                                {curriculum.habilidades.map((habilidad) => (
                                    <li
                                        className="  bg-primario-200 p-10 rounded-2xl"
                                        key={`${habilidad.nombre}-${habilidad.id}`}
                                    >
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                                            {habilidad.nombre}
                                        </h3>

                                        <p>{habilidad.aniosExperiencia} años</p>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div>
                            <h1 className="text-3xl mb-8 font-semibold">
                                Idiomas
                            </h1>

                            <ol className="flex flex-col gap-5 ">
                                {curriculum.idiomas.map((idioma) => (
                                    <li
                                        className=" rounded-2xl"
                                        key={`${idioma.nombre}-${idioma.id}`}
                                    >
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                                            {idioma.nombre}
                                        </h3>

                                        <div className="flex justify-evenly">
                                            <div>
                                                <p className="!mb-1">Oral </p>
                                                <Rating
                                                    readOnly
                                                    disabled
                                                    value={idioma.habla}
                                                    cancel={false}
                                                    stars={3}
                                                    onIcon={
                                                        <div className="w-5 h-5 bg-primary border rounded-full" />
                                                    }
                                                    offIcon={
                                                        <div className="w-5 h-5 bg-transparent border border-primary rounded-full" />
                                                    }
                                                />
                                            </div>

                                            <div>
                                                <p className="!mb-1">
                                                    Lectura{" "}
                                                </p>
                                                <Rating
                                                    value={idioma.lectura}
                                                    stars={3}
                                                    cancel={false}
                                                    onIcon={
                                                        <div className="w-5 h-5 bg-primary border rounded-full" />
                                                    }
                                                    offIcon={
                                                        <div className="w-5 h-5 bg-transparent border border-primary rounded-full" />
                                                    }
                                                />
                                            </div>

                                            <div>
                                                <p className="!mb-1">
                                                    Escritura{" "}
                                                </p>
                                                <Rating
                                                    value={idioma.escritura}
                                                    cancel={false}
                                                    stars={3}
                                                    onIcon={
                                                        <div className="w-5 h-5 bg-primary border rounded-full" />
                                                    }
                                                    offIcon={
                                                        <div className="w-5 h-5 bg-transparent border border-primary rounded-full" />
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
export default DetalleCandidato;
