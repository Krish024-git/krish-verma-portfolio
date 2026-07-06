import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24", className)}>
      <div className="mb-10 max-w-3xl">
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-accent">{eyebrow}</p>}
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        {description && <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{description}</p>}
      </div>
      {children}
    </section>
  );
}
