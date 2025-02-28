import { getRangeDates } from "@/helpers/getRangeDates";
import { IFormacion } from "@/types";

type Props = {
    educations: IFormacion[];
};

const EducationItem: React.FC<{ education: IFormacion }> = ({ education }) => {
    return (
        <div className="rounded-lg bg-card text-card-foreground">
            <div className="flex flex-col space-y-1.5">
                <div className="flex items-center justify-between gap-x-2 text-base">
                    <h3 className="font-semibold leading-none">
                        {education.institucion}
                    </h3>
                    <div className="text-sm tabular-nums text-gray-500">
                        {getRangeDates(
                            education.fechaInicio,
                            education.estudiandoActualmente
                                ? null
                                : education.fechaFin
                        )}
                    </div>
                </div>
            </div>
            <div className="text-pretty text-sm text-muted-foreground mt-2">
                {education.carreraCursoSeminario}
            </div>
        </div>
    );
};

const EducationList: React.FC<Props> = ({ educations }) => {
    return (
        <>
            {educations
                .sort((a, b) => {
                    if (!a.fechaInicio || !b.fechaInicio) return 0;
                    return b.fechaInicio.getTime() - a.fechaInicio.getTime();
                })
                .map((education) => (
                    <EducationItem key={education.id} education={education} />
                ))}
        </>
    );
};

const Education: React.FC<Props> = ({ educations }) => {
    return (
        <section className="flex min-h-0 flex-col gap-y-3">
            <h2 className="text-xl font-bold">Formación</h2>

            {!!educations.length ? (
                <EducationList educations={educations} />
            ) : (
                <p>Sin formación</p>
            )}
        </section>
    );
};
export default Education;
