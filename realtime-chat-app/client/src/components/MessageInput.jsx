import { TextField, Button, Box } from "@mui/material";
import { useState } from "react";
import { socket } from "../services/socket";

export default function MessageInput({ user }) {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    socket.emit("message", { sender:user, text });
    setText("");
  };

  return (
    <Box p={2} display="flex" gap={2}>
      <TextField
        fullWidth
        value={text}
        placeholder="Type message..."
        onChange={e=>{
          setText(e.target.value);
          socket.emit("typing", user);
        }}
        onKeyDown={e=> e.key==="Enter" && send()}
      />
      <Button variant="contained" onClick={send}>
        Send
      </Button>
    </Box>
  );
}
