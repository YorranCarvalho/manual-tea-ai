import type { AuditRecommendation } from "@/modules/audits/audit.types";

export type DeterministicChecks = {
  criticalDocumentFieldsMissing: boolean;
  conflictingInformation: boolean;
  clinicalJustificationMissing: boolean;
  evidenceNotFoundInKnowledgeBase: boolean;
};

export function composeRecommendation(
  checks: DeterministicChecks,
): AuditRecommendation {
  if (checks.criticalDocumentFieldsMissing) {
    return "insufficient_documentation";
  }

  if (
    checks.conflictingInformation ||
    checks.clinicalJustificationMissing ||
    checks.evidenceNotFoundInKnowledgeBase
  ) {
    return "human_review";
  }

  return "compliant";
}
