import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Chat() {

  const { user } = useContext(AuthContext);

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/messages")
      .then(res => setMessages(res.data));
  }, []);

  async function sendMessage() {
    if (!text.trim()) return;

    const res = await axios.post(
      "http://localhost:5000/api/messages",
      { text, sender: user }
    );

    setMessages(prev => [...prev, res.data]);
    setText("");
  }

  return (
    <div className="center">

      <div className="chat-container">

        <div className="chat-header">
          Chat — {user}
        </div>

        <div className="chat-messages">
          {messages.map(m => (
            <div
              key={m._id}
              className={`msg ${m.sender === user ? "me" : "other"}`}
            >
              <b>{m.sender}</b><br />
              {m.text}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            className="input"
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <button className="btn" onClick={sendMessage}>
            Send
          </button>
        </div>

      </div>

    </div>
  );
}
