# Example Output

This document shows example outputs from the Resume Parser application.

## Example 1: Valid Resume (All Fields Present)

### Input Resume (sample1.txt)
```
John Doe
Senior QA Engineer

Email: john.doe@gmail.com
Phone: +1 9876543210

Experience: 5 years

Skills: JavaScript, TypeScript, Playwright, Selenium, Cypress
```

### Console Output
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
    "Cypress",
    "JavaScript",
    "Playwright",
    "Selenium",
    "TypeScript"
  ],
  "experienceYears": 5
}

Validation Result:
✓ Schema Validation Passed
```

---

## Example 2: Resume with Missing Optional Fields

### Input Resume
```
Sarah Williams
Skills: Playwright, Automation Testing, JavaScript, Cypress
```

### JSON Output
```json
{
  "name": "Sarah Williams",
  "skills": [
    "Automation Testing",
    "Cypress",
    "JavaScript",
    "Playwright"
  ]
}
```

### Validation
```
✓ Schema Validation Passed
```

Note: Email, phone, and experienceYears are optional fields.

---

## Example 3: Invalid Resume (Missing Required Fields)

### Input Resume
```
Email: test@example.com
Phone: 555-123-4567

Some text content without name or skills.
```

### JSON Output
```json
{
  "name": null,
  "email": "test@example.com",
  "phone": "555-123-4567",
  "skills": []
}
```

### Validation
```
✗ Schema Validation Failed

Validation Errors:
  - : must have required property 'name'
  - /skills: must NOT have fewer than 1 items
```

---

## Example 4: Batch Processing Summary

### Multiple Files
```
resumes/
├── resume1.txt (valid)
├── resume2.txt (valid)
├── resume3.txt (invalid - no skills)
├── resume4.pdf (valid)
└── resume5.txt (valid)
```

### Summary Output
```
----------------------------------
Resume Parsing Summary
----------------------------------
Total Files: 5
Passed: 4
Failed: 1
----------------------------------
```

---

## Example 5: Various Phone Number Formats

All these formats are successfully extracted:

| Format | Example |
|--------|---------|
| International | `+1 9876543210` |
| US Format | `(555) 123-4567` |
| Dash Format | `555-123-4567` |
| Dot Format | `555.123.4567` |
| Plain | `9876543210` |

---

## Example 6: Skills Detection

The parser recognizes 50+ skills from its dictionary:

**Input Text:**
```
Proficient in JavaScript, TypeScript, and Python.
Experience with Playwright, Selenium, and Cypress.
Skilled in API Testing using Postman.
Familiar with Docker, Kubernetes, and Jenkins.
```

**Extracted Skills:**
```json
{
  "skills": [
    "API Testing",
    "Cypress",
    "Docker",
    "JavaScript",
    "Jenkins",
    "Kubernetes",
    "Playwright",
    "Postman",
    "Python",
    "Selenium",
    "TypeScript"
  ]
}
```

---

## Example 7: Experience Patterns

Various ways to express experience are recognized:

| Input Text | Extracted Years |
|------------|-----------------|
| "5 years experience" | 5 |
| "7+ years" | 7 |
| "Experience: 8 years" | 8 |
| "10 years of experience" | 10 |
| "3 years in automation testing" | 3 |
| "6+ years in QA" | 6 |

---

## Error Messages

### File Not Found
```
✗ Error: Failed to parse resume: File not found: /path/to/resume.pdf
```

### Empty File
```
✗ Error: Failed to parse resume: File is empty
```

### Unsupported Format
```
✗ Error: Unsupported file format. Only PDF and TXT files are supported.
```

### Corrupted PDF
```
✗ Error: Failed to parse resume: Error parsing PDF: Invalid PDF structure
```

---

## Complete Application Flow

```
User runs: npm start
    ↓
Application scans /resumes folder
    ↓
For each file:
  → Read file content (PDF or TXT)
  → Extract name
  → Extract email
  → Extract phone
  → Extract skills
  → Extract experience
  → Generate JSON
  → Validate against schema
  → Print results
    ↓
Generate summary report
    ↓
Exit with status code (0 = success, 1 = failures)
```

---

## Test Output Example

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

----------------------------------
Resume Parser Test Summary
----------------------------------
All test cases executed successfully
----------------------------------
```

---

**Note**: All output examples are formatted for readability. Actual console output may vary slightly depending on terminal settings.
