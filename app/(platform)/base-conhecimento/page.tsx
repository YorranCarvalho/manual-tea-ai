import { BookOpenCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";

export default function KnowledgeBasePage() {
  return (
    <>
      <PageHeader
        title="Base de conhecimento"
        description="Referências aprovadas que futuramente sustentarão a recuperação de evidências e as citações."
      />
      <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <div className="flex items-start gap-4 rounded-xl bg-[var(--surface-muted)] p-5">
          <BookOpenCheck className="shrink-0 text-[var(--primary)]" />
          <div>
            <h2 className="font-semibold">Nenhum documento indexado</h2>
            <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
              O manual, as normas e as referências científicas serão cadastrados
              somente após validação da autora e do orientador.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
