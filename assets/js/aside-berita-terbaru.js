(function() {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  window.showAsideBeritaPosts = function(json) {
    const targetContainer = document.getElementById('aside-berita-root');
    if (!targetContainer || !json.feed || !json.feed.entry) return;

    const itemsHtml = json.feed.entry.map(entry => {
      const altLink = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
      const postUrl = altLink ? altLink.href : '#';
      const postTitle = entry.title ? entry.title.$t : 'Tanpa Judul';

      return `
        <li>
          <a href="${postUrl}" title="${escapeHtml(postTitle)}">${escapeHtml(postTitle)}</a>
        </li>
      `;
    }).join('');

    targetContainer.innerHTML = `
      <h3>Berita</h3>
      <ul id="berita-terbaru-aside">
        ${itemsHtml || '<li>Belum ada berita terbaru.</li>'}
      </ul>
    `;
  };
})();