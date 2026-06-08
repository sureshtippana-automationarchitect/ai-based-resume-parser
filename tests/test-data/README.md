# Test Data Directory

This directory is automatically created and managed by the Playwright test suite.

## Purpose

Test data files are generated dynamically during test execution to ensure:
- Test isolation
- Predictable test inputs
- No dependency on external files
- Reproducible test results

## Contents

When tests run, this directory will contain:

- `valid-resume.txt` - Complete resume with all fields
- `no-skills-resume.txt` - Resume missing skills (validation test)
- `no-name-resume.txt` - Resume missing name (validation test)
- `empty-resume.txt` - Empty file (error handling test)
- `exp-test-*.txt` - Experience extraction test files
- `email-test.txt` - Email extraction test
- `phone-test-*.txt` - Phone number extraction tests
- `skills-matching.txt` - Skills dictionary matching test
- `batch-resume-*.txt` - Multiple file processing tests
- `minimal-resume.txt` - Minimal valid resume test

## Cleanup

Test data files are automatically regenerated on each test run. You can safely delete this directory - it will be recreated during the next test execution.

## Manual Cleanup

```bash
# Remove all test data (Windows)
rmdir /s /q tests\test-data

# Remove all test data (Unix/Mac)
rm -rf tests/test-data
```

## Note

Do **not** add test data files manually. All test inputs are programmatically generated within the test suite to ensure consistency and maintainability.

---

**This directory is part of the automated test infrastructure and does not require manual management.**
