"use client";

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const replies = [
  "Krish is focused on Data Science, AI, Machine Learning, analytics, IoT data, and research-oriented intelligent systems.",
  "You can review FloodSentinelAI, StudyFlow, and the Hostel Management System in the projects section.",
  "For internships, collaborations, or client work, use the contact page or email krishverma7366@gmail.com.",
  "The admin dashboard can update projects, blogs, skills, research papers, social profiles, certificates, education, and experience."
];

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", text: "Hi, I can help you explore Krish's portfolio." }]);

  function ask(formData: FormData) {
    const text = String(formData.get("message") || "").trim();
    if (!text) return;
    const reply = replies.find((item) => item.toLowerCase().includes(text.toLowerCase().split(" ")[0])) || replies[Math.floor(Math.random() * replies.length)];
    setMessages((current) => [...current, { role: "user", text }, { role: "assistant", text: reply }]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div className="glass mb-3 w-[min(360px,calc(100vw-2rem))] rounded-lg p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-bold">Portfolio Assistant</p>
            <button onClick={() => setOpen(false)} aria-label="Close assistant"><X className="h-4 w-4" /></button>
          </div>
          <div className="max-h-72 space-y-3 overflow-auto">
            {messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? "text-right" : ""}>
                <span className="inline-block rounded-lg border border-border bg-background/70 px-3 py-2 text-sm">{message.text}</span>
              </div>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(new FormData(event.currentTarget));
              event.currentTarget.reset();
            }}
            className="mt-3 flex gap-2"
          >
            <Input name="message" placeholder="Ask about projects..." />
            <Button aria-label="Send" className="h-11 w-11 p-0"><Send className="h-4 w-4" /></Button>
          </form>
        </div>
      )}
      <Button onClick={() => setOpen(!open)} className="h-12 w-12 p-0" aria-label="Open assistant"><Bot className="h-5 w-5" /></Button>
    </div>
  );
}
