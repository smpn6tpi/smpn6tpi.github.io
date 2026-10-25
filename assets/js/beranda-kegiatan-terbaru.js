(function() {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  window.showKegiatanPosts = function(json) {
    const targetContainer = document.getElementById('kegiatan-terbaru-root');
    if (!targetContainer || !json.feed || !json.feed.entry) return;

    const itemsHtml = json.feed.entry.map(entry => {
      const altLink = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
      const postUrl = altLink ? altLink.href : '#';
      const postTitle = entry.title ? entry.title.$t : 'Tanpa Judul';
    
      let thumbnail = 'https://placehold.co/320x200/00448a/ffffff?text=Kegiatan';

      if (entry.media$thumbnail) {
        thumbnail = entry.media$thumbnail.url.replace(/\/s\d+(-c)?\/?/, '/s320/');
      } else if (entry.content && entry.content.$t) {
        const imgMatch = entry.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
        if (imgMatch && imgMatch[1]) {
          thumbnail = imgMatch[1];
          if (thumbnail.includes('.blogspot.com') || thumbnail.includes('.googleusercontent.com')) {
            thumbnail = thumbnail
              .replace(/\/s\d+(-c)?\/?/, '/s320/')
              .replace(/\/w\d+-h\d+(-c)?\/?/, '/s320/');
          }
        }
      }

      const postContent = ('content' in entry) ? entry.content.$t : ('summary' in entry) ? entry.summary.$t : '';
      const strippedContent = postContent.replace(/<.*?>/g, '');
      const words = strippedContent.trim().split(/\s+/).filter(Boolean);
      const snippet = words.length > 0 ? words.slice(0, 20).join(' ') + '...' : '';

      let postDate = '';
      if (entry.published && entry.published.$t) {
        const date = new Date(entry.published.$t);
        postDate = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      }

      return `
        <li class="post-list-by-label-item">
          <a href="${postUrl}" title="${escapeHtml(postTitle)}">
            <img src="${thumbnail}" alt="${escapeHtml(postTitle)}" loading="lazy"/>
          </a>
          <div class="post-list-content-wrapper">
            <h4><a href="${postUrl}" title="${escapeHtml(postTitle)}">${escapeHtml(postTitle)}</a></h4>
            ${postDate ? `<span>${escapeHtml(postDate)}</span>` : ''}
            <p class="post-list-snippet">${escapeHtml(snippet)}</p>
            <a class="read-more" href="${postUrl}" title="${escapeHtml(postTitle)}">Selengkapnya &#187;</a>
          </div>
        </li>
      `;
    }).join('');

    targetContainer.className = 'post-list-section';
    targetContainer.innerHTML = `
      <h2>Kegiatan Terbaru</h2>
      <ul id="kegiatan-terbaru-beranda" class="post-list">
        ${itemsHtml || '<li>Belum ada kegiatan terbaru.</li>'}
      </ul>
      <p style="text-align: center; margin-top: 20px;">
        <a href="/search/label/Kegiatan" class="cta-button">Lihat Semua Kegiatan &#187;</a>
      </p>
    `;
  };
})();