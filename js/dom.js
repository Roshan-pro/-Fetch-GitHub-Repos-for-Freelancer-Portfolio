// dom.js
// Single place that touches document.getElementById. Every other module
// receives references rather than querying the DOM itself, which keeps
// them testable and keeps markup/ID changes contained to one file.

export const el = {
  form: document.getElementById('repo-form'),
  input: document.getElementById('username-input'),
  fieldError: document.getElementById('username-error'),
  submitBtn: document.getElementById('submit-btn'),
  statusDot: document.getElementById('status-dot'),
  statusText: document.getElementById('status-text'),
  resultsRegion: document.getElementById('results-region'),
  resultsHeading: document.getElementById('results-heading'),
};
