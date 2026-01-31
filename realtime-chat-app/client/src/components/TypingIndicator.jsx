import { Typography } from "@mui/material";

export default function TypingIndicator({ typing }) {
  if (!typing) return null;
  return (
    <Typography sx={{ pl:2 }} variant="caption">
      {typing} is typing...
    </Typography>
  );
}
