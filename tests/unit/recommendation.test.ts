import { describe, expect, it } from "vitest";
import { composeRecommendation } from "@/modules/rules/recommendation";

const validChecks = {
  criticalDocumentFieldsMissing: false,
  conflictingInformation: false,
  clinicalJustificationMissing: false,
  evidenceNotFoundInKnowledgeBase: false,
};

describe("composeRecommendation", () => {
  it("classifica campos críticos ausentes como documentação insuficiente", () => {
    expect(
      composeRecommendation({
        ...validChecks,
        criticalDocumentFieldsMissing: true,
      }),
    ).toBe("insufficient_documentation");
  });

  it("encaminha incertezas para revisão humana", () => {
    expect(
      composeRecommendation({
        ...validChecks,
        clinicalJustificationMissing: true,
      }),
    ).toBe("human_review");
  });

  it("retorna conforme quando os checks objetivos são atendidos", () => {
    expect(composeRecommendation(validChecks)).toBe("compliant");
  });
});
