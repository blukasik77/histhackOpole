"use client";

import { useEffect, useState } from "react";

export default function ArticleModal({ article, onClose }) {
  const [visible, setVisible] = useState(false);

  // pokaż animację po zamontowaniu
  useEffect(() => {
    if (article) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [article]);

  // jeśli nie ma artykułu, nie renderujemy nic
  if (!article) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#111",
          borderRadius: "12px",
          padding: "30px",
          width: "90%",
          maxWidth: "600px",
          color: "white",
          boxShadow: "0 5px 25px rgba(0,0,0,0.3)",
          transform: visible ? "scale(1)" : "scale(0.8)",
          transition: "transform 0.3s ease, opacity 0.3s ease",
          opacity: visible ? 1 : 0,
        }}
      >
        <h2 style={{ marginTop: 0 }}>{article.title}</h2>
        <p style={{ whiteSpace: "pre-line", lineHeight: 1.6 }}>
          {article.content}
        </p>

        <button
          onClick={onClose}
          style={{
            marginTop: "20px",
            background: "#d32f2f",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Zamknij
        </button>
      </div>
    </div>
  );
}
