(function () {
  'use strict';

  var data = window.DFA_DATA;
  if (!data) {
    console.error('DFA_DATA tidak ditemukan. Pastikan data/apps-data.js dimuat sebelum scripts/app.js.');
    return;
  }

  var articlesData = window.DFA_ARTICLES || { categories: ['Semua'], articles: [] };

  var SCENE_DURATION_MS = 5000;
  var TOTAL_SCENES = 4;
  var TOTAL_DURATION_MS = SCENE_DURATION_MS * TOTAL_SCENES;

  var state = {
    activeCategory: 'Semua',
    appQuery: '',
    portalQuery: '',
    activeArticleCategory: 'Semua',
    articleQuery: '',
    lastFocusedEl: null,
    modalCloseTimer: null,
    articleModal: {
      isOpen: false,
      currentSlug: null,
      closeTimerId: null,
      lastFocusedEl: null,
    },
    showcase: {
      isOpen: false,
      mode: 'video',
      dashTab: 'overview',
      sceneIndex: 0,
      elapsedMs: 0,
      playing: false,
      timerId: null,
      closeTimerId: null,
      lastFocusedEl: null,
      currentTarget: null,
    },
  };

  function isAnyModalOpen() {
    var appModal = document.getElementById('app-modal');
    var appModalOpen = Boolean(appModal && !appModal.hidden && appModal.classList.contains('is-open'));
    return appModalOpen || state.showcase.isOpen || state.articleModal.isOpen;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function el(id) {
    return document.getElementById(id);
  }

  function detectAssetBase() {
    var nodes = document.querySelectorAll('script[src], link[rel="stylesheet"][href]');
    for (var i = 0; i < nodes.length; i++) {
      var ref = nodes[i].getAttribute('src') || nodes[i].getAttribute('href') || '';
      var marker = 'data/apps-data.js';
      var markerCss = 'styles/main.css';
      var idx = ref.indexOf(marker);
      if (idx > 0) return ref.slice(0, idx);
      var idxCss = ref.indexOf(markerCss);
      if (idxCss > 0) return ref.slice(0, idxCss);
    }
    return '';
  }

  var ASSET_BASE = detectAssetBase();

  function resolveAssetUrl(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//i.test(path) || path.indexOf('data:') === 0 || path.indexOf('blob:') === 0) {
      return path;
    }
    if (!ASSET_BASE || path.indexOf(ASSET_BASE) === 0 || path.charAt(0) === '/') {
      return path;
    }
    return ASSET_BASE + path.replace(/^\.\//, '');
  }

  function formatSeconds(ms) {
    var totalSec = Math.max(0, Math.floor(ms / 1000));
    var mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    var secs = String(totalSec % 60).padStart(2, '0');
    return mins + ':' + secs;
  }

  function initHeaderAndDrawer() {
    var header = el('site-header');
    var navToggle = el('nav-toggle');
    var mobileDrawer = el('mobile-drawer');

    function handleScroll() {
      if (!header) return;
      if (window.scrollY > 18) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    if (navToggle && mobileDrawer) {
      navToggle.addEventListener('click', function () {
        var expanded = navToggle.getAttribute('aria-expanded') === 'true';
        var nextState = !expanded;
        navToggle.setAttribute('aria-expanded', String(nextState));
        mobileDrawer.classList.toggle('is-open', nextState);
        mobileDrawer.hidden = !nextState;
      });

      mobileDrawer.addEventListener('click', function (e) {
        var link = e.target.closest('a');
        if (link) {
          navToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.classList.remove('is-open');
          mobileDrawer.hidden = true;
        }
      });
    }
  }

  function hydrateHeroMetrics() {
    var appsCountEl = el('metric-apps-count');
    var portalsCountEl = el('metric-portals-count');
    if (appsCountEl) appsCountEl.textContent = String(data.applications.length);
    if (portalsCountEl) portalsCountEl.textContent = String(data.tenantPortals.length);
  }

  function renderFlagship() {
    var container = el('flagship-container');
    if (!container) return;

    var flagship =
      data.applications.find(function (item) {
        return item.featured;
      }) || data.applications[0];

    if (!flagship) {
      container.hidden = true;
      return;
    }

    var highlightsHtml = (flagship.highlights || [])
      .map(function (h) {
        return '<li>' + escapeHtml(h) + '</li>';
      })
      .join('');

    var launchButtonHtml = flagship.launchUrl
      ? '<a href="' +
        escapeHtml(flagship.launchUrl) +
        '" class="btn btn-crimson">' +
        escapeHtml(flagship.launchLabel || 'Buka Aplikasi') +
        '</a>'
      : '';

    var previewBtnHtml = flagship.previewPortalId
      ? '<button type="button" class="btn btn-ink" data-preview-portal="' +
        escapeHtml(flagship.previewPortalId) +
        '">' +
        escapeHtml(flagship.previewLabel || 'Tonton Video & Dashboard') +
        '</button>'
      : '';

    container.innerHTML =
      '<article class="flagship-card reveal is-visible">' +
      '  <div class="flagship-media">' +
      '    <img src="' +
      escapeHtml(resolveAssetUrl(flagship.image)) +
      '" alt="' +
      escapeHtml(flagship.imageAlt || flagship.name) +
      '" loading="lazy" width="1344" height="756">' +
      '  </div>' +
      '  <div class="flagship-body">' +
      '    <div class="meta-row">' +
      '      <span class="meta-tag-mono">Produk Unggulan // ' +
      escapeHtml(flagship.version || flagship.code) +
      '</span>' +
      '      <span class="status-label"><span class="status-dot" aria-hidden="true"></span>' +
      escapeHtml(flagship.status) +
      '</span>' +
      '    </div>' +
      '    <h3 class="flagship-title">' +
      escapeHtml(flagship.name) +
      '</h3>' +
      '    <p class="flagship-desc">' +
      escapeHtml(flagship.description || flagship.tagline) +
      '</p>' +
      '    <ul class="feature-list">' +
      highlightsHtml +
      '</ul>' +
      '    <div class="card-actions">' +
      launchButtonHtml +
      previewBtnHtml +
      '      <button type="button" class="btn btn-outline-dark" data-detail-id="' +
      escapeHtml(flagship.id) +
      '">Detail &amp; Spesifikasi</button>' +
      '    </div>' +
      '  </div>' +
      '</article>';
  }

  function renderCategoryFilters() {
    var container = el('category-filters');
    if (!container) return;

    var categories = data.categories || ['Semua'];
    container.innerHTML = categories
      .map(function (cat) {
        var active = state.activeCategory === cat;
        return (
          '<button type="button" role="tab" aria-selected="' +
          String(active) +
          '" class="filter-btn' +
          (active ? ' is-active' : '') +
          '" data-category="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          '</button>'
        );
      })
      .join('');
  }

  function buildPreviewButton(app, cls, labelText) {
    var sceneAttr =
      typeof app.previewDefaultScene === 'number'
        ? ' data-preview-scene="' + String(app.previewDefaultScene) + '"'
        : '';

    if (app.previewPortalId) {
      return (
        '<button type="button" class="' +
        cls +
        '" data-preview-portal="' +
        escapeHtml(app.previewPortalId) +
        '"' +
        sceneAttr +
        '>' +
        escapeHtml(labelText) +
        '</button>'
      );
    }
    if (app.previewAppId) {
      return (
        '<button type="button" class="' +
        cls +
        '" data-preview-app="' +
        escapeHtml(app.previewAppId) +
        '"' +
        sceneAttr +
        '>' +
        escapeHtml(labelText) +
        '</button>'
      );
    }
    return '';
  }

  function renderAppsGrid() {
    var grid = el('apps-grid');
    var emptyState = el('apps-empty');
    if (!grid || !emptyState) return;

    var query = state.appQuery.trim().toLowerCase();
    var filtered = data.applications.filter(function (app) {
      var catMatch =
        state.activeCategory === 'Semua' || app.category === state.activeCategory;
      if (!catMatch) return false;
      if (!query) return true;

      var haystack = [
        app.name,
        app.category,
        app.tagline,
        app.description,
        app.targetUsers,
        (app.highlights || []).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(query) !== -1;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map(function (app) {
        var highlightsHtml = (app.highlights || [])
          .slice(0, 3)
          .map(function (item) {
            return '<li>' + escapeHtml(item) + '</li>';
          })
          .join('');

        var actionButtons = [];
        if (app.launchUrl) {
          actionButtons.push(
            '<a href="' +
              escapeHtml(app.launchUrl) +
              '" class="btn btn-ink btn-sm">' +
              escapeHtml(app.launchLabel || 'Buka Aplikasi') +
              '</a>'
          );
        }

        if (app.previewPortalId || app.previewAppId) {
          var isPrimaryPreview = !app.launchUrl && app.id === 'portal-anggota';
          var previewBtnClass = isPrimaryPreview
            ? 'btn btn-crimson btn-sm'
            : 'btn btn-ink btn-sm';
          var previewLabel = isPrimaryPreview
            ? app.launchLabel || 'Lihat Pratinjau & Video'
            : app.previewLabel || 'Tonton Video & Dashboard';
          actionButtons.push(buildPreviewButton(app, previewBtnClass, previewLabel));
        }

        if (!app.launchUrl && app.id !== 'portal-anggota') {
          actionButtons.push(
            '<button type="button" class="btn btn-crimson btn-sm" data-demo-app="' +
              escapeHtml(app.name) +
              '">' +
              escapeHtml(app.launchLabel || 'Ajukan Demo') +
              '</button>'
          );
        }

        return (
          '<article class="app-card">' +
          '  <div class="app-card-media">' +
          '    <img src="' +
          escapeHtml(resolveAssetUrl(app.image)) +
          '" alt="' +
          escapeHtml(app.imageAlt || app.name) +
          '" loading="lazy" width="1344" height="756">' +
          '  </div>' +
          '  <div class="app-card-body">' +
          '    <div class="app-card-top">' +
          '      <span class="app-card-category">' +
          escapeHtml(app.code + ' • ' + app.category) +
          '</span>' +
          '      <span class="status-label"><span class="status-dot" aria-hidden="true"></span>' +
          escapeHtml(app.status) +
          '</span>' +
          '    </div>' +
          '    <h3 class="app-card-title">' +
          escapeHtml(app.name) +
          '</h3>' +
          '    <p class="app-card-desc">' +
          escapeHtml(app.tagline) +
          '</p>' +
          '    <ul class="app-card-highlights">' +
          highlightsHtml +
          '</ul>' +
          '    <div class="app-card-footer">' +
          '      <button type="button" class="btn btn-outline-dark btn-sm" data-detail-id="' +
          escapeHtml(app.id) +
          '">Detail Aplikasi</button>' +
          actionButtons.join('') +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderPortalsGrid() {
    var grid = el('portals-grid');
    var emptyState = el('portals-empty');
    var visibleCountEl = el('portal-visible-count');
    var totalCountEl = el('portal-total-count');
    if (!grid || !emptyState) return;

    var portals = data.tenantPortals || [];
    var query = state.portalQuery.trim().toLowerCase();

    var filtered = portals.filter(function (portal) {
      if (!query) return true;
      var text = [
        portal.name,
        portal.region,
        portal.domain,
        portal.badge,
        portal.note,
      ]
        .join(' ')
        .toLowerCase();
      return text.indexOf(query) !== -1;
    });

    if (totalCountEl) totalCountEl.textContent = String(portals.length);
    if (visibleCountEl) visibleCountEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map(function (portal) {
        var portalBtnLabel = portal.videoUrl
          ? 'Putar Video &amp; Dashboard'
          : 'Lihat Pratinjau &amp; Video';
        return (
          '<article class="portal-card">' +
          '  <div class="portal-card-head">' +
          '    <span class="portal-region">' +
          escapeHtml(portal.region) +
          '</span>' +
          '    <span class="status-label"><span class="status-dot" aria-hidden="true"></span>' +
          escapeHtml(portal.status || 'Aktif') +
          '</span>' +
          '  </div>' +
          '  <h3 class="portal-title">' +
          escapeHtml(portal.name) +
          '</h3>' +
          '  <div class="portal-domain-row">' +
          '    <p class="portal-domain">' +
          escapeHtml(portal.domain) +
          '</p>' +
          '    <span class="portal-lock-note">' +
          escapeHtml(portal.accessPolicy || 'Akses Login Privat') +
          '</span>' +
          '  </div>' +
          '  <p class="portal-note">' +
          escapeHtml(portal.note) +
          '</p>' +
          '  <div class="portal-card-foot">' +
          '    <span class="portal-badge">' +
          escapeHtml(portal.badge) +
          '</span>' +
          '    <button type="button" class="portal-launch-link portal-launch-btn" data-preview-portal="' +
          escapeHtml(portal.id) +
          '">' +
          portalBtnLabel +
          '</button>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderCapabilitiesAndProcess() {
    var capGrid = el('capabilities-grid');
    var procGrid = el('process-grid');

    if (capGrid && Array.isArray(data.capabilities)) {
      capGrid.innerHTML = data.capabilities
        .map(function (cap) {
          return (
            '<article class="capability-card">' +
            '  <span class="capability-num">' +
            escapeHtml(cap.number) +
            '</span>' +
            '  <h3 class="capability-title">' +
            escapeHtml(cap.title) +
            '</h3>' +
            '  <p class="capability-desc">' +
            escapeHtml(cap.description) +
            '</p>' +
            '</article>'
          );
        })
        .join('');
    }

    if (procGrid && Array.isArray(data.processSteps)) {
      procGrid.innerHTML = data.processSteps
        .map(function (step) {
          return (
            '<div class="process-step">' +
            '  <span class="process-step-num">LANGKAH ' +
            escapeHtml(step.number) +
            '</span>' +
            '  <h4 class="process-step-title">' +
            escapeHtml(step.title) +
            '</h4>' +
            '  <p class="process-step-desc">' +
            escapeHtml(step.description) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  function populateAppSelect() {
    var select = el('input-aplikasi');
    if (!select) return;

    var optionsHtml =
      '<option value="">-- Pilih aplikasi atau solusi --</option>' +
      data.applications
        .map(function (app) {
          return (
            '<option value="' +
            escapeHtml(app.name) +
            '">' +
            escapeHtml(app.name) +
            '</option>'
          );
        })
        .join('');

    select.innerHTML = optionsHtml;
  }

  function preselectDemoApp(appName) {
    var select = el('input-aplikasi');
    var contactSection = el('kontak');
    if (select && appName) {
      select.value = appName;
      clearFieldError('input-aplikasi', 'error-aplikasi');
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    var nameInput = el('input-nama');
    if (nameInput) {
      window.setTimeout(function () {
        nameInput.focus({ preventScroll: true });
      }, 420);
    }
  }

  function openModal(appId) {
    var app = data.applications.find(function (item) {
      return item.id === appId;
    });
    var modal = el('app-modal');
    if (!app || !modal) return;

    if (state.modalCloseTimer) {
      window.clearTimeout(state.modalCloseTimer);
      state.modalCloseTimer = null;
    }

    state.lastFocusedEl = document.activeElement;

    el('modal-img').src = resolveAssetUrl(app.image);
    el('modal-img').alt = app.imageAlt || app.name;
    el('modal-meta-code').textContent =
      app.code + ' • ' + app.category + (app.version ? ' • ' + app.version : '');
    el('modal-status').innerHTML =
      '<span class="status-dot" aria-hidden="true"></span>' + escapeHtml(app.status);
    el('modal-title').textContent = app.name;
    el('modal-tagline').textContent = app.tagline;
    el('modal-desc').textContent = app.description || app.tagline;
    el('modal-target').innerHTML =
      '<strong>Target Pengguna:</strong> ' +
      escapeHtml(app.targetUsers || 'Organisasi & Usaha');

    el('modal-highlights').innerHTML = (app.highlights || [])
      .map(function (h) {
        return '<li>' + escapeHtml(h) + '</li>';
      })
      .join('');

    var demoBtn = el('modal-demo-btn');
    demoBtn.setAttribute('data-demo-app', app.name);

    var previewBtn = el('modal-preview-btn');
    if (previewBtn) {
      previewBtn.removeAttribute('data-preview-portal');
      previewBtn.removeAttribute('data-preview-app');
      previewBtn.removeAttribute('data-preview-scene');
      if (app.previewPortalId || app.previewAppId) {
        previewBtn.hidden = false;
        previewBtn.textContent = app.previewLabel || 'Tonton Video & Dashboard';
        if (app.previewPortalId) {
          previewBtn.setAttribute('data-preview-portal', app.previewPortalId);
        } else if (app.previewAppId) {
          previewBtn.setAttribute('data-preview-app', app.previewAppId);
        }
        if (typeof app.previewDefaultScene === 'number') {
          previewBtn.setAttribute('data-preview-scene', String(app.previewDefaultScene));
        }
      } else {
        previewBtn.hidden = true;
      }
    }

    var launchBtn = el('modal-launch-btn');
    if (launchBtn) {
      if (app.launchUrl && app.isInternalAnchor) {
        launchBtn.hidden = false;
        launchBtn.href = app.launchUrl;
        launchBtn.textContent = app.launchLabel || 'Lihat Bagian';
      } else {
        launchBtn.hidden = true;
      }
    }

    modal.hidden = false;
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';

    var closeBtn = el('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(skipFocusRestore) {
    var modal = el('app-modal');
    if (!modal || modal.hidden) return;

    modal.classList.remove('is-open');
    if (!isAnyModalOpen()) {
      document.body.style.overflow = '';
    }
    state.modalCloseTimer = window.setTimeout(function () {
      modal.hidden = true;
      state.modalCloseTimer = null;
      if (
        !skipFocusRestore &&
        state.lastFocusedEl &&
        typeof state.lastFocusedEl.focus === 'function'
      ) {
        state.lastFocusedEl.focus();
      }
    }, 180);
  }

  /* ========================================================================
     SHOWCASE MODAL CONTROLLER (READ-ONLY DASHBOARD + SHORT VIDEO TOUR)
     ======================================================================== */
  function stopShowcaseTimer() {
    if (state.showcase.timerId) {
      window.clearInterval(state.showcase.timerId);
      state.showcase.timerId = null;
    }
    state.showcase.playing = false;
    updatePlayButtonLabel();
  }

  function updatePlayButtonLabel() {
    var playBtn = el('showcase-play-btn');
    if (!playBtn) return;
    playBtn.textContent = state.showcase.playing ? 'Jeda Video' : 'Putar Video';
  }

  function renderShowcaseProgress() {
    var sc = state.showcase;
    var fill = el('showcase-progress-fill');
    var timeEl = el('showcase-time-label');
    if (fill) {
      var pct = Math.min(100, Math.max(0, (sc.elapsedMs / TOTAL_DURATION_MS) * 100));
      fill.style.width = pct.toFixed(1) + '%';
    }
    if (timeEl) {
      timeEl.textContent =
        formatSeconds(sc.elapsedMs) + ' / ' + formatSeconds(TOTAL_DURATION_MS);
    }
  }

  function setShowcaseScene(index, resetElapsed) {
    var safeIndex = ((index % TOTAL_SCENES) + TOTAL_SCENES) % TOTAL_SCENES;
    state.showcase.sceneIndex = safeIndex;
    if (resetElapsed) {
      state.showcase.elapsedMs = safeIndex * SCENE_DURATION_MS;
    }

    for (var i = 0; i < TOTAL_SCENES; i++) {
      var sceneNode = el('video-scene-' + i);
      if (sceneNode) {
        var active = i === safeIndex;
        sceneNode.classList.toggle('is-active', active);
        sceneNode.setAttribute('aria-hidden', String(!active));
      }
    }

    var chapters = document.querySelectorAll('#showcase-cinema-controls .chapter-btn');
    chapters.forEach(function (btn) {
      var btnIdx = Number(btn.getAttribute('data-video-scene'));
      btn.classList.toggle('is-active', btnIdx === safeIndex);
    });

    var badge = el('showcase-scene-badge');
    if (badge) {
      badge.textContent = 'ADEGAN 0' + (safeIndex + 1) + ' / 0' + TOTAL_SCENES;
    }

    var caption = el('showcase-caption');
    var target = state.showcase.currentTarget;
    if (caption && target && target.preview && Array.isArray(target.preview.narration)) {
      caption.textContent =
        target.preview.narration[safeIndex] || target.preview.narration[0] || '';
    }

    renderShowcaseProgress();
  }

  function startShowcaseTimer() {
    var sc = state.showcase;
    var target = sc.currentTarget;
    if (!sc.isOpen || sc.mode !== 'video' || (target && target.videoUrl)) {
      return;
    }
    if (sc.timerId) {
      window.clearInterval(sc.timerId);
    }
    sc.playing = true;
    updatePlayButtonLabel();

    sc.timerId = window.setInterval(function () {
      if (!state.showcase.isOpen || state.showcase.mode !== 'video') {
        stopShowcaseTimer();
        return;
      }
      state.showcase.elapsedMs += 100;
      if (state.showcase.elapsedMs >= TOTAL_DURATION_MS) {
        state.showcase.elapsedMs = 0;
      }
      var nextScene = Math.min(
        TOTAL_SCENES - 1,
        Math.floor(state.showcase.elapsedMs / SCENE_DURATION_MS)
      );
      if (nextScene !== state.showcase.sceneIndex) {
        setShowcaseScene(nextScene, false);
      } else {
        renderShowcaseProgress();
      }
    }, 100);
  }

  function setShowcaseMode(mode) {
    var nextMode = mode === 'dashboard' ? 'dashboard' : 'video';
    state.showcase.mode = nextMode;

    var videoTab = el('tab-mode-video');
    var dashTab = el('tab-mode-dashboard');
    var videoPanel = el('showcase-panel-video');
    var dashPanel = el('showcase-panel-dashboard');

    if (videoTab) {
      videoTab.classList.toggle('is-active', nextMode === 'video');
      videoTab.setAttribute('aria-selected', String(nextMode === 'video'));
    }
    if (dashTab) {
      dashTab.classList.toggle('is-active', nextMode === 'dashboard');
      dashTab.setAttribute('aria-selected', String(nextMode === 'dashboard'));
    }
    if (videoPanel) videoPanel.hidden = nextMode !== 'video';
    if (dashPanel) dashPanel.hidden = nextMode !== 'dashboard';

    if (nextMode === 'dashboard') {
      stopShowcaseTimer();
      var nativeVideo = el('showcase-native-video');
      if (nativeVideo && !nativeVideo.paused) {
        nativeVideo.pause();
      }
    } else if (state.showcase.isOpen) {
      var target = state.showcase.currentTarget;
      if (target && !target.videoUrl) {
        startShowcaseTimer();
      }
    }
  }

  function setDashboardSubTab(tabName) {
    var valid = tabName === 'tx' || tabName === 'stock' ? tabName : 'overview';
    state.showcase.dashTab = valid;

    var tabButtons = document.querySelectorAll('#showcase-panel-dashboard .dash-subtab-btn');
    tabButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute('data-dash-tab') === valid;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    var overview = el('dash-view-overview');
    var tx = el('dash-view-tx');
    var stock = el('dash-view-stock');
    if (overview) overview.hidden = valid !== 'overview';
    if (tx) tx.hidden = valid !== 'tx';
    if (stock) stock.hidden = valid !== 'stock';
  }

  function resolveShowcaseTarget(portalId, appId) {
    if (portalId) {
      var portal = (data.tenantPortals || []).find(function (p) {
        return p.id === portalId;
      });
      if (portal) {
        return {
          kind: 'portal',
          title: portal.name,
          subtitle: (portal.preview && portal.preview.subtitle) || portal.region,
          domain: portal.domain,
          accessPolicy: portal.accessPolicy || 'Akses Login Privat',
          videoUrl: resolveAssetUrl(portal.videoUrl || ''),
          videoPoster: resolveAssetUrl(portal.videoPoster || ''),
          videoCaption:
            portal.videoCaption ||
            (portal.preview && portal.preview.narration && portal.preview.narration[0]) ||
            '',
          demoAppName:
            portal.id === 'portal-kelurahan-cililitan'
              ? 'Portal Layanan Surat Warga'
              : 'Sistem Kasir Digital KKMP',
          preview: portal.preview,
        };
      }
    }

    if (appId) {
      var app = (data.applications || []).find(function (a) {
        return a.id === appId;
      });
      if (app && app.preview) {
        return {
          kind: 'app',
          title: app.name,
          subtitle: app.preview.subtitle || app.category,
          domain: app.preview.domain || app.version,
          accessPolicy: app.preview.accessPolicy || 'Mode Pratinjau Read-Only',
          videoUrl: resolveAssetUrl(app.videoUrl || ''),
          videoPoster: resolveAssetUrl(app.videoPoster || ''),
          videoCaption:
            app.videoCaption ||
            (app.preview && app.preview.narration && app.preview.narration[0]) ||
            '',
          demoAppName: app.name,
          preview: app.preview,
        };
      }
    }

    var fallback = (data.tenantPortals || [])[0];
    return {
      kind: 'portal',
      title: fallback.name,
      subtitle: fallback.region,
      domain: fallback.domain,
      accessPolicy: fallback.accessPolicy || 'Akses Login Privat',
      videoUrl: resolveAssetUrl(fallback.videoUrl || ''),
      videoPoster: resolveAssetUrl(fallback.videoPoster || ''),
      videoCaption:
        fallback.videoCaption ||
        (fallback.preview && fallback.preview.narration && fallback.preview.narration[0]) ||
        '',
      demoAppName: 'Sistem Kasir Digital KKMP',
      preview: fallback.preview,
    };
  }

  function hydrateShowcaseContent(target) {
    var p = target.preview || {};

    el('showcase-title').textContent = target.title;
    el('showcase-subtitle').textContent = target.subtitle;
    el('showcase-domain-tag').textContent = target.domain;
    el('scene-0-domain').textContent = target.domain;

    // Scene 0: KPIs + Bars
    el('scene-0-kpis').innerHTML = (p.metrics || [])
      .map(function (m) {
        return (
          '<div class="scene-kpi-box">' +
          '  <span class="scene-kpi-label">' +
          escapeHtml(m.label) +
          '</span>' +
          '  <span class="scene-kpi-val">' +
          escapeHtml(m.value) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    el('scene-0-bars').innerHTML = (p.chartBars || [])
      .map(function (b) {
        return (
          '<div class="scene-bar-item">' +
          '  <div class="scene-bar-track">' +
          '    <div class="scene-bar-fill" style="height:' +
          Number(b.pct || 50) +
          '%"></div>' +
          '  </div>' +
          '  <span class="scene-bar-day">' +
          escapeHtml(b.day) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    // Scene 1: Kasir POS + Receipt
    var txs = p.transactions || [];
    el('scene-1-rows').innerHTML = txs
      .map(function (tx) {
        return (
          '<div class="scene-tx-row">' +
          '  <div class="scene-tx-main">' +
          '    <span class="scene-tx-name">' +
          escapeHtml(tx.summary) +
          '</span>' +
          '    <span class="scene-tx-sub">' +
          escapeHtml(tx.code + ' • ' + tx.time + ' • ' + tx.method) +
          '</span>' +
          '  </div>' +
          '  <span class="scene-tx-total">' +
          escapeHtml(tx.total) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    var latestTx = txs[0] || {
      code: 'SIM-001',
      time: '09:00 WIB',
      summary: 'Transaksi Simulasi',
      method: 'QRIS',
      total: 'Rp 150.000',
    };
    el('scene-1-receipt').innerHTML =
      '<div><strong>Kode:</strong> ' +
      escapeHtml(latestTx.code) +
      '</div>' +
      '<div><strong>Waktu:</strong> ' +
      escapeHtml(latestTx.time) +
      '</div>' +
      '<div><strong>Item:</strong> ' +
      escapeHtml(latestTx.summary) +
      '</div>' +
      '<div><strong>Metode:</strong> ' +
      escapeHtml(latestTx.method) +
      '</div>' +
      '<div class="receipt-total-line"><span>TOTAL</span><span>' +
      escapeHtml(latestTx.total) +
      '</span></div>';

    // Scene 2: Member Sample Card
    var mem = p.memberSample || {
      code: 'ANG-SIM-001',
      name: 'Anggota Simulasi',
      savings: 'Rp 2.000.000',
      points: '1.000 Poin',
      lastTx: 'Transaksi Simulasi • +40 Poin',
    };
    var memberHtml =
      '<div class="phone-member-name">' +
      escapeHtml(mem.name) +
      '</div>' +
      '<div class="phone-member-code">ID: ' +
      escapeHtml(mem.code) +
      '</div>' +
      '<div class="phone-metrics-pair">' +
      '  <div class="phone-stat">' +
      '    <span class="phone-stat-label">Saldo Simpanan</span>' +
      '    <span class="phone-stat-val">' +
      escapeHtml(mem.savings) +
      '</span>' +
      '  </div>' +
      '  <div class="phone-stat">' +
      '    <span class="phone-stat-label">Poin Aktif</span>' +
      '    <span class="phone-stat-val">' +
      escapeHtml(mem.points) +
      '</span>' +
      '  </div>' +
      '</div>' +
      '<div class="phone-last-tx">' +
      escapeHtml(mem.lastTx) +
      '</div>';
    el('scene-2-member').innerHTML = memberHtml;

    // Scene 3: Inventory
    var inv = p.inventory || [];
    el('scene-3-inventory').innerHTML = inv
      .map(function (item) {
        var warn = String(item.status || '').toLowerCase().indexOf('restok') !== -1;
        return (
          '<div class="scene-inv-card">' +
          '  <div class="scene-inv-top">' +
          '    <span>' +
          escapeHtml(item.item) +
          '</span>' +
          '    <span class="scene-inv-stock">' +
          escapeHtml(item.stock) +
          '</span>' +
          '  </div>' +
          '  <div class="scene-inv-track">' +
          '    <div class="scene-inv-fill' +
          (warn ? ' is-warn' : '') +
          '" style="width:' +
          Number(item.pct || 70) +
          '%"></div>' +
          '  </div>' +
          '  <span class="scene-inv-status">Status: ' +
          escapeHtml(item.status) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    // Mode 2: Dashboard Data
    el('dash-title').textContent = 'Dashboard ' + target.title;
    el('dash-meta').textContent =
      target.domain + ' • ' + target.accessPolicy + ' • Mode Read-Only';

    el('dash-kpi-grid').innerHTML = (p.metrics || [])
      .map(function (m) {
        return (
          '<div class="dash-kpi-card">' +
          '  <span class="dash-kpi-label">' +
          escapeHtml(m.label) +
          '</span>' +
          '  <span class="dash-kpi-value">' +
          escapeHtml(m.value) +
          '</span>' +
          '  <span class="dash-kpi-delta">' +
          escapeHtml(m.delta || '') +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    el('dash-bar-chart').innerHTML = (p.chartBars || [])
      .map(function (b) {
        return (
          '<div class="dash-bar-col">' +
          '  <span class="dash-bar-val">' +
          escapeHtml(b.valueLabel || '') +
          '</span>' +
          '  <div class="dash-bar-track">' +
          '    <div class="dash-bar-rect" style="height:' +
          Number(b.pct || 50) +
          '%"></div>' +
          '  </div>' +
          '  <span class="dash-bar-day">' +
          escapeHtml(b.day) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    el('dash-tx-tbody').innerHTML = txs
      .map(function (tx) {
        return (
          '<tr>' +
          '  <td><code>' +
          escapeHtml(tx.code) +
          '</code></td>' +
          '  <td>' +
          escapeHtml(tx.time) +
          '</td>' +
          '  <td>' +
          escapeHtml(tx.summary) +
          '</td>' +
          '  <td>' +
          escapeHtml(tx.method) +
          '</td>' +
          '  <td><strong>' +
          escapeHtml(tx.total) +
          '</strong></td>' +
          '  <td><span class="status-label"><span class="status-dot" aria-hidden="true"></span>Lunas</span></td>' +
          '</tr>'
        );
      })
      .join('');

    el('dash-stock-list').innerHTML = inv
      .map(function (item) {
        var warn = String(item.status || '').toLowerCase().indexOf('restok') !== -1;
        return (
          '<div class="dash-stock-item">' +
          '  <div class="dash-stock-head">' +
          '    <span>' +
          escapeHtml(item.item) +
          '</span>' +
          '    <span class="dash-stock-qty">' +
          escapeHtml(item.stock) +
          '</span>' +
          '  </div>' +
          '  <div class="dash-stock-bar">' +
          '    <div class="dash-stock-fill' +
          (warn ? ' is-warn' : '') +
          '" style="width:' +
          Number(item.pct || 70) +
          '%"></div>' +
          '  </div>' +
          '  <span class="dash-stock-status">Status Inventaris: ' +
          escapeHtml(item.status) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    el('dash-member-card').innerHTML =
      '<h5>Contoh Kartu Anggota (Read-Only)</h5>' +
      '<p class="portal-note" style="margin-bottom:0.85rem;">Tampilan ringkas status keanggotaan tanpa menampilkan kredensial pribadi.</p>' +
      memberHtml;

    // Native MP4 video support vs built-in animated cinema stage
    var nativeVideo = el('showcase-native-video');
    var nativeBar = el('showcase-native-bar');
    var nativeCaption = el('showcase-native-caption');
    var scenesStage = el('showcase-scenes-stage');
    var cinemaControls = el('showcase-cinema-controls');

    if (target.videoUrl && nativeVideo) {
      nativeVideo.onerror = function () {
        if (state.showcase.currentTarget === target) {
          target.videoUrl = '';
        }
        nativeVideo.onerror = null;
        nativeVideo.hidden = true;
        if (nativeBar) nativeBar.hidden = true;
        if (scenesStage) scenesStage.hidden = false;
        if (cinemaControls) cinemaControls.hidden = false;
        if (state.showcase.isOpen && state.showcase.mode === 'video') {
          startShowcaseTimer();
        }
      };
      if (target.videoPoster) {
        nativeVideo.setAttribute('poster', target.videoPoster);
      } else {
        nativeVideo.removeAttribute('poster');
      }
      nativeVideo.src = target.videoUrl;
      nativeVideo.load();
      nativeVideo.hidden = false;
      if (nativeCaption) {
        nativeCaption.textContent = target.videoCaption || target.subtitle || target.title;
      }
      if (nativeBar) nativeBar.hidden = false;
      if (scenesStage) scenesStage.hidden = true;
      if (cinemaControls) cinemaControls.hidden = true;
    } else if (nativeVideo) {
      nativeVideo.onerror = null;
      nativeVideo.pause();
      nativeVideo.removeAttribute('src');
      nativeVideo.removeAttribute('poster');
      nativeVideo.hidden = true;
      if (nativeBar) nativeBar.hidden = true;
      if (scenesStage) scenesStage.hidden = false;
      if (cinemaControls) cinemaControls.hidden = false;
    }

    var demoBtn = el('showcase-demo-btn');
    if (demoBtn) {
      demoBtn.setAttribute('data-showcase-demo-target', target.demoAppName);
    }
  }

  function openShowcase(opts) {
    var modal = el('portal-showcase-modal');
    if (!modal) return;

    if (state.showcase.closeTimerId) {
      window.clearTimeout(state.showcase.closeTimerId);
      state.showcase.closeTimerId = null;
    }

    // Ensure detail and article modals are closed first if opened from inside them
    closeModal(true);
    closeArticle(true, true);

    var target = resolveShowcaseTarget(opts.portalId, opts.appId);
    state.showcase.lastFocusedEl = document.activeElement;
    state.showcase.currentTarget = target;
    state.showcase.isOpen = true;

    hydrateShowcaseContent(target);
    setDashboardSubTab('overview');
    setShowcaseMode(opts.mode || 'video');

    var startScene = typeof opts.sceneIndex === 'number' ? opts.sceneIndex : 0;
    setShowcaseScene(startScene, true);

    modal.hidden = false;
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';

    if ((opts.mode || 'video') === 'video' && !target.videoUrl) {
      startShowcaseTimer();
    }

    var closeBtn = el('showcase-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeShowcase(skipFocusRestore) {
    var modal = el('portal-showcase-modal');
    if (!modal || modal.hidden) return;

    stopShowcaseTimer();
    var nativeVideo = el('showcase-native-video');
    if (nativeVideo) {
      if (!nativeVideo.paused) {
        nativeVideo.pause();
      }
      try {
        nativeVideo.currentTime = 0;
      } catch (e) {
        // Abaikan jika metadata video belum dimuat penuh
      }
    }

    state.showcase.isOpen = false;
    modal.classList.remove('is-open');
    if (!isAnyModalOpen()) {
      document.body.style.overflow = '';
    }

    state.showcase.closeTimerId = window.setTimeout(function () {
      modal.hidden = true;
      state.showcase.closeTimerId = null;
      if (
        !skipFocusRestore &&
        state.showcase.lastFocusedEl &&
        typeof state.showcase.lastFocusedEl.focus === 'function'
      ) {
        state.showcase.lastFocusedEl.focus();
      }
    }, 180);
  }

  /* ========================================================================
     WAWASAN & ARTIKEL SECTION + EDITORIAL READER MODAL CONTROLLER
     ======================================================================== */
  function getArticlesList() {
    return Array.isArray(articlesData.articles) ? articlesData.articles : [];
  }

  function renderArticleCategories() {
    var container = el('article-category-filters');
    if (!container) return;

    var categories = Array.isArray(articlesData.categories)
      ? articlesData.categories
      : ['Semua'];

    container.innerHTML = categories
      .map(function (cat) {
        var active = state.activeArticleCategory === cat;
        return (
          '<button type="button" role="tab" aria-selected="' +
          String(active) +
          '" class="filter-btn' +
          (active ? ' is-active' : '') +
          '" data-article-category="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          '</button>'
        );
      })
      .join('');
  }

  function renderArticlesSection() {
    var featuredWrap = el('article-featured');
    var grid = el('articles-grid');
    var emptyState = el('articles-empty');
    if (!grid || !emptyState) return;

    var allArticles = getArticlesList();
    var query = state.articleQuery.trim().toLowerCase();
    var isDefaultView = state.activeArticleCategory === 'Semua' && !query;

    var filtered = allArticles.filter(function (article) {
      var catMatch =
        state.activeArticleCategory === 'Semua' ||
        article.category === state.activeArticleCategory;
      if (!catMatch) return false;
      if (!query) return true;

      var headingsText = (article.sections || [])
        .map(function (sec) {
          return sec.heading || '';
        })
        .join(' ');
      var haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.author,
        article.lead,
        (article.tags || []).join(' '),
        headingsText,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(query) !== -1;
    });

    if (filtered.length === 0) {
      if (featuredWrap) {
        featuredWrap.innerHTML = '';
        featuredWrap.hidden = true;
      }
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    var gridArticles = filtered;
    if (featuredWrap) {
      if (isDefaultView) {
        var featuredArticle =
          filtered.find(function (a) {
            return a.featured;
          }) || filtered[0];

        gridArticles = filtered.filter(function (a) {
          return a.slug !== featuredArticle.slug;
        });

        featuredWrap.hidden = false;
        featuredWrap.innerHTML =
          '<article class="article-featured-card">' +
          '  <button type="button" class="article-featured-media" data-article-slug="' +
          escapeHtml(featuredArticle.slug) +
          '" aria-label="Baca artikel: ' +
          escapeHtml(featuredArticle.title) +
          '">' +
          '    <img src="' +
          escapeHtml(resolveAssetUrl(featuredArticle.image)) +
          '" alt="' +
          escapeHtml(featuredArticle.imageAlt || featuredArticle.title) +
          '" loading="lazy" width="1344" height="756">' +
          '  </button>' +
          '  <div class="article-featured-body">' +
          '    <div class="article-meta-row">' +
          '      <span class="article-category-tag">Artikel Pilihan // ' +
          escapeHtml(featuredArticle.category) +
          '</span>' +
          '      <span class="article-meta-dot" aria-hidden="true"></span>' +
          '      <span class="article-read-time">' +
          escapeHtml(featuredArticle.readTime || '5 menit baca') +
          '</span>' +
          '    </div>' +
          '    <h3 class="article-featured-title">' +
          '      <button type="button" class="article-card-title-btn" data-article-slug="' +
          escapeHtml(featuredArticle.slug) +
          '">' +
          escapeHtml(featuredArticle.title) +
          '</button>' +
          '    </h3>' +
          '    <p class="article-featured-excerpt">' +
          escapeHtml(featuredArticle.excerpt) +
          '</p>' +
          '    <div class="article-featured-foot">' +
          '      <div class="article-author-date">' +
          '        <span class="article-author-name">' +
          escapeHtml(featuredArticle.author || 'Tim Editorial DigitalForApp') +
          '</span>' +
          '        <span class="article-date-label">' +
          escapeHtml(featuredArticle.dateDisplay || featuredArticle.date || '') +
          '</span>' +
          '      </div>' +
          '      <button type="button" class="btn btn-crimson btn-sm" data-article-slug="' +
          escapeHtml(featuredArticle.slug) +
          '">Baca Artikel Selengkapnya &#8594;</button>' +
          '    </div>' +
          '  </div>' +
          '</article>';
      } else {
        featuredWrap.innerHTML = '';
        featuredWrap.hidden = true;
      }
    }

    grid.innerHTML = gridArticles
      .map(function (article) {
        return (
          '<article class="article-card">' +
          '  <button type="button" class="article-card-media" data-article-slug="' +
          escapeHtml(article.slug) +
          '" aria-label="Baca artikel: ' +
          escapeHtml(article.title) +
          '">' +
          '    <img src="' +
          escapeHtml(resolveAssetUrl(article.image)) +
          '" alt="' +
          escapeHtml(article.imageAlt || article.title) +
          '" loading="lazy" width="1344" height="756">' +
          '  </button>' +
          '  <div class="article-card-body">' +
          '    <div class="article-card-top">' +
          '      <span class="article-category-tag">' +
          escapeHtml(article.category) +
          '</span>' +
          '      <span class="article-read-time">' +
          escapeHtml(article.readTime || '4 menit baca') +
          '</span>' +
          '    </div>' +
          '    <h3 class="article-card-title">' +
          '      <button type="button" class="article-card-title-btn" data-article-slug="' +
          escapeHtml(article.slug) +
          '">' +
          escapeHtml(article.title) +
          '</button>' +
          '    </h3>' +
          '    <p class="article-card-excerpt">' +
          escapeHtml(article.excerpt) +
          '</p>' +
          '    <div class="article-card-foot">' +
          '      <span class="article-date-label">' +
          escapeHtml(article.dateDisplay || article.date || '') +
          '</span>' +
          '      <button type="button" class="article-read-link" data-article-slug="' +
          escapeHtml(article.slug) +
          '">Baca Artikel &#8594;</button>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');
  }

  function updateArticleReadProgress() {
    var scroller = el('article-dialog-scroll');
    var bar = el('article-read-progress');
    if (!scroller || !bar) return;

    var maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 0) {
      bar.style.width = '100%';
      return;
    }
    var pct = Math.min(100, Math.max(0, (scroller.scrollTop / maxScroll) * 100));
    bar.style.width = pct.toFixed(1) + '%';
  }

  function openArticle(slug, opts) {
    var allArticles = getArticlesList();
    var idx = allArticles.findIndex(function (item) {
      return item.slug === slug;
    });
    if (idx === -1) return;

    var article = allArticles[idx];
    var modal = el('article-modal');
    if (!modal) return;

    if (state.articleModal.closeTimerId) {
      window.clearTimeout(state.articleModal.closeTimerId);
      state.articleModal.closeTimerId = null;
    }

    // Close other modals cleanly without restoring focus prematurely
    closeModal(true);
    closeShowcase(true);

    if (!state.articleModal.isOpen) {
      state.articleModal.lastFocusedEl = document.activeElement;
    }
    state.articleModal.isOpen = true;
    state.articleModal.currentSlug = article.slug;

    var metaTop = el('article-modal-meta-top');
    if (metaTop) {
      metaTop.textContent =
        (article.code ? article.code + ' // ' : '') + (article.category || 'Artikel');
    }

    var byline = el('article-modal-byline');
    if (byline) {
      byline.textContent = [
        article.dateDisplay || article.date || '',
        article.readTime || '',
        article.author || 'Tim Editorial DigitalForApp',
      ]
        .filter(Boolean)
        .join('  •  ');
    }

    var titleEl = el('article-modal-title');
    if (titleEl) titleEl.textContent = article.title;

    var leadEl = el('article-modal-lead');
    if (leadEl) leadEl.textContent = article.lead || article.excerpt || '';

    var tagsEl = el('article-modal-tags');
    if (tagsEl) {
      tagsEl.innerHTML = (article.tags || [])
        .map(function (t) {
          return '<span class="article-tag-chip">' + escapeHtml(t) + '</span>';
        })
        .join('');
    }

    var imgEl = el('article-modal-img');
    if (imgEl) {
      imgEl.src = resolveAssetUrl(article.image);
      imgEl.alt = article.imageAlt || article.title;
    }

    var capEl = el('article-modal-caption');
    if (capEl) {
      capEl.textContent = article.imageAlt || article.title;
    }

    var bodyEl = el('article-modal-body');
    if (bodyEl) {
      var sectionsHtml = (article.sections || [])
        .map(function (sec, i) {
          var indexLabel = String(i + 1).padStart(2, '0');
          var parasHtml = (sec.paragraphs || [])
            .map(function (p) {
              return '<p>' + escapeHtml(p) + '</p>';
            })
            .join('');
          var bulletsHtml =
            Array.isArray(sec.bullets) && sec.bullets.length
              ? '<ul class="article-bullet-list">' +
                sec.bullets
                  .map(function (b) {
                    return '<li>' + escapeHtml(b) + '</li>';
                  })
                  .join('') +
                '</ul>'
              : '';
          return (
            '<section class="article-section-block">' +
            '  <h4 class="article-section-heading">' +
            '    <span class="article-section-index">' +
            escapeHtml(indexLabel) +
            '</span>' +
            '    <span>' +
            escapeHtml(sec.heading || '') +
            '</span>' +
            '  </h4>' +
            parasHtml +
            bulletsHtml +
            '</section>'
          );
        })
        .join('');

      var calloutHtml =
        article.callout && article.callout.text
          ? '<blockquote class="article-callout">' +
            '  <span class="article-callout-label">' +
            escapeHtml(article.callout.label || 'Catatan Editorial') +
            '</span>' +
            '  <p>&ldquo;' +
            escapeHtml(article.callout.text) +
            '&rdquo;</p>' +
            '</blockquote>'
          : '';

      var takeawaysHtml =
        Array.isArray(article.takeaways) && article.takeaways.length
          ? '<div class="article-takeaways">' +
            '  <h4 class="article-takeaways-title">Ringkasan Poin Utama</h4>' +
            '  <ul>' +
            article.takeaways
              .map(function (item) {
                return '<li>' + escapeHtml(item) + '</li>';
              })
              .join('') +
            '  </ul>' +
            '</div>'
          : '';

      bodyEl.innerHTML = sectionsHtml + calloutHtml + takeawaysHtml;
    }

    var relatedBox = el('article-related-box');
    if (relatedBox) {
      var relatedApp = article.relatedAppId
        ? (data.applications || []).find(function (app) {
            return app.id === article.relatedAppId;
          })
        : null;

      if (relatedApp) {
        var previewActionHtml = '';
        var portalTargetId = article.relatedPortalId || relatedApp.previewPortalId || '';
        if (portalTargetId) {
          previewActionHtml =
            '<button type="button" class="btn btn-ink btn-sm" data-article-preview-portal="' +
            escapeHtml(portalTargetId) +
            '">Tonton Video &amp; Dashboard</button>';
        } else if (relatedApp.previewAppId) {
          previewActionHtml =
            '<button type="button" class="btn btn-ink btn-sm" data-article-preview-app="' +
            escapeHtml(relatedApp.previewAppId) +
            '">Tonton Video &amp; Dashboard</button>';
        }

        relatedBox.hidden = false;
        relatedBox.innerHTML =
          '<span class="article-related-kicker">Solusi Terkait // ' +
          escapeHtml(relatedApp.code || relatedApp.category) +
          '</span>' +
          '<h4 class="article-related-title">' +
          escapeHtml(relatedApp.name) +
          '</h4>' +
          '<p class="article-related-desc">' +
          escapeHtml(relatedApp.tagline) +
          '</p>' +
          '<div class="article-related-actions">' +
          '  <button type="button" class="btn btn-crimson btn-sm" data-article-demo="' +
          escapeHtml(relatedApp.name) +
          '">Ajukan Demo</button>' +
          previewActionHtml +
          '</div>';
      } else {
        relatedBox.innerHTML = '';
        relatedBox.hidden = true;
      }
    }

    var navEl = el('article-modal-nav');
    if (navEl && allArticles.length > 1) {
      var prevArticle = allArticles[(idx - 1 + allArticles.length) % allArticles.length];
      var nextArticle = allArticles[(idx + 1) % allArticles.length];
      navEl.innerHTML =
        '<button type="button" class="article-nav-card is-prev" data-article-slug="' +
        escapeHtml(prevArticle.slug) +
        '">' +
        '  <span class="article-nav-dir">&#8592; Artikel Sebelumnya</span>' +
        '  <span class="article-nav-title">' +
        escapeHtml(prevArticle.title) +
        '</span>' +
        '</button>' +
        '<button type="button" class="article-nav-card is-next" data-article-slug="' +
        escapeHtml(nextArticle.slug) +
        '">' +
        '  <span class="article-nav-dir">Artikel Berikutnya &#8594;</span>' +
        '  <span class="article-nav-title">' +
        escapeHtml(nextArticle.title) +
        '</span>' +
        '</button>';
    } else if (navEl) {
      navEl.innerHTML = '';
    }

    var copyBtn = el('article-copy-link-btn');
    if (copyBtn) copyBtn.textContent = 'Salin Tautan';

    var scroller = el('article-dialog-scroll');
    if (scroller) scroller.scrollTop = 0;
    var progressBar = el('article-read-progress');
    if (progressBar) progressBar.style.width = '0%';

    if (!(opts && opts.skipHash)) {
      try {
        history.replaceState(null, '', '#artikel/' + encodeURIComponent(article.slug));
      } catch (e) {
        // Abaikan jika browser membatasi replaceState pada pratinjau offline
      }
    }

    modal.hidden = false;
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
      updateArticleReadProgress();
    });
    document.body.style.overflow = 'hidden';

    var closeBtn = el('article-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeArticle(skipFocusRestore, skipHashReset) {
    var modal = el('article-modal');
    if (!modal || modal.hidden) return;

    state.articleModal.isOpen = false;
    state.articleModal.currentSlug = null;
    modal.classList.remove('is-open');
    if (!isAnyModalOpen()) {
      document.body.style.overflow = '';
    }

    if (!skipHashReset) {
      try {
        if (window.location.hash.indexOf('#artikel/') === 0) {
          history.replaceState(null, '', '#artikel');
        }
      } catch (e) {
        // Abaikan jika replaceState dibatasi pada mode file/data
      }
    }

    state.articleModal.closeTimerId = window.setTimeout(function () {
      modal.hidden = true;
      state.articleModal.closeTimerId = null;
      if (
        !skipFocusRestore &&
        state.articleModal.lastFocusedEl &&
        typeof state.articleModal.lastFocusedEl.focus === 'function'
      ) {
        state.articleModal.lastFocusedEl.focus();
      }
    }, 180);
  }

  function buildArticleShareUrl(slug) {
    var host = (window.location.hostname || '').toLowerCase();
    var proto = (window.location.protocol || '').toLowerCase();
    if (
      host === 'digitalforapp.com' ||
      host === 'www.digitalforapp.com' ||
      (proto !== 'http:' && proto !== 'https:')
    ) {
      return 'https://digitalforapp.com/#artikel/' + encodeURIComponent(slug);
    }
    return (
      window.location.origin +
      window.location.pathname +
      '#artikel/' +
      encodeURIComponent(slug)
    );
  }

  function handleArticleHash() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#artikel/') !== 0) return;

    var rawSlug = hash.slice('#artikel/'.length);
    var slug = '';
    try {
      slug = decodeURIComponent(rawSlug);
    } catch (e) {
      slug = rawSlug;
    }

    var found = getArticlesList().some(function (a) {
      return a.slug === slug;
    });
    if (!found) return;

    var articleSection = el('artikel');
    if (articleSection) {
      articleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    openArticle(slug, { skipHash: true });
  }

  function setFieldError(inputId, errorId, message) {
    var input = el(inputId);
    var err = el(errorId);
    if (input) input.classList.add('is-invalid');
    if (err) err.textContent = message;
  }

  function clearFieldError(inputId, errorId) {
    var input = el(inputId);
    var err = el(errorId);
    if (input) input.classList.remove('is-invalid');
    if (err) err.textContent = '';
  }

  function initDemoForm() {
    var form = el('demo-form');
    if (!form) return;

    var fields = [
      { id: 'input-nama', err: 'error-nama' },
      { id: 'input-instansi', err: 'error-instansi' },
      { id: 'input-whatsapp', err: 'error-whatsapp' },
      { id: 'input-aplikasi', err: 'error-aplikasi' },
    ];

    fields.forEach(function (f) {
      var node = el(f.id);
      if (node) {
        node.addEventListener('input', function () {
          clearFieldError(f.id, f.err);
        });
        node.addEventListener('change', function () {
          clearFieldError(f.id, f.err);
        });
      }
    });

    var copyBtn = el('btn-copy-wa');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var previewText = el('form-result-preview')
          ? el('form-result-preview').textContent
          : '';
        if (!previewText) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(previewText).then(function () {
            copyBtn.textContent = 'Pesan Tersalin ✓';
            window.setTimeout(function () {
              copyBtn.textContent = 'Salin Pesan';
            }, 2200);
          });
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var nama = (el('input-nama').value || '').trim();
      var instansi = (el('input-instansi').value || '').trim();
      var whatsapp = (el('input-whatsapp').value || '').trim();
      var aplikasi = (el('input-aplikasi').value || '').trim();
      var catatan = (el('input-catatan').value || '').trim();

      if (!nama) {
        setFieldError('input-nama', 'error-nama', 'Nama lengkap wajib diisi.');
        valid = false;
      } else {
        clearFieldError('input-nama', 'error-nama');
      }

      if (!instansi) {
        setFieldError('input-instansi', 'error-instansi', 'Nama koperasi / instansi wajib diisi.');
        valid = false;
      } else {
        clearFieldError('input-instansi', 'error-instansi');
      }

      var digits = whatsapp.replace(/\D/g, '');
      if (!whatsapp || digits.length < 9) {
        setFieldError('input-whatsapp', 'error-whatsapp', 'Masukkan nomor WhatsApp yang valid (minimal 9 digit).');
        valid = false;
      } else {
        clearFieldError('input-whatsapp', 'error-whatsapp');
      }

      if (!aplikasi) {
        setFieldError('input-aplikasi', 'error-aplikasi', 'Silakan pilih salah satu aplikasi atau layanan.');
        valid = false;
      } else {
        clearFieldError('input-aplikasi', 'error-aplikasi');
      }

      if (!valid) return;

      var messageLines = [
        'Halo Admin DigitalForApp,',
        'Saya ingin mengajukan konsultasi / demo aplikasi melalui digitalforapp.com:',
        '',
        '- Nama: ' + nama,
        '- Koperasi / Instansi: ' + instansi,
        '- No. WhatsApp: ' + whatsapp,
        '- Aplikasi / Solusi: ' + aplikasi,
      ];
      if (catatan) {
        messageLines.push('- Catatan Kebutuhan: ' + catatan);
      }
      var fullMessage = messageLines.join('\n');
      var waUrl =
        'https://wa.me/' +
        data.site.whatsappNumber +
        '?text=' +
        encodeURIComponent(fullMessage);

      var resultBox = el('form-result');
      var previewBox = el('form-result-preview');
      var openWaLink = el('btn-open-wa');

      if (previewBox) previewBox.textContent = fullMessage;
      if (openWaLink) openWaLink.href = waUrl;
      if (resultBox) {
        resultBox.hidden = false;
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function initInteractions() {
    var filterWrap = el('category-filters');
    if (filterWrap) {
      filterWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        state.activeCategory = btn.getAttribute('data-category') || 'Semua';
        renderCategoryFilters();
        renderAppsGrid();
      });
    }

    var appSearch = el('app-search-input');
    if (appSearch) {
      appSearch.addEventListener('input', function () {
        state.appQuery = appSearch.value;
        renderAppsGrid();
      });
    }

    var resetAppsBtn = el('btn-reset-apps');
    if (resetAppsBtn) {
      resetAppsBtn.addEventListener('click', function () {
        state.activeCategory = 'Semua';
        state.appQuery = '';
        if (appSearch) appSearch.value = '';
        renderCategoryFilters();
        renderAppsGrid();
      });
    }

    var portalSearch = el('portal-search-input');
    if (portalSearch) {
      portalSearch.addEventListener('input', function () {
        state.portalQuery = portalSearch.value;
        renderPortalsGrid();
      });
    }

    var resetPortalsBtn = el('btn-reset-portals');
    if (resetPortalsBtn) {
      resetPortalsBtn.addEventListener('click', function () {
        state.portalQuery = '';
        if (portalSearch) portalSearch.value = '';
        renderPortalsGrid();
      });
    }

    var articleFilterWrap = el('article-category-filters');
    if (articleFilterWrap) {
      articleFilterWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        state.activeArticleCategory = btn.getAttribute('data-article-category') || 'Semua';
        renderArticleCategories();
        renderArticlesSection();
      });
    }

    var articleSearch = el('article-search-input');
    if (articleSearch) {
      articleSearch.addEventListener('input', function () {
        state.articleQuery = articleSearch.value;
        renderArticlesSection();
      });
    }

    var resetArticlesBtn = el('btn-reset-articles');
    if (resetArticlesBtn) {
      resetArticlesBtn.addEventListener('click', function () {
        state.activeArticleCategory = 'Semua';
        state.articleQuery = '';
        if (articleSearch) articleSearch.value = '';
        renderArticleCategories();
        renderArticlesSection();
      });
    }

    document.addEventListener('click', function (e) {
      var detailBtn = e.target.closest('[data-detail-id]');
      if (detailBtn) {
        openModal(detailBtn.getAttribute('data-detail-id'));
        return;
      }

      var demoBtn = e.target.closest('[data-demo-app]');
      if (demoBtn) {
        var appName = demoBtn.getAttribute('data-demo-app');
        closeModal(true);
        preselectDemoApp(appName);
        return;
      }

      var articleBtn = e.target.closest('[data-article-slug]');
      if (articleBtn) {
        openArticle(articleBtn.getAttribute('data-article-slug'));
        return;
      }

      var articleDemoBtn = e.target.closest('[data-article-demo]');
      if (articleDemoBtn) {
        var targetDemoApp = articleDemoBtn.getAttribute('data-article-demo');
        closeArticle(true, true);
        preselectDemoApp(targetDemoApp);
        return;
      }

      var articlePreviewPortal = e.target.closest('[data-article-preview-portal]');
      if (articlePreviewPortal) {
        var targetPortalId = articlePreviewPortal.getAttribute('data-article-preview-portal');
        closeArticle(true, true);
        openShowcase({ portalId: targetPortalId, sceneIndex: 0 });
        return;
      }

      var articlePreviewApp = e.target.closest('[data-article-preview-app]');
      if (articlePreviewApp) {
        var targetAppId = articlePreviewApp.getAttribute('data-article-preview-app');
        closeArticle(true, true);
        openShowcase({ appId: targetAppId, sceneIndex: 0 });
        return;
      }

      var previewPortalBtn = e.target.closest('[data-preview-portal]');
      if (previewPortalBtn) {
        var sceneNum = previewPortalBtn.getAttribute('data-preview-scene');
        openShowcase({
          portalId: previewPortalBtn.getAttribute('data-preview-portal'),
          sceneIndex: sceneNum !== null ? Number(sceneNum) : 0,
        });
        return;
      }

      var previewAppBtn = e.target.closest('[data-preview-app]');
      if (previewAppBtn) {
        var appSceneNum = previewAppBtn.getAttribute('data-preview-scene');
        openShowcase({
          appId: previewAppBtn.getAttribute('data-preview-app'),
          sceneIndex: appSceneNum !== null ? Number(appSceneNum) : 0,
        });
        return;
      }

      var modeBtn = e.target.closest('[data-showcase-mode]');
      if (modeBtn) {
        setShowcaseMode(modeBtn.getAttribute('data-showcase-mode'));
        return;
      }

      var chapterBtn = e.target.closest('[data-video-scene]');
      if (chapterBtn) {
        var targetScene = Number(chapterBtn.getAttribute('data-video-scene'));
        setShowcaseScene(targetScene, true);
        if (state.showcase.mode === 'video' && !state.showcase.playing) {
          startShowcaseTimer();
        }
        return;
      }

      var dashTabBtn = e.target.closest('[data-dash-tab]');
      if (dashTabBtn) {
        setDashboardSubTab(dashTabBtn.getAttribute('data-dash-tab'));
      }
    });

    // App detail modal listeners
    var modal = el('app-modal');
    var modalCloseBtn = el('modal-close-btn');
    var modalLaunchBtn = el('modal-launch-btn');

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', function () {
        closeModal(false);
      });
    }
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal(false);
      });
    }
    if (modalLaunchBtn) {
      modalLaunchBtn.addEventListener('click', function () {
        var hrefVal = modalLaunchBtn.getAttribute('href') || '';
        if (hrefVal.charAt(0) === '#') {
          closeModal(true);
        }
      });
    }

    // Showcase modal listeners
    var showcaseModal = el('portal-showcase-modal');
    var showcaseCloseBtn = el('showcase-close-btn');
    var playBtn = el('showcase-play-btn');
    var restartBtn = el('showcase-restart-btn');
    var showcaseDemoBtn = el('showcase-demo-btn');

    if (showcaseCloseBtn) {
      showcaseCloseBtn.addEventListener('click', function () {
        closeShowcase(false);
      });
    }
    if (showcaseModal) {
      showcaseModal.addEventListener('click', function (e) {
        if (e.target === showcaseModal) closeShowcase(false);
      });
    }
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (state.showcase.playing) {
          stopShowcaseTimer();
        } else {
          startShowcaseTimer();
        }
      });
    }
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        setShowcaseScene(0, true);
        startShowcaseTimer();
      });
    }
    if (showcaseDemoBtn) {
      showcaseDemoBtn.addEventListener('click', function () {
        var targetName =
          showcaseDemoBtn.getAttribute('data-showcase-demo-target') ||
          'Sistem Kasir Digital KKMP';
        closeShowcase(true);
        preselectDemoApp(targetName);
      });
    }

    // Article reader modal listeners
    var articleModal = el('article-modal');
    var articleCloseBtn = el('article-close-btn');
    var articleScroll = el('article-dialog-scroll');
    var articleCopyBtn = el('article-copy-link-btn');

    if (articleCloseBtn) {
      articleCloseBtn.addEventListener('click', function () {
        closeArticle(false);
      });
    }
    if (articleModal) {
      articleModal.addEventListener('click', function (e) {
        if (e.target === articleModal) closeArticle(false);
      });
    }
    if (articleScroll) {
      articleScroll.addEventListener('scroll', updateArticleReadProgress, { passive: true });
    }
    if (articleCopyBtn) {
      articleCopyBtn.addEventListener('click', function () {
        var slug = state.articleModal.currentSlug;
        if (!slug) return;
        var shareUrl = buildArticleShareUrl(slug);

        function markCopied() {
          articleCopyBtn.textContent = 'Tautan Tersalin ✓';
          window.setTimeout(function () {
            if (articleCopyBtn) articleCopyBtn.textContent = 'Salin Tautan';
          }, 2200);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(shareUrl)
            .then(markCopied)
            .catch(function () {
              markCopied();
            });
        } else {
          var temp = document.createElement('textarea');
          temp.value = shareUrl;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          try {
            document.execCommand('copy');
          } catch (err) {
            // Abaikan jika execCommand copy tidak tersedia
          }
          document.body.removeChild(temp);
          markCopied();
        }
      });
    }

    window.addEventListener('hashchange', handleArticleHash);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.showcase.isOpen) {
          closeShowcase(false);
        } else if (state.articleModal.isOpen) {
          closeArticle(false);
        } else {
          closeModal(false);
        }
      }
    });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 80px 0px' }
    );

    nodes.forEach(function (n) {
      observer.observe(n);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndDrawer();
    hydrateHeroMetrics();
    renderFlagship();
    renderCategoryFilters();
    renderAppsGrid();
    renderPortalsGrid();
    renderCapabilitiesAndProcess();
    renderArticleCategories();
    renderArticlesSection();
    populateAppSelect();
    initDemoForm();
    initInteractions();
    initScrollReveal();
    handleArticleHash();
  });
})();
