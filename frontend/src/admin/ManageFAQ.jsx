import { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

export default function ManageFAQ() {
  const [faqs, setFaqs] = useState([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const token = localStorage.getItem("token");

  const fetchFaqs = async () => {
    const res = await axios.get("http://localhost:5000/api/faqs");
    setFaqs(res.data);
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const addFaq = async () => {
    await axios.post(
      "http://localhost:5000/api/faqs",
      { question, answer },
      { headers: { Authorization: token } }
    );

    setQuestion("");
    setAnswer("");
    fetchFaqs();
  };

  const deleteFaq = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/faqs/${id}`,
      { headers: { Authorization: token } }
    );
    fetchFaqs();
  };

  return (
    <>
      <AdminNavbar />
      <div style={{ padding: 30 }}>
        <h2>Manage FAQs (Chatbot Data)</h2>

        <input
          placeholder="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        /><br /><br />

        <textarea
          placeholder="Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        /><br /><br />

        <button onClick={addFaq}>Add FAQ</button>

        <hr />

        {faqs.map((f) => (
          <div key={f.id} style={{ marginBottom: 15 }}>
            <strong>Q:</strong> {f.question}
            <p><strong>A:</strong> {f.answer}</p>
            <button onClick={() => deleteFaq(f.id)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}
