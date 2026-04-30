"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleClick = (e) => {
    e.preventDefault();
    router.push("/home");
  }
  return (
    <>
      <form>
        <input type="text" placeholder="userId" /><br />
        <input type="text" placeholder="password" /><br />
        <button type="submit" onClick={handleClick}>Login</button>
      </form>
    </>
  );
}
