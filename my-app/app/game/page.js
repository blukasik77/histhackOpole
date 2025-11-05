"use client";

import Image from "next/image";

import Camera from "./components/Camera";
import { useEffect, useRef, useState } from "react";
import Dialogue from "./components/Dialogue";

import Hitbox from "./components/Hitbox";
import ImageModal from "./components/ImageModal";
export default function Home() {
  const [isHelperVisible, setIsHelperVisible] = useState(false);
  const [currentDateImage, setCurrentDateImage] = useState("/daty/data1.png");
  return (
    <div className="mainDiv">
      <Image
        style={{
          position: "absolute",
          left: "2%",
          backgroundColor: "transparent",
          zIndex: 1000,
          filter: "invert(1)",
        }}
        src={currentDateImage}
        alt="menu"
        width={220}
        height={120}
      />
      <Image
        style={{
          position: "absolute",
          right: "2%",
          top: "3%",
          backgroundColor: "transparent",
          zIndex: 1000,
          cursor: "pointer",
        }}
        src={"/info.png"}
        alt="icon"
        width={50}
        height={50}
        onClick={() => setIsHelperVisible(true)}
      />
      {isHelperVisible && (
        <ImageModal
          src={"/help.png"}
          onClose={setIsHelperVisible}
          width={990}
          height={400}
        />
      )}

      <Camera setCurrentDateImage={setCurrentDateImage} />
    </div>
  );
}
