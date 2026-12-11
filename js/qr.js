/**
 * qr.js - Logika pembuat & pencetak QR Code untuk panitia (qr.html).
 * Membaca data/projects.json dan menghasilkan QR per stan menggunakan lib/qrcode.min.js.
 */
(function () {
  'use strict';

  var utils = window.CatalogUtils;
  var projects = [];

  var eventNameEl = document.getElementById('event-name');
  var baseUrlInput = document.getElementById('base-url-input');
  var applyUrlBtn = document.getElementById('apply-url-btn');
  var printBtn = document.getElementById('print-btn');
  var qrStatusEl = document.getElementById('qr-status');
  var qrGridEl = document.getElementById('qr-grid');
  var errorStateEl = document.getElementById('error-state');

  /**
   * Menghitung Base URL default dari alamat halaman saat ini tanpa nama file.
   * @returns {string}
   */
  function getDefaultBaseUrl() {
    var path = window.location.pathname;
    var dir = path.substring(0, path.lastIndexOf('/') + 1);
    return window.location.origin + dir;
  }

  /**
   * Memastikan Base URL berakhiran garis miring '/'.
   * @param {string} url
   * @returns {string}
   */
  function normalizeBaseUrl(url) {
    var trimmed = (url || '').trim();
    if (!trimmed) return getDefaultBaseUrl();
    return trimmed.endsWith('/') ? trimmed : trimmed + '/';
  }

  function downloadCanvasPNG(canvas, filename) {
    var link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function renderAllQR() {
    var baseUrl = normalizeBaseUrl(baseUrlInput.value);
    qrGridEl.innerHTML = '';

    projects.forEach(function (item) {
      var targetUrl = baseUrl + 'stan.html?id=' + encodeURIComponent(item.id);
      var boothLabel = item.booth ? 'Stan ' + item.booth : item.id;
      if (item.zone) boothLabel += ' • ' + item.zone;

      var card = document.createElement('div');
      card.className = 'qr-card';

      var boothEl = document.createElement('div');
      boothEl.className = 'qr-booth';
      boothEl.textContent = boothLabel;

      var canvasWrap = document.createElement('div');
      canvasWrap.className = 'qr-canvas-wrap';

      var canvas = document.createElement('canvas');
      canvas.setAttribute('aria-label', 'QR Code ' + boothLabel + ' ' + item.title);
      try {
        window.QRCode.toCanvas(canvas, targetUrl, {
          size: 260,
          margin: 4,
          darkColor: '#000000',
          lightColor: '#ffffff'
        });
      } catch (err) {
        console.error('Gagal membuat QR untuk ' + item.id, err);
      }
      canvasWrap.appendChild(canvas);

      var titleEl = document.createElement('h2');
      titleEl.className = 'qr-title';
      titleEl.textContent = item.title;

      var urlEl = document.createElement('p');
      urlEl.className = 'qr-url';
      urlEl.textContent = targetUrl;

      var downloadBtn = document.createElement('button');
      downloadBtn.type = 'button';
      downloadBtn.className = 'btn btn-outline btn-sm no-print';
      downloadBtn.textContent = 'Unduh PNG';
      downloadBtn.addEventListener('click', function () {
        downloadCanvasPNG(canvas, 'qr-' + item.id + '.png');
      });

      card.appendChild(boothEl);
      card.appendChild(canvasWrap);
      card.appendChild(titleEl);
      card.appendChild(urlEl);
      card.appendChild(downloadBtn);
      qrGridEl.appendChild(card);
    });

    qrStatusEl.textContent =
      'Berhasil membuat ' + projects.length + ' QR Code untuk Base URL: ' + baseUrl;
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

    applyUrlBtn.addEventListener('click', renderAllQR);
    baseUrlInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        renderAllQR();
      }
    });
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  async function init() {
    baseUrlInput.value = getDefaultBaseUrl();
    bindEvents();

    try {
      var data = await utils.loadProjectsData();
      projects = data.projects;
      if (data.event && data.event.name) {
        eventNameEl.textContent = 'QR Code - ' + data.event.name;
      }
      utils.renderFooter(data.event);
      renderAllQR();
    } catch (err) {
      console.error(err);
      qrStatusEl.textContent = '';
      errorStateEl.hidden = false;
    }
  }

  init();
})();
