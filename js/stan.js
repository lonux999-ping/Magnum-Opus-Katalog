/**
 * stan.js - Logika halaman detail stan (stan.html?id=...).
 * Membaca parameter ?id dari URL, mencari data di projects.json,
 * merender konten, poster karya, lightbox galeri, video lazy-load, dan tombol bagikan.
 */
(function () {
  'use strict';

  var utils = window.CatalogUtils;

  var eventNameEl = document.getElementById('event-name');
  var eventTaglineEl = document.getElementById('event-tagline');
  var detailEl = document.getElementById('project-detail');
  var notFoundEl = document.getElementById('not-found-state');
  var errorEl = document.getElementById('error-state');
  var shareBtn = document.getElementById('share-btn');
  var toastEl = document.getElementById('toast');

  var lightboxEl = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxCloseBtn = document.getElementById('lightbox-close');
  var lightboxPrevBtn = document.getElementById('lightbox-prev');
  var lightboxNextBtn = document.getElementById('lightbox-next');
  var lightboxCounterEl = document.getElementById('lightbox-counter');

  var lightboxItems = [];
  var lightboxIndex = -1;
  var touchStartX = null;

  var toastTimer = null;

  var themeToggleEl = document.getElementById('theme-toggle');
  if (themeToggleEl) {
    themeToggleEl.addEventListener('click', function () {
      var htmlEl = document.documentElement;
      var next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      utils.setTheme(next);
    });
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2600);
  }

  function renderEventHeader(event) {
    if (event.name) eventNameEl.textContent = event.name;
    if (event.tagline) eventTaglineEl.textContent = event.tagline;
  }

  /**
   * Membangun bagian video trailer (lazy-load YouTube atau file mp4 lokal).
   * @param {Object} project
   * @returns {string}
   */
  function buildMediaHTML(project) {
    var video = project.video;
    if (video && video.type === 'youtube' && video.id) {
      var ytId = String(video.id).trim();
      var videoTitle = video.title || ('Video Trailer ' + project.title);
      var thumbUrl = 'https://i.ytimg.com/vi/' + encodeURIComponent(ytId) + '/hqdefault.jpg';
      var fallbackThumb = project.cover ? utils.sanitizeUrl(project.cover) : '';
      var onerrorAttr = fallbackThumb
        ? ' onerror="this.onerror=null;this.src=\'' + utils.escapeHTML(fallbackThumb) + '\';"'
        : '';

      return (
        '<section class="detail-section" aria-label="Video trailer">' +
          '<h2>Video Trailer</h2>' +
          '<div class="video-wrapper" data-youtube-id="' + utils.escapeHTML(ytId) + '" data-video-title="' + utils.escapeHTML(videoTitle) + '">' +
            '<button type="button" class="video-facade" aria-label="Putar ' + utils.escapeHTML(videoTitle) + '">' +
              '<img src="' + thumbUrl + '" alt="Thumbnail ' + utils.escapeHTML(videoTitle) + '" loading="lazy"' + onerrorAttr + '>' +
              '<span class="video-play-btn" aria-hidden="true">' +
                '<svg width="28" height="28" viewBox="0 0 24 24" fill="#ffffff"><polygon points="6,4 20,12 6,20"></polygon></svg>' +
              '</span>' +
            '</button>' +
          '</div>' +
        '</section>'
      );
    }

    if (video && video.type === 'file' && video.src) {
      var posterAttr = project.cover ? ' poster="' + utils.escapeHTML(utils.sanitizeUrl(project.cover)) + '"' : '';
      return (
        '<section class="detail-section" aria-label="Video trailer">' +
          '<h2>Video Trailer</h2>' +
          '<div class="video-wrapper">' +
            '<video controls preload="none"' + posterAttr + '>' +
              '<source src="' + utils.escapeHTML(utils.sanitizeUrl(video.src)) + '" type="video/mp4">' +
              'Browser Anda tidak mendukung pemutar video.' +
            '</video>' +
          '</div>' +
        '</section>'
      );
    }

    if (project.cover && !project.poster) {
      return (
        '<section class="detail-section" aria-label="Gambar sampul karya">' +
          '<img class="detail-cover" src="' + utils.escapeHTML(utils.sanitizeUrl(project.cover)) + '"' +
          ' alt="Sampul ' + utils.escapeHTML(project.title) + '" loading="lazy" decoding="async">' +
        '</section>'
      );
    }

    return '';
  }

  function buildDescriptionHTML(project) {
    var paragraphs = [];
    if (Array.isArray(project.description) && project.description.length > 0) {
      paragraphs = project.description;
    } else if (typeof project.description === 'string' && project.description.trim()) {
      paragraphs = [project.description];
    } else if (project.summary) {
      paragraphs = [project.summary];
    }

    if (paragraphs.length === 0) return '';

    return (
      '<section class="detail-section">' +
        '<h2>Tentang Karya</h2>' +
        paragraphs
          .map(function (p) {
            return '<p>' + utils.escapeHTML(p) + '</p>';
          })
          .join('') +
      '</section>'
    );
  }

  /**
   * Membangun bagian Poster Karya (rasio portrait A4, klik untuk perbesar).
   * @param {Object} project
   * @returns {string}
   */
  function buildPosterHTML(project) {
    if (!project.poster) return '';
    var src = utils.sanitizeUrl(project.poster);
    var alt = 'Poster ' + project.title;

    return (
      '<section class="detail-section">' +
        '<h2>Poster Karya</h2>' +
        '<div class="poster-showcase">' +
          '<button type="button" class="poster-frame js-lightbox-trigger"' +
          ' data-src="' + utils.escapeHTML(src) + '"' +
          ' data-alt="' + utils.escapeHTML(alt) + '"' +
          ' aria-label="Perbesar ' + utils.escapeHTML(alt) + '">' +
            '<img src="' + utils.escapeHTML(src) + '" alt="' + utils.escapeHTML(alt) + '" loading="lazy" decoding="async">' +
          '</button>' +
          '<p class="poster-hint">Ketuk poster untuk memperbesar dan membaca detail informasi.</p>' +
        '</div>' +
      '</section>'
    );
  }

  function buildGalleryHTML(project) {
    if (!Array.isArray(project.images) || project.images.length === 0) {
      return '';
    }

    var itemsHTML = project.images
      .filter(function (img) {
        return img && img.src;
      })
      .map(function (img, idx) {
        var src = utils.sanitizeUrl(img.src);
        var alt = img.alt || (project.title + ' - Gambar ' + (idx + 1));
        return (
          '<button type="button" class="gallery-item js-lightbox-trigger"' +
          ' data-src="' + utils.escapeHTML(src) + '"' +
          ' data-alt="' + utils.escapeHTML(alt) + '"' +
          ' aria-label="Perbesar ' + utils.escapeHTML(alt) + '">' +
            '<img src="' + utils.escapeHTML(src) + '" alt="' + utils.escapeHTML(alt) + '" loading="lazy" decoding="async">' +
          '</button>'
        );
      })
      .join('');

    if (!itemsHTML) return '';

    return (
      '<section class="detail-section">' +
        '<h2>Galeri Gambar</h2>' +
        '<div class="gallery-grid">' + itemsHTML + '</div>' +
      '</section>'
    );
  }

  function buildLinksHTML(project) {
    if (!Array.isArray(project.links) || project.links.length === 0) {
      return '';
    }

    var itemsHTML = project.links
      .filter(function (link) {
        return link && link.url && link.label;
      })
      .map(function (link) {
        var safeUrl = utils.sanitizeUrl(link.url);
        var isExternal = /^https?:/i.test(safeUrl);
        var targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        return (
          '<a class="btn btn-outline" href="' + utils.escapeHTML(safeUrl) + '"' + targetAttrs + '>' +
            utils.escapeHTML(link.label) + ' &nearr;' +
          '</a>'
        );
      })
      .join('');

    if (!itemsHTML) return '';

    return (
      '<section class="detail-section">' +
        '<h2>Tautan Tambahan</h2>' +
        '<div class="links-list">' + itemsHTML + '</div>' +
      '</section>'
    );
  }

  function renderProject(project, event) {
    document.title = project.title + ' - ' + (event.name || 'Magnum Opus');

    var boothBadge = project.booth
      ? '<span class="booth-pill">Stan ' + utils.escapeHTML(project.booth) + '</span>'
      : '';
    var categoryBadge = project.category
      ? '<span class="card-category">' + utils.escapeHTML(project.category) + '</span>'
      : '';
    var zoneBadge = project.zone
      ? '<span class="card-zone">' + utils.escapeHTML(project.zone) + '</span>'
      : '';

    var subMetaParts = [];
    if (project.booth) subMetaParts.push('Stan ' + project.booth);
    if (project.zone) subMetaParts.push(project.zone);

    var primarySrc = utils.sanitizeUrl(project.cover || project.poster || './assets/logo/magnum-opus.webp');
    var primaryAlt = 'Sampul ' + project.title;
    var isFav = utils.isFavorite(project.id);
    var heartSymbol = isFav ? '❤️' : '🤍';

    var teamParts = [];
    if (project.team) teamParts.push(project.team);
    if (Array.isArray(project.members) && project.members.length > 0) {
      teamParts.push('Anggota: ' + project.members.join(', '));
    }
    var teamHTML = teamParts.length > 0
      ? '<p class="detail-team">' + utils.escapeHTML(teamParts.join(' • ')) + '</p>'
      : '';

    var tagsHTML = Array.isArray(project.tags) && project.tags.length > 0
      ? '<div class="tag-list">' +
        project.tags
          .map(function (t) {
            return '<span class="tag">#' + utils.escapeHTML(t) + '</span>';
          })
          .join('') +
        '</div>'
      : '';

    var videoSectionHTML = (project.video && (project.video.id || project.video.src))
      ? buildMediaHTML(project)
      : '';

    detailEl.innerHTML =
      '<div class="ig-detail-header">' +
        '<div class="ig-detail-author">' +
          '<div class="ig-detail-avatar">' +
            '<img src="./assets/logo/magnum-opus.webp" alt="Logo Magnum Opus" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="ig-detail-author-text">' +
            '<p class="ig-detail-team-name">' + utils.escapeHTML(project.team || 'Peserta Pameran') + '</p>' +
            (subMetaParts.length ? '<p class="ig-detail-submeta">' + utils.escapeHTML(subMetaParts.join(' • ')) + '</p>' : '') +
          '</div>' +
        '</div>' +
        '<div class="detail-badges">' + boothBadge + categoryBadge + zoneBadge + '</div>' +
      '</div>' +
      '<div class="ig-detail-media-wrap">' +
        '<button type="button" class="ig-detail-media-btn js-lightbox-trigger"' +
        ' data-src="' + utils.escapeHTML(primarySrc) + '"' +
        ' data-alt="' + utils.escapeHTML(primaryAlt) + '"' +
        ' aria-label="Perbesar ' + utils.escapeHTML(primaryAlt) + '">' +
          '<img class="ig-detail-media-img" src="' + utils.escapeHTML(primarySrc) + '" alt="' + utils.escapeHTML(primaryAlt) + '" decoding="async">' +
        '</button>' +
      '</div>' +
      '<div class="ig-detail-actions">' +
        '<div class="ig-detail-actions-left">' +
          '<button type="button" class="ig-action-btn ig-heart ' + (isFav ? 'liked' : '') + '" data-id="' + utils.escapeHTML(project.id) + '" aria-label="' + (isFav ? 'Batal suka' : 'Suka') + '">' +
            '<span class="heart-symbol">' + heartSymbol + '</span>' +
            '<span class="heart-text">' + (isFav ? 'Disukai' : 'Suka') + '</span>' +
          '</button>' +
          '<button type="button" class="ig-action-btn js-share-trigger" aria-label="Bagikan karya">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="10.5" x2="15.4" y2="6.5"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/></svg>' +
            'Bagikan' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="ig-detail-body">' +
        '<h1 class="detail-title">' + utils.escapeHTML(project.title) + '</h1>' +
        teamHTML +
        tagsHTML +
        buildDescriptionHTML(project) +
        videoSectionHTML +
        buildPosterHTML(project) +
        buildGalleryHTML(project) +
        buildLinksHTML(project) +
        '<div class="detail-footer-actions">' +
          '<a href="./index.html" class="btn btn-outline">&larr; Kembali ke Profil</a>' +
          '<button type="button" class="btn btn-primary js-share-trigger">Bagikan Karya</button>' +
        '</div>' +
      '</div>';

    detailEl.hidden = false;
    shareBtn.hidden = false;
  }

  /**
   * Menampilkan gambar pada indeks tertentu dari daftar lightbox.
   * Indeks dibungkus (wrap) agar bisa berputar maju/mundur.
   * @param {number} index
   */
  function showLightboxAt(index) {
    if (!lightboxItems.length) return;
    var len = lightboxItems.length;
    lightboxIndex = ((index % len) + len) % len;

    var trigger = lightboxItems[lightboxIndex];
    var src = trigger.getAttribute('data-src');
    var alt = trigger.getAttribute('data-alt') || '';

    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = alt;

    var hasMany = len > 1;
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = !hasMany;
    if (lightboxNextBtn) lightboxNextBtn.hidden = !hasMany;
    if (lightboxCounterEl) {
      lightboxCounterEl.textContent = hasMany ? (lightboxIndex + 1) + ' / ' + len : '';
    }
  }

  /**
   * Membuka lightbox dari elemen pemicu yang diklik.
   * @param {HTMLElement} trigger
   */
  function openLightbox(trigger) {
    lightboxItems = Array.prototype.slice.call(detailEl.querySelectorAll('.js-lightbox-trigger'));
    var index = lightboxItems.indexOf(trigger);
    lightboxEl.hidden = false;
    showLightboxAt(index === -1 ? 0 : index);
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    lightboxEl.hidden = true;
    lightboxImg.src = '';
    lightboxItems = [];
    lightboxIndex = -1;
  }

  function showPrevImage() {
    showLightboxAt(lightboxIndex - 1);
  }

  function showNextImage() {
    showLightboxAt(lightboxIndex + 1);
  }

  async function handleShare(project) {
    var shareUrl = window.location.href;
    var shareTitle = project.title || 'Karya Pameran Magnum Opus';
    var shareText = project.summary || ('Lihat karya ' + shareTitle);

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Tautan berhasil disalin!');
        return;
      } catch (err2) {
        // Lanjut ke fallback textarea
      }
    }

    var temp = document.createElement('textarea');
    temp.value = shareUrl;
    temp.setAttribute('readonly', '');
    temp.style.position = 'absolute';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast('Tautan berhasil disalin!');
  }

  function bindDetailInteractions(project) {
    detailEl.addEventListener('click', function (e) {
      // Lazy-load YouTube iframe saat tombol play diklik
      var facade = e.target.closest('.video-facade');
      if (facade) {
        var wrapper = facade.closest('.video-wrapper');
        var ytId = wrapper.getAttribute('data-youtube-id');
        var ytTitle = wrapper.getAttribute('data-video-title') || 'Video Trailer';
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
        iframe.title = ytTitle;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        wrapper.innerHTML = '';
        wrapper.appendChild(iframe);
        return;
      }

      // Lightbox poster & galeri
      var zoomBtn = e.target.closest('.js-lightbox-trigger');
      if (zoomBtn) {
        openLightbox(zoomBtn);
        return;
      }

      // Tombol suka (favorit)
      var likeBtn = e.target.closest('.ig-heart');
      if (likeBtn) {
        var nowFav = utils.toggleFavorite(project.id);
        likeBtn.classList.toggle('liked', nowFav);
        likeBtn.setAttribute('aria-label', nowFav ? 'Batal suka' : 'Suka');
        var heartSym = likeBtn.querySelector('.heart-symbol');
        var heartTxt = likeBtn.querySelector('.heart-text');
        if (heartSym) heartSym.textContent = nowFav ? '❤️' : '🤍';
        if (heartTxt) heartTxt.textContent = nowFav ? 'Disukai' : 'Suka';
        return;
      }

      // Tombol bagikan di footer detail
      if (e.target.closest('.js-share-trigger')) {
        handleShare(project);
      }
    });

    shareBtn.addEventListener('click', function () {
      handleShare(project);
    });

    lightboxCloseBtn.addEventListener('click', closeLightbox);

    if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', showPrevImage);
    if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', showNextImage);

    lightboxEl.addEventListener('click', function (e) {
      if (e.target === lightboxEl) closeLightbox();
    });

    // Navigasi geser (swipe) untuk perangkat sentuh
    lightboxEl.addEventListener('touchstart', function (e) {
      touchStartX = e.touches && e.touches.length ? e.touches[0].clientX : null;
    }, { passive: true });

    lightboxEl.addEventListener('touchend', function (e) {
      if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
      var deltaX = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(deltaX) < 40) return;
      if (deltaX < 0) showNextImage();
      else showPrevImage();
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (lightboxEl.hidden) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrevImage();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNextImage();
      }
    });
  }

  async function init() {
    var projectId = utils.getQueryParam('id');
    try {
      var data = await utils.loadProjectsData();
      renderEventHeader(data.event);
      utils.renderFooter(data.event);

      if (!projectId) {
        notFoundEl.hidden = false;
        return;
      }

      var project = data.projects.find(function (item) {
        return item.id === projectId;
      });

      if (!project) {
        notFoundEl.hidden = false;
        return;
      }

      renderProject(project, data.event);
      bindDetailInteractions(project);
    } catch (err) {
      console.error(err);
      errorEl.hidden = false;
    }
  }

  init();
})();
