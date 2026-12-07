"use client";

import React, { useState } from "react";

interface Message {
  id: number;
  sender: "user" | "bot";
  text: string;
}

function getBotReply(input: string): string {
  const msg = input.toLowerCase();

  if (msg.includes("room") || msg.includes("রুম")) {
    return "আমাদের Standard, Deluxe এবং Suite রুম রয়েছে। Rooms মেনুতে গিয়ে বিস্তারিত দেখতে পারেন।";
  }
  if (msg.includes("price") || msg.includes("rate") || msg.includes("দাম") || msg.includes("ভাড়া")) {
    return "রুমের ভাড়া রুমের ধরন ও তারিখ অনুযায়ী ভিন্ন হয়। Check-in ও Check-out তারিখ দিয়ে Find a room চাপলে সঠিক রেট পাবেন।";
  }
  if (msg.includes("check in") || msg.includes("check out") || msg.includes("চেক")) {
    return "সাধারণত Check-in দুপুর ২টার পর এবং Check-out দুপুর ১২টার আগে। বিশেষ প্রয়োজনে আগে থেকে জানিয়ে রাখতে পারেন।";
  }
  if (msg.includes("contact") || msg.includes("phone") || msg.includes("যোগাযোগ") || msg.includes("ফোন")) {
    return "বিস্তারিত সাহায্যের জন্য Contact পেজ দেখুন অথবা এখানেই আপনার প্রশ্ন লিখে জানান।";
  }

  return "ধন্যবাদ! আপনার প্রশ্নটি পেয়েছি। রুম, ভাড়া (price), চেক-ইন (check in) বা যোগাযোগ (contact) সম্পর্কে জানতে চাইলে লিখুন।";
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: "স্বাগতম! কীভাবে আপনাকে সাহায্য করতে পারি?",
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
    };

    const botMsg: Message = {
      id: Date.now() + 1,
      sender: "bot",
      text: getBotReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl border border-yellow-400 bg-white text-black shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between bg-yellow-400 px-4 py-3 text-gray-950">
            <span className="font-bold text-sm">Customer Support Chat</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-gray-950 hover:bg-yellow-300 font-bold text-sm px-2 py-0.5 rounded"
            >
              ✕
            </button>
          </div>

          <div className="h-72 overflow-y-auto p-3 space-y-2 bg-gray-50 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    m.sender === "user"
                      ? "bg-gray-900 text-white"
                      : "bg-yellow-100 text-gray-950 border border-yellow-300"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex border-t border-gray-200 bg-white p-2 gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="মেসেজ লিখুন..."
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-black focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-yellow-400 px-4 py-2 text-sm font-bold text-gray-950 hover:bg-yellow-300"
            >
              পাঠান
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open Chat"
        className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-yellow-400 text-gray-950 border-2 border-gray-950 shadow-2xl hover:bg-yellow-300 hover:scale-105 transition-all"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-8 h-8"
        >
          <path d="M4.913 2.658c2.075-.27 4.19-.408 6.337-.408 2.147 0 4.262.139 6.337.408 1.922.25 3.291 1.861 3.405 3.727a4.403 4.403 0 0 0-1.032-.211 50.89 50.89 0 0 0-8.42 0c-2.358.196-4.04 2.19-4.04 4.434v4.286a4.47 4.47 0 0 0 2.433 3.984L7.28 21.53A.75.75 0 0 1 6 21v-2.203a48.166 48.166 0 0 1-1.087-.14c-1.957-.254-3.343-1.91-3.343-3.822V6.48c0-1.912 1.386-3.568 3.343-3.822Z" />
          <path d="M12 8.25a3.75 3.75 0 0 0-3.75 3.75v3.75c0 2.071 1.679 3.75 3.75 3.75h1.5l3.25 2.5v-2.5h.75a3.75 3.75 0 0 0 3.75-3.75V12A3.75 3.75 0 0 0 16.5 8.25H12Z" />
        </svg>
      </button>
    </div>
  );
}