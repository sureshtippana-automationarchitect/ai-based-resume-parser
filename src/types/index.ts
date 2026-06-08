/**
 * Type definitions for Resume Parser
 */

/**
 * Supported file types for resume parsing
 */
export type ResumeFileType = 'pdf' | 'txt';

/**
 * Resume data structure
 */
export interface Resume {
  name: string | null;
  email?: string | null;
  phone?: string | null;
  skills: string[];
  experienceYears?: number | null;
}

/**
 * Parser configuration options
 */
export interface ParserConfig {
  resumesDirectory?: string;
  outputFormat?: 'json' | 'console';
  validateSchema?: boolean;
}

/**
 * Error types for resume parsing
 */
export enum ParserErrorType {
  FILE_NOT_FOUND = 'FILE_NOT_FOUND',
  UNSUPPORTED_FORMAT = 'UNSUPPORTED_FORMAT',
  PARSING_ERROR = 'PARSING_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  EMPTY_FILE = 'EMPTY_FILE',
}

/**
 * Custom error class for parser errors
 */
export class ParserError extends Error {
  constructor(
    public type: ParserErrorType,
    message: string,
    public filePath?: string
  ) {
    super(message);
    this.name = 'ParserError';
  }
}
