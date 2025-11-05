"use client";
import Image from "next/image";
import { useState } from "react";
export default function Hitbox({ src, click, top, left, width, height }) {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <Image
        alt="hitbox"
        src={src}
        width={width}
        onClick={click}
        height={height}
        onMouseEnter={() => {
          setIsVisible(true);
        }}
        onMouseLeave={() => setIsVisible(false)}
        style={{
          position: "absolute",
          top: top,
          left: left,
          opacity: isVisible ? 1 : 0.0,
          //animation: isVisible ? "pulse 2s infinite" : "none",
          zIndex: 10,
          cursor: "pointer",
          //width: "auto",
          //backgroundColor: "red",
        }}
      />
    </div>
  );
}
