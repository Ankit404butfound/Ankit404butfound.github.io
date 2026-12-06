const root = document.querySelector('#biography');
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

function renderMedia(data) {
  const images = Array.isArray(data.images) ? data.images : [];
  const videos = Array.isArray(data.videos) ? data.videos : [];
  const imageMarkup = images.map((src, index) => `
    <figure class="article-figure">
      <img src="${escapeHtml(src)}" alt="${escapeHtml(data.title)}" loading="lazy">
      <figcaption>IMAGE ${String(index + 1).padStart(2, '0')}</figcaption>
    </figure>`).join('');
  const videoMarkup = videos.map((src, index) => `
    <figure class="video-figure">
      <video controls preload="metadata" playsinline src="${escapeHtml(src)}"></video>
      <figcaption>VIDEO ${String(index + 1).padStart(2, '0')}</figcaption>
    </figure>`).join('');
  return { imageMarkup, videoMarkup };
}

async function init() {
  if (!id || !/^[a-z0-9-]+$/.test(id)) {
    root.innerHTML = '<div class="not-found"><span class="eyebrow">STORY NOT FOUND</span><h1>This page is missing.</h1><a class="read-link" href="/">← RETURN TO THE ARCHIVE</a></div>';
    return;
  }
  try {
    const response = await fetch(`data/biographies/${encodeURIComponent(id)}.json`);
    if (!response.ok) throw new Error('This biography could not be found.');
    const data = await response.json();
    document.title = `${data.title} — The History Archive`;
    const paragraphs = String(data.content || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    const { imageMarkup, videoMarkup } = renderMedia(data);
    const lead = paragraphs.shift() || '';
    root.innerHTML = `
      <div class="article-topline"><a href="/">THE HISTORY ARCHIVE</a><span>·</span><span>A BIOGRAPHICAL STORY</span></div>
      <header class="article-header">
        <div class="eyebrow"><span class="eyebrow-line"></span> A STORY WORTH REMEMBERING</div>
        <h1>${escapeHtml(data.title)}</h1>
        <div class="article-deck"><span class="deck-rule"></span><p>${escapeHtml(lead)}</p></div>
      </header>
      ${imageMarkup ? `<div class="article-media">${imageMarkup}</div>` : ''}
      <article class="article-body">
        <div class="article-body-label"><span>THE STORY</span><span>${String(paragraphs.length + (lead ? 1 : 0)).padStart(2, '0')} PARAGRAPHS</span></div>
        <div class="article-copy">${paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}</div>
      </article>
      ${videoMarkup ? `<section class="article-videos"><div class="eyebrow"><span class="eyebrow-line"></span> WATCH</div><h2>See the story</h2>${videoMarkup}</section>` : ''}
      <div class="article-end"><span>—</span><p>END OF STORY</p><span>—</span></div>
      <div class="article-return"><a href="/">← EXPLORE MORE STORIES</a></div>`;
  } catch (error) {
    root.innerHTML = `<div class="not-found"><span class="eyebrow">STORY NOT FOUND</span><h1>${escapeHtml(error.message)}</h1><a class="read-link" href="/">← RETURN TO THE ARCHIVE</a></div>`;
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();
init();
