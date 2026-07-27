import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { demoAudits } from "@/config/demo";

export default async function AuditDetailPage({
  params,
}: PageProps<"/auditorias/[auditId]">) {
  const { auditId } = await params;
  const audit = demoAudits.find((item) => item.id === auditId);

  if (!audit) notFound();

  return (
    <>
      <PageHeader
        title={audit.protocol}
        description={`${audit.patientAlias} · solicitação fictícia em ${audit.requestDate}`}
        action={<StatusBadge status={audit.recommendation} />}
      />
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="font-semibold">Documentos do caso</h2>
          <div className="mt-4 grid min-h-64 place-items-center rounded-xl bg-[var(--surface-muted)] p-6 text-center text-sm text-[var(--muted)]">
            O visualizador de PDF será conectado aos documentos demonstrativos.
          </div>
        </section>
        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="font-semibold">Resumo preliminar</h2>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            {audit.summary}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              className="rounded-xl bg-[var(--primary)] px-4 py-3 text-center text-sm font-semibold text-white"
              href={`/auditorias/${audit.id}/analise`}
            >
              Abrir análise
            </Link>
            <Link
              className="rounded-xl border border-[var(--border)] px-4 py-3 text-center text-sm font-semibold"
              href={`/auditorias/${audit.id}/parecer`}
            >
              Abrir minuta
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
