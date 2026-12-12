/**
 * app.js - Logika halaman katalog (index.html).
 * Memuat data dari data/projects.json, merender kartu karya,
 * banner profil perusahaan, dan menangani pencarian serta filter kategori.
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

  // Banner & stats elements
  var bannerGridEl = document.getElementById('banner-grid');
  var statProjectsEl = document.getElementById('stat-projects');
  var statCategoriesEl = document.getElementById('stat-categories');
  var statBoothsEl = document.getElementById('stat-booths');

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
   * Membuat markup HTML satu kartu karya.
   * @param {Object} item
   * @returns {string}
   */
  function createCardHTML(item) {
    var href = './stan.html?id=' + encodeURIComponent(item.id);
    var hasCover = Boolean(item.cover);
    var coverSrc = hasCover ? utils.sanitizeUrl(item.cover) : './assets/logo/magnum-opus.webp';
    var thumbClass = 'card-thumb' + (hasCover ? '' : ' is-placeholder');
    var thumbAlt = hasCover ? 'Sampul ' + item.title : 'Logo Magnum Opus';
    var boothBadge = item.booth
      ? '<span class="card-booth">Stan ' + utils.escapeHTML(item.booth) + '</span>'
      : '';
    var categoryBadge = item.category
      ? '<span class="card-category">' + utils.escapeHTML(item.category) + '</span>'
      : '';
    var zoneBadge = item.zone
      ? '<span class="card-zone">' + utils.escapeHTML(item.zone) + '</span>'
      : '';
    var badgesHTML = (categoryBadge || zoneBadge)
      ? '<div class="card-badges">' + categoryBadge + zoneBadge + '</div>'
      : '';
    var teamLine = item.team
      ? '<p class="card-team">' + utils.escapeHTML(item.team) + '</p>'
      : '';
    var tagsHTML =
      Array.isArray(item.tags) && item.tags.length > 0
        ? '<div class="tag-list">' +
          item.tags
            .slice(0, 4)
            .map(function (t) {
              return '<span class="tag">#' + utils.escapeHTML(t) + '</span>';
            })
            .join('') +
          '</div>'
        : '';

    return (
      '<a class="project-card" href="' + href + '">' +
        '<div class="card-thumb-wrap">' +
          '<img class="' + thumbClass + '" src="' + utils.escapeHTML(coverSrc) + '"' +
          ' alt="' + utils.escapeHTML(thumbAlt) + '" loading="lazy" decoding="async">' +
          boothBadge +
        '</div>' +
        '<div class="card-body">' +
          badgesHTML +
          '<h2 class="card-title">' + utils.escapeHTML(item.title) + '</h2>' +
          teamLine +
          '<p class="card-summary">' + utils.escapeHTML(item.summary) + '</p>' +
          tagsHTML +
        '</div>' +
      '</a>'
    );
  }

  /**
   * Membuat markup HTML satu item banner profil perusahaan.
   * @param {Object} item
   * @returns {string}
   */
  function createBannerItemHTML(item) {
    var href = './stan.html?id=' + encodeURIComponent(item.id);
    var coverSrc = utils.sanitizeUrl(item.cover || item.poster || './assets/logo/magnum-opus.webp');

    return (
      '<a class="banner-item" href="' + href + '">' +
        '<img src="' + utils.escapeHTML(coverSrc) + '"' +
        ' alt="Poster ' + utils.escapeHTML(item.title) + '" loading="lazy" decoding="async">' +
        '<span class="banner-title">' + utils.escapeHTML(item.title) + '</span>' +
        '</a>'
    );
  }

  /**
   * Merender banner profil perusahaan dengan poster tiap karya.
   */
  function renderCompanyBanner() {
    if (!bannerGridEl) return;

    bannerGridEl.innerHTML = allProjects.map(createBannerItemHTML).join('');
  }

  /**
   * Merender statistik profil perusahaan.
   */
  function renderCompanyStats() {
    var uniqueCategories = new Set();
    var totalBooths = 0;

    allProjects.forEach(function (item) {
      if (item.category) uniqueCategories.add(item.category);
      if (item.booth) totalBooths++;
    });

    if (statProjectsEl) statProjectsEl.textContent = allProjects.length;
    if (statCategoriesEl) statCategoriesEl.textContent = uniqueCategories.size;
    if (statBoothsEl) statBoothsEl.textContent = totalBooths;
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

      // Render company profile banner & stats
      renderCompanyBanner();
      renderCompanyStats();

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
