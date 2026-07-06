"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Save, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "boolean" | "array" | "file";
  placeholder?: string;
};

export function CollectionManager({ collection, title, fields }: { collection: string; title: string; fields: Field[] }) {
  const [items, setItems] = useState<any[]>([]);
  const [active, setActive] = useState<any>({});
  const [status, setStatus] = useState("");
  const endpoint = `/api/admin/collections/${collection}`;

  useEffect(() => {
    fetch(endpoint).then((r) => r.json()).then((data) => setItems(Array.isArray(data) ? data : []));
  }, [endpoint]);

  const activeId = active?._id;
  const isEditing = Boolean(activeId);

  async function save() {
    setStatus("Saving...");
    const res = await fetch(isEditing ? `${endpoint}/${activeId}` : endpoint, {
      method: isEditing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(normalize(active))
    });
    const data = await res.json();
    if (res.ok) {
      setItems((current) => isEditing ? current.map((item) => item._id === activeId ? data : item) : [data, ...current]);
      setActive({});
      setStatus("Saved.");
    } else {
      setStatus(data.error || "Save failed.");
    }
  }

  async function remove(id: string) {
    await fetch(`${endpoint}/${id}`, { method: "DELETE" });
    setItems((current) => current.filter((item) => item._id !== id));
    if (activeId === id) setActive({});
  }

  async function upload(field: string, file?: File) {
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: form });
    const data = await res.json();
    if (data.url) setActive((item: any) => ({ ...item, [field]: data.url }));
  }

  const visibleFields = useMemo(() => fields, [fields]);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-sm font-semibold text-accent">CRUD Manager</p><h1 className="text-3xl font-black">{title}</h1></div>
        <Button onClick={() => setActive({ isVisible: true })}><Plus className="h-4 w-4" /> New</Button>
      </div>
      <div className="grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
        <Card className="max-h-[720px] overflow-auto">
          <div className="grid gap-3">
            {items.map((item) => (
              <button key={item._id} onClick={() => setActive(item)} className="rounded-lg border border-border p-4 text-left transition hover:border-primary">
                <p className="font-semibold">{item.title || item.name || item.platform || item.email || "Untitled"}</p>
                <p className="mt-1 truncate text-sm text-muted">{item.category || item.type || item.username || item.subject || item.slug}</p>
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <div className="grid gap-4">
            {visibleFields.map((field) => (
              <label key={field.name} className="grid gap-2 text-sm font-medium">
                {field.label}
                {field.type === "textarea" ? (
                  <Textarea value={active[field.name] || ""} placeholder={field.placeholder} onChange={(e) => setActive({ ...active, [field.name]: e.target.value })} />
                ) : field.type === "boolean" ? (
                  <input type="checkbox" checked={active[field.name] !== false} onChange={(e) => setActive({ ...active, [field.name]: e.target.checked })} className="h-5 w-5 accent-indigo-500" />
                ) : field.type === "array" ? (
                  <Input value={Array.isArray(active[field.name]) ? active[field.name].join(", ") : active[field.name] || ""} placeholder={field.placeholder || "Comma separated"} onChange={(e) => setActive({ ...active, [field.name]: e.target.value })} />
                ) : field.type === "file" ? (
                  <div className="grid gap-2">
                    <Input value={active[field.name] || ""} placeholder="/uploads/file.pdf" onChange={(e) => setActive({ ...active, [field.name]: e.target.value })} />
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted hover:border-primary">
                      <Upload className="h-4 w-4" /> Upload file
                      <input type="file" className="hidden" onChange={(e) => upload(field.name, e.target.files?.[0])} />
                    </label>
                  </div>
                ) : (
                  <Input type={field.type || "text"} value={active[field.name] || ""} placeholder={field.placeholder} onChange={(e) => setActive({ ...active, [field.name]: field.type === "number" ? Number(e.target.value) : e.target.value })} />
                )}
              </label>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={save}><Save className="h-4 w-4" /> Save</Button>
              {activeId && <Button variant="secondary" onClick={() => remove(activeId)}><Trash2 className="h-4 w-4" /> Delete</Button>}
            </div>
            {status && <p className="text-sm text-muted">{status}</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}

function normalize(item: any) {
  const copy = { ...item };
  for (const [key, value] of Object.entries(copy)) {
    if (typeof value === "string" && ["tags", "techStack", "gallery", "authors"].includes(key)) {
      copy[key] = value.split(",").map((v) => v.trim()).filter(Boolean);
    }
  }
  return copy;
}
