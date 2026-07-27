export async function GET() {
  return Response.json({ data: [], mode: "demo" });
}

export async function POST() {
  return Response.json(
    {
      error: "Base documental ainda não configurada.",
      nextStep: "Aguardar referências validadas pela autora e pelo orientador.",
    },
    { status: 501 },
  );
}
