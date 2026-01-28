import ViewMessage from "@/ViewMessage";
import SendMessage from "@/SendMessage";
import SetPseudo from "@/SetPseudo";
import ViewConnectedUser from "@/ViewConnectedUser";
import { useEffect, useState } from "react";
import { Button } from "./components/ui/button";
import socket from "./lib/socket";

function App() {
  const [pseudoStored, setPseudoStored] = useState<string | null>(null);

  const handleSetPseudo = (pseudo: string) => {
    setPseudoStored(pseudo);
    localStorage.setItem("pseudo", pseudo);
  };
  useEffect(() => {
    const storedPseudo = localStorage.getItem("pseudo");
    if (storedPseudo) {
      setPseudoStored(storedPseudo);
    }
  }, []);

  return (
    <div className="p-4">
      {pseudoStored === null && <SetPseudo returnPseudo={handleSetPseudo} />}
      {pseudoStored !== null && (
        <div>
          <Button
            className="mb-4"
            onClick={() => {
              setPseudoStored(null);
              localStorage.removeItem("pseudo");
              socket.emit("user-disconnect", socket.id);
            }}
          >
            Changer de pseudo
          </Button>
          <p>Welcome, {pseudoStored}!</p>
          <ViewConnectedUser />
          <ViewMessage />
          <SendMessage />
        </div>
      )}
    </div>
  );
}

export default App;
