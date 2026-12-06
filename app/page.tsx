import Link from "next/link";

const Home = () => {
  return (
    <div className="flex flex-col items-center p-24">
      <span className="text-5xl">Hola Mundo</span>
      <Link href="/about" className="text-blue-500 hover:underline">
        About
      </Link>
    </div>
  );
}

export default Home;