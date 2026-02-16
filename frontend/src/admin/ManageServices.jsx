import { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [editId, setEditId] = useState(null);


  const token = localStorage.getItem("token");

  const fetchServices = async () => {
    const res = await axios.get("http://localhost:5000/api/services");
    setServices(res.data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const saveService = async () => {
  if (editId) {
    // UPDATE
    await axios.put(
      `http://localhost:5000/api/services/${editId}`,
      {
        title,
        short_description: shortDesc,
        full_description: fullDesc,
      },
      { headers: { Authorization: token } }
    );
  } else {
    // ADD
    await axios.post(
      "http://localhost:5000/api/services",
      {
        title,
        short_description: shortDesc,
        full_description: fullDesc,
      },
      { headers: { Authorization: token } }
    );
  }

  setTitle("");
  setShortDesc("");
  setFullDesc("");
  setEditId(null);
  fetchServices();
};

  const deleteService = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/services/${id}`,
      {
        headers: { Authorization: token },
      }
    );
    fetchServices();
  };

  return (
  <>
    <AdminNavbar />
    <div style={{ padding: 30 }}>
      <h2>Manage Services</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Service Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        /><br /><br />

        <textarea
          placeholder="Short Description"
          value={shortDesc}
          onChange={(e) => setShortDesc(e.target.value)}
        /><br /><br />

        <textarea
          placeholder="Full Description"
          value={fullDesc}
          onChange={(e) => setFullDesc(e.target.value)}
        /><br /><br />

        <button onClick={saveService}>
          {editId ? "Update Service" : "Add Service"}
        </button>
      </div>

      <hr />

      {services.map((s) => (
        <div key={s.id} style={{ marginBottom: 15 }}>
          <strong>{s.title}</strong>
          <p>{s.short_description}</p>

          <button
            onClick={() => {
              setEditId(s.id);
              setTitle(s.title);
              setShortDesc(s.short_description);
              setFullDesc(s.full_description);
            }}
          >
            Edit
          </button>

          <button
            onClick={() => deleteService(s.id)}
            style={{ marginLeft: 10 }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  </>
);

}
