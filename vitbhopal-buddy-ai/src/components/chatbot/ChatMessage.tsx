import { Bot } from "lucide-react";
import Markdown from 'react-markdown'

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const isBot = message.sender === "bot";

  return (
    <div
      className={`flex gap-2 animate-fade-in ${
        isBot ? "justify-start" : "justify-end"
      }`}
    >
      {isBot && (
        <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center">
          {/* <Bot className="h-5 w-5 text-accent-foreground" /> */}
          <img className="scale-125" src="https://vitbhopal.ac.in/wp-content/uploads/2019/12/cropped-logo-32x32.png" alt="" />
        </div>
      )}
      
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
          isBot
            ? "bg-muted text-muted-foreground rounded-tl-none"
            : "bg-primary text-primary-foreground rounded-tr-none"
        }`}
      >
        <p className="text-sm whitespace-pre-line leading-relaxed">
          {/* {message.text} */}
          <Markdown>{message.text}</Markdown>
          </p>
        <span className={`text-[10px] mt-1 block ${
          isBot ? "text-muted-foreground/60" : "text-primary-foreground/70"
        }`}>
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      {!isBot && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
          You
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
