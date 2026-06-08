/**
 * Name Extractor
 * Extracts candidate name from resume text
 */

export class NameExtractor {
  /**
   * Extract name from resume text
   * Strategy: Look for name in first few lines or heading section
   * @param text - Resume text content
   * @returns Extracted name or null
   */
  static extract(text: string): string | null {
    console.log('Extracting name...');
    
    if (!text || text.trim().length === 0) {
      return null;
    }

    // Split text into lines and clean
    const lines = text.split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    if (lines.length === 0) {
      return null;
    }

    // Strategy 1: First line is often the name
    const firstLine = lines[0];
    
    // Check if first line looks like a name (2-4 words, mostly alphabetic)
    const namePattern = /^[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3}$/;
    if (namePattern.test(firstLine)) {
      return firstLine;
    }

    // Strategy 2: Look for common name patterns in first 5 lines
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i];
      
      // Skip lines that are clearly not names
      if (
        line.toLowerCase().includes('resume') ||
        line.toLowerCase().includes('curriculum vitae') ||
        line.toLowerCase().includes('cv') ||
        line.includes('@') ||
        line.match(/\d{3,}/) // Contains 3+ consecutive digits
      ) {
        continue;
      }

      // Check if line matches name pattern
      if (namePattern.test(line)) {
        return line;
      }
    }

    // Strategy 3: Return first line if it contains only letters and spaces
    const alphaSpacePattern = /^[A-Za-z\s]{3,50}$/;
    if (alphaSpacePattern.test(firstLine)) {
      return firstLine;
    }

    return null;
  }
}
