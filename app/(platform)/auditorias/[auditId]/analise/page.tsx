import { CheckCircle2, CircleAlert, FileSearch } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";

const checks = [
  { label: "Diagnóstico e CID", status: "Identificados", ok: true },
  { label: "Profissional e assinatura", status: "Identificados", ok: true },
  { label: "Terapias solicitadas", status: "Identificadas", ok: true },
  { label: "Justificativa clínica", status: "Requer revisão", ok: false },
];

export default async function AnalysisPage({
  params,
}: PageProps<"/auditorias/[auditId]/analise">) {
  const { auditId } = await params;

  return (
    <>
      <PageHeader
        title="Painel de análise"
        description={`Caso demonstrativo ${auditId}. Os checks abaixo são mockados e ainda não representam validação clínica.`}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold">
            <FileSearch size={19} /> Documento
          </h2>
          <div className="mt-4 grid min-h-96 place-items-center rounded-xl bg-slate-100 p-6 text-center text-sm text-[var(--muted)]">
            Área reservada ao visualizador do laudo ou plano terapêutico.
          </div>
        </section>
        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="font-semibold">Verificações</h2>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {checks.map((check) => (
              <div
                className="flex items-center justify-between gap-4 py-4"
                key={check.label}
              >
                <div className="flex items-center gap-3">
                  {check.ok ? (
                    <CheckCircle2 className="text-emerald-600" size={20} />
                  ) : (
                    <CircleAlert className="text-amber-600" size={20} />
                  )}
                  <span className="text-sm font-medium">{check.label}</span>
                </div>
                <span className="text-xs text-[var(--muted)]">{check.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
            Revisão humana recomendada. A ferramenta não produz decisão
            definitiva.
          </div>
        </section>
      </div>
    </>
  );
}
