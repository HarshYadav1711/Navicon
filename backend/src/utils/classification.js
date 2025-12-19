/**
 * Auto-classification logic for tasks
 * 
 * This module provides deterministic classification of tasks based on:
 * - Category: scheduling, finance, technical, safety, general
 * - Priority: high, medium, low
 * - Entity extraction: dates, names, locations, actions
 * - Suggested actions based on category
 */

/**
 * Category keywords mapping
 */
const CATEGORY_KEYWORDS = {
  scheduling: ['schedule', 'meeting', 'appointment', 'deadline', 'timeline', 'calendar', 'due date', 'reminder'],
  finance: ['budget', 'payment', 'invoice', 'cost', 'expense', 'financial', 'money', 'fund', 'price', 'billing'],
  technical: ['technical', 'repair', 'maintenance', 'equipment', 'system', 'software', 'hardware', 'install', 'upgrade', 'fix'],
  safety: ['safety', 'hazard', 'compliance', 'inspection', 'emergency', 'accident', 'protocol', 'training', 'ppe'],
  general: [] // Default category
};

/**
 * Priority indicators
 */
const PRIORITY_INDICATORS = {
  high: ['urgent', 'asap', 'immediate', 'critical', 'emergency', 'important', 'priority', 'rush'],
  medium: ['normal', 'standard', 'regular'],
  low: ['low', 'minor', 'optional', 'when possible', 'non-urgent']
};

/**
 * Action verbs for entity extraction
 */
const ACTION_VERBS = ['complete', 'finish', 'review', 'approve', 'submit', 'update', 'create', 'delete', 'modify', 'check'];

/**
 * Determines task category based on description keywords
 * @param {string} description - Task description
 * @returns {string} Category name
 */
export function classifyCategory(description) {
  if (!description) return 'general';
  
  const lowerDesc = description.toLowerCase();
  
  // Check each category (excluding general)
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (category === 'general') continue;
    
    for (const keyword of keywords) {
      if (lowerDesc.includes(keyword)) {
        return category;
      }
    }
  }
  
  return 'general';
}

/**
 * Determines task priority based on urgency indicators
 * @param {string} description - Task description
 * @returns {string} Priority level (high, medium, low)
 */
export function classifyPriority(description) {
  if (!description) return 'medium';
  
  const lowerDesc = description.toLowerCase();
  
  // Check high priority indicators first
  for (const indicator of PRIORITY_INDICATORS.high) {
    if (lowerDesc.includes(indicator)) {
      return 'high';
    }
  }
  
  // Check low priority indicators
  for (const indicator of PRIORITY_INDICATORS.low) {
    if (lowerDesc.includes(indicator)) {
      return 'low';
    }
  }
  
  // Default to medium
  return 'medium';
}

/**
 * Extracts dates and times from description
 * @param {string} description - Task description
 * @returns {Array<string>} Array of date/time strings
 */
function extractDates(description) {
  const dates = [];
  
  // Common date patterns
  const datePatterns = [
    /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g, // MM/DD/YYYY or DD/MM/YYYY
    /\b\d{1,2}-\d{1,2}-\d{2,4}\b/g,  // MM-DD-YYYY
    /\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2},?\s+\d{4}\b/gi,
    /\b(?:mon|tue|wed|thu|fri|sat|sun)day\b/gi,
    /\b\d{1,2}:\d{2}\s*(?:am|pm)?\b/gi, // Time
    /\btoday\b/gi,
    /\btomorrow\b/gi,
    /\bnext week\b/gi,
    /\bthis week\b/gi
  ];
  
  datePatterns.forEach(pattern => {
    const matches = description.match(pattern);
    if (matches) {
      dates.push(...matches);
    }
  });
  
  return [...new Set(dates)]; // Remove duplicates
}

/**
 * Extracts person names from description
 * Looks for names after keywords like "with", "by", "assign to", "contact"
 * @param {string} description - Task description
 * @returns {Array<string>} Array of person names
 */
