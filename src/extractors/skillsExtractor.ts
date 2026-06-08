/**
 * Skills Extractor
 * Extracts technical skills from resume text using predefined dictionary
 */

export class SkillsExtractor {
  // Predefined skills dictionary
  private static readonly SKILLS_DICTIONARY = [
    'JavaScript',
    'TypeScript',
    'Playwright',
    'Selenium',
    'Cypress',
    'Postman',
    'API Testing',
    'Automation Testing',
    'Node.js',
    'Java',
    'Python',
    'C#',
    'Ruby',
    'Go',
    'PHP',
    'React',
    'Angular',
    'Vue.js',
    'Express',
    'Django',
    'Flask',
    'Spring Boot',
    'REST API',
    'GraphQL',
    'SQL',
    'MongoDB',
    'PostgreSQL',
    'MySQL',
    'Redis',
    'Docker',
    'Kubernetes',
    'AWS',
    'Azure',
    'GCP',
    'CI/CD',
    'Git',
    'GitHub',
    'GitLab',
    'Jenkins',
    'Jest',
    'Mocha',
    'Chai',
    'JUnit',
    'TestNG',
    'Cucumber',
    'Appium',
    'WebDriver',
    'Manual Testing',
    'Performance Testing',
    'Load Testing',
    'Security Testing',
    'JIRA',
    'Agile',
    'Scrum',
    'TDD',
    'BDD'
  ];

  /**
   * Extract skills from resume text
   * @param text - Resume text content
   * @returns Array of matched skills
   */
  static extract(text: string): string[] {
    console.log('Extracting skills...');
    
    if (!text || text.trim().length === 0) {
      return [];
    }

    const foundSkills = new Set<string>();

    for (const skill of this.SKILLS_DICTIONARY) {
      // Create regex pattern for the skill
      // Use word boundaries to avoid partial matches
      const pattern = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      
      if (pattern.test(text)) {
        foundSkills.add(skill);
      }
    }

    // Sort skills alphabetically
    return Array.from(foundSkills).sort();
  }

  /**
   * Get the complete skills dictionary
   * @returns Array of all available skills
   */
  static getSkillsDictionary(): string[] {
    return [...this.SKILLS_DICTIONARY];
  }
}
