import { PageHeader } from "@/components/shared/page-header";

export default async function OpinionPage({
  params,
}: PageProps<"/auditorias/[auditId]/parecer">) {
  const { auditId } = await params;

  return (
    <>
      <PageHeader
        title="Minuta de parecer"
        description={`Texto demonstrativo do caso ${auditId}, obrigatoriamente sujeito à revisão do profissional habilitado.`}
      />
      <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <label className="grid gap-3 text-sm font-semibold">
          Parecer preliminar
          <textarea
            className="min-h-72 rounded-xl border border-[var(--border)] p-4 font-normal leading-7 outline-none focus:border-[var(--primary)]"
            defaultValue="Após conferência documental do cenário fictício, recomenda-se avaliação do médico auditor quanto à suficiência da justificativa clínica apresentada. Esta minuta possui finalidade exclusivamente demonstrativa e não constitui autorização, negativa, diagnóstico ou prescrição."
          />
        </label>
        <div className="mt-4 flex justify-end">
          <button
            className="rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white"
            type="button"
          >
            Salvar versão demonstrativa
          </button>
        </div>
      </section>
    </>
  );
}