function extractPersonNames(description) {
  const names = [];
  const nameKeywords = ['with', 'by', 'assign to', 'assigned to', 'contact', 'notify', 'inform'];
  
  const lowerDesc = description.toLowerCase();
  
  nameKeywords.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\s+([A-Z][a-z]+(?:\\s+[A-Z][a-z]+)?)`, 'gi');
    const matches = description.matchAll(regex);
    
    for (const match of matches) {
      if (match[1]) {
        names.push(match[1]);
      }
    }
  });
  
  return [...new Set(names)]; // Remove duplicates
}

/**
 * Extracts location references from description
 * @param {string} description - Task description
 * @returns {Array<string>} Array of location references
 */
function extractLocations(description) {
  const locations = [];
  const locationKeywords = ['at', 'in', 'on site', 'location', 'site', 'building', 'office', 'warehouse'];
  
  const lowerDesc = description.toLowerCase();
  
  // Simple pattern: keyword followed by capitalized word (likely location)
  locationKeywords.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\s+([A-Z][a-zA-Z]+(?:\\s+[A-Z][a-zA-Z]+)?)`, 'gi');
    const matches = description.matchAll(regex);
    
    for (const match of matches) {
      if (match[1]) {
        locations.push(match[1]);
      }
    }
  });
  
  return [...new Set(locations)]; // Remove duplicates
}

/**
 * Extracts action verbs from description
 * @param {string} description - Task description
 * @returns {Array<string>} Array of action verbs found
 */
function extractActions(description) {
  const actions = [];
  const lowerDesc = description.toLowerCase();
  
  ACTION_VERBS.forEach(verb => {
    if (lowerDesc.includes(verb)) {
      actions.push(verb);
    }
  });
  
  return [...new Set(actions)];
}

/**
 * Extracts all entities from task description
 * @param {string} description - Task description
 * @returns {Object} Extracted entities
 */
export function extractEntities(description) {
  if (!description) {
    return {
      dates: [],
      person_names: [],
      locations: [],
      action_verbs: []
    };
  }
  
  return {
    dates: extractDates(description),
    person_names: extractPersonNames(description),
    locations: extractLocations(description),
    action_verbs: extractActions(description)
  };
}

/**
 * Category-based suggested actions mapping
 */
const SUGGESTED_ACTIONS_MAP = {
  scheduling: [
    'Confirm availability with all participants',
    'Send calendar invite',
    'Prepare agenda',
    'Book meeting room if required',
    'Set reminder notifications'
  ],
  finance: [
    'Review budget allocation',
    'Verify payment terms',
    'Check invoice details',
    'Obtain necessary approvals',
    'Update financial records'
  ],
  technical: [
    'Assess technical requirements',
    'Check equipment availability',
    'Schedule maintenance window',
    'Prepare backup plan',
    'Document technical specifications'
  ],
  safety: [
    'Conduct safety assessment',
    'Review compliance requirements',
    'Schedule safety training if needed',
    'Ensure PPE availability',
    'Document safety protocols'
  ],
  general: [
    'Review task requirements',
    'Assign responsible person',
    'Set deadline',
    'Create follow-up reminder'
  ]
};

/**
 * Generates suggested actions based on category
 * @param {string} category - Task category
 * @returns {Array<string>} Array of suggested actions
 */
export function generateSuggestedActions(category) {
  return SUGGESTED_ACTIONS_MAP[category] || SUGGESTED_ACTIONS_MAP.general;
}

/**
 * Main classification function that processes a task description
 * and returns all classification results
 * @param {string} description - Task description
 * @returns {Object} Classification results
 */
export function classifyTask(description) {
  const category = classifyCategory(description);
  const priority = classifyPriority(description);
  const entities = extractEntities(description);
  const suggestedActions = generateSuggestedActions(category);
  
  return {
    category,
    priority,
    extracted_entities: entities,
    suggested_actions: suggestedActions
  };
}

