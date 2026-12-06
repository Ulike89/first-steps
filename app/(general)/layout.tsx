import { Navbar } from "@/components";

const GeneralLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <>
            <Navbar />
            <main className="flex flex-col items-center p-24">
                <span className="text-lg">Hola Mundo</span>
                {children}
            </main>
        </>
    );
}

export default GeneralLayout;