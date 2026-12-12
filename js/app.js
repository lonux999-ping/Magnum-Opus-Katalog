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
  var searchTimer = null;

  var eventNameEl = document.getElementById('event-name');
  var eventTaglineEl = document.getElementById('event-tagline');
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
    utils.renderEventMeta(event);
  }

  /**
   * Membangun tombol filter kategori dari daftar karya.
   * @param {Array} projects
   */
  function renderCategoryChips(projects) {
    var categories = ['Semua'];
    projects.forEach(function (item) {
      if (item.category && categories.indexOf(item.category) === -1) {
        categories.push(item.category);
      }
    });

    categoryFiltersEl.innerHTML = categories
      .map(function (cat) {
        var isActive = cat === activeCategory;
        return (
          '<button type="button" class="chip' + (isActive ? ' is-active' : '') + '"' +
          ' data-category="' + utils.escapeHTML(cat) + '"' +
          ' aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
          utils.escapeHTML(cat) +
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
          '<div class="ig-avatar">' +
            '<img src="./assets/logo/magnum-opus.webp" alt="avatar" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="ig-user-info">' +
            '<div class="ig-username">' + utils.escapeHTML(item.team) + '</div>' +
            '<div class="ig-stan-badge">' + stanBadge + '</div>' +
          '</div>' +
          '<button class="ig-more" aria-label="Opsi lainnya">•••</button>' +
        '</div>' +
        '<div class="ig-media-wrap">' +
          '<a class="ig-post-link" href="' + href + '">' +
            '<img src="' + utils.escapeHTML(coverSrc) + '"' +
            ' alt="' + utils.escapeHTML(item.title) + '" class="ig-image" loading="lazy" decoding="async">' +
          '</a>' +
          '<div class="ig-overlay">' +
            '<button class="ig-overlay-btn ig-btn-heart" aria-label="Suka">' +
              '<svg class="heart-svg" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' +
            '</button>' +
            '<button class="ig-overlay-btn ig-btn-share" aria-label="Bagikan">' +
              '<svg viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.71s-.04-.47-.09-.7l7.05-4.11c0.54-.5 1.25-.81 2.04-.81 1.66 0 3 1.34 3 3s-1.34 3-3 3c-.78 0-1.53-.31-2.04-.81L13.54 8.8c-.05-.03-.11-.05-.17-.07l-2.31-.78c-.72-.37-1.58-.37-2.31 0l-2.31.78c-.06.02-.12.04-.17.07L7.11 8.4c-.51.3-.82.81-.82 1.41 0 1.24 1.05 2.27 2.34 2.57c-.23.16-.45.36-.64.61l-2.13 1.41c-.54.35-.84.87-.84 1.47 0 1.61 1.31 2.92 2.92 2.92 1.13 0 2.1-.62 2.59-1.49l2.74 1.6c.54.32 1.25.51 2.04.51 1.66 0 3-1.34 3-3s-1.34-3-3-3c-1.11 0-2.06-.7-2.59-1.49l2.74-1.6c.49-.29.99-.78 1.47-1.31 0.49 0.29 1.02 0.57 1.58 0.74 0.76 0.23 1.54 0.23 2.3 0 1.31-0.47 2.08-1.36 2.08-2.38 0-1.1-0.62-2.06-1.58-2.58l2.72-1.58c0.77-0.45 1.25-1.19 1.25-2.05 0-1.61-1.31-2.92-2.92-2.92-1.61 0-2.92 1.31-2.92 2.92 0 1.61 1.31 2.92 2.92 2.92"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ig-actions">' +
          '<button class="ig-action-btn ig-heart ' + (isFav ? 'liked' : '') + '" data-id="' + utils.escapeHTML(item.id) + '" aria-label="' + (isFav ? 'Batal suka' : 'Suka') + '">' +
            '<span class="heart-symbol">' + heartSymbol + '</span>' +
            '<span class="heart-text">Suka</span>' +
          '</button>' +
          '<button class="ig-action-btn ig-comment" aria-label="Komentar">' +
            '<svg viewBox="0 0 24 24"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-4 4-4-4V2h16v4z"/></svg>' +
            'Komentar' +
          '</button>' +
          '<button class="ig-action-btn ig-share-post" aria-label="Bagikan">' +
            '<svg viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.71s-.04-.47-.09-.7l7.05-4.11c0.54-.5 1.25-.81 2.04-.81 1.66 0 3 1.34 3 3s-1.34 3-3 3c-.78 0-1.53-.31-2.04-.81L13.54 8.8c-.05-.03-.11-.05-.17-.07l-2.31-.78c-.72-.37-1.58-.37-2.31 0l-2.31.78c-.06.02-.12.04-.17.07L7.11 8.4c-.51.3-.82.81-.82 1.41 0 1.24 1.05 2.27 2.34 2.57c-.23.16-.45.36-.64.61l-2.13 1.41c-.54.35-.84.87-.84 1.47 0 1.61 1.31 2.92 2.92 2.92 1.13 0 2.1-.62 2.59-1.49l2.74 1.6c.54.32 1.25.51 2.04.51 1.66 0 3-1.34 3-3s-1.34-3-3-3c-1.11 0-2.06-.7-2.59-1.49l2.74-1.6c.49-.29.99-.78 1.47-1.31 0.49 0.29 1.02 0.57 1.58 0.74 0.76 0.23 1.54 0.23 2.3 0 1.31-0.47 2.08-1.36 2.08-2.38 0-1.1-0.62-2.06-1.58-2.58l2.72-1.58c0.77-0.45 1.25-1.19 1.25-2.05 0-1.61-1.31-2.92-2.92-2.92-1.61 0-2.92 1.31-2.92 2.92 0 1.61 1.31 2.92 2.92 2.92"/></svg>' +
            'Bagikan' +
          '</button>' +
          '<button class="ig-action-btn ig-save" aria-label="Simpan">' +
            '<svg viewBox="0 0 24 24"><path d="M17 3H5c-1.1 0-2 .9-2 2v14l4-4h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 15H6v-6h10v6z"/></svg>' +
            'Simpan' +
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
   * Merender daftar karya hasil filter ke grid.
   */
  function renderGrid() {
    var filtered = getFilteredProjects();
    resultsMetaEl.textContent =
      'Menampilkan ' + filtered.length + ' dari ' + allProjects.length + ' karya';

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyStateEl.hidden = false;
      return;
    }

    emptyStateEl.hidden = true;
    gridEl.innerHTML = filtered.map(createCardHTML).join('');

    // Kaitkan event like pada setiap postingan
    filtered.forEach(function (proj) {
      var btn = gridEl.querySelector('.ig-heart[data-id="' + utils.escapeHTML(proj.id) + '"]');
      if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var isFav = utils.toggleFavorite(proj.id);
          var heartEl = btn.querySelector('.heart-symbol');
          var heartText = btn.querySelector('.heart-text');
          if (isFav) {
            btn.classList.add('liked');
            heartEl.textContent = '❤️';
            heartText.textContent = 'Disukai';
          } else {
            btn.classList.remove('liked');
            heartEl.textContent = '🤍';
            heartText.textContent = 'Suka';
          }
        });
      }
    });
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

    resetFilterBtn.addEventListener('click', function () {
      searchQuery = '';
      activeCategory = 'Semua';
      searchInputEl.value = '';
      renderCategoryChips(allProjects);
      renderGrid();
      searchInputEl.focus();
    });
  }

  async function init() {
    bindEvents();
    try {
      var data = await utils.loadProjectsData();
      allProjects = data.projects;
      renderEventHeader(data.event);
      utils.renderFooter(data.event);

      renderCategoryChips(allProjects);
      renderGrid();
    } catch (err) {
      console.error(err);
      resultsMetaEl.textContent = '';
      gridEl.innerHTML = '';
      errorMessageEl.textContent =
        'Pastikan situs dibuka melalui server web (bukan file://) dan file data/projects.json tersedia.';
      errorStateEl.hidden = false;
    }
  }

  init();
})();
