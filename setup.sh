#!/bin/bash

echo "=========================================="
echo "  Resume Parser - Setup Script"
echo "=========================================="
echo ""

echo "Step 1: Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install dependencies"
    exit 1
fi
echo ""

echo "Step 2: Installing Playwright browsers..."
npx playwright install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install Playwright browsers"
    exit 1
fi
echo ""

echo "Step 3: Building the project..."
npm run build
if [ $? -ne 0 ]; then
    echo "Error: Failed to build project"
    exit 1
fi
echo ""

echo "=========================================="
echo "  Setup Complete!"
echo "=========================================="
echo ""
echo "You can now run:"
echo "  - npm start       (to run the parser)"
echo "  - npm test        (to run tests)"
echo "  - npm run dev     (to run in dev mode)"
echo ""
