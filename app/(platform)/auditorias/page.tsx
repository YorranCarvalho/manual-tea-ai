import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { demoAudits } from "@/config/demo";

export default function AuditsPage() {
  return (
    <>
      <PageHeader
        title="Auditorias"
        description="Histórico dos cenários demonstrativos cadastrados no protótipo."
        action={
          <Link
            className="rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white"
            href="/auditorias/nova"
          >
            Nova auditoria
          </Link>
        }
      />
      <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[var(--surface-muted)] text-xs uppercase tracking-wide text-[var(--muted)]">
            <tr>
              <th className="px-5 py-3">Protocolo</th>
              <th className="px-5 py-3">Paciente fictício</th>
              <th className="px-5 py-3">Data</th>
              <th className="px-5 py-3">Resultado</th>
              <th className="px-5 py-3">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {demoAudits.map((audit) => (
              <tr key={audit.id}>
                <td className="px-5 py-4 font-semibold">{audit.protocol}</td>
                <td className="px-5 py-4">{audit.patientAlias}</td>
                <td className="px-5 py-4">{audit.requestDate}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={audit.recommendation} />
                </td>
                <td className="px-5 py-4">
                  <Link
                    className="font-semibold text-[var(--primary)]"
                    href={`/auditorias/${audit.id}`}
                  >
                    Abrir
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
