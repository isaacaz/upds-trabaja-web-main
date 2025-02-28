import { IHabilidad, IIdioma } from "@/types";
import { Rating } from "primereact/rating";
import React from "react";

type Props = {
    langs: IIdioma[];
};

type LangEntry = {
    name: string;
    value: number;
};

const LangEntry: React.FC<LangEntry> = ({ name, value }) => {
    return (
        <div>
            <p className="!mb-1">{name} </p>
            <Rating
                value={value}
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
    );
};
const LangItem: React.FC<{ lang: IIdioma }> = ({ lang }) => {
    return (
        <>
            <div className="flex justify-evenly">
                <LangEntry name={"Oral"} value={lang.habla} />
                <LangEntry name={"Lectura"} value={lang.lectura} />
                <LangEntry name={"Escritura"} value={lang.escritura} />
            </div>
        </>
    );
};

const LangList: React.FC<Props> = ({ langs }) => {
    return (
        <div className="flex flex-col gap-5">
            {langs.map((lang) => (
                <div>
                    <h3 className="font-semibold leading-none">
                        {lang.nombre}
                    </h3>

                    <LangItem key={lang.id} lang={lang} />
                </div>
            ))}
        </div>
    );
};
const Langs: React.FC<Props> = ({ langs }) => (
    <section className="flex min-h-0 flex-col gap-y-3">
        <h2 className="text-xl font-bold">Idiomas</h2>

        {!!langs.length ? <LangList langs={langs} /> : <p>Sin idiomas</p>}
    </section>
);

export default Langs;
