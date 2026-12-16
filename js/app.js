/**
 * app.js - Logika halaman katalog (index.html).
 * Memuat data dari data/projects.json, merender kartu karya dalam gaya
 * feed sosial media (Instagram-like), serta menangani pencarian dan filter kategori.
 */
(function () {
  'use strict';

  var utils = window.CatalogUtils;
  var allProjects = [];
  var activeCategory = 'Semua';
  var searchQuery = '';
  var viewMode = 'grid';
  var searchTimer = null;

  var eventNameEl = document.getElementById('event-name');
  var eventHandleTextEl = document.getElementById('event-handle-text');
  var eventTaglineEl = document.getElementById('event-tagline');
  var profileStatsEl = document.getElementById('profile-stats');
  var profileIgBtnEl = document.getElementById('profile-ig-btn');
  var viewTabsEl = document.getElementById('view-tabs');
  var searchInputEl = document.getElementById('search-input');
  var categoryFiltersEl = document.getElementById('category-filters');
  var resultsMetaEl = document.getElementById('results-meta');
  var gridEl = document.getElementById('project-grid');
  var emptyStateEl = document.getElementById('empty-state');
  var errorStateEl = document.getElementById('error-state');
  var errorMessageEl = document.getElementById('error-message');
  var resetFilterBtn = document.getElementById('reset-filter-btn');

  /**
   * Memperbarui judul halaman dan header sesuai data event.
   * @param {Object} event
   */
  function renderEventHeader(event) {
    if (event.name) {
      eventNameEl.textContent = event.name;
      document.title = event.name + ' - Katalog Pameran';
    }
    if (event.tagline) {
      eventTaglineEl.textContent = event.tagline;
    } else {
      eventTaglineEl.textContent = '';
    }
    if (event.social && event.social.instagram) {
      var ig = event.social.instagram;
      if (ig.handle && eventHandleTextEl) {
        eventHandleTextEl.textContent = ig.handle.replace(/^@/, '');
      }
      if (ig.url && profileIgBtnEl) {
        profileIgBtnEl.href = utils.sanitizeUrl(ig.url);
      }
    }
    utils.renderEventMeta(event);
  }

  /**
   * Merender statistik profil pameran (jumlah karya, stan unik, zona unik).
   * @param {Array} projects
   */
  function renderProfileStats(projects) {
    if (!profileStatsEl) return;
    var boothSet = {};
    var zoneSet = {};
    projects.forEach(function (item) {
      if (item.booth) boothSet[String(item.booth)] = true;
      if (item.zone) zoneSet[String(item.zone)] = true;
    });
    var stats = [
      { value: projects.length, label: 'karya' },
      { value: Object.keys(boothSet).length || projects.length, label: 'stan' },
      { value: Object.keys(zoneSet).length || 1, label: 'zona' }
    ];
    profileStatsEl.innerHTML = stats
      .map(function (st) {
        return (
          '<div class="ig-stat">' +
            '<span class="ig-stat-value">' + utils.escapeHTML(st.value) + '</span>' +
            '<span class="ig-stat-label">' + utils.escapeHTML(st.label) + '</span>' +
          '</div>'
        );
      })
      .join('');
  }

  /**
   * Membangun tombol filter kategori bergaya Story Highlights dari daftar karya.
   * @param {Array} projects
   */
  function renderCategoryChips(projects) {
    var categories = ['Semua'];
    var categoryThumb = {};
    projects.forEach(function (item) {
      if (item.category && categories.indexOf(item.category) === -1) {
        categories.push(item.category);
        categoryThumb[item.category] = item.cover || item.poster || './assets/logo/magnum-opus.webp';
      }
    });

    categoryFiltersEl.innerHTML = categories
      .map(function (cat) {
        var isActive = cat === activeCategory;
        var isAll = cat === 'Semua';
        var thumbSrc = isAll
          ? './assets/logo/magnum-opus.webp'
          : utils.sanitizeUrl(categoryThumb[cat]);
        return (
          '<button type="button" class="ig-highlight-item' + (isActive ? ' is-active' : '') + '"' +
          ' data-category="' + utils.escapeHTML(cat) + '"' +
          ' aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
            '<span class="ig-highlight-ring">' +
              '<span class="ig-highlight-thumb-wrap">' +
                '<img src="' + utils.escapeHTML(thumbSrc) + '" alt="" class="ig-highlight-thumb' + (isAll ? ' is-logo' : '') + '" loading="lazy" decoding="async">' +
              '</span>' +
            '</span>' +
            '<span class="ig-highlight-label">' + utils.escapeHTML(cat) + '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  /**
   * Menyaring karya berdasarkan kategori aktif dan kata kunci pencarian.
   * @returns {Array}
   */
  function getFilteredProjects() {
    var q = searchQuery.trim().toLowerCase();
    return allProjects.filter(function (item) {
      var matchCategory =
        activeCategory === 'Semua' || item.category === activeCategory;
      if (!matchCategory) return false;

      if (!q) return true;

      var searchable = [
        item.title || '',
        item.team || '',
        Array.isArray(item.members) ? item.members.join(' ') : '',
        item.booth ? 'stan ' + item.booth : '',
        item.zone || '',
        item.category || '',
        item.summary || '',
        Array.isArray(item.tags) ? item.tags.join(' ') : ''
      ]
        .join(' ')
        .toLowerCase();

      return searchable.indexOf(q) !== -1;
    });
  }

  /**
   * Membuat markup HTML satu postingan karya dalam gaya feed sosial media (Instagram-like).
   * @param {Object} item
   * @returns {string}
   */
  function createCardHTML(item) {
    var href = './stan.html?id=' + encodeURIComponent(item.id);
    var coverSrc = utils.sanitizeUrl(item.cover || item.poster || './assets/logo/magnum-opus.webp');
    var isFav = utils.isFavorite(item.id);
    var heartSymbol = isFav ? '❤️' : '🤍';
    var tagsHtml = Array.isArray(item.tags) && item.tags.length > 0
      ? item.tags.map(function (t) { return '#' + utils.escapeHTML(t); }).join(' ')
      : '';
    var stanBadge = item.booth ? 'Stan ' + utils.escapeHTML(item.booth) : '';
    var categoryText = item.category || '';

    return (
      '<article class="ig-post" data-id="' + utils.escapeHTML(item.id) + '">' +
        '<div class="ig-header">' +
          '<a class="ig-avatar" href="' + href + '" aria-label="Buka karya ' + utils.escapeHTML(item.title) + '">' +
            '<img src="./assets/logo/magnum-opus.webp" alt="Logo Magnum Opus" loading="lazy" decoding="async">' +
          '</a>' +
          '<div class="ig-user-info">' +
            '<a class="ig-username" href="' + href + '">' + utils.escapeHTML(item.team) + '</a>' +
            '<div class="ig-stan-badge">' + stanBadge + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ig-media-wrap">' +
          '<a class="ig-post-link" href="' + href + '">' +
            '<img src="' + utils.escapeHTML(coverSrc) + '"' +
            ' alt="' + utils.escapeHTML(item.title) + '" class="ig-image" loading="lazy" decoding="async">' +
          '</a>' +
          '<div class="ig-overlay">' +
            '<button type="button" class="ig-overlay-btn ig-heart ' + (isFav ? 'liked' : '') + '" data-id="' + utils.escapeHTML(item.id) + '" aria-label="' + (isFav ? 'Batal suka' : 'Suka') + '">' +
              '<svg class="heart-svg" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' +
            '</button>' +
            '<button type="button" class="ig-overlay-btn ig-share-post" data-id="' + utils.escapeHTML(item.id) + '" data-title="' + utils.escapeHTML(item.title) + '" aria-label="Bagikan">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="10.5" x2="15.4" y2="6.5"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ig-actions">' +
          '<button type="button" class="ig-action-btn ig-heart ' + (isFav ? 'liked' : '') + '" data-id="' + utils.escapeHTML(item.id) + '" aria-label="' + (isFav ? 'Batal suka' : 'Suka') + '">' +
            '<span class="heart-symbol">' + heartSymbol + '</span>' +
            '<span class="heart-text">' + (isFav ? 'Disukai' : 'Suka') + '</span>' +
          '</button>' +
          '<a class="ig-action-btn ig-comment" href="' + href + '" aria-label="Lihat detail karya">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
            'Detail' +
          '</a>' +
          '<button type="button" class="ig-action-btn ig-share-post" data-id="' + utils.escapeHTML(item.id) + '" data-title="' + utils.escapeHTML(item.title) + '" aria-label="Bagikan">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="10.5" x2="15.4" y2="6.5"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/></svg>' +
            'Bagikan' +
          '</button>' +
        '</div>' +
        '<div class="ig-caption-wrap">' +
          '<div class="ig-caption-header">' +
            '<span class="ig-caption-user">' + utils.escapeHTML(item.team) + '</span>' +
            '<span class="ig-caption-text">' +
              utils.escapeHTML(item.title) + (tagsHtml ? ' ' : '') + tagsHtml +
            '</span>' +
          '</div>' +
          '<div class="ig-meta">' +
            '<span class="ig-meta-item">' + stanBadge + '</span>' +
            '<span class="ig-meta-divider">•</span>' +
            '<span class="ig-meta-item">' + categoryText + '</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /**
   * Membuat markup HTML satu kotak karya untuk tampilan Grid 3 kolom ala profil Instagram.
   * @param {Object} item
   * @returns {string}
   */
  function createGridTileHTML(item) {
    var href = './stan.html?id=' + encodeURIComponent(item.id);
    var coverSrc = utils.sanitizeUrl(item.cover || item.poster || './assets/logo/magnum-opus.webp');
    var isFav = utils.isFavorite(item.id);
    var stanBadge = item.booth ? 'Stan ' + utils.escapeHTML(item.booth) : '';
    var hasMulti = (Array.isArray(item.images) && item.images.length > 1) || Boolean(item.poster);
    var hasVideo = Boolean(item.video && (item.video.id || item.video.src));

    var indicators = '';
    if (hasVideo) {
      indicators += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>';
    } else if (hasMulti) {
      indicators += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="7" y="7" width="13" height="13" rx="2"/><path d="M4 17V5a2 2 0 0 1 2-2h12"/></svg>';
    }

    return (
      '<a class="ig-grid-tile" href="' + href + '" aria-label="' + utils.escapeHTML(item.title) + ' - ' + stanBadge + '">' +
        '<img src="' + utils.escapeHTML(coverSrc) + '" alt="' + utils.escapeHTML(item.title) + '" class="ig-grid-thumb" loading="lazy" decoding="async">' +
        (stanBadge ? '<span class="ig-grid-badge">' + stanBadge + '</span>' : '') +
        (indicators ? '<span class="ig-grid-indicators" aria-hidden="true">' + indicators + '</span>' : '') +
        '<div class="ig-grid-hover">' +
          '<span class="ig-grid-hover-title">' + utils.escapeHTML(item.title) + '</span>' +
          '<span class="ig-grid-hover-team">' + utils.escapeHTML(item.team) + '</span>' +
          (isFav ? '<span class="ig-grid-hover-fav">❤️ Disukai</span>' : '') +
        '</div>' +
      '</a>'
    );
  }

  /**
   * Merender daftar karya hasil filter ke grid atau feed.
   */
  function renderGrid() {
    var filtered = getFilteredProjects();
    resultsMetaEl.textContent =
      'Menampilkan ' + filtered.length + ' dari ' + allProjects.length + ' karya';

    gridEl.classList.toggle('is-grid', viewMode === 'grid');
    gridEl.classList.toggle('is-feed', viewMode === 'feed');

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyStateEl.hidden = false;
      return;
    }

    emptyStateEl.hidden = true;
    if (viewMode === 'feed') {
      gridEl.innerHTML = filtered.map(createCardHTML).join('');
    } else {
      gridEl.innerHTML = filtered.map(createGridTileHTML).join('');
    }
  }

  /**
   * Memperbarui tampilan semua tombol like milik satu postingan.
   * @param {string} projectId
   * @param {boolean} isFav
   */
  function updateLikeUI(projectId, isFav) {
    var sel = '[data-id="' + utils.escapeHTML(projectId) + '"]';
    var post = gridEl.querySelector('.ig-post' + sel);
    if (!post) return;
    post.querySelectorAll('.ig-heart').forEach(function (btn) {
      btn.classList.toggle('liked', isFav);
      btn.setAttribute('aria-label', isFav ? 'Batal suka' : 'Suka');
    });
    var heartEl = post.querySelector('.heart-symbol');
    var heartText = post.querySelector('.heart-text');
    if (heartEl) heartEl.textContent = isFav ? '❤️' : '🤍';
    if (heartText) heartText.textContent = isFav ? 'Disukai' : 'Suka';
  }

  /**
   * Membagikan tautan karya (Web Share API, lalu clipboard).
   * @param {string} projectId
   * @param {string} title
   * @param {HTMLElement} btn
   */
  async function shareProject(projectId, title, btn) {
    var url = window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'stan.html?id=' + encodeURIComponent(projectId);
    var original = btn ? btn.textContent : '';
    try {
      if (navigator.share) {
        await navigator.share({ title: title || 'Karya Magnum Opus', url: url });
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else if (typeof document.execCommand === 'function') {
        var temp = document.createElement('textarea');
        temp.value = url;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      } else {
        throw new Error('Browser tidak mendukung berbagi atau clipboard.');
      }
      if (btn) {
        btn.textContent = 'Tersalin!';
        setTimeout(function () { btn.textContent = original; }, 1600);
      }
    } catch (err) {
      if (err && err.name !== 'AbortError') console.warn('Gagal membagikan', err);
    }
  }

  function bindEvents() {
    var themeToggleEl = document.getElementById('theme-toggle');
    if (themeToggleEl) {
      themeToggleEl.addEventListener('click', function () {
        var htmlEl = document.documentElement;
        var next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        utils.setTheme(next);
      });
    }

    searchInputEl.addEventListener('input', function (e) {
      searchQuery = e.target.value || '';
      if (searchTimer) clearTimeout(searchTimer);
      searchTimer = setTimeout(renderGrid, 150);
    });

    categoryFiltersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-category]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-category') || 'Semua';
      renderCategoryChips(allProjects);
      renderGrid();
    });

    if (viewTabsEl) {
      viewTabsEl.addEventListener('click', function (e) {
        var tab = e.target.closest('button[data-view]');
        if (!tab) return;
        var nextMode = tab.getAttribute('data-view');
        if (!nextMode || nextMode === viewMode) return;
        viewMode = nextMode;
        viewTabsEl.querySelectorAll('button[data-view]').forEach(function (el) {
          var active = el.getAttribute('data-view') === viewMode;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderGrid();
      });
    }

    resetFilterBtn.addEventListener('click', function () {
      searchQuery = '';
      activeCategory = 'Semua';
      searchInputEl.value = '';
      renderCategoryChips(allProjects);
      renderGrid();
      searchInputEl.focus();
    });

    // Event delegation untuk tombol pada feed karya
    gridEl.addEventListener('click', function (e) {
      var likeBtn = e.target.closest('.ig-heart');
      if (likeBtn) {
        e.preventDefault();
        var likeId = likeBtn.getAttribute('data-id');
        if (!likeId) return;
        var isFav = utils.toggleFavorite(likeId);
        updateLikeUI(likeId, isFav);
        return;
      }

      var shareBtn = e.target.closest('.ig-share-post');
      if (shareBtn) {
        e.preventDefault();
        shareProject(shareBtn.getAttribute('data-id'), shareBtn.getAttribute('data-title'), shareBtn);
      }
    });
  }

  async function init() {
    bindEvents();
    try {
      var data = await utils.loadProjectsData();
      allProjects = data.projects;
      renderEventHeader(data.event);
      renderProfileStats(allProjects);
      utils.renderFooter(data.event);

      renderCategoryChips(allProjects);
      renderGrid();
    } catch (err) {
      console.error(err);
      resultsMetaEl.textContent = '';
      gridEl.innerHTML = '';
      errorMessageEl.textContent =
        'Pastikan situs dibuka melalui server web / GitHub Pages (bukan file://) dan file data/projects.json tersedia.' +
        (err && err.message ? ' (' + err.message + ')' : '');
      errorStateEl.hidden = false;
    }
  }

  init();
})();
