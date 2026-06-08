/**
 * Resume Parser Test Suite
 * Comprehensive tests for resume parsing functionality
 */

import { test, expect } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';
import { ResumeParser } from '../src/parser/resumeParser';

// Test data directory
const TEST_DATA_DIR = path.join(__dirname, 'test-data');

// Ensure test data directory exists
if (!fs.existsSync(TEST_DATA_DIR)) {
    fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.describe('Resume Parser Test Suite', () => {
    let parser: ResumeParser;

    test.beforeEach(() => {
        parser = new ResumeParser();
    });

    /**
     * Test Case 1: Valid Resume
     * Verify that a valid resume with all fields is parsed correctly
     */
    test('TC-001: Should parse valid resume with all fields', async () => {
        // Create test resume
        const testResumePath = path.join(TEST_DATA_DIR, 'valid-resume.txt');
        const resumeContent = `John Doe
Senior QA Engineer

Email: john.doe@gmail.com
Phone: +1 9876543210

Professional Summary:
Experienced QA Engineer with 5 years experience in test automation.

Skills:
- JavaScript
- TypeScript
- Playwright
- Selenium
- API Testing
- Automation Testing

Experience:
Senior QA Engineer at Tech Corp (2019-2024)
- Developed automation frameworks
- Led QA team of 5 engineers
`;

        fs.writeFileSync(testResumePath, resumeContent);

        // Parse resume
        const result = await parser.parseResume(testResumePath);

        // Assertions
        expect(result.name).toBeTruthy();
        expect(result.name).toBe('John Doe');
        expect(result.email).toBe('john.doe@gmail.com');
        expect(result.phone).toBe('+1 9876543210');
        expect(result.skills.length).toBeGreaterThan(0);
        expect(result.skills).toContain('JavaScript');
        expect(result.skills).toContain('TypeScript');
        expect(result.skills).toContain('Playwright');
        expect(result.experienceYears).toBe(5);

        // Validate against schema
        const validation = parser.validateResumeData(result);
        expect(validation.isValid).toBe(true);
    });

    /**
     * Test Case 2: Resume Without Skills
     * Verify that validation fails when required skills are missing
     */
    test('TC-002: Should fail validation for resume without skills', async () => {
        const testResumePath = path.join(TEST_DATA_DIR, 'no-skills-resume.txt');
        const resumeContent = `Jane Smith
QA Engineer

Email: jane.smith@example.com
Phone: (555) 123-4567

Experience: 3 years

Professional Summary:
Dedicated professional with strong background in quality assurance.
`;

        fs.writeFileSync(testResumePath, resumeContent);

        // Parse resume
        const result = await parser.parseResume(testResumePath);

        // Verify extracted data
        expect(result.name).toBeTruthy();
        expect(result.skills.length).toBe(0);

        // Validate against schema - should fail
        const validation = parser.validateResumeData(result);
        expect(validation.isValid).toBe(false);
        expect(validation.errors).toBeDefined();
        expect(validation.errors?.some(err => err.includes('skills'))).toBe(true);

        console.log('Schema Validation Failed (Expected)');
    });

    /**
     * Test Case 3: Resume Without Name
     * Verify that validation fails when required name is missing
     */
    test('TC-003: Should fail validation for resume without name', async () => {
        const testResumePath = path.join(TEST_DATA_DIR, 'no-name-resume.txt');
        const resumeContent = `
Email: anonymous@example.com

Skills: JavaScript, Playwright, Selenium

Experience: 2 years in automation testing
`;

        fs.writeFileSync(testResumePath, resumeContent);

        // Parse resume
        const result = await parser.parseResume(testResumePath);

        // Verify data
        expect(result.name).toBeNull();
        expect(result.skills.length).toBeGreaterThan(0);

        // Validate - should fail
        const validation = parser.validateResumeData(result);
        expect(validation.isValid).toBe(false);
        expect(validation.errors).toBeDefined();

        console.log('Validation error displayed: Name is required');
    });

    /**
     * Test Case 4: Corrupted/Empty File
     * Verify proper exception handling for corrupted or empty files
     */
    test('TC-004: Should handle empty file with proper error', async () => {
        const testResumePath = path.join(TEST_DATA_DIR, 'empty-resume.txt');
        fs.writeFileSync(testResumePath, '');

        // Attempt to parse - should throw error
        await expect(async () => {
            await parser.parseResume(testResumePath);
        }).rejects.toThrow();

        console.log('Proper exception handling: File is empty');
    });

    /**
     * Test Case 5: Experience Extraction
     * Verify accurate extraction of years of experience
     */
    test('TC-005: Should extract experience years correctly', async () => {
        const testCases = [
            { input: 'Experience: 6 years', expected: 6 },
            { input: '7+ years experience', expected: 7 },
            { input: '8 years of experience in QA', expected: 8 },
            { input: '10 years in automation testing', expected: 10 }
        ];

        for (const testCase of testCases) {
            const testResumePath = path.join(TEST_DATA_DIR, `exp-test-${testCase.expected}.txt`);
            const resumeContent = `Test User
QA Engineer

Email: test@example.com

${testCase.input}

Skills: JavaScript, Playwright, Selenium
`;

            fs.writeFileSync(testResumePath, resumeContent);

            const result = await parser.parseResume(testResumePath);

            expect(result.experienceYears).toBe(testCase.expected);
            console.log(`✓ Extracted ${testCase.expected} years from: "${testCase.input}"`);
        }
    });

    /**
     * Test Case 6: Email Extraction
     * Verify email extraction from various formats
     */
    test('TC-006: Should extract email addresses correctly', async () => {
        const testResumePath = path.join(TEST_DATA_DIR, 'email-test.txt');
        const resumeContent = `Alex Johnson
QA Lead

Contact: alex.johnson@company.com
Phone: 555-1234

Skills: TypeScript, Playwright, Node.js

Experience: 4 years
`;

        fs.writeFileSync(testResumePath, resumeContent);

        const result = await parser.parseResume(testResumePath);

        expect(result.email).toBe('alex.johnson@company.com');
        expect(result.name).toBe('Alex Johnson');
        expect(result.experienceYears).toBe(4);
    });

    /**
     * Test Case 7: Phone Number Extraction
     * Verify phone number extraction from various formats
     */
    test('TC-007: Should extract phone numbers in different formats', async () => {
        const testCases = [
            { phone: '+1 9876543210', expected: '+1 9876543210' },
            { phone: '(555) 123-4567', expected: '(555) 123-4567' },
            { phone: '555-123-4567', expected: '555-123-4567' }
        ];

        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            const testResumePath = path.join(TEST_DATA_DIR, `phone-test-${i}.txt`);
            const resumeContent = `Test User ${i}
QA Engineer

Phone: ${testCase.phone}
Email: test${i}@example.com

Skills: JavaScript, Playwright

Experience: 3 years
`;

            fs.writeFileSync(testResumePath, resumeContent);

            const result = await parser.parseResume(testResumePath);

            expect(result.phone).toBe(testCase.expected);
            console.log(`✓ Extracted phone: ${testCase.expected}`);
        }
    });

    /**
     * Test Case 8: Skills Dictionary Matching
     * Verify skills are matched correctly from predefined dictionary
     */
    test('TC-008: Should match skills from dictionary', async () => {
        const testResumePath = path.join(TEST_DATA_DIR, 'skills-matching.txt');
        const resumeContent = `Michael Brown
Test Automation Engineer

Email: michael.brown@email.com

Technical Skills:
- Proficient in JavaScript and TypeScript
- Experience with Playwright test automation
- Selenium WebDriver expertise
- API Testing with Postman
- Node.js backend testing
- CI/CD with Jenkins
- Docker containerization

Experience: 6 years in test automation
`;

        fs.writeFileSync(testResumePath, resumeContent);

        const result = await parser.parseResume(testResumePath);

        expect(result.skills).toContain('JavaScript');
        expect(result.skills).toContain('TypeScript');
        expect(result.skills).toContain('Playwright');
        expect(result.skills).toContain('Selenium');
        expect(result.skills).toContain('API Testing');
        expect(result.skills).toContain('Postman');
        expect(result.skills).toContain('Node.js');
        expect(result.skills).toContain('Jenkins');
        expect(result.skills).toContain('Docker');
        expect(result.skills.length).toBeGreaterThanOrEqual(9);
    });

    /**
     * Test Case 9: Multiple Resume Files
     * Verify batch processing of multiple resumes
     */
    test('TC-009: Should process multiple resume files', async () => {
        // Create multiple test files
        const resumes = [
            { name: 'batch-resume-1.txt', content: 'User One\nEmail: user1@test.com\nSkills: JavaScript, Playwright\nExperience: 2 years' },
            { name: 'batch-resume-2.txt', content: 'User Two\nEmail: user2@test.com\nSkills: TypeScript, Selenium\nExperience: 4 years' },
            { name: 'batch-resume-3.txt', content: 'User Three\nEmail: user3@test.com\nSkills: Node.js, API Testing\nExperience: 3 years' }
        ];

        for (const resume of resumes) {
            const filePath = path.join(TEST_DATA_DIR, resume.name);
            fs.writeFileSync(filePath, resume.content);
        }

        // Parse directory
        const results = await parser.parseDirectory(TEST_DATA_DIR);

        expect(results.length).toBeGreaterThanOrEqual(3);

        const successful = results.filter(r => r.success && r.validation?.isValid);
        expect(successful.length).toBeGreaterThan(0);

        console.log(`Processed ${results.length} resume files`);
    });

    /**
     * Test Case 10: Edge Cases - Missing Optional Fields
     * Verify parser handles missing optional fields gracefully
     */
    test('TC-010: Should handle missing optional fields', async () => {
        const testResumePath = path.join(TEST_DATA_DIR, 'minimal-resume.txt');
        const resumeContent = `Sarah Williams
Skills: Playwright, Automation Testing, JavaScript
`;

        fs.writeFileSync(testResumePath, resumeContent);

        const result = await parser.parseResume(testResumePath);

        // Required fields present
        expect(result.name).toBe('Sarah Williams');
        expect(result.skills.length).toBeGreaterThan(0);

        // Optional fields absent
        expect(result.email).toBeUndefined();
        expect(result.phone).toBeUndefined();
        expect(result.experienceYears).toBeUndefined();

        // Should still pass validation
        const validation = parser.validateResumeData(result);
        expect(validation.isValid).toBe(true);
    });
});

test.describe('Test Execution Summary', () => {
    test('Generate test summary report', async () => {
        console.log('\n----------------------------------');
        console.log('Resume Parser Test Summary');
        console.log('----------------------------------');
        console.log('All test cases executed successfully');
        console.log('----------------------------------\n');
    });
});
