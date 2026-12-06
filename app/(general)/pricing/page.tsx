import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Title of the Pricing Page",
    description: "Description of the Pricing Page",
};

const Pricing = () => {
    return (
        <span className="text-5xl">Pricing Page</span>
    );
}

export default Pricing;