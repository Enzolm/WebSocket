import { useEffect, useState } from "react";
import socket from "@/lib/socket";

interface ViewConnectUser {
  id: string;
  pseudo: string;
}

function ViewConnectedUser() {
  const [UserConnectedList, setUserConnectedList] = useState<ViewConnectUser[]>(
    [],
  );

  socket.off("update-user-connected");
  socket.on("update-user-connected", (users: ViewConnectUser[]) => {
    setUserConnectedList(users);
    console.log("Updated user list:", users);
  });

  return (
    <div>
      <h2>
        Utilisateurs connectés :{" "}
        {UserConnectedList.length === 0 && <span>0</span>}
      </h2>
      {UserConnectedList.map((user) => (
        <p key={user.id}>
          {user.pseudo} {user.id === socket.id && "(Vous)"}
        </p>
      ))}
    </div>
  );
}

export default ViewConnectedUser;
