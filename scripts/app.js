(function () {
  'use strict';

  var data = window.DFA_DATA;
  if (!data) {
    console.error('DFA_DATA tidak ditemukan. Pastikan data/apps-data.js dimuat sebelum scripts/app.js.');
    return;
  }

  var state = {
    activeCategory: 'Semua',
    appQuery: '',
    portalQuery: '',
    lastFocusedEl: null,
  };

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
        '" class="btn btn-crimson"' +
        (flagship.isInternalAnchor ? '' : ' target="_blank" rel="noopener noreferrer"') +
        '>' +
        escapeHtml(flagship.launchLabel || 'Buka Aplikasi') +
        '</a>'
      : '<button type="button" class="btn btn-crimson" data-demo-app="' +
        escapeHtml(flagship.name) +
        '">Ajukan Demo</button>';

    container.innerHTML =
      '<article class="flagship-card reveal is-visible">' +
      '  <div class="flagship-media">' +
      '    <img src="' +
      escapeHtml(flagship.image) +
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

        var actionBtnHtml = app.launchUrl
          ? '<a href="' +
            escapeHtml(app.launchUrl) +
            '" class="btn btn-ink btn-sm"' +
            (app.isInternalAnchor ? '' : ' target="_blank" rel="noopener noreferrer"') +
            '>' +
            escapeHtml(app.launchLabel || 'Buka Aplikasi') +
            '</a>'
          : '<button type="button" class="btn btn-crimson btn-sm" data-demo-app="' +
            escapeHtml(app.name) +
            '">' +
            escapeHtml(app.launchLabel || 'Ajukan Demo') +
            '</button>';

        return (
          '<article class="app-card">' +
          '  <div class="app-card-media">' +
          '    <img src="' +
          escapeHtml(app.image) +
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
          actionBtnHtml +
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
          '  <p class="portal-domain">' +
          escapeHtml(portal.domain) +
          '</p>' +
          '  <p class="portal-note">' +
          escapeHtml(portal.note) +
          '</p>' +
          '  <div class="portal-card-foot">' +
          '    <span class="portal-badge">' +
          escapeHtml(portal.badge) +
          '</span>' +
          '    <a href="' +
          escapeHtml(portal.url) +
          '" class="portal-launch-link" target="_blank" rel="noopener noreferrer">Buka Portal <span aria-hidden="true">&#8599;</span></a>' +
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

    state.lastFocusedEl = document.activeElement;

    el('modal-img').src = app.image;
    el('modal-img').alt = app.imageAlt || app.name;
    el('modal-meta-code').textContent = app.code + ' • ' + app.category + (app.version ? ' • ' + app.version : '');
    el('modal-status').innerHTML = '<span class="status-dot" aria-hidden="true"></span>' + escapeHtml(app.status);
    el('modal-title').textContent = app.name;
    el('modal-tagline').textContent = app.tagline;
    el('modal-desc').textContent = app.description || app.tagline;
    el('modal-target').innerHTML = '<strong>Target Pengguna:</strong> ' + escapeHtml(app.targetUsers || 'Organisasi & Usaha');

    el('modal-highlights').innerHTML = (app.highlights || [])
      .map(function (h) {
        return '<li>' + escapeHtml(h) + '</li>';
      })
      .join('');

    var demoBtn = el('modal-demo-btn');
    demoBtn.setAttribute('data-demo-app', app.name);

    var launchBtn = el('modal-launch-btn');
    if (app.launchUrl) {
      launchBtn.hidden = false;
      launchBtn.href = app.launchUrl;
      launchBtn.textContent = app.launchLabel || 'Buka Aplikasi';
      if (app.isInternalAnchor) {
        launchBtn.removeAttribute('target');
        launchBtn.removeAttribute('rel');
      } else {
        launchBtn.setAttribute('target', '_blank');
        launchBtn.setAttribute('rel', 'noopener noreferrer');
      }
    } else {
      launchBtn.hidden = true;
    }

    modal.hidden = false;
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';

    var closeBtn = el('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = el('app-modal');
    if (!modal || modal.hidden) return;

    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(function () {
      modal.hidden = true;
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
        state.lastFocusedEl.focus();
      }
    }, 200);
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
      { id: 'input-nama', err: 'error-nama', label: 'Nama lengkap wajib diisi.' },
      { id: 'input-instansi', err: 'error-instansi', label: 'Nama koperasi atau instansi wajib diisi.' },
      { id: 'input-whatsapp', err: 'error-whatsapp', label: 'Nomor WhatsApp aktif wajib diisi.' },
      { id: 'input-aplikasi', err: 'error-aplikasi', label: 'Silakan pilih aplikasi yang diinginkan.' },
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
        var previewText = el('form-result-preview') ? el('form-result-preview').textContent : '';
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

    document.addEventListener('click', function (e) {
      var detailBtn = e.target.closest('[data-detail-id]');
      if (detailBtn) {
        openModal(detailBtn.getAttribute('data-detail-id'));
        return;
      }

      var demoBtn = e.target.closest('[data-demo-app]');
      if (demoBtn) {
        var appName = demoBtn.getAttribute('data-demo-app');
        closeModal();
        preselectDemoApp(appName);
      }
    });

    var modal = el('app-modal');
    var modalCloseBtn = el('modal-close-btn');
    var modalLaunchBtn = el('modal-launch-btn');

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }
    if (modalLaunchBtn) {
      modalLaunchBtn.addEventListener('click', function () {
        var hrefVal = modalLaunchBtn.getAttribute('href') || '';
        if (hrefVal.charAt(0) === '#') {
          closeModal();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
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
    populateAppSelect();
    initDemoForm();
    initInteractions();
    initScrollReveal();
  });
})();
