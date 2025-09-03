import ATSClassic from "./ATSClassic";
import Minimal from "./Minimal";
import Modern from "./Modern";
import UnifiedTemplate from "./UnifiedTemplate";
import SidebarTemplate from "./SidebarTemplate";

/**
 * 20 templates. You can rename labels anytime.
 * Each item provides:
 *  - id: route id (/preview/:id)
 *  - name: human label
 *  - component: React component
 *  - props: { variant?: string } for families
 */
const REGISTRY = [
  { id: "classic",  name: "ATS Classic", component: ATSClassic },
  { id: "minimal",  name: "Minimal",     component: Minimal },
  { id: "modern",   name: "Modern",      component: Modern },

  // Unified (one-column) variants
  { id: "pro",       name: "Professional", component: UnifiedTemplate, props: { variant: "pro" } },
  { id: "elegant",   name: "Elegant",      component: UnifiedTemplate, props: { variant: "elegant" } },
  { id: "compact",   name: "Compact",      component: UnifiedTemplate, props: { variant: "compact" } },
  { id: "spacious",  name: "Spacious",     component: UnifiedTemplate, props: { variant: "spacious" } },
  { id: "air",       name: "Air",          component: UnifiedTemplate, props: { variant: "air" } },
  { id: "mono",      name: "Monospace",    component: UnifiedTemplate, props: { variant: "mono" } },
  { id: "serif",     name: "Serif",        component: UnifiedTemplate, props: { variant: "serif" } },
  { id: "bold",      name: "Bold Header",  component: UnifiedTemplate, props: { variant: "bold" } },
  { id: "thin",      name: "Thin Header",  component: UnifiedTemplate, props: { variant: "thin" } },
  { id: "soft",      name: "Soft",         component: UnifiedTemplate, props: { variant: "soft" } },
  { id: "lined",     name: "Lined",        component: UnifiedTemplate, props: { variant: "lined" } },
  { id: "rule",      name: "Rule",         component: UnifiedTemplate, props: { variant: "rule" } },

  // Sidebar variants
  { id: "sidebar-slate",   name: "Sidebar (Slate)",   component: SidebarTemplate, props: { variant: "slate" } },
  { id: "sidebar-neutral", name: "Sidebar (Neutral)", component: SidebarTemplate, props: { variant: "neutral" } },
  { id: "sidebar-stone",   name: "Sidebar (Stone)",   component: SidebarTemplate, props: { variant: "stone" } },
  { id: "sidebar-zinc",    name: "Sidebar (Zinc)",    component: SidebarTemplate, props: { variant: "zinc" } },
  { id: "sidebar-sky",     name: "Sidebar (Sky)",     component: SidebarTemplate, props: { variant: "sky" } },
];

export default REGISTRY;

// handy helpers
export function getTemplateById(id) {
  return REGISTRY.find((t) => t.id === id) || REGISTRY[0];
}
