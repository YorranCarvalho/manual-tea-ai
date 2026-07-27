/**
 * A integração real será criada somente após a validação dos casos e prompts.
 * Manter este módulo server-only impedirá o vazamento da chave no navegador.
 */
export type AiClient = {
  extractDocument(input: { text: string }): Promise<unknown>;
  generateAnalysis(input: {
    extractedData: unknown;
    evidence: unknown[];
  }): Promise<unknown>;
};
