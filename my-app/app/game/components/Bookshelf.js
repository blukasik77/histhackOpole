export default function Bookshelf({ className = "" }) {
  return (
    <div
      role="region"
      aria-label="Bookshelf"
      className={`relative w-full rounded-lg p-4 ${className}`}
      style={{
        background:
          "radial-gradient(60% 40% at 50% 0%, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 60%), linear-gradient(180deg, #3a2415 0%, #2a1a10 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -2px 6px rgba(0,0,0,0.35), 0 10px 24px rgba(0,0,0,0.35)",
        border: "1px solid rgba(0,0,0,0.35)",
      }}
    >
      {/* Frame with wood appearance */}
      <div
        className="relative rounded-md"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px), linear-gradient(180deg, #8b5a2b 0%, #6f3f1f 60%, #5a331a 100%)",
          border: "1px solid rgba(0,0,0,0.35)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.35)",
        }}
      >
        {/* Carved inner edge */}
        <div
          className="pointer-events-none absolute inset-0 rounded-md"
          style={{
            boxShadow:
              "inset 0 0 0 6px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(255,255,255,0.05)",
          }}
        />

        {/* Shelves (empty) */}
        <Shelf />
        <Shelf />
        <Shelf last />
      </div>
    </div>
  );
}

function Shelf({ last = false }) {
  return (
    <div
      className={`${last ? "" : "border-b"}`}
      style={{
        height: "6.5rem",
        borderColor: "rgba(0,0,0,0.35)",
        background:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px), linear-gradient(180deg, #b27a3a 0%, #9c642f 60%, #7e4f24 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -3px 6px rgba(0,0,0,0.35)",
      }}
    />
  );
}


