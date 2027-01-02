
const DEMO_ENTRIES = [];

export function renderLeaderboard(container, entries = DEMO_ENTRIES) {
  if (!container) return;

  const sortedEntries = [...entries].sort(
    (a, b) => Number(b.amount) - Number(a.amount)
  );

  if (sortedEntries.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">✦</span>
        <h3>The spotlight is waiting.</h3>
        <p>Be among the first identities featured here.</p>
        <span class="demo-label">DEMO PREVIEW · NO LIVE ENTRIES</span>
      </div>
    `;
    return;
  }

  container.innerHTML = sortedEntries.map((entry, index) => `
    <div class="leaderboard-row">
      <span class="rank">#${index + 1}</span>
      <div class="identity">
        <span class="identity-avatar">
          ${escapeHTML(entry.name.charAt(0).toUpperCase())}
        </span>
        <div>
          <strong>${escapeHTML(entry.name)}</strong>
          <small>Verified identity</small>
        </div>
      </div>
      <strong class="support-amount">
        NPR ${Number(entry.amount).toLocaleString('en-IN')}
      </strong>
    </div>
  `).join('');
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character]);
}
