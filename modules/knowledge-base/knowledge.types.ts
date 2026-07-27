export type KnowledgeDocument = {
  id: string;
  title: string;
  type: "manual" | "regulation" | "scientific_reference";
  version: string;
  source: string;
  active: boolean;
  indexStatus: "pending" | "processing" | "indexed" | "failed";
};
