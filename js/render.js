// render.js
// Turns app state into DOM. Every text value goes through sanitize.js
// helpers (textContent-based) — nothing here ever sets innerHTML with
// data that came from the network or the user.

import { el } from './dom.js';
import { textNode, elWithText } from './sanitize.js';
import { colorForLanguage } from './language-colors.js';

export function clearResults() {
  el.resultsRegion.textContent = '';
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch (e) {
    return 'unknown';
  }
}

/**
 * Render a loading / empty / error state panel.
 * @param {'loading'|'empty'|'error'} kind
 * @param {string} title
 * @param {string} [body]
 */
export function renderPanel(kind, title, body) {
  clearResults();
  el.resultsHeading.hidden = false;

  const panel = document.createElement('div');
  panel.className = 'state-panel' + (kind === 'error' ? ' error' : '');

  if (kind === 'loading') {
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    spinner.setAttribute('aria-hidden', 'true');
    panel.appendChild(spinner);
    panel.setAttribute('aria-busy', 'true');
  }

  panel.appendChild(elWithText('div', title, { class: 'state-title' }));

  if (body) {
    const bodyEl = document.createElement('div');
    bodyEl.appendChild(textNode(body));
    panel.appendChild(bodyEl);
  }

  el.resultsRegion.appendChild(panel);
}

function buildLanguageTag(language) {
  const wrap = document.createElement('span');
  wrap.className = 'language-tag';

  const dot = document.createElement('span');
  dot.className = 'language-dot';
  dot.style.background = colorForLanguage(language);
  dot.setAttribute('aria-hidden', 'true');

  wrap.appendChild(dot);
  wrap.appendChild(textNode(language || 'Unspecified'));
  return wrap;
}

function buildRepoCard(repo) {
  const li = document.createElement('li');
  li.className = 'repo-card';

  const top = document.createElement('div');
  top.className = 'repo-card-top';

  const link = document.createElement('a');
  link.className = 'repo-name';
  link.href = repo.html_url || '#';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.appendChild(textNode(repo.name));
  link.setAttribute(
    'aria-label',
    'Open repository ' + repo.name + ' on GitHub (opens in new tab)'
  );

  const stats = document.createElement('span');
  stats.className = 'repo-stats';
  stats.appendChild(
    textNode('★ ' + (repo.stargazers_count ?? 0) + '  ⑂ ' + (repo.forks_count ?? 0))
  );

  top.appendChild(link);
  top.appendChild(stats);
  li.appendChild(top);

  if (repo.description) {
    li.appendChild(elWithText('p', repo.description, { class: 'repo-desc' }));
  }

  const meta = document.createElement('div');
  meta.className = 'repo-meta';
  meta.appendChild(buildLanguageTag(repo.language));
  meta.appendChild(elWithText('span', 'Updated ' + formatDate(repo.updated_at)));
  li.appendChild(meta);

  return li;
}

/**
 * Render the list of repo cards, or the empty state if there are none.
 * @param {Array} repos
 */
export function renderRepos(repos) {
  clearResults();
  el.resultsHeading.hidden = false;

  if (!repos || repos.length === 0) {
    renderPanel('empty', 'No data found', 'This account has no public repositories to show.');
    return;
  }

  const list = document.createElement('ul');
  list.className = 'repo-list';
  repos.forEach((repo) => list.appendChild(buildRepoCard(repo)));
  el.resultsRegion.appendChild(list);
}