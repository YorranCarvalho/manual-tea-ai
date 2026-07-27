export async function PUT(
  _request: Request,
  context: RouteContext<"/api/audits/[auditId]/opinion">,
) {
  const { auditId } = await context.params;

  return Response.json(
    {
      auditId,
      error: "Persistência do parecer ainda não configurada.",
    },
    { status: 501 },
  );
}
