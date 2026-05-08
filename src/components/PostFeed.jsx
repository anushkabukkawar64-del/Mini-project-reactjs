import PostCard from "./PostCard";

export default function PostFeed({ posts, onLike }) {
  if (posts.length === 0) return (
    <div style={{ textAlign: "center", padding: "60px 20px", color: "#c4b8e8" }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>✦</div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15 }}>No posts yet. Share something!</p>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {posts.map(p => <PostCard key={p.id} post={p} onLike={onLike} />)}
    </div>
  );
}