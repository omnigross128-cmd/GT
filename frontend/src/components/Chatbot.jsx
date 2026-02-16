import { useState } from "react";
import axios from "axios";

export default function Chatbot() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);
  const [open, setOpen] = useState(true);

  const send = async () => {
    if (!msg.trim()) return;

    const res = await axios.post("http://localhost:5000/api/chatbot", {
      message: msg,
    });

    setChat([...chat, { user: msg }, { bot: res.data.reply }]);
    setMsg("");
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={floatingBtn}
      >
        💬
      </button>
    );
  }

  return (
    <div style={chatContainer}>
      <div style={chatHeader}>
        <strong>GT Assistant</strong>
        <span style={{ cursor: "pointer" }} onClick={() => setOpen(false)}>
          ✖
        </span>
      </div>

      <div style={chatBody}>
        {chat.map((c, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            {c.user && <div style={userMsg}>You: {c.user}</div>}
           {c.bot && (<div
style={botMsg}
    dangerouslySetInnerHTML={{ __html: c.bot }}
  />
)}

          </div>
        ))}
      </div>

      <div style={chatInputBox}>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Ask something..."
          style={input}
        />
        <button onClick={send} style={sendBtn}>
          Send
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const chatContainer = {
  position: "fixed",
  bottom: 20,
  right: 20,
  width: 320,
  height: 420,
  background: "#ffffff",
  borderRadius: 10,
  boxShadow: "0 0 15px rgba(0,0,0,0.3)",
  display: "flex",
  flexDirection: "column",
  zIndex: 9999,
};

const chatHeader = {
  background: "#0b1c2d",
  color: "#fff",
  padding: 10,
  display: "flex",
  justifyContent: "space-between",
};

const chatBody = {
  flex: 1,
  padding: 10,
  overflowY: "auto",
  color: "#000",
  fontSize: 14,
};

const chatInputBox = {
  display: "flex",
  borderTop: "1px solid #ccc",
};

const input = {
  flex: 1,
  padding: 10,
  border: "none",
  outline: "none",
  color: "#000",
};

const sendBtn = {
  padding: "0 15px",
  background: "#0b1c2d",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const userMsg = {
  background: "#e6f0ff",
  padding: 6,
  borderRadius: 5,
};

const botMsg = {
  background: "#f1f1f1",
  padding: 6,
  borderRadius: 5,
};

const floatingBtn = {
  position: "fixed",
  bottom: 20,
  right: 20,
  width: 50,
  height: 50,
  borderRadius: "50%",
  fontSize: 20,
  cursor: "pointer",
};
