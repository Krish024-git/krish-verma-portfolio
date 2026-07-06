import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold text-accent">404</p>
        <h1 className="mt-3 text-4xl font-black">Page not found</h1>
        <p className="mt-4 text-muted">The page you requested does not exist.</p>
        <Link href="/"><Button className="mt-6">Back home</Button></Link>
      </div>
    </main>
  );
}
