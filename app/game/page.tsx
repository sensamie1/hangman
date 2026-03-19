"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";

const BIBLE_WORDS = [
  { word: "AARON", category: "Person" },
  { word: "ABEDNEGO", category: "Person" },
  { word: "ABEL", category: "Person" },
  { word: "ABIGAIL", category: "Person" },
  { word: "ABIMELECH", category: "Person" },
  { word: "ABNER", category: "Person" },
  { word: "ABRAHAM", category: "Person" },
  { word: "ABSALOM", category: "Person" },
  { word: "ACHAN", category: "Person" },
  { word: "AGRIPPA", category: "Person" },
  { word: "AHAB", category: "Person" },
  { word: "AHASUERUS", category: "Person" },
  { word: "AMAZIAH", category: "Person" },
  { word: "ANANIAS", category: "Person" },
  { word: "ANDREW", category: "Person" },
  { word: "BALAAM", category: "Person" },
  { word: "BALAK", category: "Person" },
  { word: "BARNABAS", category: "Person" },
  { word: "BARTHOLOMEW", category: "Person" },
  { word: "BARUCH", category: "Person" },
  { word: "BATHSHEBA", category: "Person" },
  { word: "BELSHAZZAR", category: "Person" },
  { word: "BENJAMIN", category: "Person" },
  { word: "BOAZ", category: "Person" },
  { word: "CAIAPHAS", category: "Person" },
  { word: "CALEB", category: "Person" },
  { word: "CORNELIUS", category: "Person" },
  { word: "DANIEL", category: "Person" },
  { word: "DAVID", category: "Person" },
  { word: "DEBORAH", category: "Person" },
  { word: "DELILAH", category: "Person" },
  { word: "DEMAS", category: "Person" },
  { word: "DORCAS", category: "Person" },
  { word: "ELIJAH", category: "Person" },
  { word: "ELISHA", category: "Person" },
  { word: "ESTHER", category: "Person" },
  { word: "EZEKIEL", category: "Person" },
  { word: "EZRA", category: "Person" },
  { word: "FELIX", category: "Person" },
  { word: "FESTUS", category: "Person" },
  { word: "GIDEON", category: "Person" },
  { word: "GOLIATH", category: "Person" },
  { word: "HABAKKUK", category: "Person" },
  { word: "HAGAR", category: "Person" },
  { word: "HAMAN", category: "Person" },
  { word: "HANNAH", category: "Person" },
  { word: "HEZEKIAH", category: "Person" },
  { word: "HOSEA", category: "Person" },
  { word: "ISAAC", category: "Person" },
  { word: "ISHMAEL", category: "Person" },
  { word: "JACOB", category: "Person" },
  { word: "JEPHTHAH", category: "Person" },
  { word: "JEREMIAH", category: "Person" },
  { word: "JEROBOAM", category: "Person" },
  { word: "JEZEBEL", category: "Person" },
  { word: "JOAB", category: "Person" },
  { word: "JONAH", category: "Person" },
  { word: "JONATHAN", category: "Person" },
  { word: "JOSEPH", category: "Person" },
  { word: "JOSHUA", category: "Person" },
  { word: "JOSIAH", category: "Person" },
  { word: "LAZARUS", category: "Person" },
  { word: "MALACHI", category: "Person" },
  { word: "MARTHA", category: "Person" },
  { word: "MELCHIZEDEK", category: "Person" },
  { word: "MESHACH", category: "Person" },
  { word: "METHUSELAH", category: "Person" },
  { word: "MIRIAM", category: "Person" },
  { word: "MORDECAI", category: "Person" },
  { word: "MOSES", category: "Person" },
  { word: "NAOMI", category: "Person" },
  { word: "NEBUCHADNEZZAR", category: "Person" },
  { word: "NEHEMIAH", category: "Person" },
  { word: "NICODEMUS", category: "Person" },
  { word: "NOAH", category: "Person" },
  { word: "OBADIAH", category: "Person" },
  { word: "PHILEMON", category: "Person" },
  { word: "REBEKAH", category: "Person" },
  { word: "REHOBOAM", category: "Person" },
  { word: "RUTH", category: "Person" },
  { word: "SAMSON", category: "Person" },
  { word: "SAMUEL", category: "Person" },
  { word: "SANBALLAT", category: "Person" },
  { word: "SARAH", category: "Person" },
  { word: "SHADRACH", category: "Person" },
  { word: "SILAS", category: "Person" },
  { word: "SOLOMON", category: "Person" },
  { word: "STEPHEN", category: "Person" },
  { word: "TIMOTHY", category: "Person" },
  { word: "ZACCHAEUS", category: "Person" },
  { word: "ZECHARIAH", category: "Person" },
  { word: "ZEPHANIAH", category: "Person" },
  { word: "ZERUBBABEL", category: "Person" },
  { word: "ANTIOCH", category: "Place" },
  { word: "ARMAGEDDON", category: "Place" },
  { word: "BABYLON", category: "Place" },
  { word: "BEERSHEBA", category: "Place" },
  { word: "BETHANY", category: "Place" },
  { word: "BETHLEHEM", category: "Place" },
  { word: "BETHSAIDA", category: "Place" },
  { word: "CAESAREA", category: "Place" },
  { word: "CALVARY", category: "Place" },
  { word: "CANA", category: "Place" },
  { word: "CAPERNAUM", category: "Place" },
  { word: "CARMEL", category: "Place" },
  { word: "CORINTH", category: "Place" },
  { word: "DAMASCUS", category: "Place" },
  { word: "DOTHAN", category: "Place" },
  { word: "EDEN", category: "Place" },
  { word: "EPHESUS", category: "Place" },
  { word: "GALATIA", category: "Place" },
  { word: "GALILEE", category: "Place" },
  { word: "GAZA", category: "Place" },
  { word: "GEHENNA", category: "Place" },
  { word: "GETHSEMANE", category: "Place" },
  { word: "GILGAL", category: "Place" },
  { word: "GOLGOTHA", category: "Place" },
  { word: "GOSHEN", category: "Place" },
  { word: "HEBRON", category: "Place" },
  { word: "JERICHO", category: "Place" },
  { word: "JERUSALEM", category: "Place" },
  { word: "JOPPA", category: "Place" },
  { word: "JORDAN", category: "Place" },
  { word: "LYSTRA", category: "Place" },
  { word: "MEGIDDO", category: "Place" },
  { word: "MESOPOTAMIA", category: "Place" },
  { word: "NAZARETH", category: "Place" },
  { word: "NINEVEH", category: "Place" },
  { word: "PATMOS", category: "Place" },
  { word: "PHILIPPI", category: "Place" },
  { word: "SAMARIA", category: "Place" },
  { word: "SARDIS", category: "Place" },
  { word: "SINAI", category: "Place" },
  { word: "SILOAM", category: "Place" },
  { word: "SMYRNA", category: "Place" },
  { word: "SODOM", category: "Place" },
  { word: "THESSALONICA", category: "Place" },
  { word: "THYATIRA", category: "Place" },
  { word: "TIBERIAS", category: "Place" },
  { word: "TYRE", category: "Place" },
  { word: "ZAREPHATH", category: "Place" },
  { word: "ZION", category: "Place" },
];

