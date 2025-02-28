import React from "react";
import { Text, View, StyleSheet } from "@react-pdf/renderer";

import Title from "./Title";
import List, { Item } from "./List";

const styles = StyleSheet.create({
    title: {
        fontFamily: "Lato Bold",
        fontSize: 11,
        marginBottom: 10,
    },
    skills: {
        fontFamily: "Lato",
        fontSize: 10,
        marginBottom: 10,
    },
});

interface Props {
    name: any;
    skills: any;
}

const SkillEntry: React.FC<Props> = ({ name, skills }) => (
    <View>
        <Text style={styles.title}>{name}</Text>
        <List>
            {skills.map((skill: any) => (
                <Item key={skill}>{skill}</Item>
            ))}
        </List>
    </View>
);

const Skills = () => (
    <View>
        <Title>Habilidades</Title>
        <SkillEntry name="Combat Abilities" skills={["Java", "Php", "React"]} />
    </View>
);

export default Skills;
