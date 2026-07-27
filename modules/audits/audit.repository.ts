import type { CreateAuditInput } from "./audit.schema";
import type { Audit } from "./audit.types";

export interface AuditRepository {
  create(input: CreateAuditInput): Promise<Audit>;
  findAll(): Promise<Audit[]>;
  findById(id: string): Promise<Audit | null>;
}
