/**
 * Unit tests for classification logic
 */
import {
  classifyCategory,
  classifyPriority,
  extractEntities,
  generateSuggestedActions,
  classifyTask
} from '../classification.js';

describe('Classification Logic', () => {
  
  describe('classifyCategory', () => {
    test('should classify scheduling tasks correctly', () => {
      expect(classifyCategory('Schedule a meeting with the team tomorrow')).toBe('scheduling');
      expect(classifyCategory('Set up a deadline for the project')).toBe('scheduling');
      expect(classifyCategory('Calendar reminder for next week')).toBe('scheduling');
    });
    
    test('should classify finance tasks correctly', () => {
      expect(classifyCategory('Review the budget for Q4')).toBe('finance');
      expect(classifyCategory('Process payment for invoice #123')).toBe('finance');
      expect(classifyCategory('Check financial records')).toBe('finance');
    });
    
    test('should classify technical tasks correctly', () => {
      expect(classifyCategory('Repair the equipment in building A')).toBe('technical');
      expect(classifyCategory('Install new software system')).toBe('technical');
      expect(classifyCategory('Fix the maintenance issue')).toBe('technical');
    });
    
    test('should classify safety tasks correctly', () => {
      expect(classifyCategory('Conduct safety inspection')).toBe('safety');
      expect(classifyCategory('Emergency protocol review')).toBe('safety');
      expect(classifyCategory('Schedule safety training')).toBe('safety');
    });
    
    test('should default to general for unrecognized tasks', () => {
      expect(classifyCategory('Random task description')).toBe('general');
      expect(classifyCategory('')).toBe('general');
      expect(classifyCategory(null)).toBe('general');
    });
  });
  
  describe('classifyPriority', () => {
    test('should classify high priority tasks correctly', () => {
      expect(classifyPriority('Urgent task that needs immediate attention')).toBe('high');
      expect(classifyPriority('This is critical and needs to be done ASAP')).toBe('high');
      expect(classifyPriority('Emergency situation requires priority handling')).toBe('high');
    });
    
    test('should classify low priority tasks correctly', () => {
      expect(classifyPriority('Low priority task')).toBe('low');
      expect(classifyPriority('Minor issue, handle when possible')).toBe('low');
      expect(classifyPriority('Non-urgent optional task')).toBe('low');
    });
    
    test('should default to medium priority', () => {
      expect(classifyPriority('Regular task description')).toBe('medium');
      expect(classifyPriority('Standard procedure')).toBe('medium');
      expect(classifyPriority('')).toBe('medium');
      expect(classifyPriority(null)).toBe('medium');
    });
  });
  
  describe('extractEntities', () => {
    test('should extract dates correctly', () => {
      const result = extractEntities('Meeting scheduled for 12/25/2024 at 2:00 PM');
      expect(result.dates.length).toBeGreaterThan(0);
      expect(result.dates.some(d => d.includes('12/25/2024') || d.includes('2:00'))).toBe(true);
    });
    
    test('should extract person names correctly', () => {
      const result = extractEntities('Assign this task to John Smith and notify Jane Doe');
      expect(result.person_names.length).toBeGreaterThan(0);
      expect(result.person_names).toContain('John Smith');
    });
    
    test('should extract locations correctly', () => {
      const result = extractEntities('Work on site at Building A and check location Warehouse B');
      expect(result.locations.length).toBeGreaterThan(0);
    });
    
    test('should extract action verbs correctly', () => {
      const result = extractEntities('Please review and complete the task, then submit it');
      expect(result.action_verbs.length).toBeGreaterThan(0);
      expect(result.action_verbs).toContain('complete');
      expect(result.action_verbs).toContain('review');
    });
    
    test('should handle empty descriptions', () => {
      const result = extractEntities('');
      expect(result.dates).toEqual([]);
      expect(result.person_names).toEqual([]);
      expect(result.locations).toEqual([]);
      expect(result.action_verbs).toEqual([]);
    });
  });
  
  describe('generateSuggestedActions', () => {
    test('should generate scheduling actions', () => {
      const actions = generateSuggestedActions('scheduling');
      expect(Array.isArray(actions)).toBe(true);
      expect(actions.length).toBeGreaterThan(0);
      expect(actions.some(a => a.toLowerCase().includes('calendar') || a.toLowerCase().includes('meeting'))).toBe(true);
    });
    
    test('should generate finance actions', () => {
      const actions = generateSuggestedActions('finance');
      expect(Array.isArray(actions)).toBe(true);
      expect(actions.length).toBeGreaterThan(0);
    });
    
    test('should generate technical actions', () => {
      const actions = generateSuggestedActions('technical');
      expect(Array.isArray(actions)).toBe(true);
      expect(actions.length).toBeGreaterThan(0);
    });
    
    test('should generate safety actions', () => {
      const actions = generateSuggestedActions('safety');
      expect(Array.isArray(actions)).toBe(true);
      expect(actions.length).toBeGreaterThan(0);
    });
    
    test('should default to general actions for unknown category', () => {
      const actions = generateSuggestedActions('unknown');
      expect(Array.isArray(actions)).toBe(true);
      expect(actions.length).toBeGreaterThan(0);
    });
  });
  
  describe('classifyTask - Integration', () => {
    test('should classify a complete task correctly', () => {
      const description = 'Urgent: Schedule a safety meeting with John Smith at Building A on 12/25/2024. Review and complete the safety protocol.';
      const result = classifyTask(description);
      
      expect(result).toHaveProperty('category');
      expect(result).toHaveProperty('priority');
      expect(result).toHaveProperty('extracted_entities');
      expect(result).toHaveProperty('suggested_actions');
      
      expect(result.category).toBe('safety');
      expect(result.priority).toBe('high');
      expect(result.extracted_entities).toHaveProperty('dates');
      expect(result.extracted_entities).toHaveProperty('person_names');
      expect(result.extracted_entities).toHaveProperty('locations');
      expect(Array.isArray(result.suggested_actions)).toBe(true);
    });
    
    test('should handle finance task classification', () => {
      const description = 'Review budget allocation for Q4. This is important and needs approval.';
      const result = classifyTask(description);
      
      expect(result.category).toBe('finance');
      expect(result.priority).toBe('high');
      expect(Array.isArray(result.suggested_actions)).toBe(true);
    });
  });
});

