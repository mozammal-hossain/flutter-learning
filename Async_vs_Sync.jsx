import { useState } from "react";

const story = [
  {
    emoji: "🏪",
    title: "সিঙ্ক্রোনাস — চায়ের দোকানের গল্প",
    code: `void main() {
  print("চা বানাচ্ছি...");
  makeTea(); // শেষ না হওয়া পর্যন্ত অপেক্ষা
  print("চা খাচ্ছি!");
}`,
    body: `কল্পনা করো, রাফি একটা ছোট্ট চায়ের দোকানে গেছে। সে কাউন্টারে দাঁড়িয়ে বলল,\n"ভাই, এক কাপ চা দেন।"\n\nদোকানদার চা বানাতে শুরু করল। রাফি সেখানেই দাঁড়িয়ে রইল — নড়ল না, কথা বলল না, শুধু অপেক্ষা করল। চা হাতে না পাওয়া পর্যন্ত কিছুই করতে পারল না।\n\n👉 এটাই Synchronous! একটা কাজ শেষ না হলে পরের কাজ শুরু হয় না। সব কাজ লাইন ধরে একে একে চলে।`,
  },
  {
    emoji: "📱",
    title: "অ্যাসিঙ্ক্রোনাস — অনলাইন অর্ডারের গল্প",
    code: `Future<void> main() async {
  print("অর্ডার দিলাম!");
  await orderFood(); // অপেক্ষা, কিন্তু কাজ চলছে
  print("খাবার এসে গেছে!");
}`,
    body: `এবার রাফি ঘরে বসে ফোনে foodpanda-তে বিরিয়ানি অর্ডার দিল। অর্ডার দিয়েই সে ফোন রেখে দিল, ল্যাপটপে কাজ শুরু করল, বন্ধুকে ফোন দিল — মানে জীবন চলতে থাকল!\n\nআধা ঘণ্টা পর "ডোরবেল" বাজল — বিরিয়ানি এসে গেছে!\n\n👉 এটাই Asynchronous! কাজ শুরু করে দাও, ফলাফলের জন্য থেমে থেকো না। কাজ হয়ে গেলে নোটিফিকেশন আসবে (callback/await)।`,
  },
  {
    emoji: "🔮",
    title: "Future — প্রতিশ্রুতির গল্প",
    code: `Future<String> fetchName() async {
  await Future.delayed(Duration(seconds: 2));
  return "রাফি";
}

void main() async {
  String name = await fetchName();
  print("নাম: $name");
}`,
    body: `Future হলো একটা প্রতিশ্রুতি। রাফির মা বললেন, "কাল তোকে একটা সারপ্রাইজ দেব।"\n\nএই মুহূর্তে সারপ্রাইজটা হাতে নেই, কিন্তু প্রতিশ্রুতি আছে — ভবিষ্যতে পাবে!\n\nDart-এ Future মানে হলো — এখন না, কিন্তু কিছুক্ষণ পরে একটা ভ্যালু আসবে।\nasync দিয়ে ফাংশন বানাও, await দিয়ে প্রতিশ্রুতির জন্য অপেক্ষা করো।`,
  },
];

