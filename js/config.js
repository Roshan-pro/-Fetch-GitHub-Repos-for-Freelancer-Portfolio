// config.js
// Central place for constants. Change these, not scattered magic numbers.

export const API_BASE = 'https://api.github.com';
export const REQUEST_TIMEOUT_MS = 8000;
export const REPOS_PER_PAGE = 30;

// GitHub username rules: alphanumeric + single hyphens, max 39 chars, no leading/trailing hyphen.
export const VALID_USERNAME = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
