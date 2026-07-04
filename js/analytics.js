// analytics.js
// Stand-in for a real telemetry pipeline. Swap the console.log for a
// beacon/fetch call to a real analytics endpoint when one exists.

export function logInteraction(detail = {}) {
  console.log('[Analytics] User interacted with Fetch GitHub Repos', detail);
}
