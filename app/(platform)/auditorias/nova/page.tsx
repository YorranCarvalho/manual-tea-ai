import { FileUp, Info } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";

export default function NewAuditPage() {
  return (
    <>
      <PageHeader
        title="Nova auditoria"
        description="Cadastre os dados básicos e selecione documentos exclusivamente fictícios."
      />
      <form className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="mb-5 font-semibold">Dados da solicitação</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Protocolo
              <input
                className="rounded-xl border border-[var(--border)] px-3 py-2.5 outline-none focus:border-[var(--primary)]"
                defaultValue="DEMO-2026-004"
                name="protocol"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Identificação fictícia
              <input
                className="rounded-xl border border-[var(--border)] px-3 py-2.5 outline-none focus:border-[var(--primary)]"
                name="patientAlias"
                placeholder="Ex.: Paciente D."
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Data da solicitação
              <input
                className="rounded-xl border border-[var(--border)] px-3 py-2.5"
                name="requestDate"
                type="date"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Tipo
              <select
                className="rounded-xl border border-[var(--border)] px-3 py-2.5"
                name="requestType"
              >
                <option value="therapy_review">Revisão terapêutica</option>
              </select>
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="mb-5 font-semibold">Documentos</h2>
          <label className="grid min-h-48 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-muted)] p-6 text-center">
            <span>
              <FileUp className="mx-auto mb-3 text-[var(--primary)]" />
              <strong className="block text-sm">Selecionar PDFs fictícios</strong>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                O upload será conectado na fase de persistência
              </span>
            </span>
            <input className="sr-only" disabled multiple type="file" />
          </label>
          <p className="mt-4 flex gap-2 text-xs leading-5 text-[var(--muted)]">
            <Info className="mt-0.5 shrink-0" size={15} />
            Não utilize nomes, laudos ou informações de pacientes reais.
          </p>
        </section>
      </form>
    </>
  );
}
