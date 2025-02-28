import { getRangeDates } from "@/helpers/getRangeDates";
import { IExperienciaLaboral } from "@/types";

type Props = {
    experiences: IExperienciaLaboral[];
};

const ExperienceItem: React.FC<{ experience: IExperienciaLaboral }> = ({
    experience,
}) => {
    return (
        <div className="rounded-lg bg-card text-card-foreground">
            <div className="flex flex-col space-y-1.5">
                <div className="flex items-center justify-between gap-x-2 text-base">
                    <h3 className="inline-flex items-center justify-center gap-x-1 font-semibold leading-none">
                        <a
                            className="hover:underline"
                            href="https://www.nokia.com"
                        >
                            {experience.empresa}
                        </a>
                        <span className="inline-flex gap-x-1" />
                    </h3>
                    <div className="text-sm tabular-nums text-gray-500">
                        {getRangeDates(
                            experience.fechaInicio,
                            experience.trabajoActual
                                ? null
                                : experience.fechaFin
                        )}
                    </div>
                </div>
                <h4 className=" text-sm leading-none">{experience.cargo}</h4>
            </div>
            <div className="text-pretty  text-muted-foreground mt-2 text-xs">
                {experience.descripcion}
            </div>
        </div>
    );
};

const ExperienceList: React.FC<Props> = ({ experiences }) => {
    return (
        <>
            {experiences
                .sort((a, b) => {
                    if (!a.fechaInicio || !b.fechaInicio) return 0;
                    return b.fechaInicio.getTime() - a.fechaInicio.getTime();
                    /*  if (a.trabajoActual && !b.trabajoActual) {
                        return -1;
                    } else if (!a.trabajoActual && b.trabajoActual) {
                        return 1;
                    } else {
                        if (!a.fechaFin || !b.fechaFin) return 0;
                        return a.fechaFin.getTime() - b.fechaFin.getTime();
                    } */
                })
                .map((experience) => (
                    <ExperienceItem
                        key={experience.id}
                        experience={experience}
                    />
                ))}
        </>
    );
};

const Experience: React.FC<Props> = ({ experiences }) => {
    return (
        <section className="flex min-h-0 flex-col gap-y-3">
            <h2 className="text-xl font-bold">Experiencia Laboral</h2>

            {!!experiences.length ? (
                <ExperienceList experiences={experiences} />
            ) : (
                <p>Sin experiencia</p>
            )}
        </section>
    );
};
export default Experience;
