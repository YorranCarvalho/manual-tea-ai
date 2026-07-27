import { ArrowRight, ClipboardCheck, Clock3, FileWarning } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { demoAudits } from "@/config/demo";

const metrics = [
  { label: "Casos demonstrativos", value: "3", icon: ClipboardCheck },
  { label: "Aguardando revisão", value: "1", icon: Clock3 },
  { label: "Documentação insuficiente", value: "1", icon: FileWarning },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Visão geral"
        description="Acompanhe os casos fictícios e percorra o fluxo demonstrativo de apoio à auditoria."
        action={
          <Link
            className="rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary-strong)]"
            href="/auditorias/nova"
          >
            Nova auditoria
          </Link>
        }
      />

      <section className="grid gap-4 md:grid-cols-3" aria-label="Indicadores">
        {metrics.map(({ icon: Icon, label, value }) => (
          <article
            className="rounded-2xl border border-[var(--border)] bg-white p-5"
            key={label}
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                <Icon size={20} />
              </span>
              <strong className="text-3xl">{value}</strong>
            </div>
            <p className="text-sm text-[var(--muted)]">{label}</p>
          </article>
        ))}
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div>
            <h2 className="font-semibold">Auditorias recentes</h2>
            <p className="text-xs text-[var(--muted)]">
              Dados sintéticos preparados para validação do fluxo
            </p>
          </div>
          <Link className="text-sm font-semibold text-[var(--primary)]" href="/auditorias">
            Ver todas
          </Link>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {demoAudits.map((audit) => (
            <Link
              className="grid gap-3 px-5 py-4 transition hover:bg-[var(--surface-muted)] md:grid-cols-[1fr_1fr_auto_auto] md:items-center"
              href={`/auditorias/${audit.id}`}
              key={audit.id}
            >
              <div>
                <p className="text-sm font-semibold">{audit.protocol}</p>
                <p className="text-xs text-[var(--muted)]">{audit.patientAlias}</p>
              </div>
              <p className="text-sm text-[var(--muted)]">{audit.summary}</p>
              <StatusBadge status={audit.recommendation} />
              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
