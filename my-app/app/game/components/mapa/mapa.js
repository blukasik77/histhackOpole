// app/components/mapa/mapa.js
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function MapComponent({ onPositionChange }) {
  const [movablePins, setMovablePins] = useState([
    { id: 1, x: 550, y: 140, type: 'patrol' },
    { id: 2, x: 130, y: 400, type: 'patrol' },
    { id: 3, x: 300, y: 250, type: 'propaganda' },
    { id: 4, x: 540, y: 100, type: 'propaganda' },
  ]);

  const germanPins = [
    { x: 300, y: 300 },
    { x: 500, y: 100 },
    { x: 100, y: 400 },
  ];

  const [draggingPin, setDraggingPin] = useState(null);

  const pinTypes = {
    patrol: { color: 'bg-green-500', icon: '🪖' },
    propaganda: { color: 'bg-green-500', icon: '📣' },
  };

  // Powiadamia modala o zmianie pozycji
  useEffect(() => {
    onPositionChange?.(movablePins);
  }, [movablePins, onPositionChange]);

  const handlePinMouseDown = (e, pinId) => {
    e.stopPropagation();
    setDraggingPin(pinId);
  };

  const handleMouseMove = (e) => {
    if (draggingPin === null) return;
    const image = document.getElementById('map-image');
    if (!image) return;
    const rect = image.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const clampedX = Math.max(20, Math.min(780, x));
    const clampedY = Math.max(20, Math.min(580, y));

    setMovablePins((prev) =>
      prev.map((pin) =>
        pin.id === draggingPin ? { ...pin, x: clampedX, y: clampedY } : pin
      )
    );
  };

  const handleMouseUp = () => {
    setDraggingPin(null);
  };

  useEffect(() => {
    if (draggingPin !== null) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [draggingPin]);

  return (
    <div className="relative inline-block">
      <Image
        id="map-image"
        src="/images/mapaWWA.png"
        alt="Mapa Warszawy"
        width={800}
        height={600}
        className="select-none"
        priority
      />

      {/* Zielone piny – przeciągalne */}
      {movablePins.map((pin) => {
        const { color, icon } = pinTypes[pin.type];
        return (
          <div
            key={pin.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: pin.x, top: pin.y }}
          >
            <div
              className={`${color} w-8 h-8 rounded-full border-2 border-white shadow-lg cursor-move flex items-center justify-center text-white text-lg select-none`}
              onMouseDown={(e) => handlePinMouseDown(e, pin.id)}
            >
              {icon}
            </div>
          </div>
        );
      })}

      {/* Czerwone piny – stałe */}
      {germanPins.map((pin, i) => (
        <div
          key={`g${i}`}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: pin.x, top: pin.y }}
        >
          <div className="bg-red-600 w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-lg select-none">
            👨🏻‍✈️    
          </div>
        </div>
      ))}
    </div>
  );
}