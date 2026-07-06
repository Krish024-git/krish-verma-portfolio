"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

export function ContactForm() {
  const [status, setStatus] = useState("");
  async function submit(formData: FormData) {
    setStatus("Sending...");
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData))
    });
    setStatus(res.ok ? "Message sent. Thank you!" : "Please check the form and try again.");
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit(new FormData(event.currentTarget));
      }}
      className="grid gap-4"
    >
      <Input name="name" placeholder="Your name" required />
      <Input name="email" type="email" placeholder="Email address" required />
      <Input name="subject" placeholder="Subject" required />
      <Textarea name="message" placeholder="Tell me about your idea, role, internship, or project..." required />
      <Button type="submit"><Send className="h-4 w-4" /> Send message</Button>
      {status && <p className="text-sm text-muted">{status}</p>}
    </form>
  );
}
