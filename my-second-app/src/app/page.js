import Image from "next/image";
import logo from "../../public/next.svg";

export default function Home() {
  return (
    <>
      <div className="inline-flex flex-col items-center justify-center gap-4 p-4 text-center-xl text-bold-800 text-green-500">

        <h1>Welcome to My Next.js App!</h1>
        <p>This is the home page of our Next.js application.</p>
        <p>Feel free to explore the different pages and components.</p>
      </div>
      <div className="inline-flex flex-col items-center justify-center gap-4 p-4 text-center-xl text-bold-800 text-green-500">

        <Image
          src={logo}
          alt="Next.js Logo"
          quality={100}
        />
      </div>
    </>



  );
}
