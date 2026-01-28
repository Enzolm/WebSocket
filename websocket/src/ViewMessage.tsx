import { useState } from "react";
import socket from "@/lib/socket";

interface MessageProps {
  message: string;
  senderId: string;
}

interface ScribingProps {
  senderId: string;
  isScribing: boolean;
  pseudo: string;
}

function ViewMessage() {
  const [message, setMessage] = useState<MessageProps[]>([]);
  const [ScribenBoolean, setScribenBoolean] = useState<ScribingProps>();

  console.log("ViewMessage component rendered", socket.id);
  socket.on("message-update", (newMessage, senderId) => {
    setMessage((prevMessages) => [
      ...prevMessages,
      { message: newMessage, senderId },
    ]);
  });

  socket.off("Receiver-are-scribing");
  socket.on("Receiver-are-scribing", (senderId, isScribing, pseudo) => {
    handlePeopleScribing(senderId, isScribing, pseudo);
  });

  const handlePeopleScribing = (
    senderId: string,
    isScribing: boolean,
    pseudo: string,
  ) => {
    if (senderId !== socket.id && senderId !== null) {
      setScribenBoolean({ senderId, isScribing, pseudo });
    }
    setTimeout(() => {
      setScribenBoolean(undefined);
    }, 4000);
  };

  return (
    <div className="h-84 w-2xl rounded-t-xl  mt-4 overflow-y-auto border p-4 flex flex-col">
      {message.map((msg, index) => (
        <div
          key={index}
          className={`max-w-3xs ${msg.senderId === socket.id ? "self-start" : "self-end"}`}
        >
          <p
            className={` p-1 border rounded mb-2 ${msg.senderId === socket.id ? "text-left" : "text-right"}`}
          >
            {msg.message}
          </p>
        </div>
      ))}
      {ScribenBoolean?.isScribing && (
        <p>{`${ScribenBoolean.pseudo} est en train d'écrire...`}</p>
      )}
    </div>
  );
}

export default ViewMessage;
