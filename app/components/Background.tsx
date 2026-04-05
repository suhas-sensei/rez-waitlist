"use client";

import dynamic from "next/dynamic";

const ColorBends = dynamic(() => import("./ui/ColorBends"), { ssr: false });

export default function Background() {
  return (
    <>
      <div className="absolute inset-0 z-0">
        <ColorBends
          colors={["#757575ff"]}
          rotation={30}
          speed={0.3}
          scale={1.2}
          frequency={1.4}
          warpStrength={1}
          mouseInfluence={0.8}
          parallax={0.5}
          noise={0.1}
        />
      </div>
    </>
  );
}
