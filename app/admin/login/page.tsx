import { LoginForm } from "@/components/admin/login-form";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="grid min-h-[80vh] place-items-center px-4 py-16">
      <Card className="w-full max-w-md">
        <p className="text-sm font-semibold text-accent">Admin Dashboard</p>
        <h1 className="mt-2 text-3xl font-black">Manage portfolio content</h1>
        <p className="mt-3 text-sm leading-6 text-muted">Sign in to add projects, upload papers, manage social links, update skills, publish blogs, and control visibility.</p>
        <div className="mt-6"><LoginForm /></div>
      </Card>
    </main>
  );
}
