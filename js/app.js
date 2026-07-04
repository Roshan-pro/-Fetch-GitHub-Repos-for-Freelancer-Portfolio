// app.js
// Entry point. Wires the other modules together; contains no
// rendering, validation, or fetch logic of its own.

import { el } from './dom.js';
import { validateUsername } from './validate.js';
import { fetchReposForUser } from './api.js';
import { renderPanel, renderRepos } from './render.js';
import { setStatus } from './status.js';
import { logInteraction } from './analytics.js';

function clearFieldError() {
  el.input.setAttribute('aria-invalid', 'false');
  el.fieldError.textContent = '';
  el.fieldError.classList.remove('visible');
}

function setFieldError(message) {
  el.input.setAttribute('aria-invalid', 'true');
  el.fieldError.textContent = message;
  el.fieldError.classList.add('visible');
}

const ERROR_COPY = {
  not_found: {
    kind: 'empty',
    title: 'No data found',
    body: (username) => `We couldn\u2019t find a GitHub account named "${username}".`,
  },
  rate_limited: {
    kind: 'error',
    title: 'Too many requests',
    body: () => 'GitHub\u2019s public API rate limit was reached. Wait a few minutes and try again.',
  },
  http_error: {
    kind: 'error',
    title: 'Something went wrong',
    body: () => 'GitHub returned an unexpected error. Try again shortly.',
  },
  parse_error: {
    kind: 'error',
    title: 'Something went wrong',
    body: () => 'The response couldn\u2019t be read. Try again.',
  },
  timeout: {
    kind: 'error',
    title: 'Connection timed out',
    body: () => 'This is taking too long, possibly due to a slow connection. Check your network and try again.',
  },
  network_error: {
    kind: 'error',
    title: 'Connection problem',
    body: () => 'We couldn\u2019t reach GitHub. Check your connection and try again.',
  },
};

const STATUS_COPY = {
  not_found: 'user not found',
  rate_limited: 'rate limited',
  http_error: 'request failed',
  parse_error: 'bad response',
  timeout: 'timed out',
  network_error: 'network error',
};

async function handleFetch(username) {
  setStatus('loading', `fetching repos for ${username} …`);
  renderPanel('loading', 'Loading repositories', 'Hang tight — this can take a moment on a slow connection.');
  el.submitBtn.disabled = true;

  try {
    const result = await fetchReposForUser(username);

    if (result.kind === 'ok') {
      renderRepos(result.repos);
      setStatus('success', `loaded ${result.repos.length} repo(s) for ${username}`);
      logInteraction({ username, count: result.repos.length });
      return;
    }

    const copy = ERROR_COPY[result.kind];
    setStatus('error', STATUS_COPY[result.kind] || 'error');
    renderPanel(copy.kind, copy.title, copy.body(username));
  } finally {
    el.submitBtn.disabled = false;
  }
}

function init() {
  el.input.addEventListener('input', () => {
    if (el.input.getAttribute('aria-invalid') === 'true') {
      clearFieldError();
    }
  });

  el.form.addEventListener('submit', (event) => {
    event.preventDefault();
    const raw = el.input.value;
    const errorMessage = validateUsername(raw);

    if (errorMessage) {
      setFieldError(errorMessage);
      el.input.focus();
      setStatus('error', 'invalid input');
      return;
    }

    clearFieldError();
    handleFetch(raw.trim());
  });
}

init();