const questions = [
  {
    q: "রাফি চায়ের দোকানে দাঁড়িয়ে চা হওয়ার জন্য অপেক্ষা করছে — এটা কোন ধরনের execution?",
    options: ["Asynchronous", "Synchronous", "Future-based", "Stream-based"],
    answer: 1,
    explain: "Synchronous মানে একটা কাজ শেষ না হওয়া পর্যন্ত পরেরটা শুরু হয় না — ঠিক দাঁড়িয়ে অপেক্ষার মতো।",
  },
  {
    q: "Dart-এ async ফাংশন কী return করে?",
    options: ["void শুধু", "String বা int", "Future<T>", "Stream<T> সবসময়"],
    answer: 2,
    explain: "async ফাংশন সবসময় Future<T> return করে। T হলো actual ভ্যালুর type।",
  },
  {
    q: "await keyword ছাড়া কি async ফাংশন লেখা যায়?",
    options: [
      "না, await বাধ্যতামূলক",
      "হ্যাঁ, await ছাড়াও async ফাংশন লেখা যায়",
      "শুধু void ফাংশনে যায়",
      "Compile error হবে",
    ],
    answer: 1,
    explain: "async ফাংশনে await optional। await না লিখলে Future তাৎক্ষণিক resolve হওয়ার চেষ্টা করে।",
  },
  {
    q: "নিচের কোডে কী প্রথমে print হবে?\n\nprint('A');\nawait Future.delayed(Duration(seconds:1));\nprint('B');",
    options: ["B তারপর A", "A তারপর B", "দুটো একসাথে", "Error"],
    answer: 1,
    explain: "A আগে print হবে। await মানে B print হওয়ার আগে 1 সেকেন্ড অপেক্ষা করবে।",
  },
  {
    q: "Synchronous vs Asynchronous — কখন async ব্যবহার করা উচিত?",
    options: [
      "শুধু গেম বানাতে",
      "যখন কাজে সময় লাগে (API call, file read, database)",
      "শুধু for loop-এ",
      "কখনোই না, sync ভালো",
    ],
    answer: 1,
    explain: "Network request, file I/O, database query — এসব সময়সাপেক্ষ কাজে async ব্যবহার করলে app responsive থাকে।",
  },
];

