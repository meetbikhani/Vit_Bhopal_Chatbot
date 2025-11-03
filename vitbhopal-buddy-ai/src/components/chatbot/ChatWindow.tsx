import { useState, useRef, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import QuickReplies from "./QuickReplies";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const ChatWindow = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "👋 Hi! I'm the VIT Bhopal Assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Add a loading message
    const loadingMessage: Message = {
      id: "loading",
      text: "Thinking...",
      sender: "bot",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, loadingMessage]);

    // Get bot response from API
    const botResponse = await getBotResponse(text);
    
    // Remove loading message and add actual response
    setMessages((prev) => {
      const filtered = prev.filter((msg) => msg.id !== "loading");
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      return [...filtered, botMessage];
    });
  };

  const getBotResponse = async (userText: string): Promise<string> => {
    try {
      console.log("user text ", userText)
      const response = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: userText }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      return data.answer || data.response || "I received your question but couldn't generate a proper response. Please try again.";
    } catch (error) {
      console.error("Error fetching bot response:", error);
      return "I'm having trouble connecting to the server right now. Please check if the backend is running at http://localhost:8000/ask and try again.";
    }
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  return (
    <div className="h-screen w-screen bg-card flex flex-col overflow-hidden">
      <ChatHeader />
      
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-4 max-w-4xl mx-auto w-full">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <QuickReplies onQuickReply={handleQuickReply} />
      )}

      <div className="max-w-4xl mx-auto w-full">
        <ChatInput onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
};

export default ChatWindow;
