import { z } from "zod";

export const createAuditSchema = z.object({
  protocol: z.string().trim().min(3).max(50),
  patientAlias: z.string().trim().min(2).max(80),
  requestDate: z.iso.date(),
  requestType: z.literal("therapy_review"),
});

export type CreateAuditInput = z.infer<typeof createAuditSchema>;
