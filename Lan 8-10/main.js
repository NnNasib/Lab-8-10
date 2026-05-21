// ============================
//  Home Page Logic
// ============================

const ICONS = ['🎬', '🎵', '🏋️', '🌍', '🎓', '🎨', '🏆', '📸'];

async function loadLatestVideos() {
  const el = document.getElementById('latestVideos');
  if (!el) return;
  try {
    const data = await VideoAPI.getAll('?limit=4&sort=date');
    if (!data.videos || data.videos.length === 0) {
      el.innerHTML = `<div class="empty-msg"><span>📭</span>Hələ video yoxdur. <a href="pages/login.html" style="color:var(--accent)">Giriş et</a> və video yüklə!</div>`;
      return;
    }
    el.innerHTML = data.videos.map(v => buildVideoCard(v)).join('');
  } catch (e) {
    el.innerHTML = `<div class="empty-msg"><span>⚠️</span>Backend işləmir. Server-i başladın.<br><small style="color:var(--text3)">cd server && npm start</small></div>`;
  }
}

async function loadPopularVideos() {
  const el = document.getElementById('popularVideos');
  if (!el) return;
  try {
    const data = await VideoAPI.getAll('?limit=4&sort=views');
    if (!data.videos || data.videos.length === 0) {
      el.innerHTML = `<div class="empty-msg"><span>🔥</span>Hələ məşhur video yoxdur.</div>`;
      return;
    }
    el.innerHTML = data.videos.map(v => buildVideoCard(v)).join('');
  } catch (e) {
    el.innerHTML = `<div class="loading-msg">Yüklənə bilmədi.</div>`;
  }
}

async function loadCategories() {
  const el = document.getElementById('catGrid');
  if (!el) return;
  try {
    const data = await CategoryAPI.getAll();
    if (!data.categories || data.categories.length === 0) {
      el.innerHTML = `<div class="empty-msg"><span>📂</span>Kateqoriya tapılmadı.</div>`;
      return;
    }
    el.innerHTML = data.categories.map((c, i) => `
      <div class="cat-card" onclick="filterByCategory('${c._id}', '${c.name}')">
        <span class="cat-icon">${ICONS[i % ICONS.length]}</span>
        <div class="cat-name">${c.name}</div>
        <div class="cat-count">${c.videoCount || ''} video</div>
      </div>
    `).join('');
  } catch (e) {
    el.innerHTML = `<div class="loading-msg">Yüklənə bilmədi.</div>`;
  }
}

function filterByCategory(id, name) {
  window.location.href = `pages/gallery.html?category=${id}&catName=${encodeURIComponent(name)}`;
}

// Run all loaders
document.addEventListener('DOMContentLoaded', () => {
  loadLatestVideos();
  loadPopularVideos();
  loadCategories();
});
