import { Box, Paper, Typography } from "@mui/material";

export default function MessageList({ messages, currentUser }) {
  return (
    <Box p={2}>
      {messages.map(m => (
        <Paper
          key={m._id}
          sx={{
            p:1,
            mb:1,
            maxWidth:400,
            ml: m.sender === currentUser ? "auto" : 0,
            bgcolor: m.sender === currentUser ? "#1976d2" : "#f5f5f5",
            color: m.sender === currentUser ? "#fff" : "#000"
          }}
        >
          <Typography variant="caption">{m.sender}</Typography>
          <Typography>{m.text}</Typography>
        </Paper>
      ))}
    </Box>
  );
}
