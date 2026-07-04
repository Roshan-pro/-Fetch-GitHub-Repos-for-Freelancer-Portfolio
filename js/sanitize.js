// sanitize.js
// XSS defense: every piece of text that came from the API or the user
// must pass through here on its way into the DOM. We never use
// innerHTML with untrusted content anywhere in this app — only
// textContent / createTextNode, which cannot execute markup.

/**
 * Wrap a value as a safe DOM text node.
 * @param {*} value
 * @returns {Text}
 */
export function textNode(value) {
  return document.createTextNode(value == null ? '' : String(value));
}

/**
 * Create an element with safe text content and optional attributes.
 * @param {string} tag
 * @param {string} text
 * @param {Object} [attrs]
 * @returns {HTMLElement}
 */
export function elWithText(tag, text, attrs = {}) {
  const el = document.createElement(tag);
  if (text != null) el.appendChild(textNode(text));
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  return el;
}
