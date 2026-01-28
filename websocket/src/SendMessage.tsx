import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import socket from "@/lib/socket";

function SendMessage() {
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    if (message !== "") {
      socket.emit("send-message", message, socket.id);
      setMessage("");
    }
  };

  useEffect(() => {
    if (message !== "") {
      socket.emit(
        "Sender-are-scribing",
        socket.id,
        true,
        localStorage.getItem("pseudo"),
      );
    }
  }, [message]);

  return (
    <div>
      <Input
        className="rounded-b-xl rounded-t-none"
        placeholder="Ecrire votre message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button className="mt-2" onClick={handleSendMessage}>
        Envoyer
      </Button>
    </div>
  );
}

export default SendMessage;
