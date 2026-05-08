import { useState } from "react";
import { CURRENT_USER, SEED_POSTS } from "./constants/data";
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import PostInput from "./components/PostInput";
import PostFeed from "./components/PostFeed";
import Avatar from "./components/Avatar";

export default function App() {
  const [posts, setPosts] = useState(SEED_POSTS);

  const handlePost = (text) => {
    setPosts(prev => [{
      id: Date.now(),
      user: CURRENT_USER,
      text,
      likes: 0,
      liked: false,
      time: "Just now",
    }, ...prev]);
  };

  const handleLike = (id) => {
    setPosts(prev => prev.map(p =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ));
  };

  return (
    <div style={{ minHeight: "100vh", background: "transparent", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet"/>
      <AnimatedBackground />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "20px 16px 60px" }}>
          <div style={{ position: "sticky", top: 64, zIndex: 50, paddingBottom: 8 }}>
            <PostInput onPost={handlePost} />
          </div>
          <PostFeed posts={posts} onLike={handleLike} />
        </div>
      </div>
    </div>
  );
}