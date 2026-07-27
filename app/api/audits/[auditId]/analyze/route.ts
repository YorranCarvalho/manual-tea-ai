export async function POST(
  _request: Request,
  context: RouteContext<"/api/audits/[auditId]/analyze">,
) {
  const { auditId } = await context.params;

  return Response.json(
    {
      auditId,
      error: "Pipeline de análise ainda não configurado.",
      nextStep: "Validar regras e casos fictícios antes da integração com IA.",
    },
    { status: 501 },
  );
}
