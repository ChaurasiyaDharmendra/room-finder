import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 30px",
      background: "#000",
      color: "#fff"
    }}>
      <h2>Room Finder</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link to="/login" style={{
          background: "#00c6ff",
          color: "black",
          padding: "6px 12px",
          borderRadius: "5px",
          textDecoration: "none"
        }}>
          Login
        </Link>
        <Link to="/login" style={{
          background: "#00c6ff",
          color: "black",
          padding: "6px 12px",
          borderRadius: "5px",
          textDecoration: "none"
        }}>
          Signup
        </Link>
      </div>
    </div>
  );
}
