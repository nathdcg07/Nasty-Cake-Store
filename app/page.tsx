import HomePage from "@/components/home_page";
import TransitionPage from "@/components/transition_page";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <main className="min-h-screen bg-to-br from-stone-950 text-white flex items-center justify-center">
        <TransitionPage/>
        <HomePage/>
    </main>
    </>
  );
}
