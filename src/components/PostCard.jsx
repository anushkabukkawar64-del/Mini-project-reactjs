import { useState } from "react";
import Avatar from "./Avatar";

export default function PostCard({ post, onLike }) {
  const [popping, setPopping] = useState(false);

  const handleLike = () => {
    setPopping(true);
    setTimeout(() => setPopping(false), 350);
    onLike(post.id);
  };

  return (
    <div style={{
      background: "rgba(10,6,30,0.60)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderRadius: 20,
      border: "1px solid rgba(140,100,255,0.18)",
      padding: "18px 20px",
      boxShadow: "0 2px 24px rgba(80,40,200,0.12)",
      animation: "slideDown 0.35s cubic-bezier(0.34,1.56,0.64,1)",
      transition: "box-shadow 0.2s, border-color 0.2s",
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 36px rgba(120,60,255,0.22)"; e.currentTarget.style.borderColor = "rgba(160,120,255,0.32)"; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 24px rgba(80,40,200,0.12)"; e.currentTarget.style.borderColor = "rgba(140,100,255,0.18)"; }}
    >
      <div style={{ display: "flex", gap: 14 }}>
        <Avatar user={post.user} size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: "#1a0a3c" }}>{post.user.name}</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#9c8fc0" }}>{post.user.handle}</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#c4b8e8", marginLeft: "auto" }}>{post.time}</span>
          </div>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15, lineHeight: 1.65,
            color: "#2d1b69", margin: "0 0 12px",
            wordBreak: "break-word",
          }}>{post.text}</p>
          <div style={{ display: "flex", gap: 4 }}>
            <button className={`like-btn${post.liked ? " liked" : ""}${popping ? " popping" : ""}`} onClick={handleLike}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill={post.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {post.likes}
            </button>
            {[
              { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", label: "reply" },
              { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13", label: "share" },
            ].map(({ d, label }) => (
              <button key={label} className="like-btn" aria-label={label}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}