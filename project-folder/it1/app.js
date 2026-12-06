const grid = document.querySelector('#story-grid');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty-state');
const resultsLabel = document.querySelector('#results-label');

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

async function init() {
  try {
    const response = await fetch('data/index.json');
    if (!response.ok) throw new Error('Could not load the biography index.');
    const data = await response.json();
    document.title = `${data.title || 'Stories'} — The History Archive`;
    document.querySelector('#page-title').innerHTML = 'Stories that<br><em>shaped history.</em>';
    document.querySelector('#page-description').textContent = data.description || '';
    document.querySelector('#story-count').textContent = String(data.biographies.length).padStart(3, '0');
    const render = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const items = data.biographies.filter(item => [item.title, item.description, item.id].join(' ').toLocaleLowerCase().includes(query));
      resultsLabel.textContent = query ? `${items.length} SEARCH RESULT${items.length === 1 ? '' : 'S'}` : 'ALL STORIES';
      empty.hidden = items.length > 0;
      grid.innerHTML = items.map((item, index) => `
        <a class="story-card" href="${escapeHtml(item.url || `biography.html?id=${encodeURIComponent(item.id)}`)}">
          <div class="story-image-wrap">
            <img class="story-image" src="${escapeHtml(item.image || '')}" alt="" loading="lazy">
            <span class="story-image-index">${String(index + 1).padStart(2, '0')}</span>
            <span class="story-arrow" aria-hidden="true">↗</span>
          </div>
          <div class="story-card-copy">
            <span class="story-kicker">A LIFE IN HISTORY</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description || '')}</p>
            <span class="read-link">READ THE STORY <span>→</span></span>
          </div>
        </a>`).join('');
    };
    search.addEventListener('input', render);
    render();
  } catch (error) {
    grid.innerHTML = `<p class="error-state">${escapeHtml(error.message)}</p>`;
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();
init();
