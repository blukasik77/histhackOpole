"use client";
import Image from "next/image";
import React from "react";

export default function ImageModal({ src, onClose, width, height }) {
  return (
    <div
      tabIndex={-1}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
        pointerEvents: "auto",
        cursor: "pointer",
      }}
      onClick={() => {
        onClose(false);
      }}
    >
      <div
        style={{
          position: "relative",
          cursor: "default",
          padding: "10px",
          borderRadius: "8px",
          //boxShadow: "0 0 20px rgba(0,0,0,0.5)",
          pointerEvents: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={src} alt="Modal Image" width={width} height={height} />
      </div>
    </div>
  );
}
