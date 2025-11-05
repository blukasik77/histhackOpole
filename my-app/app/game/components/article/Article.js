"use client";

export default function Article({ title, onClick,  }) {
  return (
    <div
      onClick={onClick}
      className="article"
      style={{
        position: "absolute",
        top: top,
        
        background: "#000",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#252525")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "#000")}
    >
      <h3>{title}</h3>
    </div>
  );
}
