"use client";

import "./notepad.css"
import { useState } from "react";

export default function Notepad() {
  const [open, setOpen] = useState(true);
  const [text, setText] = useState("");

  return (
    <div>
        <div
        onClick={() => setOpen(!open)}
        style={{
            right: open ? "250px" : "0",
        }}

        id="notepadArrow"
      >
        {open ? "→" : "←"}
      </div>
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: open ? "0" : "-300px", // chowa się poza ekran
        width: "250px",
        height: "300px",
        background: "#111",
        color: "white",
        borderRadius: "12px 0 0 12px",
        boxShadow: "0 0 15px rgba(0,0,0,0.5)",
        transition: "right 0.3s ease",
        zIndex: 10000,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h3>
        Notanik
      </h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Twoje notatki..."
        style={{
          flex: 1,
          background: "#000",
          color: "white",
          border: "none",
          outline: "none",
          resize: "none",
          padding: "10px",
          fontFamily: "monospace",
        }}
      />

      <button
        onClick={() => {
          setText("");
        }}
        style={{
          background: "#d32f2f",
          color: "white",
          border: "none",
          padding: "8px",
          cursor: "pointer",
          borderRadius: "6px",
          margin: "8px",
        }}
      >
        Wyczyść
      </button>
    </div>
    </div>
  );
}
