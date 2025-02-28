import React from "react";
import { Text, View, StyleSheet } from "@react-pdf/renderer";

import Title from "./Title";

const styles = StyleSheet.create({
    container: {
        marginBottom: 10,
    },
    school: {
        fontFamily: "Lato Bold",
        fontSize: 10,
    },
    degree: {
        fontFamily: "Lato",
        fontSize: 10,
    },
    candidate: {
        fontFamily: "Lato Italic",
        fontSize: 10,
    },
});

const Education = () => (
    <View style={styles.container}>
        <Title>Formación</Title>
        <Text style={styles.school}>UPDS</Text>
        <Text style={styles.degree}>Licenciatura ing de sistemas</Text>
        <Text style={styles.candidate}>23/53/2020</Text>
    </View>
);

export default Education;
