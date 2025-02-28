import React from "react";
import { Text, View, StyleSheet } from "@react-pdf/renderer";

import Title from "./Title";
import List, { Item } from "./List";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 30,
        paddingLeft: 15,
        "@media max-width: 400": {
            paddingTop: 10,
            paddingLeft: 0,
        },
    },
    entryContainer: {
        marginBottom: 10,
    },
    date: {
        fontSize: 11,
        fontFamily: "Lato Italic",
    },
    detailLeftColumn: {
        flexDirection: "column",
        marginLeft: 10,
        marginRight: 10,
    },
    detailRightColumn: {
        flexDirection: "column",
        flexGrow: 9,
    },
    bulletPoint: {
        fontSize: 10,
    },
    details: {
        fontSize: 10,
        fontFamily: "Lato",
    },
    headerContainer: {
        flexDirection: "row",
        marginBottom: 10,
    },
    leftColumn: {
        flexDirection: "column",
        flexGrow: 9,
    },
    rightColumn: {
        flexDirection: "column",
        flexGrow: 1,
        alignItems: "flex-end",
        justifySelf: "flex-end",
    },
    title: {
        fontSize: 11,
        color: "black",
        textDecoration: "none",
        fontFamily: "Lato Bold",
    },
});

interface Props {
    company: any;
    details: any;
    position: any;
    date: any;
}
const ExperienceEntry: React.FC<Props> = ({
    company,
    details,
    position,
    date,
}) => {
    const title = `${company} | ${position}`;
    return (
        <View style={styles.entryContainer}>
            <View style={styles.headerContainer}>
                <View style={styles.leftColumn}>
                    <Text style={styles.title}>{title}</Text>
                </View>
                <View style={styles.rightColumn}>
                    <Text style={styles.date}>{date}</Text>
                </View>
            </View>
            <List>
                {details.map((detail: any) => (
                    <Item key={detail.company}>{detail}</Item>
                ))}
            </List>
        </View>
    );
};

const experienceData = [
    {
        company: "Code Masters",
        date: "2019 - Presente",
        details: [
            "Lideré equipos de desarrollo en la creación de aplicaciones web innovadoras",
            "Diseñé e implementé soluciones tecnológicas para mejorar la experiencia del usuario",
            "Colaboré con diseñadores y equipos interdisciplinarios para lograr productos de alta calidad",
        ],
        position: "Director de Desarrollo",
    },
    {
        company: "Tech Innovators",
        date: "2017 - 2019",
        details: [
            "Desarrollé estrategias de desarrollo y lideré la implementación de proyectos web",
            "Gestioné la integración de APIs externas para mejorar la funcionalidad de las aplicaciones",
            "Optimicé el rendimiento de sitios web mediante prácticas de desarrollo eficientes",
        ],
        position: "Desarrollador Senior",
    },
    {
        company: "Startup CodeCraft",
        date: "2015 - 2017",
        details: [
            "Contribuí al desarrollo de aplicaciones móviles para plataformas iOS y Android",
            "Participé en la creación de prototipos y pruebas de concepto para nuevos productos",
            "Colaboré en el diseño de interfaces de usuario atractivas y funcionales",
        ],
        position: "Desarrollador de Software",
    },
    {
        company: "Freelance Web Solutions",
        date: "2013 - 2015",
        details: [
            "Desarrollé y mantuve sitios web personalizados para clientes diversos",
            "Implementé soluciones de comercio electrónico y sistemas de gestión de contenido",
            "Optimicé el rendimiento y la seguridad de los sitios web",
        ],
        position: "Desarrollador Independiente",
    },
];

const Experience = () => (
    <View style={styles.container}>
        <Title>Experiencia Laboral</Title>
        {experienceData.map(({ company, date, details, position }) => (
            <ExperienceEntry
                company={company}
                date={date}
                details={details}
                key={company + position}
                position={position}
            />
        ))}
    </View>
);

export default Experience;
