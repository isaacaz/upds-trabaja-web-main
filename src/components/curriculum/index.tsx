import { usePDF, Margin } from "react-to-pdf";
import Header from "./Header";
import About from "./About";
import Experience from "./Experience";
import Education from "./Education";
import Skills from "./Skills";
import { ICurriculumGral } from "@/types";
import { cn, fullName } from "@/helpers";
import { fullAddress } from "@/helpers/fullAddress";
import Langs from "./Lang";
import React from "react";
import { Button } from "primereact/button";
import { FaDownload } from "react-icons/fa";

type Props = {
    curriculum: ICurriculumGral;
    downloadButton?: JSX.Element | JSX.Element[];
    hidden?: boolean;
};
const Curriculum: React.FC<Props> = ({
    curriculum,
    downloadButton,
    hidden,
}) => {
    const { toPDF, targetRef } = usePDF({
        filename: `${new Date().getTime()}_curriculum_${
            curriculum.persona?.nombre
        }.pdf`,
        page: {
            margin: Margin.MEDIUM,
        },
        overrides: {
            // see https://artskydj.github.io/jsPDF/docs/jsPDF.html for more options
            pdf: {
                compress: true,
            },
            // see https://html2canvas.hertzen.com/configuration for more options
            canvas: {
                imageTimeout: 10000,
                useCORS: true,
            },
        },
    });

    const { persona } = curriculum;

    return (
        <div className=" flex-1">
            <div className="flex justify-end">
                <Button onClick={() => toPDF()}>
                    Descargar <FaDownload className="ml-2" />
                </Button>
            </div>

            <div
                ref={targetRef}
                className={cn([
                    "py-5 space-y-8 bg-white print:space-y-6  ",
                    {
                        "fixed left-[-1000rem]": hidden,
                    },
                ])}
            >
                <div className="bg-primary p-4 rounded-tl-xl rounded-br-xl text-white">
                    <Header
                        name={fullName(persona)}
                        title={curriculum.titulo}
                        email={
                            persona?.perfil.usuario?.correo || "fix@correo.com"
                        }
                        location={fullAddress(curriculum)}
                        phone={
                            curriculum.persona?.perfil.telefonoCelular || "S/N"
                        }
                        photo={curriculum.persona?.perfil.foto}
                    />
                </div>

                <div className="px-4 space-y-8 mt-0 pb-10 ">
                    <About description={curriculum.presentacionBiografica} />
                    <Experience
                        experiences={curriculum.experienciasLaborales}
                    />
                    <Education educations={curriculum.formaciones} />
                    <Skills skills={curriculum.habilidades} />

                    <Langs langs={curriculum.idiomas} />
                </div>
            </div>
        </div>
    );
};
export default Curriculum;
