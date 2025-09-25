// ==UserScript==
// @name binki-atlassian-jira-ai-improve-issue-hide
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-atlassian-jira-ai-improve-issue-hide
// @match https://*.atlassian.net/*
// ==/UserScript==

(async () => {
  const style = document.createElement('style');
  style.textContent = `div[data-testid="issue.views.issue-base.foundation.status.improve-issue"] {
    display: none;
  }`;
  document.head.append(style);
})();
