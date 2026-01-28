import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { useState } from "react";
import socket from "@/lib/socket";

function SetPseudo({
  returnPseudo,
}: {
  returnPseudo: (pseudo: string) => void;
}) {
  const [pseudo, setPseudo] = useState("");

  const handleSavePseudo = () => {
    if (pseudo !== "" && pseudo !== null) {
      returnPseudo(pseudo);
      socket.emit("new-user", socket.id, pseudo);
      console.log("Pseudo set and emitted:", pseudo);
    }
  };

  return (
    <div>
      <p>Votre pseudo :</p>
      <div className="flex gap-2">
        <Input
          value={pseudo}
          onChange={(e) => setPseudo(e.target.value)}
          placeholder="Enter votre pseudo"
        />
        <Button onClick={handleSavePseudo}>Enregistrer</Button>
      </div>
    </div>
  );
}
export default SetPseudo;
