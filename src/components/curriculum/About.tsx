type Props = {
    description: string;
};

const About: React.FC<Props> = ({ description }) => (
    <section className="flex min-h-0 flex-col gap-y-3">
        <h2 className="text-xl font-bold">Sobre mí</h2>
        <p className="text-pretty  text-sm">{description}</p>
    </section>
);

export default About;
