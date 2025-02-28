import { IHabilidad } from "@/types";
import React from "react";

type Props = {
    skills: IHabilidad[];
};

const SkillItem: React.FC<{ skill: IHabilidad }> = ({ skill }) => (
    <div className="rounded-md border px-2 py-0.5 text-xs font-semibold  bg-primary text-white hover:bg-primary/90 cursor-pointer  duration-300">
        {skill.nombre} - {skill.aniosExperiencia} años
    </div>
);

const SkillList: React.FC<Props> = ({ skills }) => {
    return (
        <div className="flex flex-wrap gap-1">
            {skills.map((skill) => (
                <SkillItem key={skill.id} skill={skill} />
            ))}
        </div>
    );
};
const Skills: React.FC<Props> = ({ skills }) => (
    <section className="flex  flex-col gap-y-3">
        <h2 className="text-xl font-bold">Habilidades</h2>

        {!!skills.length ? (
            <SkillList skills={skills} />
        ) : (
            <p>Sin habilidades</p>
        )}
    </section>
);

export default Skills;
