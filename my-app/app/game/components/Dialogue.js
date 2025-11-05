import { useEffect, useRef, useState } from "react";

export default function Dialogue({ onFinish }) {
  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef("");
  const audioRef = useRef(null);
  const resultRef = useRef(null);
  const feedbackRef = useRef(null);
  const checkBtnRef = useRef(null);

  const [isListening, setIsListening] = useState(false);
  const [isReady, setIsReady] = useState(true);
  const [transcript, setTranscript] = useState("");

  const EXPECTED_TEXT = "Krecia robota";

  useEffect(() => {
    // --- ŁADOWANIE PUTER AI ---
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      console.log("Puter.ai załadowane ✅");
    };

    script.onerror = () => {
      console.error("Nie udało się załadować Puter.ai 😢");
      if (feedbackRef.current)
        feedbackRef.current.textContent = "Błąd ładowania AI.";
    };

    // --- AUDIO ---
    const audio = new Audio("/tokarzewskiprzemowa.mp3");
    audioRef.current = audio;
    audio.play().catch((err) => console.warn("Autoplay blocked:", err));

    // --- SPEECH RECOGNITION ---
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Twoja przeglądarka nie wspiera rozpoznawania mowy.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "pl-PL";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
      setIsReady(false);
      resultRef.current.textContent = "Słucham...";
      resultRef.current.classList.add("listening");
      feedbackRef.current.textContent = "";
      checkBtnRef.current.disabled = true;
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      finalTranscriptRef.current = text;
      setTranscript(text);
      resultRef.current.textContent = text;
    };

    recognition.onend = () => {
      setIsListening(false);
      setIsReady(true);
      resultRef.current.classList.remove("listening");
      if (finalTranscriptRef.current.trim()) {
        checkBtnRef.current.disabled = false;
      }
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      setIsReady(true);
      feedbackRef.current.textContent = `Błąd: ${event.error}`;
      feedbackRef.current.className = "fail";
      resultRef.current.classList.remove("listening");
    };

    // --- AI CHECK FUNCTION ---
    const checkWithAI = async () => {
      const userText = finalTranscriptRef.current.trim();
      if (!userText) {
        alert("Najpierw coś powiedz!");
        return;
      }

      feedbackRef.current.textContent = "AI myśli...";
      feedbackRef.current.className = "loading";
      checkBtnRef.current.disabled = true;

      const prompt = `
Sprawdź, czy zdanie jest zdaniem odmawiającym i zawiera frazę "krecia robota".

Zdanie: "${userText}"
`.trim();

      try {
        let resp = await window.puter.ai.chat(prompt);

        if (resp && typeof resp === "object") {
          if (typeof resp.text === "string") resp = resp.text;
          else if (typeof resp.generated_text === "string")
            resp = resp.generated_text;
          else resp = JSON.stringify(resp);
        }

        const text = String(resp).trim().toUpperCase();
        const same = text.includes("TAK");

        feedbackRef.current.textContent = same
          ? "Dobrze! Stefan Rowecki mógłby tak powiedzieć"
          : "Spróbuj ponownie.";
        feedbackRef.current.className = same ? "success" : "fail";

        if (same) {
          setTimeout(() => {
            if (typeof onFinish === "function") onFinish();
          }, 1500);
        }
      } catch (error) {
        feedbackRef.current.textContent = `Błąd AI: ${error.message || error}`;
        feedbackRef.current.className = "fail";
      } finally {
        checkBtnRef.current.disabled = false;
      }
    };

    checkBtnRef.current.onclick = checkWithAI;

    // --- CLEANUP ---
    return () => {
      recognition.stop();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [onFinish]);

  // --- TOGGLE LISTENING ---
  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else if (isReady) {
      recognitionRef.current?.start();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundImage: "url('/Tokarzewski.webp')",
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
        color: "white",
      }}
    >
      {/* NAPIS NA GÓRZE */}
      <div
        style={{
          textAlign: "center",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          padding: "16px 24px",
          borderRadius: "12px",
          maxWidth: "90%",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
          fontSize: "1.3em",
          fontWeight: "bold",
          lineHeight: "1.4",
          marginTop: "20px",
        }}
      >
        Odmów Tokarzewskiemu używając zwrotu{" "}
        <span style={{ color: "#ff9800" }}>"krecia robota"</span>
        <br />
        <span
          style={{ fontSize: "0.9em", fontWeight: "normal", color: "#ddd" }}
        >
          (Grot często używał tego zwrotu)
        </span>
      </div>

      {/* PANEL STEROWANIA */}
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          padding: "20px 30px",
          borderRadius: "16px",
          width: "90%",
          maxWidth: "600px",
          textAlign: "center",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          marginBottom: "20px",
        }}
      >
        <div style={{ marginBottom: "15px" }}>
          <button
            onClick={toggleListening}
            disabled={!isReady && !isListening}
            style={{
              ...btnStyle(isListening ? "#f44336" : "#4CAF50"),
              animation: isListening ? "pulse 1.5s infinite" : "none",
              boxShadow: isListening
                ? "0 0 20px rgba(244, 67, 54, 0.6)"
                : "0 4px 15px rgba(76, 175, 80, 0.4)",
              opacity: !isReady && !isListening ? 0.6 : 1,
              cursor: !isReady && !isListening ? "not-allowed" : "pointer",
              transform: isListening ? "scale(1.05)" : "scale(1)",
            }}
          >
            {isListening ? "Zatrzymaj" : "Rozpocznij"}
          </button>
        </div>

        <div
          ref={resultRef}
          style={{
            minHeight: "50px",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "15px",
            fontSize: "1.1em",
            color: "#fff",
            transition: "all 0.3s",
          }}
        >
          Tutaj pojawi się to, co powiesz...
        </div>

        <button ref={checkBtnRef} style={btnStyle("#2196F3")} disabled>
          Sprawdź sens AI
        </button>

        <div
          ref={feedbackRef}
          style={{
            marginTop: "15px",
            fontWeight: "bold",
            fontSize: "1.2em",
            minHeight: "30px",
          }}
        />
      </div>
    </div>
  );
}

const btnStyle = (bgColor) => ({
  backgroundColor: bgColor,
  color: "white",
  border: "none",
  padding: "14px 28px",
  margin: "0 8px",
  borderRadius: "50px",
  fontSize: "1.1em",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.3s ease",
  minWidth: "160px",
});
