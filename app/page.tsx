import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#eef0f8]">
      <Background />
      <div className="pointer-events-none absolute inset-0 z-20 bg-radial-[ellipse_at_center] from-transparent via-transparent to-[#eef0f8]/60" />
      <Navbar />
      <Hero />
    </main>
  );
}
