export type ParsedDocumentPage = {
  page: number;
  text: string;
};

export type ParsedDocument = {
  filename: string;
  pages: ParsedDocumentPage[];
};

export interface DocumentParser {
  parse(file: ArrayBuffer, filename: string): Promise<ParsedDocument>;
}
