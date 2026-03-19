"use client"
import { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "@/context/ThemeContext"
import HangmanDrawing from "@/components/HangmanDrawing"
import HangmanWord from "@/components/HangmanWord"
import Keyboard from "@/components/Keyboard"
import ScoreBoard from "@/components/ScoreBoard"
import ThemeToggle from "@/components/ThemeToggle"

const BIBLE_WORDS = [
  { word: "AARON",          category: "Person" },
  { word: "ABEDNEGO",       category: "Person" },
  { word: "ABEL",           category: "Person" },
  { word: "ABIGAIL",        category: "Person" },
  { word: "ABIMELECH",      category: "Person" },
  { word: "ABNER",          category: "Person" },
  { word: "ABRAHAM",        category: "Person" },
  { word: "ABSALOM",        category: "Person" },
  { word: "ACHAN",          category: "Person" },
  { word: "AGRIPPA",        category: "Person" },
  { word: "AHAB",           category: "Person" },
  { word: "AHASUERUS",      category: "Person" },
  { word: "AMAZIAH",        category: "Person" },
  { word: "ANANIAS",        category: "Person" },
  { word: "ANDREW",         category: "Person" },
  { word: "BALAAM",         category: "Person" },
  { word: "BALAK",          category: "Person" },
  { word: "BARNABAS",       category: "Person" },
  { word: "BARTHOLOMEW",    category: "Person" },
  { word: "BARUCH",         category: "Person" },
  { word: "BATHSHEBA",      category: "Person" },
  { word: "BELSHAZZAR",     category: "Person" },
  { word: "BENJAMIN",       category: "Person" },
  { word: "BOAZ",           category: "Person" },
  { word: "CAIAPHAS",       category: "Person" },
  { word: "CALEB",          category: "Person" },
  { word: "CORNELIUS",      category: "Person" },
  { word: "DANIEL",         category: "Person" },
  { word: "DAVID",          category: "Person" },
  { word: "DEBORAH",        category: "Person" },
  { word: "DELILAH",        category: "Person" },
  { word: "DEMAS",          category: "Person" },
  { word: "DORCAS",         category: "Person" },
  { word: "ELIJAH",         category: "Person" },
  { word: "ELISHA",         category: "Person" },
  { word: "ESTHER",         category: "Person" },
  { word: "EZEKIEL",        category: "Person" },
  { word: "EZRA",           category: "Person" },
  { word: "FELIX",          category: "Person" },
  { word: "FESTUS",         category: "Person" },
  { word: "GIDEON",         category: "Person" },
  { word: "GOLIATH",        category: "Person" },
  { word: "HABAKKUK",       category: "Person" },
  { word: "HAGAR",          category: "Person" },
  { word: "HAMAN",          category: "Person" },
  { word: "HANNAH",         category: "Person" },
  { word: "HEZEKIAH",       category: "Person" },
  { word: "HOSEA",          category: "Person" },
  { word: "ISAAC",          category: "Person" },
  { word: "ISHMAEL",        category: "Person" },
  { word: "JACOB",          category: "Person" },
  { word: "JEPHTHAH",       category: "Person" },
  { word: "JEREMIAH",       category: "Person" },
  { word: "JEROBOAM",       category: "Person" },
  { word: "JEZEBEL",        category: "Person" },
  { word: "JOAB",           category: "Person" },
  { word: "JONAH",          category: "Person" },
  { word: "JONATHAN",       category: "Person" },
  { word: "JOSEPH",         category: "Person" },
  { word: "JOSHUA",         category: "Person" },
  { word: "JOSIAH",         category: "Person" },
  { word: "LAZARUS",        category: "Person" },
  { word: "MALACHI",        category: "Person" },
  { word: "MARTHA",         category: "Person" },
  { word: "MELCHIZEDEK",    category: "Person" },
  { word: "MESHACH",        category: "Person" },
  { word: "METHUSELAH",     category: "Person" },
  { word: "MIRIAM",         category: "Person" },
  { word: "MORDECAI",       category: "Person" },
  { word: "MOSES",          category: "Person" },
  { word: "NAOMI",          category: "Person" },
  { word: "NEBUCHADNEZZAR", category: "Person" },
  { word: "NEHEMIAH",       category: "Person" },
  { word: "NICODEMUS",      category: "Person" },
  { word: "NOAH",           category: "Person" },
  { word: "OBADIAH",        category: "Person" },
  { word: "PHILEMON",       category: "Person" },
  { word: "REBEKAH",        category: "Person" },
  { word: "REHOBOAM",       category: "Person" },
  { word: "RUTH",           category: "Person" },
  { word: "SAMSON",         category: "Person" },
  { word: "SAMUEL",         category: "Person" },
  { word: "SANBALLAT",      category: "Person" },
  { word: "SARAH",          category: "Person" },
  { word: "SHADRACH",       category: "Person" },
  { word: "SILAS",          category: "Person" },
  { word: "SOLOMON",        category: "Person" },
  { word: "STEPHEN",        category: "Person" },
  { word: "TIMOTHY",        category: "Person" },
  { word: "ZACCHAEUS",      category: "Person" },
  { word: "ZECHARIAH",      category: "Person" },
  { word: "ZEPHANIAH",      category: "Person" },
  { word: "ZERUBBABEL",     category: "Person" },
  { word: "ANTIOCH",        category: "Place" },
  { word: "ARMAGEDDON",     category: "Place" },
  { word: "BABYLON",        category: "Place" },
  { word: "BEERSHEBA",      category: "Place" },
  { word: "BETHANY",        category: "Place" },
  { word: "BETHLEHEM",      category: "Place" },
  { word: "BETHSAIDA",      category: "Place" },
  { word: "CAESAREA",       category: "Place" },
  { word: "CALVARY",        category: "Place" },
  { word: "CANA",           category: "Place" },
  { word: "CAPERNAUM",      category: "Place" },
  { word: "CARMEL",         category: "Place" },
  { word: "CORINTH",        category: "Place" },
  { word: "DAMASCUS",       category: "Place" },
  { word: "DOTHAN",         category: "Place" },
  { word: "EDEN",           category: "Place" },
  { word: "EPHESUS",        category: "Place" },
  { word: "GALATIA",        category: "Place" },
  { word: "GALILEE",        category: "Place" },
  { word: "GAZA",           category: "Place" },
  { word: "GEHENNA",        category: "Place" },
  { word: "GETHSEMANE",     category: "Place" },
  { word: "GILGAL",         category: "Place" },
  { word: "GOLGOTHA",       category: "Place" },
  { word: "GOSHEN",         category: "Place" },
  { word: "HEBRON",         category: "Place" },
  { word: "JERICHO",        category: "Place" },
  { word: "JERUSALEM",      category: "Place" },
  { word: "JOPPA",          category: "Place" },
  { word: "JORDAN",         category: "Place" },
  { word: "LYSTRA",         category: "Place" },
  { word: "MEGIDDO",        category: "Place" },
  { word: "MESOPOTAMIA",    category: "Place" },
  { word: "NAZARETH",       category: "Place" },
  { word: "NINEVEH",        category: "Place" },
  { word: "PATMOS",         category: "Place" },
  { word: "PHILIPPI",       category: "Place" },
  { word: "SAMARIA",        category: "Place" },
  { word: "SARDIS",         category: "Place" },
  { word: "SINAI",          category: "Place" },
  { word: "SILOAM",         category: "Place" },
  { word: "SMYRNA",         category: "Place" },
  { word: "SODOM",          category: "Place" },
  { word: "THESSALONICA",   category: "Place" },
  { word: "THYATIRA",       category: "Place" },
  { word: "TIBERIAS",       category: "Place" },
  { word: "TYRE",           category: "Place" },
  { word: "ZAREPHATH",      category: "Place" },
  { word: "ZION",           category: "Place" },
]

const MAX_WRONG = 6

function shuffleArray<T>(arr: T[]): T[] {
  const s = [...arr]
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]]
  }
  return s
}

