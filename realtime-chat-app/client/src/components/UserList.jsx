import { List, ListItem, ListItemText } from "@mui/material";

export default function UserList({ users }) {
  return (
    <List>
      {users.map(u => (
        <ListItem key={u}>
          <ListItemText primary={u}/>
        </ListItem>
      ))}
    </List>
  );
}
