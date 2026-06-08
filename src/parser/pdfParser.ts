/**
 * PDF Parser
 * Parses PDF resume files and extracts text content
 */

import * as fs from 'fs';
import pdfParse from 'pdf-parse';

export class PdfParser {
  /**
   * Parse PDF file and extract text
   * @param filePath - Path to the PDF file
   * @returns Extracted text content
   * @throws Error if file cannot be read or parsed
   */
  static async parse(filePath: string): Promise<string> {
    try {
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
      }

      // Read PDF file buffer
      const dataBuffer = fs.readFileSync(filePath);

      // Parse PDF
      const data = await pdfParse(dataBuffer);

      if (!data || !data.text) {
        throw new Error('Failed to extract text from PDF');
      }

      return data.text;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Error parsing PDF: ${error.message}`);
      }
      throw new Error('Unknown error parsing PDF');
    }
  }

  /**
   * Check if a file is a valid PDF
   * @param filePath - Path to the file
   * @returns True if file is a PDF
   */
  static isPdfFile(filePath: string): boolean {
    return filePath.toLowerCase().endsWith('.pdf');
  }
}