export default function GamePage() {
  const router   = useRouter()
  const { dark } = useTheme()

  const queueRef = useRef<typeof BIBLE_WORDS>(shuffleArray(BIBLE_WORDS))
  const indexRef = useRef<number>(0)

  const [wordObj, setWordObj]     = useState<{ word: string; category: string }>(() => queueRef.current[0])
  const [guessed, setGuessed]     = useState<string[]>([])
  const [gameState, setGameState] = useState<"playing" | "won" | "lost">("playing")
  const [wins, setWins]           = useState(0)
  const [losses, setLosses]       = useState(0)

  // ── theme tokens ──────────────────────────────────────────────
  const t = {
    pageBg:       dark ? "linear-gradient(160deg,#0C1A3A 0%,#0D2257 50%,#0A1840 100%)"
                       : "linear-gradient(160deg,#EFF6FF 0%,#DBEAFE 50%,#EFF6FF 100%)",
    topBarBg:     dark ? "rgba(10,24,64,0.85)"     : "rgba(255,255,255,0.75)",
    topBarBorder: dark ? "rgba(255,255,255,0.08)"  : "rgba(37,99,235,0.12)",
    cardBg:       dark ? "rgba(255,255,255,0.05)"  : "rgba(255,255,255,0.75)",
    cardBorder:   dark ? "rgba(147,197,253,0.12)"  : "rgba(37,99,235,0.15)",
    textBlue:     dark ? "#93C5FD"                 : "#3B82F6",
    textMuted:    dark ? "rgba(147,197,253,0.55)"  : "rgba(96,165,250,0.6)",
    hintBg:       dark ? "rgba(147,197,253,0.08)"  : "rgba(29,78,216,0.06)",
    hintBorder:   dark ? "rgba(147,197,253,0.2)"   : "rgba(29,78,216,0.2)",
    hintText:     dark ? "#93C5FD"                 : "#1D4ED8",
    wrongBg:      dark ? "rgba(239,68,68,0.1)"     : "rgba(239,68,68,0.06)",
    wrongBorder:  dark ? "rgba(239,68,68,0.3)"     : "rgba(239,68,68,0.25)",
    blobA:        dark ? "rgba(29,78,216,0.18)"    : "rgba(191,219,254,0.4)",
    blobB:        dark ? "rgba(59,130,246,0.1)"    : "rgba(147,197,253,0.3)",
    overlayBg:    dark ? "rgba(6,14,40,0.9)"       : "rgba(219,234,254,0.82)",
    modalBg:      dark ? "#0F1F4A"                 : "#FFFFFF",
    modalWord:    dark ? "#E0F2FE"                 : "#1E3A8A",
    modalMuted:   dark ? "#60A5FA"                 : "#93C5FD",
    modalBorder:  (won: boolean) => won
                    ? dark ? "rgba(96,165,250,0.4)"   : "rgba(37,99,235,0.3)"
                    : dark ? "rgba(239,68,68,0.4)"    : "rgba(239,68,68,0.3)",
    dotGrid:      dark ? "rgba(147,197,253,0.06)"  : "rgba(37,99,235,0.07)",
    liveDot:      (active: boolean) => active
                    ? { bg: "#3B82F6", border: "#60A5FA" }
                    : { bg: dark ? "rgba(239,68,68,0.15)" : "rgba(239,68,68,0.2)",
                        border: "rgba(239,68,68,0.45)" },
  }

  const startNew = useCallback(() => {
    const lastWord = queueRef.current[indexRef.current].word
    indexRef.current += 1
    if (indexRef.current >= queueRef.current.length) {
      let r = shuffleArray(BIBLE_WORDS)
      if (r[0].word === lastWord) [r[0], r[1]] = [r[1], r[0]]
      queueRef.current = r
      indexRef.current = 0
    }
    setWordObj(queueRef.current[indexRef.current])
    setGuessed([])
    setGameState("playing")
  }, [])

  const addLetter = useCallback((letter: string) => {
    if (gameState !== "playing" || guessed.includes(letter)) return
    setGuessed(prev => [...prev, letter])
  }, [gameState, guessed])

  useEffect(() => {
    const wrongCount  = guessed.filter(l => !wordObj.word.includes(l)).length
    const allCorrect  = wordObj.word.split("").every(l => guessed.includes(l))
    if (allCorrect)             { setGameState("won");  setWins(w  => w  + 1) }
    else if (wrongCount >= MAX_WRONG) { setGameState("lost"); setLosses(l => l + 1) }
  }, [guessed, wordObj])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase()
      if (/^[A-Z]$/.test(key)) addLetter(key)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [addLetter])

  const wrongGuesses = guessed.filter(l => !wordObj.word.includes(l))
  const wrongCount   = wrongGuesses.length
  const lives        = MAX_WRONG - wrongCount
  const hint         = wordObj.category === "Person" ? "A Bible Character" : "A Bible Location"
  const isOver       = gameState !== "playing"
  const isWon        = gameState === "won"

  return (
    <div style={{
      minHeight:   "100vh",
      width:       "100%",
      background:  t.pageBg,
      fontFamily:  "Tahoma, Geneva, sans-serif",
      fontWeight:  "bold",
      overflowX:   "hidden",
      overflowY:   "auto",
      position:    "relative",
      transition:  "background 0.4s ease",
    }}>
      <style>{`
        * { font-weight: bold; box-sizing: border-box; }
        @keyframes popIn   { from { opacity:0; transform:scale(0.4);       } to { opacity:1; transform:scale(1);       } }
        @keyframes fadeIn  { from { opacity:0;                             } to { opacity:1;                           } }
        @keyframes slideUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        .back-btn:hover  { opacity: 0.8; }
        .play-btn:hover  { transform: translateY(-2px) !important; filter: brightness(1.1); }
        .home-btn:hover  { opacity: 0.75; }
        .key-btn:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.15); }
      `}</style>

      {/* Dot grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `radial-gradient(${t.dotGrid} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
        transition: "background-image 0.4s ease",
      }} />

      {/* Blobs */}
      <div style={{ position:"fixed", width:400, height:400, borderRadius:"50%", background:t.blobA, top:"-10%",  left:"-8%", filter:"blur(70px)", pointerEvents:"none", zIndex:0, transition:"background 0.4s ease" }} />
      <div style={{ position:"fixed", width:350, height:350, borderRadius:"50%", background:t.blobB, bottom:"-8%", right:"-6%", filter:"blur(70px)", pointerEvents:"none", zIndex:0, transition:"background 0.4s ease" }} />

      {/* ── TOP BAR ── */}
      <div style={{
        position:       "sticky", top: 0, zIndex: 10,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        padding:        "12px clamp(12px,4vw,36px)",
        borderBottom:   `1px solid ${t.topBarBorder}`,
        background:     t.topBarBg,
        backdropFilter: "blur(12px)",
        boxShadow:      "0 1px 12px rgba(0,0,0,0.08)",
        flexWrap:       "wrap",
        gap:            "8px",
        transition:     "background 0.4s ease, border-color 0.4s ease",
      }}>
        <button
          className="back-btn"
          onClick={() => router.push("/")}
          style={{
            background:   "transparent",
            border:       `1.5px solid ${dark ? "rgba(147,197,253,0.3)" : "rgba(37,99,235,0.25)"}`,
            borderRadius: "10px",
            color:        t.textBlue,
            fontSize:     "clamp(12px,2vw,15px)",
            padding:      "8px clamp(12px,2vw,20px)",
            cursor:       "pointer",
            fontFamily:   "inherit",
            transition:   "all 0.2s ease",
            whiteSpace:   "nowrap",
          }}
        >
          ← Home
        </button>

        {/* Branding */}
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <div style={{ background:"#00008d", borderRadius:"8px", padding:"5px 12px" }}>
            <span style={{ fontSize:"clamp(13px,2.5vw,18px)", color:"#fff", fontFamily:"Arial Black,Arial,sans-serif", letterSpacing:"-0.5px" }}>
              Bible Games
            </span>
          </div>
          <div style={{ width:"1px", height:"20px", background: dark ? "rgba(255,255,255,0.15)" : "rgba(37,99,235,0.2)" }} />
          <div style={{ fontSize:"clamp(14px,2.5vw,22px)", letterSpacing:"3px", color:t.textBlue, textTransform:"uppercase" }}>
            Hangman
          </div>
        </div>

        <ThemeToggle />
      </div>

      {/* ── LIVES + SCOREBOARD ROW ── */}
      <div style={{
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        padding:        "10px clamp(12px,4vw,36px)",
        flexWrap:       "wrap",
        gap:            "10px",
        position:       "relative",
        zIndex:         1,
      }}>
        {/* Lives */}
        <div style={{ display:"flex", flexDirection:"column", gap:"5px" }}>
          <div style={{ display:"flex", gap:"7px" }}>
            {[...Array(MAX_WRONG)].map((_, i) => {
              const d = t.liveDot(i < lives)
              return (
                <div key={i} style={{
                  width:       "clamp(13px,2.8vw,20px)",
                  height:      "clamp(13px,2.8vw,20px)",
                  borderRadius:"50%",
                  background:  d.bg,
                  border:      `2px solid ${d.border}`,
                  boxShadow:   i < lives ? "0 0 7px rgba(59,130,246,0.6)" : "none",
                  transition:  "all 0.3s ease",
                }} />
              )
            })}
          </div>
          <div style={{ fontSize:"clamp(10px,1.8vw,13px)", color:t.textBlue, letterSpacing:"2px" }}>
            {lives} {lives === 1 ? "LIFE" : "LIVES"} LEFT
          </div>
        </div>

        <ScoreBoard wins={wins} losses={losses} />
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        gap:            "clamp(10px,2vh,20px)",
        padding:        "0 clamp(12px,4vw,32px) clamp(20px,4vh,40px)",
        position:       "relative",
        zIndex:         1,
      }}>
        {/* Hint */}
        <div style={{
          fontSize:     "clamp(10px,1.8vw,13px)",
          letterSpacing:"3px",
          color:         t.hintText,
          textTransform:"uppercase",
          padding:      "7px 22px",
          border:       `1.5px solid ${t.hintBorder}`,
          borderRadius: "30px",
          background:    t.hintBg,
          fontStyle:    "italic",
          textAlign:    "center",
          transition:   "all 0.4s ease",
        }}>
          {hint}
        </div>

        {/* Desktop side-by-side / Mobile stacked */}
        <div style={{
          display:        "flex",
          flexDirection:  "row",
          flexWrap:       "wrap",
          justifyContent: "center",
          alignItems:     "center",
          gap:            "clamp(16px,3vw,40px)",
          width:          "100%",
          maxWidth:       "1000px",
        }}>
          {/* Hangman drawing */}
          <div style={{
            background:   t.cardBg,
            border:       `1.5px solid ${t.cardBorder}`,
            borderRadius: "20px",
            padding:      "16px",
            display:      "flex",
            alignItems:   "center",
            justifyContent:"center",
            boxShadow:    dark ? "0 6px 28px rgba(0,0,0,0.4)" : "0 6px 28px rgba(37,99,235,0.1)",
            width:        "clamp(190px,38vw,320px)",
            height:       "clamp(190px,38vw,320px)",
            flexShrink:   0,
            transition:   "background 0.4s ease, border-color 0.4s ease",
          }}>
            <HangmanDrawing wrongGuesses={wrongCount} />
          </div>

          {/* Word + keyboard */}
          <div style={{
            display:       "flex",
            flexDirection: "column",
            alignItems:    "center",
            gap:           "clamp(10px,1.8vh,18px)",
            flex:           1,
            minWidth:      "280px",
          }}>
            <HangmanWord
              word={wordObj.word}
              guessedLetters={guessed}
              reveal={gameState === "lost"}
            />

            <div style={{ fontSize:"clamp(10px,1.6vw,12px)", color:t.textBlue, letterSpacing:"3px" }}>
              {wordObj.word.length} LETTERS
            </div>

            {/* Wrong letters */}
            <div style={{ minHeight:"34px", textAlign:"center" }}>
              {wrongGuesses.length > 0 && (
                <div style={{
                  fontSize:     "clamp(11px,1.8vw,15px)",
                  color:        "#EF4444",
                  letterSpacing:"3px",
                  padding:      "7px 18px",
                  border:       `1.5px solid ${t.wrongBorder}`,
                  borderRadius: "30px",
                  background:    t.wrongBg,
                  transition:   "all 0.4s ease",
                }}>
                  ✕  {wrongGuesses.join("   ")}
                </div>
              )}
            </div>

            <Keyboard
              guessedLetters={guessed}
              addLetter={addLetter}
              disabled={isOver}
              word={wordObj.word}
            />

            <div style={{ fontSize:"clamp(9px,1.4vw,11px)", color:t.textMuted, letterSpacing:"1.5px" }}>
              OR TYPE ON YOUR KEYBOARD
            </div>
          </div>
        </div>
      </div>

      {/* ── GAME OVER OVERLAY ── */}
      {isOver && (
        <div style={{
          position:       "fixed", inset: 0,
          background:      t.overlayBg,
          display:        "flex",
          alignItems:     "center",
          justifyContent: "center",
          zIndex:          50,
          animation:      "fadeIn 0.3s ease",
          backdropFilter: "blur(10px)",
          padding:        "20px",
          transition:     "background 0.4s ease",
        }}>
          <div style={{
            textAlign:    "center",
            padding:      "28px 36px",
            border:       `2px solid ${t.modalBorder(isWon)}`,
            borderRadius: "20px",
            background:    t.modalBg,
            boxShadow:    isWon
              ? dark ? "0 16px 50px rgba(29,78,216,0.35)" : "0 16px 50px rgba(29,78,216,0.15)"
              : dark ? "0 16px 50px rgba(239,68,68,0.25)" : "0 16px 50px rgba(239,68,68,0.12)",
            maxWidth:     "360px",
            width:        "100%",
            animation:    "slideUp 0.4s ease",
            transition:   "background 0.4s ease",
          }}>
            <div style={{
              fontSize:     "clamp(18px,4vw,26px)",
              color:         isWon ? (dark ? "#60A5FA" : "#1D4ED8") : "#EF4444",
              marginBottom: "8px",
              letterSpacing:"4px",
            }}>
              {isWon ? "YOU WIN!" : "GAME OVER"}
            </div>

            <div style={{ fontSize:"clamp(11px,2vw,13px)", color:t.modalMuted, marginBottom:"6px", letterSpacing:"1px" }}>
              {gameState === "lost" ? "The word was:" : "You got it:"}
            </div>

            <div style={{
              fontSize:     "clamp(18px,4vw,28px)",
              color:         t.modalWord,
              letterSpacing:"5px",
              marginBottom: "4px",
            }}>
              {wordObj.word}
            </div>

            <div style={{
              fontSize:     "clamp(10px,1.8vw,12px)",
              color:         t.modalMuted,
              fontStyle:    "italic",
              marginBottom: "20px",
            }}>
              {hint}
            </div>

            <div style={{ display:"flex", gap:"10px", justifyContent:"center", flexWrap:"wrap" }}>
              <button
                className="play-btn"
                onClick={startNew}
                style={{
                  padding:      "10px 28px",
                  background:   "linear-gradient(135deg,#1D4ED8,#3B82F6)",
                  border:       "none",
                  borderRadius: "50px",
                  color:        "#fff",
                  fontSize:     "clamp(11px,2vw,14px)",
                  letterSpacing:"2px",
                  cursor:       "pointer",
                  fontFamily:   "inherit",
                  textTransform:"uppercase",
                  boxShadow:    "0 4px 16px rgba(29,78,216,0.35)",
                  transition:   "all 0.2s ease",
                }}
              >
                Play Again
              </button>
              <button
                className="home-btn"
                onClick={() => router.push("/")}
                style={{
                  padding:      "10px 28px",
                  background:   "transparent",
                  border:       `2px solid ${dark ? "rgba(147,197,253,0.3)" : "rgba(37,99,235,0.3)"}`,
                  borderRadius: "50px",
                  color:         t.textBlue,
                  fontSize:     "clamp(11px,2vw,14px)",
                  letterSpacing:"2px",
                  cursor:       "pointer",
                  fontFamily:   "inherit",
                  textTransform:"uppercase",
                  transition:   "all 0.2s ease",
                }}
              >
                Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}