"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-[70vh] place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold text-accent">Error boundary</p>
        <h1 className="mt-3 text-4xl font-black">Something went wrong</h1>
        <p className="mt-4 text-muted">The app caught the error cleanly. Try again.</p>
        <Button className="mt-6" onClick={reset}>Retry</Button>
      </div>
    </main>
  );
}
