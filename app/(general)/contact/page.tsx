import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Title of the Contact Page",
    description: "Description of the Contact Page",
};

const Contact = () => {
    return (
        <span className="text-5xl">Contact Page</span>
    );
}

export default Contact;