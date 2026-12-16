/**
 * utils.js - Fungsi bantu bersama untuk seluruh halaman.
 * Digunakan oleh index.html (app.js), stan.html (stan.js), dan qr.html (qr.js).
 */
(function (global) {
  'use strict';

  var DATA_URL = './data/projects.json';

  /**
   * Mengambil data pameran dan daftar karya dari projects.json.
   * @returns {Promise<{event: Object, projects: Array}>}
   */
  async function loadProjectsData() {
    var urls = [DATA_URL, 'data/projects.json'];
    var lastError = null;
    for (var i = 0; i < urls.length; i++) {
      try {
        var response = await fetch(urls[i], { cache: 'no-cache' });
        if (!response.ok) {
          throw new Error('Gagal memuat data karya (HTTP ' + response.status + ')');
        }
        var data = await response.json();
        return {
          event: data.event || {},
          projects: Array.isArray(data.projects) ? data.projects : []
        };
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error('Gagal memuat data karya.');
  }

  /**
   * Mengamankan teks agar bebas dari injeksi HTML (XSS).
   * @param {string} str
   * @returns {string}
   */
  function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Memastikan URL aman (hanya http:, https:, mailto:, atau path relatif).
   * @param {string} url
   * @returns {string}
   */
  function sanitizeUrl(url) {
    if (!url || typeof url !== 'string') return '#';
    var trimmed = url.trim();
    if (/^(javascript|data|vbscript):/i.test(trimmed)) return '#';
    return trimmed;
  }

  // ---------- Favorit (LocalStorage) ----------
  var FAVORITES_KEY = 'catalog-favorites';

  function getFavorites() {
    try {
      var raw = localStorage.getItem(FAVORITES_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (err) {
      return [];
    }
  }

  function isFavorite(projectId) {
    return getFavorites().indexOf(projectId) !== -1;
  }

  function toggleFavorite(projectId) {
    var favs = getFavorites();
    var idx = favs.indexOf(projectId);
    if (idx !== -1) {
      favs.splice(idx, 1);
    } else {
      favs.push(projectId);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
    return favs.indexOf(projectId) !== -1;
  }

  /**
   * Menginisialisasi tema (terang/gelap) dari localStorage atau preferensi sistem.
   * Menetapkan atribut data-theme pada elemen html.
   */
  function initTheme() {
    var stored = localStorage.getItem('catalog-theme');
    var htmlEl = document.documentElement;
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (stored === 'dark' || (!stored && prefersDark)) {
      htmlEl.setAttribute('data-theme', 'dark');
    } else {
      htmlEl.setAttribute('data-theme', 'light');
    }
  }

  /**
   * Memaksa tema tertentu dan menyimpan ke localStorage.
   * @param {'light'|'dark'} theme
   */
  function setTheme(theme) {
    var htmlEl = document.documentElement;
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('catalog-theme', theme);
  }

  /**
   * Mengambil nilai query parameter dari URL saat ini.
   * @param {string} name
   * @returns {string|null}
   */
  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    var val = params.get(name);
    return val ? val.trim() : null;
  }

  /**
   * Menampilkan pill tanggal & lokasi acara bila elemen #event-meta tersedia.
   * @param {Object} event
   */
  function renderEventMeta(event) {
    var metaEl = document.getElementById('event-meta');
    if (!metaEl || !event) return;
    var pills = [];
    if (event.dateRange) {
      pills.push('<span class="event-pill">' + escapeHTML(event.dateRange) + '</span>');
    } else if (event.date) {
      pills.push('<span class="event-pill">' + escapeHTML(event.date) + '</span>');
    }
    if (event.location) {
      pills.push('<span class="event-pill">' + escapeHTML(event.location) + '</span>');
    }
    metaEl.innerHTML = pills.join('');
  }

  /**
   * Mengisi informasi footer dari objek event.
   * @param {Object} event
   */
  function renderFooter(event) {
    var footerEl = document.getElementById('site-footer');
    if (!footerEl) return;
    var year = event && event.date ? String(event.date).slice(0, 4) : new Date().getFullYear();
    var organizer = (event && event.organizer) ? event.organizer : 'Panitia Pameran';
    var location = (event && event.location) ? ' • ' + event.location : '';
    var ig = event && event.social && event.social.instagram ? event.social.instagram : null;
    var socialHtml = '';

    if (ig && (ig.qrImage || ig.url)) {
      var igUrl = sanitizeUrl(ig.url || '#');
      var igHandle = ig.handle || '@magnumopus.exh';
      var qrHtml = ig.qrImage
        ? '<span class="footer-social-qr-wrap"><img src="' + escapeHTML(sanitizeUrl(ig.qrImage)) + '" alt="QR Code Instagram ' + escapeHTML(igHandle) + '" class="footer-social-qr" loading="lazy" decoding="async"></span>'
        : '';
      socialHtml =
        '<div class="footer-social">' +
          '<a href="' + escapeHTML(igUrl) + '" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Ikuti Instagram ' + escapeHTML(igHandle) + '">' +
            qrHtml +
            '<span class="footer-social-text">' +
              '<span class="footer-social-label">Instagram Pameran</span>' +
              '<span class="footer-social-handle">' + escapeHTML(igHandle) + '</span>' +
              '<span class="footer-social-hint">Pindai QR atau klik untuk membuka</span>' +
            '</span>' +
          '</a>' +
        '</div>';
    }

    footerEl.innerHTML =
      '<div class="container footer-inner">' +
        '<div class="footer-info">' +
          '<p class="footer-org">' + escapeHTML(organizer) + escapeHTML(location) + '</p>' +
          '<p class="footer-year">&copy; ' + escapeHTML(year) + ' ' + escapeHTML((event && event.name) || 'Web Katalog Pameran') + '</p>' +
        '</div>' +
        socialHtml +
      '</div>';
  }

  global.CatalogUtils = {
    loadProjectsData: loadProjectsData,
    escapeHTML: escapeHTML,
    sanitizeUrl: sanitizeUrl,
    getQueryParam: getQueryParam,
    renderEventMeta: renderEventMeta,
    renderFooter: renderFooter,
    initTheme: initTheme,
    setTheme: setTheme,
    getFavorites: getFavorites,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite
  };

  initTheme();
})(window);
