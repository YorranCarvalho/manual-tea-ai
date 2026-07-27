import {
  BookOpenText,
  ClipboardList,
  LayoutDashboard,
  PlusCircle,
} from "lucide-react";

export const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Auditorias", href: "/auditorias", icon: ClipboardList },
  { label: "Nova auditoria", href: "/auditorias/nova", icon: PlusCircle },
  {
    label: "Base de conhecimento",
    href: "/base-conhecimento",
    icon: BookOpenText,
  },
] as const;
