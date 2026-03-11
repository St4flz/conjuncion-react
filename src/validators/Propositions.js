/**
 * Validates a proposition string to ensure it follows the calculator's rules.
 * 
 * Rules:
 * 1. Cannot be empty or only whitespace.
 * 2. Cannot contain punctuation like commas, periods, semicolons, etc.
 * 3. Cannot contain conjunction/disjunction words like "y", "o", "and", "or".
 * 4. Should only contain alphanumeric characters and basic spaces.
 * 5. Length should be reasonable (e.g., between 1 and 100 characters).
 * 
 * @param {string} proposition - The string to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const validateProposition = (proposition) => {
  if (!proposition || typeof proposition !== 'string') return false;

  const trimmed = proposition.trim();

  // 1. Check if empty
  if (trimmed.length === 0) return false;

  // 2. Check length
  if (trimmed.length > 100) return false;

  // 3. Blacklist of forbidden logical connectors (case insensitive)
  const forbiddenConnectors = [' y ', ' o ', ' and ', ' or ', ' but ', ' pero '];
  const lowerProp = ` ${trimmed.toLowerCase()} `; // Add spaces to match exact words
  
  const hasConnector = forbiddenConnectors.some(connector => lowerProp.includes(connector));
  if (hasConnector) return false;

  // 4. Regex for invalid characters
  // We allow letters, numbers, and single spaces. 
  // We disallow punctuation: , . ; : ! ? and special mathematical chars that might confuse the parser later.
  const invalidCharsRegex = /[.,;:!?¿¡(){}[\]\\/|&%$#@*^~<>]/;
  if (invalidCharsRegex.test(trimmed)) return false;

  // 5. Ensure it's not just numbers (optional, but usually propositions are text)
  if (/^\d+$/.test(trimmed)) return false;

  return true;
};
