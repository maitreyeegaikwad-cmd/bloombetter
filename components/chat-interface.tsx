"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "bloom";
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: "1",
    content: "Hi there! I'm Bloom, your gentle companion. How are you feeling today?",
    sender: "bloom",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
  },
];

const suggestedReplies = ["Tell me more", "I need support", "I'm doing okay"];

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return "Just now";
  if (diffInSeconds < 3600) {
    const mins = Math.floor(diffInSeconds / 60);
    return `${mins} min${mins > 1 ? "s" : ""} ago`;
  }
  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  }
  return date.toLocaleDateString();
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const maxCharacters = 500;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setShowSuggestions(false);
    setIsTyping(true);

    // Simulate Bloom's response after a delay
    setTimeout(() => {
      const bloomResponses = [
        "Thank you for sharing that with me. It takes courage to open up, and I want you to know that your feelings are valid.",
        "I hear you, and I'm here for you. Would you like to tell me more about what's on your mind?",
        "That's completely understandable. Many new mothers experience similar feelings. You're not alone in this.",
        "I appreciate you being honest with me. Remember, every small step forward matters.",
      ];
      
      const bloomMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: bloomResponses[Math.floor(Math.random() * bloomResponses.length)],
        sender: "bloom",
        timestamp: new Date(),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, bloomMessage]);
      setShowSuggestions(true);
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleSuggestedReply = (reply: string) => {
    sendMessage(reply);
  };

  return (
    <div className="flex h-screen flex-col bg-[#F8F4FF]">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-[#E8E0F5] bg-white px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          {/* Bloom Avatar */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8E0F5]">
            <svg
              className="h-6 w-6 text-[#5B4B8A]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 .5.1 1 .2 1.5C5.5 8.5 4 10.5 4 13c0 3 2.5 5.5 5.5 5.5.5 0 1-.1 1.5-.2.5 1.5 2 2.7 3.5 2.7s3-1.2 3.5-2.7c.5.1 1 .2 1.5.2 3 0 5.5-2.5 5.5-5.5 0-2.5-1.5-4.5-3.7-5-.1-.5-.2-1-.2-1.5C20.5 4 18.5 2 16 2c-1.5 0-2.8.7-3.5 1.8C11.8 2.7 10.5 2 9 2h3z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#5B4B8A]">Bloom</h1>
            <p className="text-xs text-[#6B5B8A]">Your gentle companion</p>
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg px-4 py-2 text-sm font-medium text-[#6B5B8A] transition-colors hover:bg-[#F0EBF8]"
        >
          End Session
        </button>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
        <div className="mx-auto max-w-2xl space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`flex max-w-[85%] gap-2 md:max-w-[75%] ${
                  message.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Bloom's avatar */}
                {message.sender === "bloom" && (
                  <div className="mt-1 flex-shrink-0">
                    <span className="text-lg" role="img" aria-label="flower">
                      🌸
                    </span>
                  </div>
                )}

                <div className={message.sender === "user" ? "text-right" : "text-left"}>
                  {/* Message bubble */}
                  <div
                    className={`inline-block rounded-2xl px-4 py-3 ${
                      message.sender === "user"
                        ? "bg-[#5B4B8A] text-white"
                        : "border border-[#E8E0F5] bg-white text-[#3D3356]"
                    }`}
                  >
                    <p className="text-sm leading-relaxed md:text-base">{message.content}</p>
                  </div>
                  {/* Timestamp */}
                  <p className="mt-1 text-xs text-[#9B8BB8]">
                    {formatTimestamp(message.timestamp)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-2">
                <div className="mt-1 flex-shrink-0">
                  <span className="text-lg" role="img" aria-label="flower">
                    🌸
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 rounded-2xl border border-[#E8E0F5] bg-white px-4 py-3">
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-[#5B4B8A]"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-[#5B4B8A]"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-[#5B4B8A]"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Suggested Replies */}
          {showSuggestions && !isTyping && messages[messages.length - 1]?.sender === "bloom" && (
            <div className="flex flex-wrap justify-start gap-2 pl-8">
              {suggestedReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => handleSuggestedReply(reply)}
                  className="rounded-full border border-[#5B4B8A] bg-white px-4 py-2 text-sm font-medium text-[#5B4B8A] transition-all hover:bg-[#5B4B8A] hover:text-white"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-[#E8E0F5] bg-white px-4 py-4 md:px-6">
        <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
          <div className="flex items-end gap-3">
            <div className="relative flex-1">
              <textarea
                value={inputValue}
                onChange={(e) => {
                  if (e.target.value.length <= maxCharacters) {
                    setInputValue(e.target.value);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Type your message..."
                rows={1}
                className="w-full resize-none rounded-2xl border border-[#E8E0F5] bg-[#F8F4FF] px-4 py-3 pr-16 text-sm text-[#3D3356] placeholder-[#9B8BB8] transition-colors focus:border-[#5B4B8A] focus:outline-none focus:ring-2 focus:ring-[#5B4B8A]/20 md:text-base"
                style={{ minHeight: "48px", maxHeight: "120px" }}
              />
              {/* Character count */}
              <span className="absolute bottom-2 right-3 text-xs text-[#9B8BB8]">
                {inputValue.length} / {maxCharacters}
              </span>
            </div>
            
            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#5B4B8A] text-white transition-all hover:bg-[#4A3D73] disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
