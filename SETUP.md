# Setup Instructions

## Initial Setup

Before you can use the Resume Parser, you need to install the required dependencies. The TypeScript errors you see in the editor are **expected** until you complete the setup.

### Quick Setup (Recommended)

**Windows:**
```bash
setup.bat
```

**Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

### Manual Setup

If you prefer to run the commands manually:

```bash
# Step 1: Install dependencies
npm install

# Step 2: Install Playwright browsers
npx playwright install

# Step 3: Build the project
npm run build
```

## Why Am I Seeing Errors?

The errors you see are due to missing npm packages:

### Common Errors Before Setup:

❌ **Cannot find module '@playwright/test'**
- **Cause**: Playwright package not installed
- **Fix**: Run `npm install`

❌ **Cannot find name 'process'** or **Cannot find name 'console'**
- **Cause**: @types/node not installed
- **Fix**: Run `npm install` (it's in devDependencies)

❌ **Cannot find name 'path'** or **Cannot find name 'fs'**
- **Cause**: Node.js type definitions missing
- **Fix**: Run `npm install` to install @types/node

❌ **Cannot find name '__dirname'**
- **Cause**: TypeScript doesn't know about Node.js globals
- **Fix**: Run `npm install` to get proper type definitions

### After Running `npm install`

All these errors will disappear automatically once the dependencies are installed. The project includes:
- `@types/node` - Node.js type definitions
- `@playwright/test` - Playwright testing framework
- `typescript` - TypeScript compiler
- And all other required packages

## Verification

After setup is complete, verify everything works:

```bash
# Check build
npm run build

# Run tests
npm test

# Run the parser
npm start
```

If you see:
```
===========================================
    RESUME PARSER - QA Assessment Tool
===========================================
```

Then your setup is successful! ✅

## Troubleshooting

### "npm: command not found"
You need to install Node.js first:
- Download from: https://nodejs.org/
- Install the LTS version
- Restart your terminal

### Permission Errors (Mac/Linux)
If you get permission errors running the setup script:
```bash
chmod +x setup.sh
./setup.sh
```

### Build Errors After Installation
Try cleaning and rebuilding:
```bash
# Remove old build
rm -rf dist/

# Rebuild
npm run build
```

### Test Failures
Make sure Playwright browsers are installed:
```bash
npx playwright install
```

## Next Steps

Once setup is complete:

1. ✅ Add resume files to the `/resumes` folder
2. ✅ Run `npm start` to parse resumes
3. ✅ Run `npm test` to verify functionality
4. ✅ Review output and results

See [QUICKSTART.md](QUICKSTART.md) for usage instructions.
