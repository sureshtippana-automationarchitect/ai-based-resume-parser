/**
 * Contact Extractor
 * Extracts email and phone number from resume text
 */

export class ContactExtractor {
  /**
   * Extract email address from resume text
   * @param text - Resume text content
   * @returns Email address or null
   */
  static extractEmail(text: string): string | null {
    if (!text || text.trim().length === 0) {
      return null;
    }

    // Email regex pattern
    const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const matches = text.match(emailPattern);

    if (matches && matches.length > 0) {
      // Return the first valid email found
      return matches[0];
    }

    return null;
  }

  /**
   * Extract phone number from resume text
   * Matches various phone formats:
   * - +1 9876543210
   * - (555) 123-4567
   * - 555-123-4567
   * - +44 20 7946 0958
   * @param text - Resume text content
   * @returns Phone number or null
   */
  static extractPhone(text: string): string | null {
    if (!text || text.trim().length === 0) {
      return null;
    }

    // Phone regex patterns (in order of preference)
    const phonePatterns = [
      // International format: +1 9876543210
      /\+\d{1,3}\s?\d{10}/,
      // With country code: +1 (555) 123-4567
      /\+\d{1,3}\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/,
      // US format: (555) 123-4567
      /\(\d{3}\)\s?\d{3}[-.]?\d{4}/,
      // Simple format: 555-123-4567
      /\d{3}[-.]?\d{3}[-.]?\d{4}/,
      // Long number: 9876543210
      /\b\d{10}\b/
    ];

    for (const pattern of phonePatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[0];
      }
    }

    return null;
  }

  /**
   * Extract both email and phone from resume text
   * @param text - Resume text content
   * @returns Object containing email and phone
   */
  static extractContact(text: string): { email: string | null; phone: string | null } {
    return {
      email: this.extractEmail(text),
      phone: this.extractPhone(text)
    };
  }
}
