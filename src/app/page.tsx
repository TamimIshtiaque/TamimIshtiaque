"use client";

import Scene from "@/components/Scene";
import Overlay from "@/components/Overlay";

export default function Home() {
  return (
    <main className="w-full h-screen relative bg-black text-white">
      <Scene />
      <Overlay />
    </main>
  );
}
