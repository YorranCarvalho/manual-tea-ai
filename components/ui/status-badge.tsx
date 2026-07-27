import { cn } from "@/lib/utils/cn";
import type { AuditRecommendation } from "@/modules/audits/audit.types";

const labels: Record<AuditRecommendation, string> = {
  compliant: "Conforme",
  human_review: "Revisão humana",
  insufficient_documentation: "Documentação insuficiente",
};

export function StatusBadge({
  status,
}: {
  status: AuditRecommendation;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
        status === "compliant" && "bg-emerald-100 text-emerald-800",
        status === "human_review" && "bg-amber-100 text-amber-800",
        status === "insufficient_documentation" &&
          "bg-slate-200 text-slate-700",
      )}
    >
      {labels[status]}
    </span>
  );
}
