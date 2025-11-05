"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Bookshelf from "./Bookshelf";
import Background from "./Background";
import Hitbox from "./Hitbox";
import ImageModal from "./ImageModal";
import MapModal from "./mapModal";
import Dialogue from "./Dialogue";

export default function Camera({ setCurrentDateImage }) {
  const [x, setX] = useState(0); //default position of the camera
  const xRef = useRef(x);
  const minX = -1000;
  const maxX = 0;
  useEffect(() => {
    //odświeżanie wartości własności
    xRef.current = x;
  }, [x]);
  //powitanie
  const [firstTime, setFirstTime] = useState(true);
  // list
  const [isLetterModalOpen1, setIsLetterModalOpen1] = useState(false);
  const [isLetterModalOpen2, setIsLetterModalOpen2] = useState(false);

  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  const [fadeOut, setFadeOut] = useState(false);
  const [fadeVisible, setFadeVisible] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [dialogueFinished, setDialogueFinished] = useState(false);

  const [zadanie1Done, setZadanie1Done] = useState(false);

  const [endFadeOut, setEndFadeOut] = useState(false);
  const [showThanks, setShowThanks] = useState(false);

  //lis
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((isLetterModalOpen1 || isLetterModalOpen2) && firstTime == false)
        return; // zablokuj sterowanie, gdy modal otwarty

      if (
        event.key === "D" ||
        event.key === "d" ||
        event.key === "ArrowRight"
      ) {
        if (xRef.current > minX) {
          setX((prevX) => prevX - 50);
        }
      }

      if (event.key === "A" || event.key === "a" || event.key === "ArrowLeft") {
        if (xRef.current < maxX) {
          setX((prevX) => prevX + 75);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLetterModalOpen1, isLetterModalOpen2, firstTime]);
  const sprawdzOdpowiedz = (zadanie, odpowiedz) => {
    let poprawneOdp = [];
    if (zadanie === "zad1") {
      poprawneOdp = [
        "Warszawską Brygadą Pancerno Motorową",
        "Warszawska Brygada Pancerno Motorowa",
        "Warszawskiej Brygadzie Pancerno Motorowej",
      ];
    }
    for (let popOdp of poprawneOdp) {
      if (odpowiedz.toLowerCase() === popOdp.toLowerCase()) {
        //alert("Poprawna odpowiedź!");
        setFadeOut(true);
        setTimeout(() => setFadeVisible(true), 50);
        setTimeout(() => setShowVideo(true), 3000);
        setZadanie1Done(true);
        setCurrentDateImage("/daty/data2.png");
        return;
      }
    }
  };
  return (
    <>
      {!gameFinished && (
        <>
          <div
            style={{
              height: "100%",
              width: "300vh",
              top: 0,
              left: x,
              transform: `translate(${x}px, 0px)`,
              transition: "transform 0.25s",
              display: "flex",
            }}
          >
            <Background />

            <Hitbox
              src="/glow/book_glow2.png"
              top={"82%"}
              left={"121.8%"}
              width={160}
              height={160}
              style={{ zIndex: 10 }}
              click={() => setIsLetterModalOpen2(true)}
            />
            <Hitbox
              src="/glow/letter_glow.png"
              top={"74.3%"}
              left={"130.2%"}
              width={200}
              height={200}
              style={{
                zIndex: 10,
                cursor: zadanie1Done ? "not-allowed" : "pointer",
                opacity: zadanie1Done ? 0.5 : 1,
              }}
              click={() => {
                if (!zadanie1Done) setIsLetterModalOpen1(true);
              }}
            />
            {
              /* mapa */
              dialogueFinished && (
                <Hitbox
                  src="/glow/rollmapa.png"
                  top={"76.9%"}
                  left={"64%"}
                  width={120}
                  height={30}
                  style={{ zIndex: 999991 }}
                  click={() => setIsMapModalOpen(true)}
                />
              )
            }

            {dialogueFinished && (
              <Image
                alt="map hitbox"
                src="/images/zwinietaMapa.png"
                top="78%"
                left="10%"
                width={120}
                height={30}
                style={{
                  position: "absolute",
                  top: "77%",
                  left: "64%",
                  cursor: "pointer",
                  zIndex: 0,
                  visibility: "visible",
                  backgroundColor: "transparent",
                }}
                onClick={() => setIsMapModalOpen(true)}
              />
            )}
          </div>
          {firstTime && (
            <ImageModal
              src={"/powitanie.png"}
              onClose={setFirstTime}
              width={600}
              height={400}
            />
          )}
          //list lezacy na biurku
          {isLetterModalOpen1 && (
            <>
              <ImageModal
                src={"/zad1/zad1-list-kasprzycki.png"}
                onClose={setIsLetterModalOpen1}
                width={600}
                height={400}
              />
              <div
                style={{
                  position: "fixed",
                  zIndex: 10000,
                  bottom: "65px",
                  left: "50%",

                  transform: "translateX(-50%)",
                  color: "white",
                  backgroundColor: "rgba(0, 0, 0, 0.6)",
                  padding: "5px 10px",
                  borderRadius: "5px",
                }}
              >
                <p>O jakiej brygadzie jest mowa?</p>
                <input
                  id="zad1"
                  type="text"
                  style={{ padding: "5px", borderRadius: "3px" }}
                />
                <button
                  style={{
                    marginLeft: "5px",
                    padding: "5px 10px",
                    borderRadius: "3px",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    sprawdzOdpowiedz(
                      "zad1",
                      document.getElementById("zad1").value
                    );
                  }}
                >
                  Wyślij
                </button>
              </div>
            </>
          )}
          {
            //ksiazka z szyframi
            isLetterModalOpen2 && (
              <ImageModal
                src={"/zad1/zad1-szyfry.png"}
                onClose={setIsLetterModalOpen2}
                width={800}
                height={600}
              />
            )
          }
          {isMapModalOpen && (
            <MapModal
              onClose={setIsMapModalOpen}
              onSuccess={() => setIsMapModalOpen(false)}
              onFinish={() => {
                setEndFadeOut(true);
                setTimeout(() => setShowThanks(true), 500);
              }}
            />
          )}
          {fadeOut && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                backgroundColor: "black",
                opacity: 1,
                transition: "opacity 7s ease-in-out",
                zIndex: 20000,
                pointerEvents: "none",
              }}
            />
          )}
          {showVideo && (
            <div>
              <video
                src="/nagranie1.mp4"
                autoPlay
                onEnded={() => {
                  setShowDialogue(true);
                  setFadeOut(false);
                  setShowVideo(false);
                  setGameFinished(true);
                }}
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: "100vh",
                  objectFit: "cover",
                  zIndex: 30000,
                }}
              />
              <button
                onClick={() => {
                  setShowDialogue(true);
                  setFadeOut(false);
                  setShowVideo(false);
                  setGameFinished(true);
                }}
                style={{
                  position: "fixed",
                  bottom: "40px",
                  right: "40px",
                  padding: "14px 28px",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "white",
                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                  border: "3px solid white",
                  borderRadius: "12px",
                  cursor: "pointer",
                  zIndex: 30001, // Above the video
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.5)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "rgba(0, 0, 0, 0.9)";
                  e.target.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
                  e.target.style.transform = "scale(1)";
                }}
              >
                SKIP →
              </button>
            </div>
          )}
        </>
      )}
      {showDialogue && (
        <Dialogue
          onFinish={() => {
            setShowDialogue(false);
            setGameFinished(false);
            setDialogueFinished(true);
            setIsLetterModalOpen1(false); // zamyka list po powrocie
            setCurrentDateImage("/daty/data3.png");
          }}
        />
      )}
      {endFadeOut && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "black",
            opacity: showThanks ? 1 : 0,
            transition: "opacity 2.5s ease-in-out",
            zIndex: 50000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "2rem",
            fontWeight: "bold",
          }}
        >
          {showThanks && "Dziękujemy za wypróbowanie demo"}
        </div>
      )}
    </>
  );
}
