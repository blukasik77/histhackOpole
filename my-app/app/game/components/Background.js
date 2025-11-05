"use client";
import { useState } from "react";
import Image from "next/image";
import Article from "./article/Article";
import Hitbox from "./Hitbox";
import ImageModal from "./ImageModal";

export default function Background() {
  
  return (
    <>
      <div className="flex DivChildren" height={"100vh"}>
        <img src="/images/biblioteka2.png" height={600}></img>
        <img src="/images/biblioteka-list.jpg" height={600}></img>
      </div>
      
    </>
  );
}
