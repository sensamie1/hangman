"use client";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #EFF6FF 0%, #DBEAFE 50%, #EFF6FF 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Tahoma, Geneva, sans-serif",
      fontWeight: "bold",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }
        .start-btn {
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .start-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        .start-btn:hover::before { transform: translateX(100%); }
        .start-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(37,99,235,0.35) !important;
        }
        .start-btn:active { transform: translateY(0); }
        .stat-card:hover {
          background: rgba(255,255,255,0.9) !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(37,99,235,0.15) !important;
        }
      `}</style>

      {/* Background orbs */}
      <div style={{
        position: "absolute", width: 500, height: 500,
        borderRadius: "50%",
        background: "rgba(191,219,254,0.5)",
        top: "-15%", left: "-12%",
        filter: "blur(70px)",
        animation: "pulse-ring 7s ease infinite",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", width: 380, height: 380,
        borderRadius: "50%",
        background: "rgba(147,197,253,0.35)",
        bottom: "-10%", right: "-8%",
        filter: "blur(60px)",
        animation: "pulse-ring 9s ease infinite 2s",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", width: 220, height: 220,
        borderRadius: "50%",
        background: "rgba(96,165,250,0.2)",
        top: "35%", right: "10%",
        filter: "blur(50px)",
        animation: "pulse-ring 6s ease infinite 1s",
        pointerEvents: "none",
      }} />

      {/* Dot grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(rgba(37,99,235,0.08) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }} />

      {/* Card */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 1,
        animation: "fadeUp 0.7s ease both",
      }}>

        {/* Logo */}
        <div style={{
          marginBottom: "28px",
          animation: "float 4s ease-in-out infinite",
          filter: "drop-shadow(0 8px 24px rgba(37,99,235,0.2))",
        }}>
          <div style={{
            background: "#00008d",
            borderRadius: "16px",
            padding: "18px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 32px rgba(123, 0, 255, 0.33)",
          }}>
            <span style={{
              fontSize: "38px",
              fontWeight: "900",
              color: "#FFFFFF",
              letterSpacing: "-1px",
              fontFamily: "Arial Black, Arial, sans-serif",
              lineHeight: 1,
            }}>
              Bible Games
            </span>
          </div>
        </div>

        {/* Badge */}
        <div style={{
          fontSize: "20px",
          letterSpacing: "5px",
          color: "#2563EB",
          textTransform: "uppercase",
          marginBottom: "14px",
          border: "1px solid rgba(37,99,235,0.2)",
          padding: "5px 18px",
          borderRadius: "20px",
          background: "rgba(37,99,235,0.07)",
          animation: "fadeUp 0.7s ease 0.1s both",
        }}>
          Word Game
        </div>
        <h1 style={{
          fontSize: "clamp(40px, 7vw, 76px)",
          color: "#1E3A8A",
          margin: "0 0 20px 0",
          fontWeight: "normal",
          letterSpacing: "6px",
          textAlign: "center",
          textShadow: "0 2px 16px rgba(37,99,235,0.15)",
          animation: "fadeUp 0.7s ease 0.2s both",
        }}>
          HANGMAN
        </h1>

        {/* Divider */}
        <div style={{
          width: "140px", height: "2px",
          background: "linear-gradient(90deg, transparent, #3B82F6, transparent)",
          marginBottom: "24px",
          animation: "fadeUp 0.7s ease 0.25s both",
        }} />

        {/* Description */}
        <p style={{
          fontSize: "clamp(10px, 1.8vw, 40px)",
          color: "#3B82F6",
          textAlign: "center",
          maxWidth: "700px",
          lineHeight: "1.9",
          margin: "0 0 36px 0",
          fontStyle: "italic",
          letterSpacing: "0.3px",
          animation: "fadeUp 0.7s ease 0.3s both",
        }}>
          Test your knowledge of sacred scripture — guess hidden names of Bible characters and holy places.
        </p>

        {/* Stats */}
        <div style={{
          display: "flex",
          gap: "16px",
          marginBottom: "44px",
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeUp 0.7s ease 0.35s both",
        }}>
          {[
            { value: "100", label: "Words" },
            { value: "6", label: "Chances" },
            { value: "2", label: "Categories" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="stat-card"
              style={{
                textAlign: "center",
                padding: "16px 28px",
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(37,99,235,0.15)",
                borderRadius: "14px",
                minWidth: "90px",
                transition: "all 0.2s ease",
                boxShadow: "0 2px 12px rgba(37,99,235,0.08)",
              }}
            >
              <div style={{
                fontSize: "30px",
                color: "#1D4ED8",
                fontWeight: "bold",
                letterSpacing: "1px",
              }}>
                {value}
              </div>
              <div style={{
                fontSize: "20px",
                color: "#60A5FA",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginTop: "4px",
              }}>
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Start button */}
        <button
          className="start-btn"
          onClick={() => router.push("/game")}
          style={{
            padding: "18px 68px",
            background: "linear-gradient(135deg, #1D4ED8, #3B82F6)",
            border: "none",
            borderRadius: "50px",
            color: "#FFFFFF",
            fontSize: "20px",
            letterSpacing: "4px",
            cursor: "pointer",
            fontFamily: "Tahoma, Geneva, sans-serif",
            textTransform: "uppercase",
            boxShadow: "0 6px 28px rgba(29,78,216,0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
            animation: "fadeUp 0.7s ease 0.4s both",
          }}
        >
          Start Game
        </button>

        {/* How to play */}
        <div style={{
          marginTop: "44px",
          display: "flex",
          gap: "28px",
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeUp 0.7s ease 0.45s both",
        }}>
          {[
            { icon: "⌨️", text: "Typor click letters" },
            { icon: "🎯", text: "6 wrong guesses allowed" },
            { icon: "📖", text: "Characters & places" },
          ].map(({ icon, text }) => (
            <div key={text} style={{
              display: "flex", alignItems: "center", gap: "8px",
              fontSize: "25px", color: "#60A5FA", letterSpacing: "0.5px",
            }}>
              <span style={{ fontSize: "30px" }}>{icon}</span>
              {text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}