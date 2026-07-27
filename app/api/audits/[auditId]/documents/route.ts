export async function POST() {
  return Response.json(
    {
      error: "Upload ainda não configurado.",
      nextStep: "Configurar Supabase Storage com dados fictícios.",
    },
    { status: 501 },
  );
}
