import { useState, useRef, useEffect } from "react";
import Avatar from "./Avatar";
import { CURRENT_USER, MAX_CHARS } from "../constants/data";
import postStyles from "../styles/postStyles";

export default function PostInput({ onPost }) {
  const [text, setText] = useState("");
  const [shaking, setShaking] = useState(false);
  const taRef = useRef(null);
  const remaining = MAX_CHARS - text.length;
  const over = remaining < 0;
  const warn = remaining <= 40 && !over;
  const empty = text.trim().length === 0;

  useEffect(() => { taRef.current?.focus(); }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    const wasOk = text.length <= MAX_CHARS;
    const nowOver = val.length > MAX_CHARS;
    if (nowOver && wasOk) {
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
    }
    setText(val);
  };

  const handlePost = () => {
    if (over || empty) return;
    onPost(text.trim());
    setText("");
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handlePost();
  };

  const progressPct = Math.min((text.length / MAX_CHARS) * 100, 100);
  const strokeColor = over ? "#ef4444" : warn ? "#f59e0b" : "#7c3aed";
  const r = 13;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progressPct / 100) * circ;

  return (
    <div style={{
      background: "rgba(10,6,30,0.65)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderRadius: 20,
      border: "1px solid rgba(140,100,255,0.22)",
      padding: "20px 20px 16px",
      boxShadow: "0 4px 32px rgba(80,40,200,0.18)",
      marginBottom: 16,
    }}>
      <div style={{ display: "flex", gap: 14 }}>
        <Avatar user={CURRENT_USER} size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ marginBottom: 6 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.88)" }}>{CURRENT_USER.name}</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(180,150,255,0.55)", marginLeft: 6 }}>{CURRENT_USER.handle}</span>
          </div>

          <style>{postStyles}</style>

          <div className={`ta-wrap${over ? " danger" : ""}${shaking ? " shaking" : ""}`}>
            <textarea
              ref={taRef}
              className="post-ta"
              placeholder="What's happening?"
              value={text}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
            <div style={{ display: "flex", gap: 4 }}>
              {[
                { icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>, label: "emoji" },
                { icon: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></>, label: "image" },
                { icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, label: "schedule" },
              ].map(({ icon, label }) => (
                <button key={label} className="tb-icon" aria-label={label} style={{
                  background: "none", border: "none", padding: 6, borderRadius: 8,
                  color: "#7c3aed", display: "flex",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                </button>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="30" height="30" viewBox="0 0 30 30" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="15" cy="15" r={r} fill="none" stroke="#f0ecfc" strokeWidth="2.5"/>
                  <circle cx="15" cy="15" r={r} fill="none" stroke={strokeColor}
                    strokeWidth="2.5" strokeLinecap="round"
                    strokeDasharray={circ} strokeDashoffset={offset}
                    style={{ transition: "stroke-dashoffset 0.15s, stroke 0.25s" }}
                  />
                </svg>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13, fontWeight: 500,
                  color: over ? "#ef4444" : warn ? "#f59e0b" : "rgba(180,150,255,0.5)",
                  minWidth: 54, textAlign: "right",
                  transition: "color 0.25s",
                }}>
                  {over ? `${Math.abs(remaining)} over` : `${remaining} left`}
                </span>
              </div>
              <button className="post-btn" onClick={handlePost} disabled={over || empty}>
                Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}