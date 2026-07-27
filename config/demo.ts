import type { Audit } from "@/modules/audits/audit.types";

export const demoAudits: Audit[] = [
  {
    id: "demo-001",
    protocol: "DEMO-2026-001",
    patientAlias: "Paciente A.",
    requestDate: "2026-07-24",
    status: "completed",
    recommendation: "compliant",
    summary: "Campos documentais identificados no cenário demonstrativo.",
  },
  {
    id: "demo-002",
    protocol: "DEMO-2026-002",
    patientAlias: "Paciente B.",
    requestDate: "2026-07-25",
    status: "needs_review",
    recommendation: "human_review",
    summary: "Justificativa da intensidade terapêutica requer revisão.",
  },
  {
    id: "demo-003",
    protocol: "DEMO-2026-003",
    patientAlias: "Paciente C.",
    requestDate: "2026-07-26",
    status: "completed",
    recommendation: "insufficient_documentation",
    summary: "Assinatura e carga horária não identificadas.",
  },
];
