import type { AuditRepository } from "./audit.repository";
import { createAuditSchema, type CreateAuditInput } from "./audit.schema";

export class AuditService {
  constructor(private readonly repository: AuditRepository) {}

  create(input: CreateAuditInput) {
    return this.repository.create(createAuditSchema.parse(input));
  }

  list() {
    return this.repository.findAll();
  }

  findById(id: string) {
    return this.repository.findById(id);
  }
}
