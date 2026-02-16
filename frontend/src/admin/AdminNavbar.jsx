import { Link, useNavigate } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/admin");
  };

  return (
    <div style={{ padding: 15, background: "#0b1c2d", color: "#fff" }}>
      <strong>GT Admin Panel</strong> |{" "}
      <Link to="/admin/dashboard" style={{ color: "#fff" }}>Dashboard</Link> |{" "}
      <Link to="/admin/services" style={{ color: "#fff" }}>Services</Link> |{" "}
      <Link to="/admin/faqs" style={{ color: "#fff" }}>FAQs</Link>

      <Link to="/admin/blogs" style={{ color: "#fff" }}>Blogs</Link> |{" "}
      <Link to="/admin/careers" style={{ color: "#fff" }}>Careers</Link> |{" "}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
