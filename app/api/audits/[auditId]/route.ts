import { demoAudits } from "@/config/demo";

export async function GET(
  _request: Request,
  context: RouteContext<"/api/audits/[auditId]">,
) {
  const { auditId } = await context.params;
  const audit = demoAudits.find((item) => item.id === auditId);

  if (!audit) {
    return Response.json({ error: "Auditoria não encontrada." }, { status: 404 });
  }

  return Response.json({ data: audit, mode: "demo" });
}
