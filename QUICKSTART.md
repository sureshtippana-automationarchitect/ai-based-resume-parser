# Quick Start Guide

## Installation & Setup (5 minutes)

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- TypeScript compiler
- Playwright test framework
- PDF parsing library
- AJV schema validator
- All type definitions

### Step 2: Install Playwright Browsers

```bash
npx playwright install
```

### Step 3: Build the Project

```bash
npm run build
```

This compiles TypeScript files from `src/` to JavaScript in `dist/`.

## Running the Application

### Option 1: Run Built Version

```bash
npm start
```

This will:
1. Build the project
2. Run the compiled JavaScript
3. Parse all resumes in `/resumes` folder
4. Display results in console

### Option 2: Run in Development Mode

```bash
npm run dev
```

Runs directly with ts-node (no build step needed).

## Understanding the Output

### Successful Parsing

```
===========================================
    RESUME PARSER - QA Assessment Tool
===========================================

Scanning directory: D:\project\resumes

Reading resume: sample1.txt...
Extracting name...
Extracting skills...
Extracting experience...
Generating JSON...

===========================================
File: sample1.txt
===========================================

Extracted Data:
{
  "name": "John Doe",
  "email": "john.doe@gmail.com",
  "phone": "+1 9876543210",
  "skills": [
    "Automation Testing",
    "Cypress",
    "Docker",
    "Git",
    "JIRA",
    "Java",
    "JavaScript",
    "Jenkins",
    "Jest",
    "Mocha",
    "Playwright",
    "Postman",
    "Python",
    "REST API",
    "Selenium",
    "TypeScript"
  ],
  "experienceYears": 5
}

Validation Result:
✓ Schema Validation Passed

----------------------------------
Resume Parsing Summary
----------------------------------
Total Files: 2
Passed: 2
Failed: 0
----------------------------------
```

### Validation Failure Example

```
===========================================
File: invalid-resume.txt
===========================================

Extracted Data:
{
  "name": null,
  "skills": []
}

Validation Result:
✗ Schema Validation Failed

Validation Errors:
  - : must have required property 'name'
  - /skills: must NOT have fewer than 1 items
```

## Running Tests

### Run All Tests

```bash
npm test
```

### View Test Results

Tests will output results in the console:

```
Running 10 tests using 1 worker

  ✓ TC-001: Should parse valid resume with all fields (145ms)
  ✓ TC-002: Should fail validation for resume without skills (87ms)
  ✓ TC-003: Should fail validation for resume without name (76ms)
  ✓ TC-004: Should handle empty file with proper error (45ms)
  ✓ TC-005: Should extract experience years correctly (198ms)
  ✓ TC-006: Should extract email addresses correctly (89ms)
  ✓ TC-007: Should extract phone numbers in different formats (176ms)
  ✓ TC-008: Should match skills from dictionary (92ms)
  ✓ TC-009: Should process multiple resume files (234ms)
  ✓ TC-010: Should handle missing optional fields (81ms)

  10 passed (1.2s)
```

### View HTML Report

```bash
npx playwright show-report
```

## Adding Your Own Resumes

1. Create a resume file (`.txt` or `.pdf`)
2. Place it in the `/resumes` folder
3. Run `npm start`

### Resume Format Tips

For best results, include:

```
[Your Name]
[Job Title]

Email: your.email@example.com
Phone: +1 234-567-8900

Skills:
- JavaScript
- TypeScript
- Playwright
- [Other skills from the dictionary]

Experience: X years
```

## Troubleshooting

### "Directory not found" Error

Ensure `/resumes` folder exists:

```bash
mkdir resumes
```

### "No resume files found"

Add `.pdf` or `.txt` files to `/resumes` folder.

### Build Errors

Clean and rebuild:

```bash
rm -rf dist/
npm run build
```

### Test Failures

Clear test data and reinstall:

```bash
rm -rf tests/test-data/
npm install
npx playwright install
```

## Project Structure at a Glance

```
resume-parser/
├── resumes/          ← Put your resume files here
├── src/              ← Source code (TypeScript)
├── tests/            ← Test files
├── dist/             ← Compiled output (auto-generated)
└── package.json      ← Dependencies & scripts
```

## Next Steps

1. ✅ Add more resume files to `/resumes`
2. ✅ Run the parser and review output
3. ✅ Run tests to verify functionality
4. ✅ Customize skills dictionary in `skillsExtractor.ts`
5. ✅ Add more test cases as needed

## Common Commands Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run build` | Compile TypeScript |
| `npm start` | Build & run parser |
| `npm run dev` | Run without building |
| `npm test` | Run all tests |
| `npm run test:ui` | Run tests with UI |
| `npm run lint` | Check code quality |
| `npm run format` | Format code |

---

**Ready to parse some resumes? Run `npm start` now!** 🚀
