/**
 * Resume Parser
 * Main parser that orchestrates the extraction of resume data
 */

import * as fs from 'fs';
import * as path from 'path';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { PdfParser } from './pdfParser';
import { TextParser } from './textParser';
import { NameExtractor } from '../extractors/nameExtractor';
import { SkillsExtractor } from '../extractors/skillsExtractor';
import { ExperienceExtractor } from '../extractors/experienceExtractor';
import { ContactExtractor } from '../extractors/contactExtractor';
import resumeSchema from '../schema/resume.schema.json';

/**
 * Interface for parsed resume data
 */
export interface ResumeData {
  name: string | null;
  email?: string | null;
  phone?: string | null;
  skills: string[];
  experienceYears?: number | null;
}

/**
 * Interface for validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errors?: string[];
}

/**
 * Interface for parsing result with summary
 */
export interface ParsingResult {
  file: string;
  success: boolean;
  data?: ResumeData;
  validation?: ValidationResult;
  error?: string;
}

export class ResumeParser {
  private ajv: Ajv;

  constructor() {
    // Initialize AJV with JSON schema
    this.ajv = new Ajv({ allErrors: true });
    addFormats(this.ajv);
    this.ajv.addSchema(resumeSchema, 'resume');
  }

  /**
   * Parse a single resume file
   * @param filePath - Path to the resume file
   * @returns Parsed resume data
   */
  async parseResume(filePath: string): Promise<ResumeData> {
    console.log(`\nReading resume: ${path.basename(filePath)}...`);

    try {
      // Extract text based on file type
      let text: string;

      if (PdfParser.isPdfFile(filePath)) {
        text = await PdfParser.parse(filePath);
      } else if (TextParser.isTextFile(filePath)) {
        text = TextParser.parse(filePath);
      } else {
        throw new Error('Unsupported file format. Only PDF and TXT files are supported.');
      }

      // Extract information
      const name = NameExtractor.extract(text);
      const { email, phone } = ContactExtractor.extractContact(text);
      const skills = SkillsExtractor.extract(text);
      const experienceYears = ExperienceExtractor.extract(text);

      console.log('Generating JSON...');

      // Build resume data object
      const resumeData: ResumeData = {
        name,
        skills
      };

      // Add optional fields if they exist
      if (email) {
        resumeData.email = email;
      }
      if (phone) {
        resumeData.phone = phone;
      }
      if (experienceYears !== null) {
        resumeData.experienceYears = experienceYears;
      }

      return resumeData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to parse resume: ${error.message}`);
      }
      throw new Error('Unknown error occurred while parsing resume');
    }
  }

  /**
   * Validate resume data against JSON schema
   * @param data - Resume data to validate
   * @returns Validation result
   */
  validateResumeData(data: ResumeData): ValidationResult {
    const validate = this.ajv.getSchema('resume');
    
    if (!validate) {
      throw new Error('Schema not found');
    }

    const isValid = validate(data) as boolean;

    if (!isValid && validate.errors) {
      const errors = validate.errors.map(err => {
        const field = err.instancePath || 'data';
        return `${field}: ${err.message}`;
      });

      return {
        isValid: false,
        errors
      };
    }

    return {
      isValid: true
    };
  }

  /**
   * Parse and validate a resume file
   * @param filePath - Path to the resume file
   * @returns Parsing result with validation
   */
  async parseAndValidate(filePath: string): Promise<ParsingResult> {
    try {
      const data = await this.parseResume(filePath);
      const validation = this.validateResumeData(data);

      return {
        file: path.basename(filePath),
        success: true,
        data,
        validation
      };
    } catch (error) {
      return {
        file: path.basename(filePath),
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Parse all resumes in a directory
   * @param dirPath - Path to the directory containing resumes
   * @returns Array of parsing results
   */
  async parseDirectory(dirPath: string): Promise<ParsingResult[]> {
    if (!fs.existsSync(dirPath)) {
      throw new Error(`Directory not found: ${dirPath}`);
    }

    const files = fs.readdirSync(dirPath);
    const resumeFiles = files.filter(file => 
      file.toLowerCase().endsWith('.pdf') || file.toLowerCase().endsWith('.txt')
    );

    if (resumeFiles.length === 0) {
      console.log('No resume files found in directory.');
      return [];
    }

    const results: ParsingResult[] = [];

    for (const file of resumeFiles) {
      const filePath = path.join(dirPath, file);
      const result = await this.parseAndValidate(filePath);
      results.push(result);
    }

    return results;
  }

  /**
   * Print summary of parsing results
   * @param results - Array of parsing results
   */
  printSummary(results: ParsingResult[]): void {
    console.log('\n----------------------------------');
    console.log('Resume Parsing Summary');
    console.log('----------------------------------');
    console.log(`Total Files: ${results.length}`);
    
    const passed = results.filter(r => r.success && r.validation?.isValid).length;
    const failed = results.length - passed;
    
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log('----------------------------------\n');
  }
}
