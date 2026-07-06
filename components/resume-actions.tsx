"use client";

import Link from "next/link";
import { Download, FileDown, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ResumeActions({ email }: { email: string }) {
  return (
    <div className="no-print flex flex-wrap gap-3">
      <Button onClick={() => window.print()}><Download className="h-4 w-4" /> Save as PDF</Button>
      <Link href="/resume.pdf" target="_blank">
        <Button variant="secondary"><FileDown className="h-4 w-4" /> Open uploaded PDF</Button>
      </Link>
      <Button variant="secondary" onClick={() => navigator.clipboard.writeText(email)}><Mail className="h-4 w-4" /> Copy email</Button>
    </div>
  );
}
