// validate.js
// Form-level input validation, kept separate from DOM/rendering concerns.

import { VALID_USERNAME } from './config.js';

/**
 * Validate a raw username string.
 * @param {string} value
 * @returns {string|null} An error message, or null if valid.
 */
export function validateUsername(value) {
  if (!value || value.trim().length === 0) {
    return 'Enter a GitHub username to continue.';
  }
  if (!VALID_USERNAME.test(value.trim())) {
    return 'Usernames use only letters, numbers, and single hyphens.';
  }
  return null;
}
