import { BrainCircuit, CircleUserRound, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { navigation } from "@/config/navigation";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-[var(--border)] bg-[#103f36] text-white lg:min-h-screen lg:border-b-0">
        <div className="flex h-20 items-center gap-3 px-6">
          <span className="grid size-11 place-items-center rounded-2xl bg-white/12">
            <BrainCircuit aria-hidden="true" size={24} />
          </span>
          <div>
            <strong className="block text-base">Manual TEA + IA</strong>
            <span className="text-xs text-emerald-100/75">
              Apoio à auditoria
            </span>
          </div>
        </div>

        <nav
          aria-label="Navegação principal"
          className="flex gap-2 overflow-x-auto px-4 pb-4 lg:block lg:space-y-1 lg:pb-0"
        >
          {navigation.map(({ href, icon: Icon, label }) => (
            <Link
              className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-emerald-50/80 transition hover:bg-white/10 hover:text-white"
              href={href}
              key={href}
            >
              <Icon aria-hidden="true" size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="m-4 hidden rounded-2xl border border-white/10 bg-white/6 p-4 text-xs text-emerald-50/75 lg:block">
          <ShieldCheck className="mb-2" size={19} />
          Ambiente acadêmico com dados exclusivamente fictícios.
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex h-20 items-center justify-between border-b border-[var(--border)] bg-white px-5 md:px-8">
          <div>
            <p className="text-sm font-semibold">Sistema de suporte à decisão</p>
            <p className="text-xs text-[var(--muted)]">
              A decisão final permanece com o auditor responsável
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-[var(--surface-muted)] px-3 py-2 text-sm">
            <CircleUserRound size={18} />
            <span className="hidden sm:inline">Auditor demonstrativo</span>
          </div>
        </header>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
