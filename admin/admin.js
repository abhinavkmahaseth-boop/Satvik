/* ==========================================================================
   Satvik admin panel (English). Plain JavaScript, talks to Supabase through
   ../assets/js/backend.js. Every write is protected by row-level security:
   only accounts listed in public.admin_users can read or change data.
   ========================================================================== */
(function () {
  'use strict';

  // Refuse to run inside someone else's frame (clickjacking).
  if (window.top !== window.self) {
    document.documentElement.innerHTML = '';
    window.top.location.href = window.location.href;
    return;
  }

  const api = window.SatvikAPI.admin;
  const auth = window.SatvikAPI.auth;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const content = $('#content');
  const LANGS = [
    ['en', 'English'],
    ['hi', 'Hindi'],
    ['mr', 'Marathi'],
  ];
  const OCCASIONS = { wedding: 'Wedding', pooja: 'Pooja', family: 'Family celebration', corporate: 'Office / corporate', bulk: 'Bulk / party order', other: 'Other' };
  const DIETS = { none: 'Standard pure veg', jain: 'Jain', noOnionGarlic: 'No onion, no garlic' };
  const SITE_BASE = new URL('../', window.location.href).href;

  let settings = null;
  let packagesCache = [];
  let addonsCache = [];

  /* ---------------- helpers ---------------- */
  const h = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const inr = (n) => (n == null || n === '' ? '—' : `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`);
  const fmtDate = (d) => (d ? new Date(`${String(d).slice(0, 10)}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
  const fmtDateTime = (d) => (d ? new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '—');
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const addDays = (iso, n) => {
    const d = new Date(`${iso}T00:00:00`);
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const status = (s) => `<span class="status status--${h(s)}">${h(s)}</span>`;
  const phonePretty = (p) => (p && p.length === 12 ? `+${p.slice(0, 2)} ${p.slice(2, 7)} ${p.slice(7)}` : p || '');
  const validWa = (n) => /^91[6-9]\d{9}$/.test(String(n || '').replace(/\D/g, '')) && String(n).replace(/\D/g, '') !== '919000000000';
  const pkgName = (key) => {
    const p = packagesCache.find((x) => x.key === key);
    return p ? (p.name && p.name.en) || key : key || '—';
  };
  const addonName = (key) => {
    const a = addonsCache.find((x) => x.key === key);
    return a ? (a.label && a.label.en) || key : key;
  };

  function toast(msg, isError) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.toggle('is-error', !!isError);
    el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => (el.hidden = true), isError ? 6000 : 3000);
  }

  function friendly(err) {
    const m = (err && err.message) || String(err);
    if (/not_signed_in|JWT|401/.test(m)) return 'Your session has ended. Please sign in again.';
    if (/timeout|Failed to fetch|NetworkError/.test(m)) return 'Could not reach the server. Check the internet connection and try again.';
    return m;
  }

  async function guard(fn, okMsg) {
    try {
      const r = await fn();
      if (okMsg) toast(okMsg);
      return r;
    } catch (err) {
      toast(friendly(err), true);
      if (/not_signed_in|JWT/.test(err.message)) showLogin();
      throw err;
    }
  }

  function copy(text) {
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Link copied'), () => prompt('Copy this link:', text));
    else prompt('Copy this link:', text);
  }

  /* ---------------- modal ---------------- */
  const modal = $('#modal');
  $('#modal-close').addEventListener('click', () => modal.close());
  function openModal({ title, body, actions }) {
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = body;
    const foot = $('#modal-foot');
    foot.innerHTML = '';
    (actions || []).forEach((a) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `btn ${a.cls || 'btn--quiet'}`;
      b.textContent = a.label;
      b.addEventListener('click', async () => {
        b.disabled = true;
        try {
          const keepOpen = await a.onClick(formValues());
          if (!keepOpen) modal.close();
        } catch (_) {
          /* error already shown */
        } finally {
          b.disabled = false;
        }
      });
      foot.appendChild(b);
    });
    if (!modal.open) modal.showModal();
    initLangTabs($('#modal-body'));
    const first = $('#modal-body input, #modal-body select, #modal-body textarea');
    if (first) first.focus();
  }
  function formValues() {
    const out = {};
    $('#modal-body')
      .querySelectorAll('[name]')
      .forEach((el) => {
        if (el.type === 'checkbox') {
          if (el.dataset.multi) {
            out[el.name] = out[el.name] || [];
            if (el.checked) out[el.name].push(el.value);
          } else out[el.name] = el.checked;
        } else out[el.name] = el.value;
      });
    return out;
  }
  const field = (name, label, value, opts = {}) => {
    const id = `f-${name.replace(/\W/g, '-')}`;
    return `<div class="fld">${fieldInner(id, name, label, value, opts)}</div>`;
  };
  const fieldInner = (id, name, label, value, opts) => {
    if (opts.type === 'textarea')
      return `<label for="${id}">${h(label)}</label><textarea id="${id}" name="${name}" ${opts.attrs || ''}>${h(value)}</textarea>`;
    if (opts.type === 'select')
      return `<label for="${id}">${h(label)}</label><select id="${id}" name="${name}">${Object.entries(opts.options)
        .map(([v, l]) => `<option value="${h(v)}"${String(v) === String(value ?? '') ? ' selected' : ''}>${h(l)}</option>`)
        .join('')}</select>`;
    if (opts.type === 'checkbox')
      return `<label class="check"><input type="checkbox" name="${name}"${value ? ' checked' : ''} /> ${h(label)}</label>`;
    return `<label for="${id}">${h(label)}</label><input id="${id}" name="${name}" type="${opts.type || 'text'}" value="${h(value)}" ${opts.attrs || ''} />`;
  };
  /* Three-language editor: one panel per language, switched with tabs */
  function langFields(prefix, label, obj, opts = {}) {
    const tabs = LANGS.map(
      ([l, name], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-lang-tab="${prefix}-${l}">${name}</button>`
    ).join('');
    const panels = LANGS.map(
      ([l, name], i) =>
        `<div data-lang-panel="${prefix}-${l}"${i ? ' hidden' : ''}>${field(`${prefix}.${l}`, `${label} (${name})`, opts.list ? ((obj && obj[l]) || []).join('\n') : (obj && obj[l]) || '', opts)}</div>`
    ).join('');
    return `<div class="lang-block"><div class="lang-tabs" role="tablist">${tabs}</div>${panels}</div>`;
  }
  function initLangTabs(root) {
    root.querySelectorAll('.lang-block').forEach((block) => {
      block.querySelectorAll('[data-lang-tab]').forEach((tab) =>
        tab.addEventListener('click', () => {
          block.querySelectorAll('[data-lang-tab]').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
          block.querySelectorAll('[data-lang-panel]').forEach((p) => (p.hidden = p.dataset.langPanel !== tab.dataset.langTab));
        })
      );
    });
  }
  const collectLang = (v, prefix, asList) =>
    Object.fromEntries(
      LANGS.map(([l]) => {
        const raw = v[`${prefix}.${l}`] || '';
        return [l, asList ? raw.split('\n').map((x) => x.trim()).filter(Boolean) : raw.trim()];
      }).filter(([, val]) => (Array.isArray(val) ? val.length : val))
    );

  /* ---------------- auth & shell ---------------- */
  function showLogin() {
    $('#app-view').hidden = true;
    $('#login-view').hidden = false;
    $('#login-email').focus();
  }

  $('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('#login-error');
    err.textContent = '';
    try {
      await auth.signIn($('#login-email').value.trim(), $('#login-password').value);
      const me = await api.select('admin_users', { select: 'role' });
      if (!me.length) {
        await auth.signOut();
        err.textContent = 'This account does not have admin access.';
        return;
      }
      $('#login-password').value = '';
      startApp();
    } catch (ex) {
      err.textContent = /Invalid login/i.test(ex.message) ? 'Wrong email or password.' : friendly(ex);
    }
  });

  $('#sign-out').addEventListener('click', async () => {
    await auth.signOut();
    showLogin();
  });

  const nav = $('#sidenav');
  $('#nav-toggle').addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    $('#nav-toggle').setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('is-open');
      $('#nav-toggle').setAttribute('aria-expanded', 'false');
    }
  });

  async function loadShared() {
    const [s, p, a] = await Promise.all([
      api.select('site_settings', { id: 'eq.1' }),
      api.select('packages', { order: 'sort.asc' }),
      api.select('addons', { order: 'sort.asc' }),
    ]);
    settings = s[0];
    packagesCache = p;
    addonsCache = a;
    const pill = $('#mode-pill');
    pill.textContent = settings.demo_enabled ? 'Demo' : 'Live';
    pill.classList.toggle('is-live', !settings.demo_enabled);
  }

  async function refreshBadge() {
    try {
      const rows = await api.select('enquiries', { select: 'id', status: 'eq.new', archived_at: 'is.null' });
      const b = $('#badge-enquiries');
      b.textContent = rows.length;
      b.hidden = !rows.length;
    } catch (_) {
      /* ignore */
    }
  }

  async function startApp() {
    $('#login-view').hidden = true;
    $('#app-view').hidden = false;
    await guard(loadShared);
    refreshBadge();
    route();
  }

  const routes = {};
  async function route() {
    const name = (location.hash || '#dashboard').slice(1).split('/')[0];
    const fn = routes[name] || routes.dashboard;
    if (modal.open) modal.close();
    nav.querySelectorAll('a').forEach((a) => (a.dataset.route === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    content.innerHTML = '<p class="muted">Loading…</p>';
    try {
      await fn();
    } catch (err) {
      content.innerHTML = `<p class="form-error">${h(friendly(err))}</p>`;
      if (/not_signed_in|JWT/.test(err.message)) showLogin();
    }
    content.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);

  /* ======================================================================
     Dashboard + setup checklist + go live
     ====================================================================== */
  function checklist(galleryRows, reviewRows) {
    const s = settings;
    const realPhotos = galleryRows.filter((g) => !g.is_sample && g.featured).length;
    const samplePhotos = galleryRows.filter((g) => g.is_sample && g.featured).length;
    const realReviews = reviewRows.filter((r) => !r.is_sample && r.approved).length;
    const required = [
      ['Phone number', !!s.phone_display && !!s.phone_raw, 'settings'],
      ['WhatsApp number (91 + 10 digits, not the sample)', validWa(s.whatsapp_number), 'settings'],
      ['Email', /.+@.+\..+/.test(s.email || '') && !/example/.test(s.email || ''), 'settings'],
      ['Street address and PIN code', !!s.street_address && /^\d{6}$/.test(s.postal_code || ''), 'settings'],
      ['FSSAI licence number (14 digits)', /^\d{14}$/.test(s.fssai || '') && !/^0+$/.test(s.fssai || ''), 'settings'],
      ['Cancellation & refund policy (English)', !!(s.cancellation_policy && s.cancellation_policy.en), 'settings'],
      ['At least 6 real photos in the gallery', realPhotos >= 6, 'gallery'],
      ['Sample photos hidden from the gallery', samplePhotos === 0, 'gallery'],
    ];
    const recommended = [
      ['GSTIN', !!s.gstin, 'settings'],
      ['Instagram link', !!s.instagram_url, 'settings'],
      ['At least 3 genuine reviews approved', realReviews >= 3, 'reviews'],
      ['FAQ answers confirmed', !!s.faq_verified, 'settings'],
      ['UPI ID or bank details for quotations', !!(s.upi_id || s.bank_details), 'settings'],
    ];
    return { required, recommended, ready: required.every((r) => r[1]) };
  }

  routes.dashboard = async () => {
    await loadShared();
    const t = today();
    const [enq, bookings, quotes, gallery, reviews, payments, due] = await Promise.all([
      api.select('enquiries', { select: 'id,status,created_at', order: 'created_at.desc', limit: '500', archived_at: 'is.null' }),
      api.select('bookings', { select: 'id,event_date,status,total,advance_due', event_date: `gte.${t}`, order: 'event_date.asc' }),
      api.select('quotations', { select: 'id,status', status: 'in.(draft,sent)' }),
      api.select('gallery', { select: 'id,is_sample,featured' }),
      api.select('reviews', { select: 'id,is_sample,approved' }),
      api.select('payments', { select: 'booking_id,amount,status', status: 'eq.paid' }),
      api.rpc('privacy_due', { p_days_ahead: 14 }),
    ]);
    const newCount = enq.filter((e) => e.status === 'new').length;
    const in30 = bookings.filter((b) => b.event_date <= addDays(t, 30) && b.status !== 'cancelled').length;
    const paidBy = {};
    payments.forEach((p) => (paidBy[p.booking_id] = (paidBy[p.booking_id] || 0) + Number(p.amount)));
    const unpaid = bookings.filter((b) => b.status !== 'cancelled' && b.advance_due > (paidBy[b.id] || 0)).length;
    const c = checklist(gallery, reviews);
    const item = ([label, done, link]) =>
      `<li><span class="tick${done ? ' done' : ''}" aria-hidden="true">${done ? '✓' : ''}</span><span>${h(label)} ${done ? '<span class="muted small">— done</span>' : `<a href="#${link}">Fix</a>`}</span></li>`;

    content.innerHTML = `
      <div class="page-head"><div><h1>Dashboard</h1><p class="muted">Site mode: <strong>${settings.demo_enabled ? 'Demo' : 'Live'}</strong></p></div></div>
      <div class="cards">
        <a class="stat" href="#enquiries"><strong>${newCount}</strong><span>New enquiries</span></a>
        <a class="stat" href="#calendar"><strong>${in30}</strong><span>Events in next 30 days</span></a>
        <a class="stat" href="#quotations"><strong>${quotes.length}</strong><span>Open quotations</span></a>
        <a class="stat" href="#payments"><strong>${unpaid}</strong><span>Advances not yet received</span></a>
        <a class="stat" href="#privacy"><strong>${(due || []).length}</strong><span>Old leads to be erased in 14 days</span></a>
      </div>
      <section class="panel">
        <h2>Launch checklist</h2>
        <p class="muted small">The site can go live once every required item is done. Until then, visitors only see a demo and no sample contact details.</p>
        <h3 style="margin-top:12px">Required</h3><ul class="checklist">${c.required.map(item).join('')}</ul>
        <h3 style="margin-top:16px">Recommended</h3><ul class="checklist">${c.recommended.map(item).join('')}</ul>
        <div class="toolbar" style="margin-top:16px">
          ${
            settings.demo_enabled
              ? `<button class="btn btn--primary" id="go-live"${c.ready ? '' : ' disabled'}>Go live</button>
                 <span class="muted small">${c.ready ? 'Everything required is ready.' : 'Finish the required items to enable this.'}</span>`
              : `<button class="btn btn--quiet" id="go-demo">Switch back to demo mode</button>`
          }
        </div>
      </section>`;
    const live = $('#go-live');
    if (live)
      live.addEventListener('click', async () => {
        if (!confirm('Go live? Visitors will see the real contact details and the WhatsApp button will send enquiries to the business number.')) return;
        await guard(() => api.update('site_settings', { id: 'eq.1' }, { demo_enabled: false }), 'The site is now live');
        route();
      });
    const demo = $('#go-demo');
    if (demo)
      demo.addEventListener('click', async () => {
        await guard(() => api.update('site_settings', { id: 'eq.1' }, { demo_enabled: true }), 'Back in demo mode');
        route();
      });
  };

  /* ======================================================================
     Enquiries
     ====================================================================== */
  routes.enquiries = async () => {
    const filter = sessionStorage.getItem('enq_filter') || 'open';
    const query = { order: 'created_at.desc', limit: '300' };
    if (filter === 'archived') query.archived_at = 'not.is.null';
    else if (filter !== 'all') query.archived_at = 'is.null';
    if (filter === 'open') query.status = 'in.(new,contacted,quoted)';
    else if (!['all', 'archived'].includes(filter)) query.status = `eq.${filter}`;
    const rows = await api.select('enquiries', query);
    content.innerHTML = `
      <div class="page-head"><div><h1>Enquiries</h1><p class="muted">Every enquiry previewed on the website is saved here.</p></div></div>
      <div class="toolbar">
        <label for="enq-filter" class="small" style="margin:0">Show</label>
        <select id="enq-filter">
          ${['open', 'new', 'contacted', 'quoted', 'confirmed', 'lost', 'archived', 'all']
            .map((s) => `<option value="${s}"${s === filter ? ' selected' : ''}>${s === 'open' ? 'Open (new, contacted, quoted)' : s[0].toUpperCase() + s.slice(1)}</option>`)
            .join('')}
        </select>
      </div>
      <div class="list">${
        rows.length
          ? rows
              .map(
                (e) => `
        <button class="row" data-id="${e.id}">
          <span><span class="row-title">${h(e.name)}</span> ${status(e.status)}${e.archived_at ? ' <span class="status">archived</span>' : ''}<br />
          <span class="row-meta">${h(OCCASIONS[e.occasion] || e.occasion || '')} · ${fmtDate(e.event_date)} · ${e.guests || '—'} guests${e.total ? ` · ${inr(e.total)}` : ''}</span></span>
          <span class="row-meta">${fmtDateTime(e.created_at)}${e.follow_up_on ? `<br />Follow up ${fmtDate(e.follow_up_on)}` : ''}</span>
        </button>`
              )
              .join('')
          : '<p class="empty">No enquiries here yet.</p>'
      }</div>`;
    $('#enq-filter').addEventListener('change', (e) => {
      sessionStorage.setItem('enq_filter', e.target.value);
      route();
    });
    content.querySelectorAll('button.row').forEach((b) =>
      b.addEventListener('click', () => openEnquiry(rows.find((r) => r.id === b.dataset.id)))
    );
  };

  function openEnquiry(e) {
    const wa = `https://wa.me/${e.phone}?text=${encodeURIComponent(`Namaste ${e.name}, thank you for your enquiry with Satvik Foods and Catering Services.`)}`;
    openModal({
      title: `Enquiry — ${e.name}`,
      body: `
        <table><tbody>
          <tr><th>Phone</th><td><a href="tel:+${h(e.phone)}">${h(phonePretty(e.phone))}</a> · <a href="${h(wa)}" target="_blank" rel="noopener">WhatsApp</a></td></tr>
          <tr><th>Occasion</th><td>${h(OCCASIONS[e.occasion] || e.occasion || '—')}</td></tr>
          <tr><th>Event date</th><td>${fmtDate(e.event_date)}</td></tr>
          <tr><th>Guests</th><td>${e.guests || '—'}</td></tr>
          <tr><th>Dietary</th><td>${h(DIETS[e.diet] || e.diet || '—')}</td></tr>
          <tr><th>Package</th><td>${h(pkgName(e.package_key))}${e.addons && e.addons.length ? ` + ${e.addons.map(addonName).map(h).join(', ')}` : ''}</td></tr>
          <tr><th>Website estimate</th><td>${e.total ? `${inr(e.per_plate)} per plate · ${inr(e.total)}` : '—'}</td></tr>
          <tr><th>Menu of interest</th><td>${h(e.menu_interest || '—')}</td></tr>
          <tr><th>Notes</th><td>${h(e.notes || '—')}</td></tr>
          <tr><th>Language · source</th><td>${h(e.language || '')} · ${h(e.source || 'direct')}</td></tr>
          <tr><th>Received</th><td>${fmtDateTime(e.created_at)}</td></tr>
        </tbody></table>
        <div class="grid2">
          ${field('status', 'Status', e.status, { type: 'select', options: { new: 'New', contacted: 'Contacted', quoted: 'Quoted', confirmed: 'Confirmed', lost: 'Lost' } })}
          ${field('follow_up_on', 'Follow up on', e.follow_up_on || '', { type: 'date' })}
        </div>
        ${field('admin_notes', 'Internal notes (not shown to the customer)', e.admin_notes || '', { type: 'textarea' })}`,
      actions: [
        { label: e.archived_at ? 'Restore' : 'Archive', onClick: async () => {
            await guard(() => api.rpc('set_enquiry_archived', { p_id: e.id, p_archived: !e.archived_at }), e.archived_at ? 'Enquiry restored' : 'Enquiry archived');
            refreshBadge();
            route();
          } },
        { label: 'Create quotation', onClick: async (v) => {
            await guard(() => api.update('enquiries', { id: `eq.${e.id}` }, { status: v.status === 'new' ? 'quoted' : v.status, follow_up_on: v.follow_up_on || null, admin_notes: v.admin_notes || null }));
            editQuotation(null, e);
            return true;
          } },
        { label: 'Create booking', onClick: async (v) => {
            await guard(() => api.update('enquiries', { id: `eq.${e.id}` }, { status: v.status, follow_up_on: v.follow_up_on || null, admin_notes: v.admin_notes || null }));
            editBooking(null, e);
            return true;
          } },
        { label: 'Save', cls: 'btn--primary', onClick: async (v) => {
            await guard(() => api.update('enquiries', { id: `eq.${e.id}` }, { status: v.status, follow_up_on: v.follow_up_on || null, admin_notes: v.admin_notes || null }), 'Saved');
            refreshBadge();
            route();
          } },
      ],
    });
  }

  /* ======================================================================
     Calendar & bookings
     ====================================================================== */
  let calMonth = today().slice(0, 7);
  routes.calendar = async () => {
    const start = `${calMonth}-01`;
    const startDate = new Date(`${start}T00:00:00`);
    const end = addDays(new Date(startDate.getFullYear(), startDate.getMonth() + 1, 1).toISOString().slice(0, 10), 0);
    const gridStart = addDays(start, -((startDate.getDay() + 6) % 7));
    const gridEnd = addDays(gridStart, 41);
    const [bookings, blocked, upcoming] = await Promise.all([
      api.select('bookings', { event_date: `gte.${gridStart}`, and: `(event_date.lte.${gridEnd})`, order: 'event_date.asc' }),
      api.select('blocked_dates', { day: `gte.${gridStart}`, and: `(day.lte.${gridEnd})` }),
      api.select('bookings', { event_date: `gte.${today()}`, status: 'in.(tentative,confirmed)', order: 'event_date.asc', limit: '20' }),
    ]);
    const per = {};
    bookings.filter((b) => b.status === 'tentative' || b.status === 'confirmed').forEach((b) => (per[b.event_date] = (per[b.event_date] || 0) + 1));
    const blockedSet = new Set(blocked.map((b) => b.day));
    const cap = settings.events_per_day;
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = addDays(gridStart, i);
      const n = per[d] || 0;
      const cls = [d.slice(0, 7) !== calMonth && 'is-other', d === today() && 'is-today', blockedSet.has(d) && 'is-blocked', n >= cap && cap > 0 && 'is-full', n > 0 && n < cap && 'is-busy']
        .filter(Boolean)
        .join(' ');
      cells += `<button type="button" class="cal-day ${cls}" data-day="${d}" aria-label="${fmtDate(d)}: ${n} bookings${blockedSet.has(d) ? ', blocked' : ''}">
        <span class="cal-num">${Number(d.slice(8))}</span>${n ? `<span class="cal-count">${n} event${n > 1 ? 's' : ''}</span>` : ''}${blockedSet.has(d) ? '<span class="cal-count">Blocked</span>' : ''}</button>`;
    }
    const monthLabel = startDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    content.innerHTML = `
      <div class="page-head"><div><h1>Calendar &amp; bookings</h1><p class="muted">Capacity: ${cap} event(s) per day · change it in Settings.</p></div>
        <button class="btn btn--primary" id="new-booking">New booking</button></div>
      <div class="toolbar">
        <button class="btn btn--quiet" id="cal-prev" aria-label="Previous month">‹</button>
        <strong style="min-width:150px;text-align:center">${monthLabel}</strong>
        <button class="btn btn--quiet" id="cal-next" aria-label="Next month">›</button>
      </div>
      <div class="cal" role="grid">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<div class="cal-dow">${d}</div>`).join('')}${cells}</div>
      <h2 style="margin:28px 0 8px">Upcoming</h2>
      <div class="list">${upcoming.length ? upcoming.map(bookingRow).join('') : '<p class="empty">No upcoming bookings.</p>'}</div>`;
    $('#cal-prev').addEventListener('click', () => {
      const d = new Date(`${start}T00:00:00`);
      d.setMonth(d.getMonth() - 1);
      calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      route();
    });
    $('#cal-next').addEventListener('click', () => {
      const d = new Date(`${start}T00:00:00`);
      d.setMonth(d.getMonth() + 1);
      calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      route();
    });
    $('#new-booking').addEventListener('click', () => editBooking(null, null));
    content.querySelectorAll('.cal-day').forEach((b) => b.addEventListener('click', () => openDay(b.dataset.day, bookings, blockedSet)));
    content.querySelectorAll('button.row[data-booking]').forEach((b) =>
      b.addEventListener('click', () => editBooking(upcoming.find((x) => x.id === b.dataset.booking)))
    );
    void end;
  };

  const bookingRow = (b) => `
    <button class="row" data-booking="${b.id}">
      <span><span class="row-title">${fmtDate(b.event_date)} — ${h(OCCASIONS[b.occasion] || b.occasion || 'Event')}</span> ${status(b.status)}<br />
      <span class="row-meta">${b.guests || '—'} guests · ${h(pkgName(b.package_key))}${b.venue ? ` · ${h(b.venue)}` : ''}</span></span>
      <span class="row-meta num">${inr(b.total)}</span>
    </button>`;

  function openDay(day, bookings, blockedSet) {
    const list = bookings.filter((b) => b.event_date === day);
    const isBlocked = blockedSet.has(day);
    openModal({
      title: fmtDate(day),
      body: `<div class="list">${list.length ? list.map(bookingRow).join('') : '<p class="empty">No bookings on this day.</p>'}</div>
        ${field('reason', 'Reason for blocking (optional)', '', {})}`,
      actions: [
        isBlocked
          ? { label: 'Unblock day', onClick: async () => { await guard(() => api.remove('blocked_dates', { day: `eq.${day}` }), 'Day unblocked'); route(); } }
          : { label: 'Block day', onClick: async (v) => { await guard(() => api.insert('blocked_dates', { day, reason: v.reason || null }), 'Day blocked'); route(); } },
        { label: 'New booking on this day', cls: 'btn--primary', onClick: async () => { editBooking({ event_date: day }); return true; } },
      ],
    });
    $('#modal-body').querySelectorAll('button.row[data-booking]').forEach((b) =>
      b.addEventListener('click', () => editBooking(list.find((x) => x.id === b.dataset.booking)))
    );
  }

  async function ensureCustomer(name, phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    const norm = /^[6-9]\d{9}$/.test(digits) ? `91${digits}` : digits;
    if (!/^91[6-9]\d{9}$/.test(norm)) throw new Error('Enter a valid 10-digit mobile number for the customer.');
    const found = await api.select('customers', { phone: `eq.${norm}`, limit: '1' });
    if (found.length) return found[0];
    const created = await api.insert('customers', { name, phone: norm });
    return created[0];
  }

  async function editBooking(b, enquiry) {
    b = b || {};
    let customer = null;
    if (b.customer_id) customer = (await api.select('customers', { id: `eq.${b.customer_id}` }))[0];
    else if (enquiry && enquiry.customer_id) customer = (await api.select('customers', { id: `eq.${enquiry.customer_id}` }))[0];
    const e = enquiry || {};
    const pkgOpts = Object.fromEntries([['', '—'], ...packagesCache.map((p) => [p.key, `${p.name.en} (${inr(p.rate)})`])]);
    const addons = b.addons || e.addons || [];
    const guests = b.guests || e.guests || '';
    const pkg = b.package_key || e.package_key || '';
    const suggestTotal = () => {
      const p = packagesCache.find((x) => x.key === pkg);
      if (!p || !guests) return '';
      return guests * (p.rate + addonsCache.filter((a) => addons.includes(a.key)).reduce((s, a) => s + a.rate, 0));
    };
    const total = b.total || e.total || suggestTotal() || 0;
    const portal = customer ? `${SITE_BASE}portal.html#${customer.portal_token}` : '';
    openModal({
      title: b.id ? 'Edit booking' : 'New booking',
      body: `
        <div class="grid2">
          ${field('customer_name', 'Customer name', customer ? customer.name : e.name || '', { attrs: 'required' })}
          ${field('customer_phone', 'Customer mobile', customer ? customer.phone : e.phone || '', { type: 'tel', attrs: 'required' })}
          ${field('event_date', 'Event date', b.event_date || e.event_date || '', { type: 'date', attrs: 'required' })}
          ${field('occasion', 'Occasion', b.occasion || e.occasion || '', { type: 'select', options: Object.assign({ '': '—' }, OCCASIONS) })}
          ${field('guests', 'Guests', guests, { type: 'number', attrs: 'min="1" step="1"' })}
          ${field('venue', 'Venue', b.venue || '', {})}
          ${field('package_key', 'Package', pkg, { type: 'select', options: pkgOpts })}
          ${field('status', 'Status', b.status || 'tentative', { type: 'select', options: { tentative: 'Tentative', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' } })}
        </div>
        <fieldset><legend>Extras</legend>${addonsCache
          .map((a) => `<label class="check"><input type="checkbox" name="addons" data-multi="1" value="${h(a.key)}"${addons.includes(a.key) ? ' checked' : ''} /> ${h(a.label.en)} (+${inr(a.rate)}/plate)</label>`)
          .join('')}</fieldset>
        <div class="grid2">
          ${field('total', 'Agreed total (₹)', total, { type: 'number', attrs: 'min="0" step="1"' })}
          ${field('advance_due', `Advance due (₹) — ${settings.advance_percent}% suggested`, b.advance_due ?? Math.round((Number(total) || 0) * settings.advance_percent / 100), { type: 'number', attrs: 'min="0" step="1"' })}
        </div>
        ${field('menu_notes', 'Final menu notes (shown to the customer)', b.menu_notes || e.notes || '', { type: 'textarea' })}
        ${field('notes', 'Internal notes', b.notes || '', { type: 'textarea' })}
        ${portal ? `<p class="small">Customer portal: <button type="button" class="link-btn" id="copy-portal">Copy private link</button> · <button type="button" class="link-btn" id="rotate-portal">Issue a new link</button></p>` : '<p class="muted small">A private customer portal link appears after saving.</p>'}`,
      actions: [
        ...(b.id ? [{ label: 'Record payment', onClick: async () => { recordPayment({ booking_id: b.id }); return true; } }] : []),
        { label: 'Save booking', cls: 'btn--primary', onClick: async (v) => {
            if (!v.event_date) { toast('Choose the event date.', true); return true; }
            const cust = await guard(() => ensureCustomer(v.customer_name.trim(), v.customer_phone));
            const row = {
              customer_id: cust.id, enquiry_id: b.enquiry_id || e.id || null, event_date: v.event_date, occasion: v.occasion || null,
              guests: v.guests ? Number(v.guests) : null, venue: v.venue || null, package_key: v.package_key || null, addons: v.addons || [],
              total: Number(v.total) || 0, advance_due: Number(v.advance_due) || 0, status: v.status, menu_notes: v.menu_notes || null, notes: v.notes || null,
            };
            if (b.id) await guard(() => api.update('bookings', { id: `eq.${b.id}` }, row), 'Booking saved');
            else {
              await guard(() => api.insert('bookings', row), 'Booking created');
              if (e.id) await api.update('enquiries', { id: `eq.${e.id}` }, { status: v.status === 'confirmed' ? 'confirmed' : 'quoted' });
            }
            route();
          } },
      ],
    });
    const cp = $('#copy-portal');
    if (cp) cp.addEventListener('click', () => copy(portal));
    const rp = $('#rotate-portal');
    if (rp)
      rp.addEventListener('click', async () => {
        if (!confirm('Issue a new private link? The old link stops working immediately.')) return;
        const token = await guard(() => api.rpc('rotate_portal_token', { p_kind: 'customer', p_id: customer.id }), 'New link issued');
        copy(`${SITE_BASE}portal.html#${token}`);
      });
  }

  /* ======================================================================
     Quotations
     ====================================================================== */
  routes.quotations = async () => {
    const rows = await api.select('quotations', { order: 'created_at.desc', limit: '200', select: '*,customers(name,phone)' });
    content.innerHTML = `
      <div class="page-head"><div><h1>Quotations</h1><p class="muted">Create from an enquiry, or start a blank one.</p></div>
        <button class="btn btn--primary" id="new-quote">New quotation</button></div>
      <div class="list">${
        rows.length
          ? rows.map((q) => `
            <button class="row" data-id="${q.id}">
              <span><span class="row-title">${h(q.number)} — ${h(q.customers ? q.customers.name : 'Customer')}</span> ${status(q.status)}<br />
              <span class="row-meta">${fmtDate(q.event_date)} · ${q.guests || '—'} guests · valid until ${fmtDate(q.valid_until)}</span></span>
              <span class="row-meta num">${inr(q.total)}</span>
            </button>`).join('')
          : '<p class="empty">No quotations yet.</p>'
      }</div>`;
    $('#new-quote').addEventListener('click', () => editQuotation(null, null));
    content.querySelectorAll('button.row').forEach((b) => b.addEventListener('click', () => editQuotation(rows.find((r) => r.id === b.dataset.id))));
  };

  function quoteLinesFrom(pkgKey, addonKeys, guests) {
    const lines = [];
    const p = packagesCache.find((x) => x.key === pkgKey);
    if (p) lines.push({ label: `${p.name.en} package (per plate)`, qty: Number(guests) || 0, rate: p.rate });
    addonsCache.filter((a) => (addonKeys || []).includes(a.key)).forEach((a) => lines.push({ label: `${a.label.en} (per plate)`, qty: Number(guests) || 0, rate: a.rate }));
    if (!lines.length) lines.push({ label: '', qty: 1, rate: 0 });
    return lines;
  }

  function quoteTotals(lines) {
    const subtotal = lines.reduce((s, l) => s + Math.round((Number(l.qty) || 0) * (Number(l.rate) || 0)), 0);
    const gst = settings.prices_include_gst ? 0 : Math.round(subtotal * Number(settings.gst_rate) / 100);
    return { subtotal, gst, total: subtotal + gst };
  }

  async function editQuotation(q, enquiry) {
    q = q || {};
    const e = enquiry || {};
    let customer = null;
    if (q.customer_id) customer = (await api.select('customers', { id: `eq.${q.customer_id}` }))[0];
    else if (e.customer_id) customer = (await api.select('customers', { id: `eq.${e.customer_id}` }))[0];
    const lines = q.lines && q.lines.length ? q.lines : quoteLinesFrom(e.package_key, e.addons, e.guests);
    const lineRow = (l, i) => `<tr>
      <td><input aria-label="Item ${i + 1}" data-line="label" value="${h(l.label)}" /></td>
      <td><input aria-label="Quantity ${i + 1}" data-line="qty" type="number" min="0" step="1" value="${h(l.qty)}" style="width:90px" /></td>
      <td><input aria-label="Rate ${i + 1}" data-line="rate" type="number" min="0" step="1" value="${h(l.rate)}" style="width:100px" /></td>
      <td class="num" data-amount>${inr((Number(l.qty) || 0) * (Number(l.rate) || 0))}</td>
      <td><button type="button" class="icon-btn" data-remove aria-label="Remove line ${i + 1}">✕</button></td></tr>`;
    openModal({
      title: q.id ? `Quotation ${q.number}` : 'New quotation',
      body: `
        <div class="grid2">
          ${field('customer_name', 'Customer name', customer ? customer.name : e.name || '', {})}
          ${field('customer_phone', 'Customer mobile', customer ? customer.phone : e.phone || '', { type: 'tel' })}
          ${field('event_date', 'Event date', q.event_date || e.event_date || '', { type: 'date' })}
          ${field('guests', 'Guests', q.guests || e.guests || '', { type: 'number', attrs: 'min="1"' })}
          ${field('valid_until', 'Valid until', q.valid_until || addDays(today(), 15), { type: 'date' })}
          ${field('status', 'Status', q.status || 'draft', { type: 'select', options: { draft: 'Draft (not visible to customer)', sent: 'Sent', accepted: 'Accepted', declined: 'Declined', expired: 'Expired' } })}
        </div>
        <h3 style="margin-top:16px">Items</h3>
        <div class="table-wrap"><table class="lines-table"><thead><tr><th>Item</th><th>Qty</th><th>Rate ₹</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody id="q-lines">${lines.map(lineRow).join('')}</tbody></table></div>
        <button type="button" class="link-btn" id="q-add">+ Add line</button>
        <p class="num" id="q-totals"></p>
        ${field('notes', 'Notes on the quotation', q.notes || (settings.quote_terms && settings.quote_terms.en) || '', { type: 'textarea' })}`,
      actions: [
        ...(q.id ? [{ label: 'Print / PDF', onClick: async () => { printQuotation(q.id); return true; } }] : []),
        { label: 'Save quotation', cls: 'btn--primary', onClick: async (v) => {
            const ls = readLines();
            const t = quoteTotals(ls);
            let custId = q.customer_id || null;
            if (v.customer_phone) custId = (await guard(() => ensureCustomer(v.customer_name.trim() || 'Customer', v.customer_phone))).id;
            const row = { customer_id: custId, enquiry_id: q.enquiry_id || e.id || null, event_date: v.event_date || null, guests: v.guests ? Number(v.guests) : null,
              lines: ls, subtotal: t.subtotal, gst_amount: t.gst, total: t.total, valid_until: v.valid_until || null, status: v.status, notes: v.notes || null };
            const saved = q.id ? await guard(() => api.update('quotations', { id: `eq.${q.id}` }, row), 'Quotation saved')
                               : await guard(() => api.insert('quotations', row), 'Quotation created');
            if (e.id && ['new', 'contacted'].includes(e.status)) await api.update('enquiries', { id: `eq.${e.id}` }, { status: 'quoted' });
            if (location.hash === '#quotations') route();
            if (!q.id && saved && saved[0]) { editQuotation(saved[0]); return true; }
          } },
      ],
    });
    const body = $('#q-lines');
    function readLines() {
      return Array.from(body.querySelectorAll('tr')).map((tr) => ({
        label: tr.querySelector('[data-line="label"]').value.trim(),
        qty: Number(tr.querySelector('[data-line="qty"]').value) || 0,
        rate: Number(tr.querySelector('[data-line="rate"]').value) || 0,
      })).filter((l) => l.label || l.rate);
    }
    function recalc() {
      body.querySelectorAll('tr').forEach((tr) => {
        tr.querySelector('[data-amount]').textContent = inr((Number(tr.querySelector('[data-line="qty"]').value) || 0) * (Number(tr.querySelector('[data-line="rate"]').value) || 0));
      });
      const t = quoteTotals(readLines());
      $('#q-totals').innerHTML = `Subtotal <strong>${inr(t.subtotal)}</strong> · GST ${settings.prices_include_gst ? '(included in rates)' : `${settings.gst_rate}% <strong>${inr(t.gst)}</strong>`} · Total <strong>${inr(t.total)}</strong>`;
    }
    body.addEventListener('input', recalc);
    body.addEventListener('click', (ev) => { if (ev.target.closest('[data-remove]')) { ev.target.closest('tr').remove(); recalc(); } });
    $('#q-add').addEventListener('click', () => { body.insertAdjacentHTML('beforeend', lineRow({ label: '', qty: 1, rate: 0 }, body.children.length)); recalc(); });
    recalc();
  }

  async function printQuotation(id) {
    const q = (await api.select('quotations', { id: `eq.${id}`, select: '*,customers(name,phone)' }))[0];
    const s = settings;
    const w = window.open('', '_blank');
    if (!w) { toast('Allow pop-ups to print the quotation.', true); return; }
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${h(q.number)}</title>
      <style>body{font:14px/1.5 Poppins,system-ui,sans-serif;color:#30221d;margin:32px;max-width:780px}h1{font:700 28px Georgia,serif;color:#a32f20;margin:0}
      .rule{border-top:2px solid #a32f20;margin:12px 0 18px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border-bottom:1px solid #e3cfa6;padding:8px;text-align:left}
      td.n,th.n{text-align:right}.tot td{font-weight:600}.muted{color:#5b4a42}.demo{border:1px dashed #bf873c;padding:6px 10px;display:inline-block}@media print{button{display:none}}</style></head><body>
      <button id="print-btn" style="float:right;padding:8px 14px">Print / Save as PDF</button>
      <h1>${h(s.business_name)}</h1>
      <div class="muted">${h([s.street_address, s.city, s.postal_code].filter(Boolean).join(', ') || 'Nere–Panvel, Navi Mumbai')}${s.phone_display ? ` · ${h(s.phone_display)}` : ''}${s.gstin ? ` · GSTIN ${h(s.gstin)}` : ''}${s.fssai ? ` · FSSAI ${h(s.fssai)}` : ''}</div>
      ${s.demo_enabled ? '<p class="demo">Demo — sample business details</p>' : ''}
      <div class="rule"></div>
      <p><strong>Quotation ${h(q.number)}</strong> · ${fmtDate(q.created_at)}<br>To: ${h(q.customers ? q.customers.name : '')} ${q.customers ? `(${h(phonePretty(q.customers.phone))})` : ''}<br>
      Event date: ${fmtDate(q.event_date)} · Guests: ${q.guests || '—'} · Valid until: ${fmtDate(q.valid_until)}</p>
      <table><thead><tr><th>Item</th><th class="n">Qty</th><th class="n">Rate</th><th class="n">Amount</th></tr></thead><tbody>
      ${(q.lines || []).map((l) => `<tr><td>${h(l.label)}</td><td class="n">${h(l.qty)}</td><td class="n">${inr(l.rate)}</td><td class="n">${inr(l.qty * l.rate)}</td></tr>`).join('')}
      <tr class="tot"><td colspan="3" class="n">Subtotal</td><td class="n">${inr(q.subtotal)}</td></tr>
      <tr class="tot"><td colspan="3" class="n">${s.prices_include_gst ? 'GST (included in rates)' : `GST @ ${s.gst_rate}%`}</td><td class="n">${s.prices_include_gst ? '—' : inr(q.gst_amount)}</td></tr>
      <tr class="tot"><td colspan="3" class="n">Total</td><td class="n">${inr(q.total)}</td></tr></tbody></table>
      ${q.notes ? `<p>${h(q.notes).replace(/\n/g, '<br>')}</p>` : ''}
      ${s.upi_id ? `<p>UPI: ${h(s.upi_id)}</p>` : ''}${s.bank_details ? `<p>${h(s.bank_details).replace(/\n/g, '<br>')}</p>` : ''}
      ${s.cancellation_policy && s.cancellation_policy.en ? `<p class="muted"><strong>Cancellation &amp; refunds:</strong> ${h(s.cancellation_policy.en)}</p>` : ''}
      <p class="muted">This quotation is not a booking. The date is held only after the advance is received.</p></body></html>`);
    w.document.close();
    const pb = w.document.getElementById('print-btn');
    if (pb) pb.addEventListener('click', () => w.print());
  }

  /* ======================================================================
     Payments
     ====================================================================== */
  routes.payments = async () => {
    const rows = await api.select('payments', { order: 'created_at.desc', limit: '200', select: '*,bookings(event_date,occasion,customers(name))' });
    content.innerHTML = `
      <div class="page-head"><div><h1>Payments</h1><p class="muted">Online payments (Razorpay) appear here automatically once enabled. Record cash, UPI or bank transfers by hand.</p></div>
        <button class="btn btn--primary" id="new-payment">Record payment</button></div>
      <div class="table-wrap"><table><thead><tr><th>Date</th><th>For</th><th>Method</th><th>Status</th><th class="num">Amount</th></tr></thead><tbody>
      ${rows.length ? rows.map((p) => `<tr><td>${fmtDate(p.created_at)}</td><td>${p.bookings ? `${h(p.bookings.customers ? p.bookings.customers.name : '')} · ${fmtDate(p.bookings.event_date)}` : p.corporate_invoice_id ? 'Office-meal invoice' : '—'}${p.reference ? `<br><span class="muted small">${h(p.reference)}</span>` : ''}</td>
        <td>${h(p.method)}${p.test_mode && p.method === 'razorpay' ? ' (test)' : ''}</td><td>${status(p.status)}</td><td class="num">${inr(p.amount)}</td></tr>`).join('') : '<tr><td colspan="5" class="empty">No payments yet.</td></tr>'}
      </tbody></table></div>`;
    $('#new-payment').addEventListener('click', () => recordPayment({}));
  };

  async function recordPayment(prefill) {
    const [bookings, invoices] = await Promise.all([
      api.select('bookings', { select: 'id,event_date,total,customers(name)', status: 'neq.cancelled', order: 'event_date.desc', limit: '100' }),
      api.select('corporate_invoices', { select: 'id,month,amount,corporate_accounts(company)', status: 'neq.paid', order: 'month.desc', limit: '50' }),
    ]);
    const forOpts = Object.fromEntries([['', 'Choose…'],
      ...bookings.map((b) => [`b:${b.id}`, `${fmtDate(b.event_date)} · ${b.customers ? b.customers.name : 'Booking'} (${inr(b.total)})`]),
      ...invoices.map((i) => [`c:${i.id}`, `Office meals · ${i.corporate_accounts ? i.corporate_accounts.company : ''} · ${String(i.month).slice(0, 7)} (${inr(i.amount)})`])]);
    openModal({
      title: 'Record payment',
      body: `${field('target', 'Payment for', prefill.booking_id ? `b:${prefill.booking_id}` : '', { type: 'select', options: forOpts })}
        <div class="grid2">${field('amount', 'Amount (₹)', '', { type: 'number', attrs: 'min="1" step="1" required' })}
        ${field('method', 'Method', 'upi', { type: 'select', options: { upi: 'UPI', cash: 'Cash', bank: 'Bank transfer', other: 'Other' } })}</div>
        ${field('reference', 'Reference (UTR / receipt no.)', '', {})}`,
      actions: [{ label: 'Save payment', cls: 'btn--primary', onClick: async (v) => {
        if (!v.target || !(Number(v.amount) > 0)) { toast('Choose what the payment is for and enter the amount.', true); return true; }
        const [kind, id] = v.target.split(':');
        await guard(() => api.insert('payments', { booking_id: kind === 'b' ? id : null, corporate_invoice_id: kind === 'c' ? id : null,
          amount: Math.round(Number(v.amount)), method: v.method, status: 'paid', test_mode: false, reference: v.reference || null }), 'Payment recorded');
        if (kind === 'c') await api.update('corporate_invoices', { id: `eq.${id}` }, { status: 'paid' });
        if (location.hash === '#payments') route();
      } }],
    });
  }

  /* ======================================================================
     Office meals (corporate)
     ====================================================================== */
  routes.corporate = async () => {
    const accounts = await api.select('corporate_accounts', { order: 'company.asc' });
    content.innerHTML = `
      <div class="page-head"><div><h1>Office meals</h1><p class="muted">Each office gets a private link to enter daily headcounts before the cut-off.</p></div>
        <button class="btn btn--primary" id="new-acc">Add office</button></div>
      <div class="list">${accounts.length ? accounts.map((a) => `
        <div class="row"><span><span class="row-title">${h(a.company)}</span> ${a.active ? '' : status('inactive')}<br>
          <span class="row-meta">${h(a.contact_name || '')} ${a.phone ? `· ${h(phonePretty(a.phone))}` : ''} · ${inr(a.rate_per_meal)}/meal · ${h(a.meals.join(', '))} · cut-off ${h(String(a.cutoff_time).slice(0, 5))}</span></span>
          <span class="row-actions"><button class="btn btn--quiet" data-orders="${a.id}">Orders &amp; bills</button><button class="btn btn--quiet" data-edit="${a.id}">Edit</button></span></div>`).join('')
        : '<p class="empty">No office accounts yet.</p>'}</div>`;
    $('#new-acc').addEventListener('click', () => editAccount({}));
    content.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => editAccount(accounts.find((a) => a.id === b.dataset.edit))));
    content.querySelectorAll('[data-orders]').forEach((b) => b.addEventListener('click', () => accountOrders(accounts.find((a) => a.id === b.dataset.orders))));
  };

  function editAccount(a) {
    const portal = a.portal_token ? `${SITE_BASE}office.html#${a.portal_token}` : '';
    openModal({
      title: a.id ? a.company : 'Add office',
      body: `<div class="grid2">
        ${field('company', 'Company', a.company || '', { attrs: 'required' })}
        ${field('contact_name', 'Contact person', a.contact_name || '')}
        ${field('phone', 'Phone', a.phone || '', { type: 'tel' })}
        ${field('email', 'Email', a.email || '', { type: 'email' })}
        ${field('gstin', 'GSTIN', a.gstin || '')}
        ${field('rate_per_meal', 'Rate per meal (₹)', a.rate_per_meal ?? '', { type: 'number', attrs: 'min="0" step="1"' })}
        ${field('cutoff_time', 'Daily cut-off time', a.cutoff_time ? String(a.cutoff_time).slice(0, 5) : '10:00', { type: 'time' })}
        </div>${field('address', 'Delivery address', a.address || '', { type: 'textarea' })}
        <fieldset><legend>Meals</legend>${['breakfast', 'lunch', 'dinner'].map((m) => `<label class="check"><input type="checkbox" name="meals" data-multi="1" value="${m}"${(a.meals || ['lunch']).includes(m) ? ' checked' : ''} /> ${m[0].toUpperCase() + m.slice(1)}</label>`).join('')}</fieldset>
        ${field('active', 'Active', a.active !== false, { type: 'checkbox' })}
        ${portal ? `<p class="small">Office link: <button type="button" class="link-btn" id="copy-office">Copy private link</button> · <button type="button" class="link-btn" id="rotate-office">Issue a new link</button></p>` : ''}`,
      actions: [{ label: 'Save', cls: 'btn--primary', onClick: async (v) => {
        if (!v.company.trim()) { toast('Enter the company name.', true); return true; }
        const row = { company: v.company.trim(), contact_name: v.contact_name || null, phone: v.phone || null, email: v.email || null, gstin: v.gstin || null,
          rate_per_meal: Number(v.rate_per_meal) || 0, cutoff_time: v.cutoff_time || '10:00', address: v.address || null, meals: v.meals && v.meals.length ? v.meals : ['lunch'], active: v.active };
        if (a.id) await guard(() => api.update('corporate_accounts', { id: `eq.${a.id}` }, row), 'Saved');
        else await guard(() => api.insert('corporate_accounts', row), 'Office added');
        route();
      } }],
    });
    const c = $('#copy-office');
    if (c) c.addEventListener('click', () => copy(portal));
    const ro = $('#rotate-office');
    if (ro)
      ro.addEventListener('click', async () => {
        if (!confirm('Issue a new private link? The old link stops working immediately.')) return;
        const token = await guard(() => api.rpc('rotate_portal_token', { p_kind: 'corporate', p_id: a.id }), 'New link issued');
        copy(`${SITE_BASE}office.html#${token}`);
      });
  }

  async function accountOrders(a, month) {
    month = month || today().slice(0, 7);
    const start = `${month}-01`;
    const d0 = new Date(`${start}T00:00:00`);
    const days = new Date(d0.getFullYear(), d0.getMonth() + 1, 0).getDate();
    const [orders, invoices] = await Promise.all([
      api.select('corporate_orders', { account_id: `eq.${a.id}`, order_date: `gte.${start}`, and: `(order_date.lte.${month}-${String(days).padStart(2, '0')})` }),
      api.select('corporate_invoices', { account_id: `eq.${a.id}`, order: 'month.desc' }),
    ]);
    const val = (d, m) => { const o = orders.find((x) => x.order_date === d && x.meal === m); return o ? o.headcount : ''; };
    let rows = '';
    for (let i = 1; i <= days; i++) {
      const d = `${month}-${String(i).padStart(2, '0')}`;
      rows += `<tr><td>${new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' })}</td>${a.meals.map((m) => `<td><input type="number" min="0" step="1" data-d="${d}" data-m="${m}" value="${val(d, m)}" aria-label="${m} on ${fmtDate(d)}" style="width:90px"></td>`).join('')}</tr>`;
    }
    const totalMeals = orders.reduce((s, o) => s + o.headcount, 0);
    openModal({
      title: `${a.company} — ${d0.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}`,
      body: `<div class="toolbar"><label for="om" class="small" style="margin:0">Month</label><input type="month" id="om" value="${month}" style="width:auto"></div>
        <p>Meals this month: <strong>${totalMeals}</strong> × ${inr(a.rate_per_meal)} = <strong>${inr(totalMeals * a.rate_per_meal)}</strong></p>
        <div class="table-wrap"><table><thead><tr><th>Day</th>${a.meals.map((m) => `<th>${h(m)}</th>`).join('')}</tr></thead><tbody id="om-body">${rows}</tbody></table></div>
        <h3 style="margin-top:16px">Monthly bills</h3>
        <div class="list">${invoices.length ? invoices.map((i) => `<div class="row"><span>${String(i.month).slice(0, 7)} · ${i.meals} meals ${status(i.status)}</span><span class="row-actions num">${inr(i.amount)}
          ${i.status === 'draft' ? `<button type="button" class="link-btn" data-send="${i.id}">Mark sent</button>` : ''}${i.status !== 'paid' ? `<button type="button" class="link-btn" data-paid="${i.id}">Mark paid</button>` : ''}</span></div>`).join('') : '<p class="empty">No bills yet.</p>'}</div>`,
      actions: [
        { label: 'Create / refresh bill for this month', onClick: async () => { await guard(() => api.rpc('generate_corporate_invoice', { p_account: a.id, p_month: start }), 'Bill updated'); accountOrders(a, month); return true; } },
        { label: 'Save headcounts', cls: 'btn--primary', onClick: async () => {
            const changed = Array.from($('#om-body').querySelectorAll('input')).filter((i) => i.value !== '' && String(val(i.dataset.d, i.dataset.m)) !== i.value)
              .map((i) => ({ account_id: a.id, order_date: i.dataset.d, meal: i.dataset.m, headcount: Math.max(0, Math.round(Number(i.value))) }));
            if (changed.length) await guard(() => api.upsert('corporate_orders', changed, 'account_id,order_date,meal'), 'Headcounts saved');
            accountOrders(a, month);
            return true;
          } },
      ],
    });
    $('#om').addEventListener('change', (e) => accountOrders(a, e.target.value));
    $('#modal-body').querySelectorAll('[data-send]').forEach((b) => b.addEventListener('click', async () => { await guard(() => api.update('corporate_invoices', { id: `eq.${b.dataset.send}` }, { status: 'sent' }), 'Marked sent'); accountOrders(a, month); }));
    $('#modal-body').querySelectorAll('[data-paid]').forEach((b) => b.addEventListener('click', async () => { await guard(() => api.update('corporate_invoices', { id: `eq.${b.dataset.paid}` }, { status: 'paid' }), 'Marked paid'); accountOrders(a, month); }));
  }

  /* ======================================================================
     Menu & prices
     ====================================================================== */
  routes.menu = async () => {
    await loadShared();
    const all = await api.select('packages', { order: 'sort.asc' });
    const allAddons = await api.select('addons', { order: 'sort.asc' });
    content.innerHTML = `
      <div class="page-head"><div><h1>Menu &amp; prices</h1><p class="muted">Changes show on the website straight away.</p></div></div>
      <section class="panel"><div class="page-head"><h2>Packages</h2><button class="btn btn--quiet" id="add-pkg">Add package</button></div>
        <div class="list">${all.map((p) => `<button class="row" data-pkg="${h(p.key)}"><span><span class="row-title">${h(p.name.en)}</span> ${p.active ? '' : status('hidden')} ${p.suggested ? '<span class="status">suggested</span>' : ''}<br>
          <span class="row-meta">${h(p.tagline.en || '')} · ${(p.dishes.en || []).length} dishes</span></span><span class="num">${inr(p.rate)}/plate</span></button>`).join('')}</div></section>
      <section class="panel"><div class="page-head"><h2>Optional extras</h2><button class="btn btn--quiet" id="add-addon">Add extra</button></div>
        <div class="list">${allAddons.map((a) => `<button class="row" data-addon="${h(a.key)}"><span class="row-title">${h(a.label.en)} ${a.active ? '' : status('hidden')}</span><span class="num">+${inr(a.rate)}/plate</span></button>`).join('')}</div></section>`;
    $('#add-pkg').addEventListener('click', () => editPackage({}));
    $('#add-addon').addEventListener('click', () => editAddon({}));
    content.querySelectorAll('[data-pkg]').forEach((b) => b.addEventListener('click', () => editPackage(all.find((p) => p.key === b.dataset.pkg))));
    content.querySelectorAll('[data-addon]').forEach((b) => b.addEventListener('click', () => editAddon(allAddons.find((p) => p.key === b.dataset.addon))));
  };

  const keyFrom = (name) => (String(name || '').toLowerCase().replace(/[^a-z0-9]+(.)?/g, (m, c) => (c ? c.toUpperCase() : '')).replace(/^[^a-z]+/, '').slice(0, 24) || 'item') + Date.now().toString(36).slice(-3);

  function editPackage(p) {
    openModal({
      title: p.key ? `Package — ${p.name.en}` : 'Add package',
      body: `${langFields('name', 'Name', p.name)}${langFields('tagline', 'Short line', p.tagline)}
        ${langFields('dishes', 'Dishes, one per line', p.dishes, { type: 'textarea', list: true, attrs: 'rows="8"' })}
        <div class="grid3">${field('rate', 'Price per plate (₹)', p.rate ?? '', { type: 'number', attrs: 'min="1" step="1" required' })}
        ${field('sort', 'Order', p.sort ?? 0, { type: 'number', attrs: 'step="1"' })}</div>
        ${field('suggested', 'Highlight as "Suggested"', p.suggested, { type: 'checkbox' })}${field('active', 'Show on the website', p.active !== false, { type: 'checkbox' })}`,
      actions: [{ label: 'Save', cls: 'btn--primary', onClick: async (v) => {
        const name = collectLang(v, 'name');
        if (!name.en || !(Number(v.rate) > 0)) { toast('Enter at least the English name and a price.', true); return true; }
        const row = { name, tagline: collectLang(v, 'tagline'), dishes: collectLang(v, 'dishes', true), rate: Math.round(Number(v.rate)), sort: Number(v.sort) || 0, suggested: v.suggested, active: v.active };
        if (v.suggested) await api.update('packages', { suggested: 'eq.true' }, { suggested: false });
        if (p.key) await guard(() => api.update('packages', { key: `eq.${p.key}` }, row), 'Package saved');
        else await guard(() => api.insert('packages', Object.assign({ key: keyFrom(name.en) }, row)), 'Package added');
        route();
      } }],
    });
  }

  function editAddon(a) {
    openModal({
      title: a.key ? `Extra — ${a.label.en}` : 'Add extra',
      body: `${langFields('label', 'Name', a.label)}
        <div class="grid2">${field('rate', 'Price per plate (₹)', a.rate ?? '', { type: 'number', attrs: 'min="0" step="1"' })}${field('sort', 'Order', a.sort ?? 0, { type: 'number' })}</div>
        ${field('active', 'Show on the website', a.active !== false, { type: 'checkbox' })}`,
      actions: [{ label: 'Save', cls: 'btn--primary', onClick: async (v) => {
        const label = collectLang(v, 'label');
        if (!label.en) { toast('Enter at least the English name.', true); return true; }
        const row = { label, rate: Math.round(Number(v.rate) || 0), sort: Number(v.sort) || 0, active: v.active };
        if (a.key) await guard(() => api.update('addons', { key: `eq.${a.key}` }, row), 'Saved');
        else await guard(() => api.insert('addons', Object.assign({ key: keyFrom(label.en) }, row)), 'Extra added');
        route();
      } }],
    });
  }

  /* ======================================================================
     Gallery
     ====================================================================== */
  routes.gallery = async () => {
    const rows = await api.select('gallery', { order: 'sort.asc' });
    const toAbs = (u) => (/^https?:/.test(u) ? u : SITE_BASE + u);
    content.innerHTML = `
      <div class="page-head"><div><h1>Gallery</h1><p class="muted">Photos are resized in your browser before upload (max 1600px, WebP).</p></div>
        <label class="btn btn--primary" for="upload">Upload photos</label><input type="file" id="upload" accept="image/*" multiple hidden></div>
      ${rows.some((r) => r.is_sample && r.featured) ? '<div class="toolbar"><button class="btn btn--quiet" id="hide-samples">Hide all sample photos</button></div>' : ''}
      <p class="muted small" id="upload-status"></p>
      <div class="thumbs">${rows.map((g) => `<button type="button" class="thumb" data-id="${g.id}" style="padding:0;text-align:left;cursor:pointer;font:inherit">
        <img src="${h(toAbs(g.image_url))}" alt="${h(g.alt.en || '')}" loading="lazy"><div>${h(g.caption.en || 'No caption')}<br>
        ${g.featured ? '<span class="status status--confirmed">shown</span>' : '<span class="status">hidden</span>'} ${g.is_sample ? '<span class="status">sample</span>' : ''}</div></button>`).join('')}</div>`;
    $('#upload').addEventListener('change', (e) => uploadPhotos(Array.from(e.target.files), rows.length));
    const hs = $('#hide-samples');
    if (hs) hs.addEventListener('click', async () => { await guard(() => api.update('gallery', { is_sample: 'eq.true' }, { featured: false }), 'Sample photos hidden'); route(); });
    content.querySelectorAll('.thumb').forEach((b) => b.addEventListener('click', () => editPhoto(rows.find((r) => r.id === b.dataset.id))));
  };

  function resizeToWebp(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((blob) => (blob ? resolve({ blob, width: c.width, height: c.height }) : reject(new Error('Could not process this image'))), 'image/webp', 0.82);
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => reject(new Error('This file is not a supported image'));
      img.src = URL.createObjectURL(file);
    });
  }

  async function uploadPhotos(files, startSort) {
    const st = $('#upload-status');
    let done = 0;
    for (const file of files) {
      st.textContent = `Uploading ${done + 1} of ${files.length}…`;
      try {
        const { blob, width, height } = await resizeToWebp(file);
        const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
        const url = await api.uploadImage(new File([blob], path, { type: 'image/webp' }), path);
        const base = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
        await api.insert('gallery', { image_url: url, width, height, caption: { en: base }, alt: { en: base }, featured: true, is_sample: false, sort: startSort + done });
        done += 1;
      } catch (err) {
        toast(`${file.name}: ${friendly(err)}`, true);
      }
    }
    st.textContent = '';
    toast(`${done} photo(s) uploaded. Add captions so visitors and Google know what they show.`);
    route();
  }

  function editPhoto(g) {
    openModal({
      title: 'Photo details',
      body: `${langFields('caption', 'Caption', g.caption)}${langFields('alt', 'Description for screen readers and Google', g.alt)}
        ${field('sort', 'Order (lower comes first)', g.sort, { type: 'number' })}${field('featured', 'Show on the website', g.featured, { type: 'checkbox' })}`,
      actions: [
        { label: 'Delete', cls: 'btn--danger', onClick: async () => { if (!confirm('Delete this photo?')) return true; await guard(() => api.remove('gallery', { id: `eq.${g.id}` }), 'Photo deleted'); route(); } },
        { label: 'Save', cls: 'btn--primary', onClick: async (v) => {
          await guard(() => api.update('gallery', { id: `eq.${g.id}` }, { caption: collectLang(v, 'caption'), alt: collectLang(v, 'alt'), sort: Number(v.sort) || 0, featured: v.featured }), 'Saved');
          route();
        } },
      ],
    });
  }

  /* ======================================================================
     Offers
     ====================================================================== */
  routes.offers = async () => {
    const rows = await api.select('offers', { order: 'created_at.desc' });
    content.innerHTML = `
      <div class="page-head"><div><h1>Offers</h1><p class="muted">The newest active offer shows as a banner at the top of the website.</p></div>
        <button class="btn btn--primary" id="new-offer">New offer</button></div>
      <div class="list">${rows.length ? rows.map((o) => `<button class="row" data-id="${o.id}"><span><span class="row-title">${h(o.text.en || '')}</span><br>
        <span class="row-meta">${o.starts_on ? fmtDate(o.starts_on) : 'Now'} → ${o.ends_on ? fmtDate(o.ends_on) : 'no end date'}</span></span>${o.active ? status('active') : status('off')}</button>`).join('') : '<p class="empty">No offers yet.</p>'}</div>`;
    $('#new-offer').addEventListener('click', () => editOffer({}));
    content.querySelectorAll('button.row').forEach((b) => b.addEventListener('click', () => editOffer(rows.find((r) => r.id === b.dataset.id))));
  };

  function editOffer(o) {
    openModal({
      title: o.id ? 'Edit offer' : 'New offer',
      body: `${langFields('text', 'Banner text', o.text)}${field('link', 'Link (optional, e.g. #budget-estimator)', o.link || '')}
        <div class="grid2">${field('starts_on', 'Starts on', o.starts_on || '', { type: 'date' })}${field('ends_on', 'Ends on', o.ends_on || '', { type: 'date' })}</div>
        ${field('active', 'Active', o.active !== false, { type: 'checkbox' })}`,
      actions: [
        ...(o.id ? [{ label: 'Delete', cls: 'btn--danger', onClick: async () => { await guard(() => api.remove('offers', { id: `eq.${o.id}` }), 'Offer deleted'); route(); } }] : []),
        { label: 'Save', cls: 'btn--primary', onClick: async (v) => {
          const text = collectLang(v, 'text');
          if (!text.en) { toast('Enter at least the English text.', true); return true; }
          if (v.link && !/^(#[\w-]*|\/(?!\/)\S*|https:\/\/\S+)$/.test(v.link)) { toast('The link must start with #, / or https://', true); return true; }
          const row = { text, link: v.link || null, starts_on: v.starts_on || null, ends_on: v.ends_on || null, active: v.active };
          if (o.id) await guard(() => api.update('offers', { id: `eq.${o.id}` }, row), 'Saved');
          else await guard(() => api.insert('offers', row), 'Offer added');
          route();
        } },
      ],
    });
  }

  /* ======================================================================
     Reviews
     ====================================================================== */
  routes.reviews = async () => {
    const rows = await api.select('reviews', { order: 'created_at.desc' });
    content.innerHTML = `
      <div class="page-head"><div><h1>Reviews</h1><p class="muted">Customers can leave a review from their portal after a confirmed event. Approve before it appears on the website. Sample reviews never appear once the site is live.</p></div>
        <button class="btn btn--primary" id="new-review">Add a review</button></div>
      <div class="list">${rows.length ? rows.map((r) => `<div class="row"><span><span class="row-title">${h(r.name)}</span> ${r.approved ? status('approved') : status('waiting')} ${r.is_sample ? '<span class="status">sample</span>' : ''}<br>
        <span class="row-meta">${h(r.event_type || '')} · ${r.rating ? '★'.repeat(r.rating) : ''}</span><br>${h(r.text)}</span>
        <span class="row-actions"><button class="btn btn--quiet" data-toggle="${r.id}">${r.approved ? 'Hide' : 'Approve'}</button><button class="btn btn--danger" data-del="${r.id}">Delete</button></span></div>`).join('') : '<p class="empty">No reviews yet.</p>'}</div>`;
    $('#new-review').addEventListener('click', () => openModal({
      title: 'Add a review',
      body: `${field('name', 'Customer name', '')}${field('event_type', 'Event (e.g. Wedding · Kharghar)', '')}${field('text', 'Review', '', { type: 'textarea' })}
        ${field('rating', 'Rating', '5', { type: 'select', options: { 5: '5', 4: '4', 3: '3', 2: '2', 1: '1' } })}
        ${field('permission', 'The customer has given permission to publish this review', false, { type: 'checkbox' })}`,
      actions: [{ label: 'Save', cls: 'btn--primary', onClick: async (v) => {
        if (!v.permission) { toast('Publish only reviews the customer has agreed to share.', true); return true; }
        await guard(() => api.insert('reviews', { name: v.name.trim(), event_type: v.event_type || null, text: v.text.trim(), rating: Number(v.rating), approved: true, is_sample: false }), 'Review added');
        route();
      } }],
    }));
    content.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', async () => {
      const r = rows.find((x) => x.id === b.dataset.toggle);
      await guard(() => api.update('reviews', { id: `eq.${r.id}` }, { approved: !r.approved }), r.approved ? 'Hidden' : 'Approved');
      route();
    }));
    content.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
      if (!confirm('Delete this review?')) return;
      await guard(() => api.remove('reviews', { id: `eq.${b.dataset.del}` }), 'Deleted');
      route();
    }));
  };

  /* ======================================================================
     Privacy & data (DPDP): data requests, erasure schedule, activity log
     ====================================================================== */
  routes.privacy = async () => {
    const [due, log] = await Promise.all([
      api.rpc('privacy_due', { p_days_ahead: 14 }),
      api.select('audit_log', { order: 'at.desc', limit: '100' }),
    ]);
    content.innerHTML = `
      <div class="page-head"><div><h1>Privacy &amp; data</h1>
        <p class="muted">Handle a customer's request to see, correct or erase their data, and see what the system erases automatically.</p></div></div>
      <section class="panel">
        <h2>Customer data request</h2>
        <form id="pr-form" class="toolbar" novalidate style="margin-top:8px">
          <label for="pr-phone" class="small" style="margin:0">Customer mobile</label>
          <input id="pr-phone" type="tel" inputmode="numeric" placeholder="98XXXXXXXX" />
          <button class="btn btn--primary" type="submit">Find</button>
        </form>
        <div id="pr-result"></div>
      </section>
      <section class="panel">
        <h2>Due for automatic erasure (next 14 days)</h2>
        <p class="muted small">Leads with no booking are erased ${h(settings.enquiry_retention_days || 365)} days after their last activity (Settings → Data retention). Customers with bookings are never erased automatically; their records are kept for tax.</p>
        <div class="list">${due && due.length ? due.map((d) => `<div class="row"><span><span class="row-title">${h(d.name)}</span><br /><span class="row-meta">${h(phonePretty(d.phone))} · last activity ${fmtDate(d.last_activity)}</span></span><span class="row-meta">erased on ${fmtDate(d.erase_on)}</span></div>`).join('') : '<p class="empty">Nothing due.</p>'}</div>
      </section>
      <section class="panel">
        <h2>Activity log</h2>
        <p class="muted small">Who changed what, kept for at least one year. Entries cannot be edited or deleted from the panel. Personal values are not stored here, only which fields changed.</p>
        <div class="table-wrap"><table><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Record</th><th>Details</th></tr></thead><tbody>
        ${log.length ? log.map((l) => `<tr><td>${fmtDateTime(l.at)}</td><td>${h(l.actor_email || (l.detail && l.detail.via) || 'system')}</td><td>${h(l.action)}</td><td>${h(l.table_name || '')}</td><td class="small">${h(l.detail ? (l.detail.fields ? `changed: ${l.detail.fields.join(', ')}` : l.detail.via === 'website' ? 'from the website enquiry form' : Object.entries(l.detail).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join(' · ')) : '')}</td></tr>`).join('') : '<tr><td colspan="5" class="empty">No activity yet.</td></tr>'}
        </tbody></table></div>
      </section>`;
    $('#pr-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const data = await guard(() => api.rpc('privacy_find', { p_phone: $('#pr-phone').value }));
      renderPrivacyResult(data);
    });
  };

  function renderPrivacyResult(d) {
    const box = $('#pr-result');
    const count = (k) => (d[k] || []).length;
    if (!d.found && !count('enquiries')) {
      box.innerHTML = `<p class="empty">No records for ${h(phonePretty(d.phone))}.</p>`;
      return;
    }
    const c = d.customer || {};
    box.innerHTML = `
      <div class="cards" style="margin-top:12px">
        <div class="stat"><strong>${count('enquiries')}</strong><span>Enquiries</span></div>
        <div class="stat"><strong>${count('bookings')}</strong><span>Bookings</span></div>
        <div class="stat"><strong>${count('quotations')}</strong><span>Quotations</span></div>
        <div class="stat"><strong>${count('payments')}</strong><span>Payments</span></div>
        <div class="stat"><strong>${count('reviews')}</strong><span>Reviews</span></div>
      </div>
      ${d.found ? `<form id="pr-edit" novalidate><div class="grid2">
          <div class="fld"><label for="pr-name">Name</label><input id="pr-name" value="${h(c.name)}" /></div>
          <div class="fld"><label for="pr-ph">Mobile</label><input id="pr-ph" value="${h(c.phone)}" /></div>
          <div class="fld"><label for="pr-email">Email</label><input id="pr-email" type="email" value="${h(c.email || '')}" /></div>
          <div class="fld"><label for="pr-nominee">Nominee (name and contact, if the customer named one)</label><input id="pr-nominee" value="${h(c.nominee || '')}" maxlength="300" /></div>
        </div>
        ${c.erasure_requested_at ? `<p class="small"><strong>Erasure requested ${fmtDate(c.erasure_requested_at)}.</strong> Remaining records are kept only for tax law and are erased automatically when that period ends.</p>` : ''}
        <div class="toolbar" style="margin-top:12px">
          <button type="submit" class="btn btn--quiet">Save corrections</button>
          <button type="button" class="btn btn--quiet" id="pr-download">Download copy (JSON)</button>
          <button type="button" class="btn btn--quiet" id="pr-print">Printable summary</button>
          <button type="button" class="btn btn--danger" id="pr-erase">Erase this customer's data</button>
        </div></form>` : '<p class="muted small">Only enquiries exist for this number (no customer record).</p>'}`;
    if (!d.found) return;
    $('#pr-edit').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      await guard(() => api.rpc('privacy_update', { p_customer: c.id, p_name: $('#pr-name').value, p_phone: $('#pr-ph').value, p_email: $('#pr-email').value, p_nominee: $('#pr-nominee').value }), 'Corrections saved');
    });
    $('#pr-download').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `satvik-data-${c.phone}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
    $('#pr-print').addEventListener('click', () => printPrivacySummary(d));
    $('#pr-erase').addEventListener('click', async () => {
      const hasTax = (d.payments || []).length || (d.bookings || []).some((b) => ['confirmed', 'completed'].includes(b.status));
      const msg = hasTax
        ? 'This customer has confirmed bookings or payments. Enquiries, reviews, draft quotations, email, nominee and venue/menu notes will be erased now. Name, phone, bookings and payments are kept only for tax law and erased automatically later.\n\nType ERASE to continue.'
        : 'All of this customer\'s data will be permanently erased. This cannot be undone.\n\nType ERASE to continue.';
      if ((prompt(msg) || '').trim() !== 'ERASE') return;
      const r = await guard(() => api.rpc('privacy_erase', { p_customer: c.id, p_reason: 'request' }));
      toast(r.keptForTax ? 'Erased. Tax records kept with minimum details.' : 'All data erased.');
      $('#pr-result').innerHTML = '';
    });
  }

  function printPrivacySummary(d) {
    const c = d.customer || {};
    const w = window.open('', '_blank');
    if (!w) { toast('Allow pop-ups to print.', true); return; }
    const sec = (title, rows, cols) => `<h2>${h(title)} (${rows.length})</h2>${rows.length ? `<table><tr>${cols.map((x) => `<th>${h(x[0])}</th>`).join('')}</tr>${rows.map((r) => `<tr>${cols.map((x) => `<td>${h(x[1](r))}</td>`).join('')}</tr>`).join('')}</table>` : '<p>None.</p>'}`;
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Data summary</title>
      <style>body{font:14px/1.5 system-ui,sans-serif;margin:32px;color:#30221d;max-width:800px}h1{color:#a32f20}table{width:100%;border-collapse:collapse;margin:8px 0 16px}td,th{border-bottom:1px solid #e3cfa6;padding:6px;text-align:left;vertical-align:top}@media print{button{display:none}}</style></head><body>
      <button id="print-btn" style="float:right">Print</button>
      <h1>Personal data held by ${h(settings.business_name)}</h1>
      <p>Prepared ${fmtDate(new Date().toISOString())} for ${h(c.name)} (${h(phonePretty(c.phone))}).${c.email ? ` Email: ${h(c.email)}.` : ''}${c.nominee ? ` Nominee: ${h(c.nominee)}.` : ''}</p>
      <p>Purpose: replying to enquiries, quotations, bookings, invoices and the accounts and tax records the law requires.</p>
      ${sec('Enquiries', d.enquiries || [], [['Received', (r) => fmtDate(r.created_at)], ['Occasion', (r) => r.occasion || ''], ['Event date', (r) => fmtDate(r.event_date)], ['Guests', (r) => r.guests || ''], ['Notes', (r) => r.notes || '']])}
      ${sec('Bookings', d.bookings || [], [['Event date', (r) => fmtDate(r.event_date)], ['Status', (r) => r.status], ['Venue', (r) => r.venue || ''], ['Total', (r) => inr(r.total)]])}
      ${sec('Quotations', d.quotations || [], [['Number', (r) => r.number], ['Date', (r) => fmtDate(r.created_at)], ['Total', (r) => inr(r.total)], ['Status', (r) => r.status]])}
      ${sec('Payments', d.payments || [], [['Date', (r) => fmtDate(r.created_at)], ['Amount', (r) => inr(r.amount)], ['Method', (r) => r.method]])}
      ${sec('Reviews', d.reviews || [], [['Date', (r) => fmtDate(r.created_at)], ['Rating', (r) => r.rating], ['Text', (r) => r.text]])}
      <p>Data is stored with our database provider in Mumbai, India. To correct or erase it, contact us using the details on our privacy policy.</p>
      </body></html>`);
    w.document.close();
    const pb = w.document.getElementById('print-btn');
    if (pb) pb.addEventListener('click', () => w.print());
  }

  /* ======================================================================
     Settings
     ====================================================================== */
  routes.settings = async () => {
    await loadShared();
    const s = settings;
    content.innerHTML = `
      <div class="page-head"><div><h1>Settings</h1><p class="muted">Business details appear on the website only after the site goes live.</p></div></div>
      <form id="settings-form" novalidate>
        <fieldset><legend>Business details</legend><div class="grid2">
          ${field('business_name', 'Business name', s.business_name)}
          ${field('phone_display', 'Phone (as shown, e.g. +91 98200 12345)', s.phone_display || '')}
          ${field('phone_raw', 'Phone for calls (e.g. +919820012345)', s.phone_raw || '')}
          ${field('whatsapp_number', 'WhatsApp number (91 + 10 digits)', s.whatsapp_number || '', { attrs: 'inputmode="numeric"' })}
          ${field('email', 'Email', s.email || '', { type: 'email' })}
          ${field('fssai', 'FSSAI licence number', s.fssai || '', { attrs: 'inputmode="numeric"' })}
          ${field('gstin', 'GSTIN', s.gstin || '')}
          ${field('street_address', 'Street address', s.street_address || '')}
          ${field('city', 'City', s.city || '')}
          ${field('postal_code', 'PIN code', s.postal_code || '', { attrs: 'inputmode="numeric"' })}
          ${field('instagram_url', 'Instagram link', s.instagram_url || '', { type: 'url' })}
          ${field('facebook_url', 'Facebook link', s.facebook_url || '', { type: 'url' })}
          ${field('maps_link', 'Google Maps link', s.maps_link || '', { type: 'url' })}
        </div></fieldset>
        <fieldset><legend>Booking rules</legend><div class="grid2">
          ${field('events_per_day', 'Events per day (capacity)', s.events_per_day, { type: 'number', attrs: 'min="0"' })}
          ${field('min_lead_days', 'Minimum days of notice', s.min_lead_days, { type: 'number', attrs: 'min="0"' })}
          ${field('advance_percent', 'Advance to hold a date (%)', s.advance_percent, { type: 'number', attrs: 'min="0" max="100"' })}
          ${field('min_guests', 'Minimum guests', s.min_guests, { type: 'number', attrs: 'min="1"' })}
          ${field('gst_rate', 'GST rate on catering (%)', s.gst_rate, { type: 'number', attrs: 'min="0" step="0.01"' })}
        </div></fieldset>
        <fieldset><legend>Data retention (DPDP)</legend><div class="grid2">
          ${field('enquiry_retention_days', 'Erase leads with no booking after (days, minimum 365)', s.enquiry_retention_days, { type: 'number', attrs: 'min="365" max="1825"' })}
          ${field('tax_retention_years', 'Keep booking and payment records for (years after the event)', s.tax_retention_years, { type: 'number', attrs: 'min="6" max="12"' })}
        </div>${field('prices_include_gst', 'Menu prices already include GST', s.prices_include_gst, { type: 'checkbox' })}</fieldset>
        <fieldset><legend>Policies &amp; quotations</legend>
          ${langFields('cancellation_policy', 'Cancellation & refund policy', s.cancellation_policy, { type: 'textarea' })}
          ${langFields('quote_terms', 'Standard notes on quotations', s.quote_terms, { type: 'textarea' })}
          <div class="grid2">${field('upi_id', 'UPI ID', s.upi_id || '')}${field('quote_prefix', 'Quotation number prefix', s.quote_prefix)}</div>
          ${field('bank_details', 'Bank details for quotations', s.bank_details || '', { type: 'textarea' })}
        </fieldset>
        <fieldset><legend>Confirmed content</legend>
          ${field('faq_verified', 'The FAQ answers describe our actual policies', s.faq_verified, { type: 'checkbox' })}
          ${field('reviews_verified', 'All approved reviews are genuine and published with permission', s.reviews_verified, { type: 'checkbox' })}
        </fieldset>
        <p class="form-error" id="settings-error" role="alert"></p>
        <button type="submit" class="btn btn--primary">Save settings</button>
      </form>
      <section class="panel" style="margin-top:24px"><h2>Change your password</h2>
        <form id="pw-form" novalidate><label for="pw1">New password (at least 10 characters)</label><input type="password" id="pw1" autocomplete="new-password">
        <label for="pw2">Repeat new password</label><input type="password" id="pw2" autocomplete="new-password">
        <p class="form-error" id="pw-error" role="alert"></p><button class="btn btn--quiet" type="submit">Change password</button></form></section>`;
    initLangTabs(content);
    $('#settings-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const v = {};
      e.target.querySelectorAll('[name]').forEach((el) => (v[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim()));
      const err = $('#settings-error');
      err.textContent = '';
      const wa = v.whatsapp_number.replace(/\D/g, '');
      if (wa && !/^91[6-9]\d{9}$/.test(wa)) { err.textContent = 'WhatsApp number must be 91 followed by a 10-digit mobile number.'; return; }
      if (v.postal_code && !/^\d{6}$/.test(v.postal_code)) { err.textContent = 'PIN code must be 6 digits.'; return; }
      if (v.fssai && !/^\d{14}$/.test(v.fssai)) { err.textContent = 'FSSAI licence number must be 14 digits.'; return; }
      const nums = ['events_per_day', 'min_lead_days', 'advance_percent', 'min_guests', 'gst_rate', 'enquiry_retention_days', 'tax_retention_years'];
      if (Number(v.enquiry_retention_days) < 365) { err.textContent = 'The DPDP Rules require keeping data for at least one year (365 days).'; return; }
      const row = {};
      Object.keys(v).forEach((k) => {
        if (k.includes('.')) return;
        row[k] = nums.includes(k) ? Number(v[k]) : typeof v[k] === 'boolean' ? v[k] : v[k] || null;
      });
      row.whatsapp_number = wa || null;
      row.business_name = v.business_name || 'Satvik Foods and Catering Services';
      row.quote_prefix = v.quote_prefix || 'SFC-Q';
      row.cancellation_policy = collectLang(v, 'cancellation_policy');
      row.quote_terms = collectLang(v, 'quote_terms');
      await guard(() => api.update('site_settings', { id: 'eq.1' }, row), 'Settings saved');
      await loadShared();
    });
    $('#pw-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const a = $('#pw1').value;
      const b = $('#pw2').value;
      const err = $('#pw-error');
      err.textContent = '';
      if (a.length < 10) { err.textContent = 'Use at least 10 characters.'; return; }
      if (a !== b) { err.textContent = 'The two passwords do not match.'; return; }
      await guard(() => auth.changePassword(a), 'Password changed');
      $('#pw1').value = '';
      $('#pw2').value = '';
    });
  };

  /* ---------------- boot ---------------- */
  (async () => {
    const token = await auth.validToken();
    if (!token) return showLogin();
    try {
      const me = await api.select('admin_users', { select: 'role' });
      if (!me.length) return showLogin();
      startApp();
    } catch (_) {
      showLogin();
    }
  })();
})();
