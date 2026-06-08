/**
 * Experience Extractor
 * Extracts years of experience from resume text
 */

export class ExperienceExtractor {
  /**
   * Extract years of experience from resume text
   * Matches patterns like:
   * - "5 years experience"
   * - "7+ years"
   * - "Experience: 8 years"
   * - "10 years of experience"
   * @param text - Resume text content
   * @returns Years of experience or null
   */
  static extract(text: string): number | null {
    console.log('Extracting experience...');
    
    if (!text || text.trim().length === 0) {
      return null;
    }

    // Pattern 1: X years (of) experience
    const pattern1 = /(\d+)\+?\s*years?\s*(?:of\s*)?experience/gi;
    const match1 = pattern1.exec(text);
    if (match1) {
      return parseInt(match1[1], 10);
    }

    // Pattern 2: Experience: X years
    const pattern2 = /experience\s*:?\s*(\d+)\+?\s*years?/gi;
    const match2 = pattern2.exec(text);
    if (match2) {
      return parseInt(match2[1], 10);
    }

    // Pattern 3: X+ years
    const pattern3 = /(\d+)\+\s*years?/gi;
    const match3 = pattern3.exec(text);
    if (match3) {
      return parseInt(match3[1], 10);
    }

    // Pattern 4: Years of experience: X
    const pattern4 = /years?\s*(?:of\s*)?experience\s*:?\s*(\d+)/gi;
    const match4 = pattern4.exec(text);
    if (match4) {
      return parseInt(match4[1], 10);
    }

    // Pattern 5: X years in [field/role]
    const pattern5 = /(\d+)\+?\s*years?\s+(?:in|as|of)/gi;
    const match5 = pattern5.exec(text);
    if (match5) {
      const years = parseInt(match5[1], 10);
      // Only return if it's a reasonable number (0-50 years)
      if (years >= 0 && years <= 50) {
        return years;
      }
    }

    return null;
  }
}
