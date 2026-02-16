import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";

export default function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin");
    }
  }, [navigate]);

  return (
    <>
      <AdminNavbar />
      <div style={{ padding: 30 }}>
        <h1>Admin Dashboard</h1>
        <p>Welcome to GT Marketing Agency Admin Panel</p>

        <div style={{ display: "flex", gap: 20 }}>
          <div style={cardStyle}>Manage Services</div>
          <div style={cardStyle}>Manage Blogs</div>
          <div style={cardStyle}>Manage Careers</div>
          <div style={cardStyle}>Manage FAQs</div>
        </div>
      </div>
    </>
  );
}

const cardStyle = {
  padding: 20,
  background: "#f4f4f4",
  width: 200,
  textAlign: "center",
  cursor: "pointer",
  borderRadius: 8
};