export default function App() {
  const [tab, setTab] = useState("story");
  const [storyIdx, setStoryIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState({});

  const score = submitted
    ? questions.filter((q, i) => selected[i] === q.answer).length
    : 0;

  const handleSelect = (qi, oi) => {
    if (submitted) return;
    setSelected((s) => ({ ...s, [qi]: oi }));
  };

  const allAnswered = questions.every((_, i) => selected[i] !== undefined);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      fontFamily: "'Segoe UI', 'SolaimanLipi', sans-serif",
      color: "#e8e0ff",
      padding: "24px 16px",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 42, marginBottom: 8 }}>⚡</div>
        <h1 style={{
          fontSize: 26,
          fontWeight: 800,
          background: "linear-gradient(90deg, #a78bfa, #60a5fa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          margin: 0,
        }}>Dart: Async vs Sync</h1>
        <p style={{ color: "#94a3b8", marginTop: 6, fontSize: 14 }}>বাংলা গল্পে শেখো • Quiz দিয়ে যাচাই করো</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 28 }}>
        {["story", "quiz"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "10px 28px",
              borderRadius: 50,
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 15,
              background: tab === t
                ? "linear-gradient(135deg, #7c3aed, #2563eb)"
                : "rgba(255,255,255,0.07)",
              color: tab === t ? "#fff" : "#94a3b8",
              transition: "all 0.2s",
              boxShadow: tab === t ? "0 4px 20px rgba(124,58,237,0.5)" : "none",
            }}
          >
            {t === "story" ? "📖 গল্প" : "🧠 Quiz"}
          </button>
        ))}
      </div>

      {/* STORY TAB */}
      {tab === "story" && (
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          {/* Story nav */}
          <div style={{ display: "flex", gap: 8, marginBottom: 20, justifyContent: "center" }}>
            {story.map((s, i) => (
              <button
                key={i}
                onClick={() => setStoryIdx(i)}
                style={{
                  padding: "6px 16px",
                  borderRadius: 50,
                  border: "2px solid",
                  borderColor: storyIdx === i ? "#7c3aed" : "rgba(255,255,255,0.1)",
                  background: storyIdx === i ? "rgba(124,58,237,0.25)" : "transparent",
                  color: storyIdx === i ? "#a78bfa" : "#64748b",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                  transition: "all 0.2s",
                }}
              >
                {s.emoji} {i + 1}
              </button>
            ))}
          </div>

          {/* Story card */}
          {(() => {
            const s = story[storyIdx];
            return (
              <div style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 20,
                border: "1px solid rgba(167,139,250,0.2)",
                overflow: "hidden",
                boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
              }}>
                <div style={{
                  background: "linear-gradient(135deg, rgba(124,58,237,0.4), rgba(37,99,235,0.3))",
                  padding: "20px 24px",
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                }}>
                  <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{s.emoji} {s.title}</h2>
                </div>

                <div style={{ padding: 24 }}>
                  {/* Story text */}
                  <p style={{
                    lineHeight: 1.9,
                    fontSize: 16,
                    color: "#cbd5e1",
                    whiteSpace: "pre-line",
                    marginBottom: 24,
                    borderLeft: "3px solid #7c3aed",
                    paddingLeft: 16,
                  }}>
                    {s.body}
                  </p>

                  {/* Code block */}
                  <div style={{
                    background: "#0f172a",
                    borderRadius: 12,
                    padding: 20,
                    border: "1px solid rgba(99,102,241,0.3)",
                    overflowX: "auto",
                  }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 10, fontWeight: 700, letterSpacing: 1 }}>DART CODE</div>
                    <pre style={{
                      margin: 0,
                      fontFamily: "'Courier New', monospace",
                      fontSize: 13,
                      lineHeight: 1.7,
                      color: "#a5f3fc",
                    }}>{s.code}</pre>
                  </div>
                </div>

                {/* Navigation */}
                <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <button
                    onClick={() => setStoryIdx(Math.max(0, storyIdx - 1))}
                    disabled={storyIdx === 0}
                    style={{
                      padding: "8px 20px", borderRadius: 8, border: "none",
                      background: storyIdx === 0 ? "rgba(255,255,255,0.05)" : "rgba(124,58,237,0.3)",
                      color: storyIdx === 0 ? "#334155" : "#a78bfa",
                      cursor: storyIdx === 0 ? "not-allowed" : "pointer",
                      fontWeight: 700, fontSize: 14,
                    }}
                  >← আগের গল্প</button>
                  {storyIdx < story.length - 1 ? (
                    <button
                      onClick={() => setStoryIdx(storyIdx + 1)}
                      style={{
                        padding: "8px 20px", borderRadius: 8, border: "none",
                        background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                        color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 14,
                        boxShadow: "0 4px 15px rgba(124,58,237,0.4)",
                      }}
                    >পরের গল্প →</button>
                  ) : (
                    <button
                      onClick={() => setTab("quiz")}
                      style={{
                        padding: "8px 20px", borderRadius: 8, border: "none",
                        background: "linear-gradient(135deg, #059669, #0284c7)",
                        color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 14,
                        boxShadow: "0 4px 15px rgba(5,150,105,0.4)",
                      }}
                    >Quiz দাও! 🧠</button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* QUIZ TAB */}
      {tab === "quiz" && (
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          {submitted && (
            <div style={{
              textAlign: "center",
              padding: "20px 24px",
              background: score >= 4
                ? "linear-gradient(135deg, rgba(5,150,105,0.3), rgba(16,185,129,0.2))"
                : "linear-gradient(135deg, rgba(220,38,38,0.2), rgba(239,68,68,0.15))",
              borderRadius: 16,
              border: `1px solid ${score >= 4 ? "#10b981" : "#f87171"}`,
              marginBottom: 24,
            }}>
              <div style={{ fontSize: 40 }}>{score === 5 ? "🏆" : score >= 4 ? "🎉" : score >= 3 ? "👍" : "📚"}</div>
              <h2 style={{ margin: "8px 0 4px", fontSize: 24, color: score >= 4 ? "#6ee7b7" : "#fca5a5" }}>
                {score}/5 সঠিক
              </h2>
              <p style={{ color: "#94a3b8", margin: 0, fontSize: 14 }}>
                {score === 5 ? "অসাধারণ! তুমি Async/Sync মাস্টার!" : score >= 3 ? "ভালো হয়েছে! আরেকটু পড়লেই perfect হবে।" : "গল্পগুলো আরেকবার পড়ে আসো 📖"}
              </p>
              <button
                onClick={() => { setSelected({}); setSubmitted(false); }}
                style={{
                  marginTop: 14, padding: "8px 20px", borderRadius: 8,
                  background: "rgba(255,255,255,0.1)", border: "none",
                  color: "#e2e8f0", cursor: "pointer", fontWeight: 600,
                }}
              >আবার চেষ্টা করো</button>
            </div>
          )}

          {questions.map((q, qi) => {
            const isSelected = (oi) => selected[qi] === oi;
            const isCorrect = (oi) => submitted && oi === q.answer;
            const isWrong = (oi) => submitted && selected[qi] === oi && oi !== q.answer;

            return (
              <div key={qi} style={{
                background: "rgba(255,255,255,0.04)",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.08)",
                marginBottom: 16,
                overflow: "hidden",
              }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{
                    background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                    borderRadius: 6,
                    padding: "2px 10px",
                    fontSize: 12,
                    fontWeight: 700,
                    marginRight: 10,
                  }}>প্রশ্ন {qi + 1}</span>
                  <span style={{ fontSize: 15, lineHeight: 1.6, whiteSpace: "pre-line" }}>{q.q}</span>
                </div>
                <div style={{ padding: "12px 20px" }}>
                  {q.options.map((opt, oi) => (
                    <div
                      key={oi}
                      onClick={() => handleSelect(qi, oi)}
                      style={{
                        padding: "10px 14px",
                        borderRadius: 10,
                        marginBottom: 8,
                        cursor: submitted ? "default" : "pointer",
                        border: "1px solid",
                        borderColor: isCorrect(oi) ? "#10b981" : isWrong(oi) ? "#ef4444" : isSelected(oi) ? "#7c3aed" : "rgba(255,255,255,0.07)",
                        background: isCorrect(oi) ? "rgba(16,185,129,0.15)" : isWrong(oi) ? "rgba(239,68,68,0.15)" : isSelected(oi) ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                        color: isCorrect(oi) ? "#6ee7b7" : isWrong(oi) ? "#fca5a5" : isSelected(oi) ? "#a78bfa" : "#94a3b8",
                        transition: "all 0.15s",
                        fontSize: 14,
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <span style={{
                        width: 22, height: 22, borderRadius: "50%",
                        border: `2px solid ${isCorrect(oi) ? "#10b981" : isWrong(oi) ? "#ef4444" : isSelected(oi) ? "#7c3aed" : "#334155"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 12, fontWeight: 800, flexShrink: 0,
                        background: (isSelected(oi) || isCorrect(oi) || isWrong(oi)) ? "currentColor" : "transparent",
                      }}>
                        {isCorrect(oi) ? "✓" : isWrong(oi) ? "✗" : isSelected(oi) ? "•" : ""}
                      </span>
                      {opt}
                    </div>
                  ))}
                  {submitted && (
                    <div style={{
                      marginTop: 8, padding: "10px 14px", borderRadius: 10,
                      background: "rgba(99,102,241,0.1)",
                      border: "1px solid rgba(99,102,241,0.2)",
                      fontSize: 13, color: "#a5b4fc", lineHeight: 1.6,
                    }}>
                      💡 {q.explain}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {!submitted && (
            <button
              onClick={() => { if (allAnswered) setSubmitted(true); }}
              disabled={!allAnswered}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: 12,
                border: "none",
                background: allAnswered
                  ? "linear-gradient(135deg, #7c3aed, #2563eb)"
                  : "rgba(255,255,255,0.05)",
                color: allAnswered ? "#fff" : "#475569",
                fontSize: 16,
                fontWeight: 800,
                cursor: allAnswered ? "pointer" : "not-allowed",
                boxShadow: allAnswered ? "0 4px 20px rgba(124,58,237,0.5)" : "none",
                transition: "all 0.2s",
              }}
            >
              {allAnswered ? "✅ সাবমিট করো" : `${Object.keys(selected).length}/5 টি উত্তর দিয়েছো`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
