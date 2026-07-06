"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function login(formData: FormData) {
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData))
    });
    if (res.ok) {
      router.push("/admin/dashboard");
      return;
    }

    const data = await res.json().catch(() => null);
    setError(data?.error || `Login failed with status ${res.status}.`);
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        login(new FormData(event.currentTarget));
      }}
      className="grid gap-4"
    >
      <Input name="email" type="email" placeholder="Admin email" required />
      <Input name="password" type="password" placeholder="Password" required />
      <Button type="submit"><Lock className="h-4 w-4" /> Secure login</Button>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </form>
  );
}
