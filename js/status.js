// status.js
// Drives the status ticker, which doubles as the aria-live region
// announcing state changes to screen reader users.

import { el } from './dom.js';

/**
 * @param {'idle'|'loading'|'success'|'error'} state
 * @param {string} message
 */
export function setStatus(state, message) {
  el.statusDot.setAttribute('data-state', state);
  el.statusText.textContent = 'status: ' + message;
}
