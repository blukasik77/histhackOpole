"use client";

import MapComponent from "./mapa/mapa";
import { useState } from "react";

export default function MapModal({ onClose, onSuccess, onFinish }) {
  const [isValid, setIsValid] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [showThanks, setShowThanks] = useState(false);

  const validatePositions = (pins) => {
    const MIN_DISTANCE = 80;
    const germanPins = [
      { x: 300, y: 300 },
      { x: 500, y: 100 },
      { x: 100, y: 400 },
    ];

    for (const p of pins) {
      for (const g of germanPins) {
        const dx = p.x - g.x;
        const dy = p.y - g.y;
        if (Math.sqrt(dx * dx + dy * dy) < MIN_DISTANCE) return false;
      }
    }
    return true;
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.85)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 10000,
          padding: "20px",
        }}
        onClick={() => onClose(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "20px",
            maxWidth: "95vw",
            maxHeight: "95vh",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            boxShadow: "0 15px 50px rgba(0,0,0,0.7)",
          }}
        >
          <h3
            style={{
              margin: 0,
              textAlign: "center",
              fontWeight: "bold",
              color: "black",
            }}
          >
            Ustaw zielone piny poza strefą niemieckich patroli
          </h3>

          <div style={{ borderRadius: "12px", overflow: "hidden" }}>
            <MapComponent
              onPositionChange={(pins) => setIsValid(validatePositions(pins))}
              initialCheck={(pins) => setIsValid(validatePositions(pins))}
            />
          </div>

          <div style={{ textAlign: "center" }}>
            <p
              style={{
                margin: "8px 0",
                fontWeight: "bold",
                color: isValid ? "#2e7d32" : "#d32f2f",
              }}
            >
              {isValid
                ? "Pozycje poprawne – możesz zaznaczyć."
                : "Zielone piny są za blisko czerwonych patroli!"}
            </p>

            <button
              onClick={() => {
                if (isValid) {
                  onSuccess();
                  onClose(false);
                  setFadeOut(true);
                  setTimeout(() => setShowThanks(true), 2500);
                  setTimeout(() => {
                    if (typeof onFinish === "function") onFinish();
                  }, 1500);
                }
              }}
              disabled={!isValid}
              style={{
                padding: "12px 32px",
                fontSize: "16px",
                fontWeight: "bold",
                border: "none",
                borderRadius: "8px",
                backgroundColor: isValid ? "#2e7d32" : "#ccc",
                color: "white",
                cursor: isValid ? "pointer" : "not-allowed",
                transition: "background-color 0.2s",
              }}
            >
              Zaznacz
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
