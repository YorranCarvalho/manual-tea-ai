import { demoAudits } from "@/config/demo";
import { createAuditSchema } from "@/modules/audits/audit.schema";

export async function GET() {
  return Response.json({ data: demoAudits, mode: "demo" });
}

export async function POST(request: Request) {
  const parsed = createAuditSchema.safeParse(await request.json());

  if (!parsed.success) {
    return Response.json(
      { error: "Dados inválidos.", issues: parsed.error.issues },
      { status: 422 },
    );
  }

  return Response.json(
    {
      data: {
        id: crypto.randomUUID(),
        status: "draft",
        ...parsed.data,
      },
      mode: "demo",
    },
    { status: 201 },
  );
}
