export default function Avatar({ user, size = 40 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: user.color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.35,
        fontWeight: 700,
        color: "#fff",
        flexShrink: 0,
        fontFamily: "'DM Sans', sans-serif",
        letterSpacing: "-0.5px",
      }}
    >
      {user.avtar}
    </div>
  );
}