/**
 * Service to manage the CRUD of propositions in memory. 
 * Provides methods for adding, removing, updating, and retrieving propositions.
 */

// In-memory store for propositions
let propositions = [];

/**
 * Get all stored propositions.
 * @returns {Array} - List of all propositions
 */
export const getPropositions = () => {
  return [...propositions];
};

export const addProposition = (text) => {
  const variables = ['P', 'Q', 'R', 'S', 'T']; // Extended base in case we need more later
  const variable = variables[propositions.length] || `P${propositions.length}`;

  const newProposition = {
    id: crypto.randomUUID(),
    variable,
    text: text.trim().toUpperCase(),
    createdAt: new Date().toISOString()
  };
  
  propositions.push(newProposition);
  return { ...newProposition };
};

/**
 * Remove a proposition by its ID.
 * @param {string} id - The ID of the proposition to remove
 * @returns {boolean} - True if removed, false if not found
 */
export const removeProposition = (id) => {
  const initialLength = propositions.length;
  propositions = propositions.filter(prop => prop.id !== id);
  return propositions.length < initialLength;
};

/**
 * Update the properties of an existing proposition.
 * @param {string} id - The ID of the proposition to update
 * @param {Object} updates - Object containing the fields to change (text)
 * @returns {Object|null} - The updated proposition or null if not found
 */
export const updateProposition = (id, updates) => {
  const index = propositions.findIndex(prop => prop.id === id);
  if (index === -1) return null;

  propositions[index] = {
    ...propositions[index],
    ...updates,
    // Ensure text is stored in uppercase if updated
    text: updates.text ? updates.text.trim().toUpperCase() : propositions[index].text,
    updatedAt: new Date().toISOString()
  };

  return { ...propositions[index] };
};


/**
 * Clear all propositions (Reset).
 */
export const clearPropositions = () => {
  propositions = [];
};

/**
 * Get the current count of propositions.
 * @returns {number}
 */
export const getPropositionsCount = () => {
  return propositions.length;
};
