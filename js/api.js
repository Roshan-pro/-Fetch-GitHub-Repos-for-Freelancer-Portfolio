// api.js
// All network access lives here. Nothing else in the app calls fetch() directly.

import { API_BASE, REQUEST_TIMEOUT_MS, REPOS_PER_PAGE } from './config.js';

/**
 * fetch() with a hard timeout, so a spotty connection fails fast
 * instead of hanging the UI indefinitely.
 * @param {string} url
 * @param {number} timeoutMs
 * @returns {Promise<Response>}
 */
function fetchWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, {
    signal: controller.signal,
    headers: { Accept: 'application/vnd.github+json' },
  }).finally(() => clearTimeout(timer));
}

/**
 * Result shape returned to callers, so app.js never has to branch
 * on raw HTTP status codes itself.
 * @typedef {Object} RepoFetchResult
 * @property {'ok'|'not_found'|'rate_limited'|'http_error'|'parse_error'|'timeout'|'network_error'} kind
 * @property {Array|null} repos
 * @property {number} [status]
 */

/**
 * Fetch public repositories for a GitHub username.
 * @param {string} username
 * @returns {Promise<RepoFetchResult>}
 */
export async function fetchReposForUser(username) {
  const url = `${API_BASE}/users/${encodeURIComponent(username)}/repos?per_page=${REPOS_PER_PAGE}&sort=updated`;

  let response;
  try {
    response = await fetchWithTimeout(url, REQUEST_TIMEOUT_MS);
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { kind: 'timeout', repos: null };
    }
    return { kind: 'network_error', repos: null };
  }

  if (response.status === 404) {
    return { kind: 'not_found', repos: null };
  }
  if (response.status === 403) {
    return { kind: 'rate_limited', repos: null };
  }
  if (!response.ok) {
    return { kind: 'http_error', repos: null, status: response.status };
  }

  try {
    const data = await response.json();
    return { kind: 'ok', repos: Array.isArray(data) ? data : [] };
  } catch (err) {
    return { kind: 'parse_error', repos: null };
  }
}
