// language-colors.js
// A small, fixed lookup so each repo card gets a language dot,
// mirroring the color convention GitHub itself uses. Not user input,
// not decorative for its own sake — it's a real signal readers use
// to scan a list of repos quickly.

const LANGUAGE_COLORS = {
  JavaScript: '#F1C40F',
  TypeScript: '#3178C6',
  Python: '#3776AB',
  Java: '#B07219',
  'C++': '#F34B7D',
  C: '#555555',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Ruby: '#CC342D',
  PHP: '#4F5D95',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Shell: '#89E051',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
};

const FALLBACK_COLOR = '#9497A1';

/**
 * @param {string|null} language
 * @returns {string} A hex color for the language dot.
 */
export function colorForLanguage(language) {
  return LANGUAGE_COLORS[language] || FALLBACK_COLOR;
}