import { z } from "zod";

export const analysisResultSchema = z.object({
  recommendation: z.enum([
    "compliant",
    "human_review",
    "insufficient_documentation",
  ]),
  confidence: z.number().min(0).max(1),
  extractedData: z.object({
    diagnosis: z.string().nullable(),
    cid: z.string().nullable(),
    signed: z.boolean().nullable(),
    clinicalJustification: z.boolean().nullable(),
    requestedTherapies: z.array(
      z.object({
        name: z.string(),
        weeklyHours: z.number().nonnegative().nullable(),
        method: z.string().nullable(),
      }),
    ),
  }),
  checks: z.array(
    z.object({
      code: z.string(),
      label: z.string(),
      status: z.enum(["compliant", "warning", "not_found"]),
      explanation: z.string(),
      sourceIds: z.array(z.string()),
    }),
  ),
  summary: z.string(),
  draftOpinion: z.string(),
  limitations: z.array(z.string()),
});

export type AnalysisResult = z.infer<typeof analysisResultSchema>;
