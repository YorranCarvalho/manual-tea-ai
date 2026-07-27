export type AuditRecommendation =
  | "compliant"
  | "human_review"
  | "insufficient_documentation";

export type AuditStatus =
  | "draft"
  | "uploading"
  | "processing"
  | "completed"
  | "needs_review"
  | "failed"
  | "archived";

export type Audit = {
  id: string;
  protocol: string;
  patientAlias: string;
  requestDate: string;
  status: AuditStatus;
  recommendation: AuditRecommendation;
  summary: string;
};
