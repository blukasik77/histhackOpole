"use client";

import Image from "next/image";
import Bookshelf from "./game/components/Bookshelf";
import Camera from "./game/components/Camera";
import { useEffect, useRef, useState } from "react";

import Hitbox from "./game/components/Hitbox";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="mainDiv">
      <style jsx>{`
        @keyframes bounce {
          0%,
          100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-10px);
          }
        }
      `}</style>
      <Image src={"/menu3.png"} alt="menu" width={1536} height={120} />
      <div
        style={{ position: "absolute", top: "65%", left: "-3%", zIndex: 10000 }}
      >
        <Image
          src={"/chmura.png"}
          alt="menu"
          width={600}
          height={120}
          style={{ zIndex: 10000 }}
        />
      </div>
      <Image
        src={"/logo2.webp"}
        alt="logo"
        width={500}
        height={120}
        style={{
          position: "absolute",
          top: "5%",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 90099,
          width: "auto",
          height: "auto",
          animation: "bounce 4s ease-in-out infinite",
        }}
      />
      <Hitbox
        src={"/glow/Grot_Rowecki_glow.png"}
        width={370}
        height={300}
        top={"23%"}
        left={"4.3%"}
        style={{ zIndex: 300 }}
        click={() => {
          router.push("/game");
        }}
      />
    </div>
  );
}
