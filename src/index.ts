/**
 * Resume Parser CLI Application
 * Main entry point for the resume parser
 */

import * as path from 'path';
import { ResumeParser } from './parser/resumeParser';

/**
 * Main function to run the resume parser
 */
async function main() {
  console.log('===========================================');
  console.log('    RESUME PARSER - QA Assessment Tool     ');
  console.log('===========================================\n');

  try {
    // Initialize parser
    const parser = new ResumeParser();

    // Path to resumes directory
    const resumesDir = path.join(process.cwd(), 'resumes');

    console.log(`Scanning directory: ${resumesDir}\n`);

    // Parse all resumes in directory
    const results = await parser.parseDirectory(resumesDir);

    // Process and display results
    for (const result of results) {
      console.log('\n===========================================');
      console.log(`File: ${result.file}`);
      console.log('===========================================');

      if (result.success && result.data) {
        // Print extracted JSON
        console.log('\nExtracted Data:');
        console.log(JSON.stringify(result.data, null, 2));

        // Print validation result
        console.log('\nValidation Result:');
        if (result.validation?.isValid) {
          console.log('✓ Schema Validation Passed');
        } else {
          console.log('✗ Schema Validation Failed');
          if (result.validation?.errors) {
            console.log('\nValidation Errors:');
            result.validation.errors.forEach(err => console.log(`  - ${err}`));
          }
        }
      } else {
        console.log(`\n✗ Error: ${result.error}`);
      }
    }

    // Print summary
    parser.printSummary(results);

    // Exit with appropriate code
    const hasFailures = results.some(r => !r.success || !r.validation?.isValid);
    process.exit(hasFailures ? 1 : 0);

  } catch (error) {
    console.error('\n✗ Fatal Error:');
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error('Unknown error occurred');
    }
    process.exit(1);
  }
}

// Run the application
main();
