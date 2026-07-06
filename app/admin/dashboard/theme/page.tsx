import { CollectionManager } from "@/components/admin/collection-manager";

export default function ThemeAdminPage() {
  return <CollectionManager collection="themeSettings" title="Theme Settings" fields={[
    { name: "mode", label: "Mode" },
    { name: "primaryColor", label: "Primary Color" },
    { name: "accentColor", label: "Accent Color" },
    { name: "backgroundStyle", label: "Background Style" },
    { name: "enableParticles", label: "Enable Particles", type: "boolean" },
    { name: "enableAnimations", label: "Enable Animations", type: "boolean" }
  ]} />;
}
