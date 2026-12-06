import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Title of the About Page",
    description: "Description of the About Page",
};

const About = () => {
    return (
        <span className="text-5xl">About Page</span>
    );
}

export default About;