const MAX_WRONG = 6;
const KEYBOARD_ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["Z","X","C","V","B","N","M"],
];

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function HangmanSVG({ wrong }: { wrong: number }) {
  return (
    <svg viewBox="0 0 220 260" width="100%" height="100%">
      <line x1="20" y1="248" x2="200" y2="248" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" />
      <line x1="70" y1="248" x2="70" y2="20" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" />
      <line x1="70" y1="20" x2="160" y2="20" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" />
      <line x1="70" y1="55" x2="105" y2="20" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.4" />
      <line x1="160" y1="20" x2="160" y2="52" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
      {wrong >= 1 && (
        <circle cx="160" cy="72" r="22" fill="none" stroke="#1E3A8A" strokeWidth="4" style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrong >= 2 && (
        <line x1="160" y1="94" x2="160" y2="162" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrong >= 3 && (
        <line x1="160" y1="112" x2="126" y2="145" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrong >= 4 && (
        <line x1="160" y1="112" x2="194" y2="145" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrong >= 5 && (
        <line x1="160" y1="162" x2="126" y2="205" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrong >= 6 && (
        <line x1="160" y1="162" x2="194" y2="205" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrong >= 6 && (
        <>
          <line x1="151" y1="63" x2="157" y2="69" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="157" y1="63" x2="151" y2="69" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="163" y1="63" x2="169" y2="69" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="169" y1="63" x2="163" y2="69" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M151 81 Q160 75 169 81" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {wrong > 0 && wrong < 6 && (
        <>
          <circle cx="152" cy="67" r="2.5" fill="#1E3A8A" />
          <circle cx="168" cy="67" r="2.5" fill="#1E3A8A" />
          <path d="M151 77 Q160 84 169 77" fill="none" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function GamePage() {
  const router = useRouter();

  // Shuffled queue ref — persists across renders without causing re-renders
  const queueRef = useRef<typeof BIBLE_WORDS>(shuffleArray(BIBLE_WORDS));
  const indexRef = useRef<number>(0);

  const [wordObj, setWordObj] = useState<{ word: string; category: string }>(
    () => queueRef.current[0]
  );
  const [guessed, setGuessed] = useState<Set<string>>(new Set());
  const [gameState, setGameState] = useState<"playing" | "won" | "lost">("playing");

  const startNew = useCallback(() => {
    const lastWord = queueRef.current[indexRef.current].word;

    // Advance index
    indexRef.current += 1;

    // If we've exhausted the queue, reshuffle
    if (indexRef.current >= queueRef.current.length) {
      let reshuffled = shuffleArray(BIBLE_WORDS);
      // Ensure the first word of the new round isn't the same as the last word played
      if (reshuffled[0].word === lastWord) {
        [reshuffled[0], reshuffled[1]] = [reshuffled[1], reshuffled[0]];
      }
      queueRef.current = reshuffled;
      indexRef.current = 0;
    }

    setWordObj(queueRef.current[indexRef.current]);
    setGuessed(new Set());
    setGameState("playing");
  }, []);

  useEffect(() => {
    if (!wordObj) return;
    const wrong = [...guessed].filter(l => !wordObj.word.includes(l)).length;
    const allCorrect = wordObj.word.split("").every(l => guessed.has(l));
    if (allCorrect) setGameState("won");
    else if (wrong >= MAX_WRONG) setGameState("lost");
  }, [guessed, wordObj]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key) && gameState === "playing") {
        setGuessed(prev => new Set([...prev, key]));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameState]);

  const guess = (letter: string) => {
    if (gameState !== "playing" || guessed.has(letter)) return;
    setGuessed(prev => new Set([...prev, letter]));
  };

  const wrongGuesses = [...guessed].filter(l => !wordObj.word.includes(l));
  const wrongCount = wrongGuesses.length;
  const lives = MAX_WRONG - wrongCount;
  const hint = wordObj.category === "Person" ? "A Bible Character" : "A Bible Location";

  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      background: "linear-gradient(160deg, #EFF6FF 0%, #DBEAFE 50%, #EFF6FF 100%)",
      display: "grid",
      gridTemplateRows: "auto 1fr",
      fontFamily: "Tahoma, Geneva, sans-serif",
      fontWeight: "bold",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        * { font-weight: bold; }
        @keyframes popIn { from { opacity:0; transform:scale(0.4); } to { opacity:1; transform:scale(1); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        .key-btn { transition: all 0.12s ease; cursor: pointer; }
        .key-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(29,78,216,0.25) !important; }
        .key-btn:active:not(:disabled) { transform: translateY(0); }
        .back-btn { transition: all 0.2s ease; }
        .back-btn:hover { background: rgba(29,78,216,0.08) !important; }
        .play-again-btn { transition: all 0.2s ease; }
        .play-again-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(29,78,216,0.35) !important; }
        .home-modal-btn { transition: all 0.2s ease; }
        .home-modal-btn:hover { background: rgba(29,78,216,0.07) !important; }
      `}</style>

      {/* Dot grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(rgba(37,99,235,0.07) 1px, transparent 1px)",
        backgroundSize: "34px 34px",
      }} />

      {/* Background blobs */}
      <div style={{
        position: "absolute", width: 500, height: 500, borderRadius: "50%",
        background: "rgba(191,219,254,0.45)", top: "-15%", left: "-10%",
        filter: "blur(70px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", width: 400, height: 400, borderRadius: "50%",
        background: "rgba(147,197,253,0.3)", bottom: "-10%", right: "-8%",
        filter: "blur(70px)", pointerEvents: "none",
      }} />

      {/* ── TOP BAR ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 36px",
        borderBottom: "1px solid rgba(37,99,235,0.12)",
        background: "rgba(255,255,255,0.65)",
        backdropFilter: "blur(10px)",
        zIndex: 2,
        boxShadow: "0 1px 12px rgba(37,99,235,0.08)",
      }}>
        {/* Back button */}
        <button
          className="back-btn"
          onClick={() => router.push("/")}
          style={{
            background: "transparent",
            border: "1.5px solid rgba(37,99,235,0.25)",
            borderRadius: "10px",
            color: "#2563EB",
            fontSize: "15px",
            letterSpacing: "1px",
            padding: "10px 22px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          ← Home
        </button>

        {/* Center branding */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            background: "#00008d",
            borderRadius: "10px",
            padding: "7px 14px",
            lineHeight: 1,
          }}>
            <span style={{
              fontSize: "18px",
              fontWeight: "900",
              color: "#fff",
              fontFamily: "Arial Black, Arial, sans-serif",
              letterSpacing: "-0.5px",
            }}>Bible Games</span>
          </div>
          <div style={{ width: "1px", height: "24px", background: "rgba(37,99,235,0.2)" }} />
          <div style={{ fontSize: "22px", letterSpacing: "4px", color: "#3B82F6", textTransform: "uppercase" }}>
            Hangman
          </div>
        </div>

        {/* Lives */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
          <div style={{ display: "flex", gap: "10px" }}>
            {[...Array(MAX_WRONG)].map((_, i) => (
              <div key={i} style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                background: i < lives ? "#3B82F6" : "rgba(239,68,68,0.2)",
                border: `2px solid ${i < lives ? "#60A5FA" : "rgba(239,68,68,0.45)"}`,
                boxShadow: i < lives ? "0 0 8px rgba(59,130,246,0.6)" : "none",
                transition: "all 0.3s ease",
              }} />
            ))}
          </div>
          <div style={{ fontSize: "14px", color: "#3B82F6", letterSpacing: "2px" }}>
            {lives} {lives === 1 ? "LIFE" : "LIVES"} LEFT
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        height: "100%",
        overflow: "hidden",
        zIndex: 1,
      }}>

        {/* LEFT — Hangman */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 32px",
          borderRight: "1px solid rgba(37,99,235,0.1)",
          gap: "20px",
        }}>
          <div style={{
            width: "min(460px, 90%)",
            height: "min(460px, 72vh)",
            background: "rgba(255,255,255,0.75)",
            border: "1.5px solid rgba(37,99,235,0.15)",
            borderRadius: "24px",
            padding: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 32px rgba(37,99,235,0.1)",
          }}>
            <HangmanSVG wrong={wrongCount} />
          </div>

          {/* Wrong letters */}
          <div style={{ minHeight: "40px", textAlign: "center" }}>
            {wrongGuesses.length > 0 && (
              <div style={{
                fontSize: "16px",
                color: "#EF4444",
                letterSpacing: "4px",
                padding: "10px 24px",
                border: "1.5px solid rgba(239,68,68,0.25)",
                borderRadius: "30px",
                background: "rgba(239,68,68,0.06)",
              }}>
                ✕  {wrongGuesses.join("   ")}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Word + keyboard */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 28px",
          gap: "22px",
        }}>

          {/* Hint badge */}
          <div style={{
            fontSize: "14px",
            letterSpacing: "3px",
            color: "#1D4ED8",
            textTransform: "uppercase",
            padding: "10px 28px",
            border: "1.5px solid rgba(29,78,216,0.25)",
            borderRadius: "30px",
            background: "rgba(29,78,216,0.07)",
            fontStyle: "italic",
          }}>
            {hint}
          </div>

          {/* Word display */}
          <div style={{
            display: "flex",
            gap: "clamp(8px, 1.4vw, 16px)",
            flexWrap: "wrap",
            justifyContent: "center",
            maxWidth: "100%",
          }}>
            {wordObj.word.split("").map((letter, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{
                  width: "clamp(28px, 4vw, 52px)",
                  height: "clamp(36px, 5.5vh, 62px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "clamp(20px, 3vw, 36px)",
                  fontWeight: "bold",
                  color: gameState === "lost" && !guessed.has(letter) ? "#EF4444" : "#1E3A8A",
                  animation: guessed.has(letter) ? "popIn 0.3s ease-out" : "none",
                }}>
                  {guessed.has(letter) || gameState === "lost" ? letter : ""}
                </div>
                <div style={{
                  width: "clamp(28px, 4vw, 52px)",
                  height: "3px",
                  borderRadius: "2px",
                  background: guessed.has(letter)
                    ? "linear-gradient(90deg, transparent, #3B82F6, transparent)"
                    : "rgba(37,99,235,0.3)",
                  transition: "background 0.3s ease",
                }} />
              </div>
            ))}
          </div>

          {/* Letter count */}
          <div style={{ fontSize: "13px", color: "#60A5FA", letterSpacing: "3px" }}>
            {wordObj.word.length} LETTERS
          </div>

          {/* Keyboard */}
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(6px, 1vh, 10px)", alignItems: "center" }}>
            {KEYBOARD_ROWS.map((row, ri) => (
              <div key={ri} style={{ display: "flex", gap: "clamp(5px, 0.7vw, 9px)" }}>
                {row.map(letter => {
                  const isGuessed = guessed.has(letter);
                  const isCorrect = isGuessed && wordObj.word.includes(letter);
                  const isWrong = isGuessed && !wordObj.word.includes(letter);
                  return (
                    <button
                      key={letter}
                      className="key-btn"
                      onClick={() => guess(letter)}
                      disabled={isGuessed || gameState !== "playing"}
                      style={{
                        width: "clamp(36px, 5vw, 58px)",
                        height: "clamp(42px, 6vh, 62px)",
                        border: isCorrect
                          ? "2px solid #3B82F6"
                          : isWrong
                          ? "2px solid rgba(239,68,68,0.3)"
                          : "2px solid rgba(37,99,235,0.22)",
                        borderRadius: "10px",
                        background: isCorrect
                          ? "rgba(59,130,246,0.2)"
                          : isWrong
                          ? "rgba(239,68,68,0.07)"
                          : "rgba(255,255,255,0.8)",
                        color: isCorrect
                          ? "#1D4ED8"
                          : isWrong
                          ? "rgba(239,68,68,0.45)"
                          : "#1D4ED8",
                        fontSize: "clamp(14px, 1.5vw, 18px)",
                        fontWeight: "bold",
                        fontFamily: "inherit",
                        opacity: isWrong ? 0.45 : 1,
                        boxShadow: isCorrect
                          ? "0 0 10px rgba(59,130,246,0.3)"
                          : "0 2px 6px rgba(37,99,235,0.1)",
                      }}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div style={{ fontSize: "12px", color: "rgba(96,165,250,0.7)", letterSpacing: "2px" }}>
            OR TYPE ON YOUR KEYBOARD
          </div>
        </div>
      </div>

      {/* ── GAME OVER OVERLAY ── */}
      {(gameState === "won" || gameState === "lost") && (
        <div style={{
          position: "fixed", inset: 0,
          background: "rgba(219,234,254,0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 50,
          animation: "fadeIn 0.35s ease",
          backdropFilter: "blur(10px)",
        }}>
          <div style={{
            textAlign: "center",
            padding: "clamp(36px, 6vh, 60px) clamp(36px, 7vw, 72px)",
            border: `2px solid ${gameState === "won" ? "rgba(37,99,235,0.3)" : "rgba(239,68,68,0.3)"}`,
            borderRadius: "24px",
            background: "#FFFFFF",
            boxShadow: gameState === "won"
              ? "0 20px 70px rgba(29,78,216,0.18)"
              : "0 20px 70px rgba(239,68,68,0.15)",
            maxWidth: "460px",
            width: "90%",
            animation: "slideUp 0.4s ease",
          }}>
            <div style={{ fontSize: "64px", marginBottom: "14px" }}>
              {gameState === "won" ? "🎉" : "😞"}
            </div>
            <div style={{
              fontSize: "clamp(26px, 5vw, 36px)",
              color: gameState === "won" ? "#1D4ED8" : "#EF4444",
              marginBottom: "12px",
              letterSpacing: "5px",
            }}>
              {gameState === "won" ? "YOU WIN!" : "GAME OVER"}
            </div>
            <div style={{ fontSize: "14px", color: "#93C5FD", marginBottom: "10px", letterSpacing: "2px" }}>
              {gameState === "lost" ? "The word was:" : "You got it:"}
            </div>
            <div style={{
              fontSize: "clamp(24px, 4vw, 34px)",
              color: "#1E3A8A",
              letterSpacing: "6px",
              fontWeight: "bold",
              marginBottom: "8px",
            }}>
              {wordObj.word}
            </div>
            <div style={{
              fontSize: "14px", color: "#93C5FD",
              fontStyle: "italic", marginBottom: "36px",
              letterSpacing: "1px",
            }}>
              {hint}
            </div>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <button
                className="play-again-btn"
                onClick={startNew}
                style={{
                  padding: "15px 40px",
                  background: "linear-gradient(135deg, #1D4ED8, #3B82F6)",
                  border: "none",
                  borderRadius: "50px",
                  color: "#FFFFFF",
                  fontSize: "15px",
                  letterSpacing: "3px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textTransform: "uppercase",
                  boxShadow: "0 6px 22px rgba(29,78,216,0.35)",
                }}
              >
                Play Again
              </button>
              <button
                className="home-modal-btn"
                onClick={() => router.push("/")}
                style={{
                  padding: "15px 40px",
                  background: "transparent",
                  border: "2px solid rgba(37,99,235,0.3)",
                  borderRadius: "50px",
                  color: "#3B82F6",
                  fontSize: "15px",
                  letterSpacing: "3px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textTransform: "uppercase",
                }}
              >
                Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}