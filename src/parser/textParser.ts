/**
 * Text Parser
 * Parses plain text resume files (.txt)
 */

import * as fs from 'fs';

export class TextParser {
  /**
   * Parse text file and extract content
   * @param filePath - Path to the text file
   * @returns File content as string
   * @throws Error if file cannot be read
   */
  static parse(filePath: string): string {
    try {
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
      }

      // Read file content
      const content = fs.readFileSync(filePath, 'utf-8');

      if (!content || content.trim().length === 0) {
        throw new Error('File is empty');
      }

      return content;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Error reading text file: ${error.message}`);
      }
      throw new Error('Unknown error reading text file');
    }
  }

  /**
   * Check if a file is a text file
   * @param filePath - Path to the file
   * @returns True if file is a text file
   */
  static isTextFile(filePath: string): boolean {
    return filePath.toLowerCase().endsWith('.txt');
  }
}
