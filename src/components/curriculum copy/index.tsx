import React from "react";
import {
    Text,
    Font,
    Page,
    PageProps,
    View,
    Image,
    Document,
    StyleSheet,
} from "@react-pdf/renderer";
import { usePDF, Margin } from "react-to-pdf";

interface Props extends PageProps {}

/* const CurriculumPDF = () => (
    <Document
        author="Luke Skywalker"
        keywords="awesome, resume, start wars"
        subject="The resume of Luke Skywalker"
        title="Resume"
        style={{
            width: "100%",
        }}
    >
        <Resume
            size="A4"
            style={{
                width: "100%",
            }}
        />
    </Document>
); */

const Curriculum = () => {
    const { toPDF, targetRef } = usePDF({
        filename: "page.pdf",
        page: {
            margin: Margin.MEDIUM,
        },
    });
    return (
        <div className="h-full bg-red-400 flex-1">
            <button onClick={() => toPDF()}>Download PDF</button>
            <div ref={targetRef} className="h-full bg-green-400 flex-1 py-5">
                <p className="font-bold">Content to be generated to PDF</p>
                <p className="font-bold">Content to be generated to PDF</p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
                <p className="italic">
                    {" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Saepe suscipit veniam maxime aliquid debitis animi,
                    temporibus dignissimos rerum, tenetur veritatis assumenda.
                    Magni fugit maiores doloremque reprehenderit labore, ut
                    consequuntur animi!
                </p>
            </div>
        </div>
    );
};
export default Curriculum;
