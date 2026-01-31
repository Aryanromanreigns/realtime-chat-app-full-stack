import { useEffect, useState } from "react";
import api from "../services/api";
import { socket } from "../services/socket";
import ChatBox from "../components/ChatBox";

export default function Chat() {

  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [typing, setTyping] = useState("");

  const username = localStorage.getItem("username");

  useEffect(() => {

    console.log("Chat loaded — username:", username);

    if (!username) {
      alert("Not logged in");
      window.location.href = "/";
      return;
    }

    async function loadHistory() {
      try {
        const res = await api.get("/messages");
        setMessages(res.data);
      } catch {
        console.log("history fail — ok for now");
      }
    }

    loadHistory();

    socket.connect();
    socket.emit("join", username);

    socket.on("message", m =>
      setMessages(prev => [...prev, m])
    );

    socket.on("online-users", setUsers);
    socket.on("typing", setTyping);

    return () => socket.disconnect();

  }, []);

  return (
    <ChatBox
      user={username}
      messages={messages}
      users={users}
      typing={typing}
    />
  );
}
