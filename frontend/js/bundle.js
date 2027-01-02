"use strict";

function mpLogo(s = 32) {
    return `<img src="assets/store.webp" alt="Mobile Point" width="${s}" height="${s}" style="width:${s}px;height:${s}px;flex:none;border-radius:10px;object-fit:cover;display:block">`;
}

const IC = {
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    users: 'M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    wind: 'M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a3 3 0 1 1-3 3',
    wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z',
    zap: 'M13 2L3 14h8l-1 8 10-12h-8z',
    msg: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    star: 'M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z',
    cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
    chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    file: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5',
    team: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0',
    gear: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    plus: 'M12 5v14M5 12h14',
    menu: 'M3 6h18M3 12h18M3 18h18',
    panelLeft: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18M15 9l-3 3 3 3',
    panelLeftOpen: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18M13 9l3 3-3 3',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M10 21h4',
    moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    box: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
    cart: 'M3 4h2l2.5 11h11L21 7H6M9 20h.01M18 20h.01',
    pulse: 'M3 12h4l3 8 4-16 3 8h4',
    check: 'M20 6L9 17l-5-5',
    camera: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
    phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
    globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10zm-9 10h18',
    reply: 'M3 10h10a5 5 0 0 1 5 5v2M3 10l6-6M3 10l6 6',
    refresh: 'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15',
    trash: 'M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    copy: 'M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M16 4h2a2 2 0 0 1 2 2v4M21 14H11a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2z',
    whatsapp: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z',
    arrowLeft: 'M19 12H5M12 19l-7-7 7-7'
};

const ic = n => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n] || IC.home}"/></svg>`;


const $ = (s, e = document) => e.querySelector(s);
const $$e = (e, s) => [...(e || document).querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const D = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
const cdd = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const dow = d => { const x = new Date(d + 'T00:00:00Z'); return (x.getUTCDay() + 6) % 7; };
const fd = s => s ? new Date(s + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—';
const fdt = s => s ? new Date(s + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const inr = n => '₹' + Number(n || 0).toLocaleString('en-IN');
const ini = n => (n || '').split(' ').filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'MP';

const BK = {
    Completed: 'ok', Installed: 'ok', Active: 'ok', Delivered: 'ok',
    Sent: 'ac', Upcoming: 'ac', Booked: 'ac',
    'Due soon': 'wa', '1st Service Due': 'wa', '2nd Service Due': 'wa', Pending: 'wa', 'Pending Install': 'wa',
    Overdue: 'er', Failed: 'er', Inactive: 'er', Cancelled: 'er'
};
const mpArrUpRight = `<svg class="mp-ico-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
const mpPlusIco = `<svg class="mp-ico-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;

const MP_PAGES = {};
const MP_PAGE_SIZE = 10;

function mpPaginate(rows, key, size = MP_PAGE_SIZE) {
    const arr = Array.isArray(rows) ? rows : [];
    const total = arr.length;
    const totalPages = Math.max(1, Math.ceil(total / size));
    let page = MP_PAGES[key] || 1;
    if (page > totalPages) page = totalPages;
    if (page < 1) page = 1;
    MP_PAGES[key] = page;
    const start = (page - 1) * size;
    return {
        items: arr.slice(start, start + size),
        page,
        totalPages,
        total,
        start: total ? start + 1 : 0,
        end: Math.min(start + size, total),
        key
    };
}

function mpPager(meta) {
    if (!meta || meta.total <= 0 || meta.totalPages <= 1) return '';
    return `<div class="mp-pager">
        <span class="mp-pager-info">Showing ${meta.start}–${meta.end} of ${meta.total}</span>
        <div class="mp-pager-btns">
            <button type="button" class="mp-pg-btn" data-act="mp-page" data-pk="${esc(meta.key)}" data-pv="${meta.page - 1}"${meta.page <= 1 ? ' disabled' : ''}>Prev</button>
            <span class="mp-pg-cur">Page ${meta.page} of ${meta.totalPages}</span>
            <button type="button" class="mp-pg-btn" data-act="mp-page" data-pk="${esc(meta.key)}" data-pv="${meta.page + 1}"${meta.page >= meta.totalPages ? ' disabled' : ''}>Next</button>
        </div>
    </div>`;
}

const B = s => `<span class="b ${BK[s] || ''}">${esc(s)}</span>`;

function toast(m, t) {
    const host = $('#ts');
    if (!host) return;
    const msg = String(m ?? '');
    const lower = msg.toLowerCase();
    let kind = '';
    if (t === 'ok' || t === 'success') kind = 'ok';
    else if (t === 'er' || t === 'err' || t === 'error') kind = 'er';
    else if (t === 'wa' || t === 'warn' || t === 'warning') kind = 'wa';
    else if (t === 'info') kind = 'info';
    else if (/(failed|error|unable|please |required|invalid|missing|already exists|not found|denied|forbidden)/.test(lower)) kind = 'er';
    else if (/(paused|discarded|warning|pending|unsaved)/.test(lower)) kind = 'wa';
    else if (/(created|updated|saved|recorded|added|sent|delivered|exported|synced|verified|welcome|completed|success|activated|deleted|removed|copied|set as main)/.test(lower)) kind = 'ok';
    else kind = 'info';

    const icons = {
        ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
        er: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>',
        wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4M12 17h.01"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    };
    const titles = { ok: 'Success', er: 'Error', wa: 'Heads up', info: 'Notice' };
    const dur = (kind === 'er' || kind === 'wa') ? 4800 : 3600;

    while (host.children.length >= 4) host.firstElementChild.remove();

    const e = document.createElement('div');
    e.className = `t ${kind}`;
    e.setAttribute('role', kind === 'er' ? 'alert' : 'status');
    e.style.setProperty('--t-dur', dur + 'ms');
    e.innerHTML = `<span class="t-ico" aria-hidden="true">${icons[kind]}</span>` +
        `<div class="t-msg">${esc(msg)}</div>` +
        `<button type="button" class="t-close" aria-label="Dismiss"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>`;

    const dismiss = () => {
        if (e.classList.contains('out')) return;
        e.classList.add('out');
        setTimeout(() => e.remove(), 220);
    };
    const closeBtn = e.querySelector('.t-close');
    if (closeBtn) closeBtn.addEventListener('click', dismiss);

    let timer = setTimeout(dismiss, dur);
    e.addEventListener('mouseenter', () => { clearTimeout(timer); e.classList.add('paused'); });
    e.addEventListener('mouseleave', () => { e.classList.remove('paused'); timer = setTimeout(dismiss, 1600); });

    host.append(e);
}

function setSingleBtnLoading(btn, loading, label) {
    if (!btn) return;
    if (loading) {
        if (btn.dataset.mpOrigHtml === undefined) btn.dataset.mpOrigHtml = btn.innerHTML;
        btn.disabled = true;
        btn.classList.add('is-loading');
        btn.setAttribute('aria-busy', 'true');
        const lbl = label === undefined || label === null ? 'Saving...' : label;
        btn.innerHTML = lbl
            ? `<span class="mp-spin" aria-hidden="true"></span><span>${esc(lbl)}</span>`
            : `<span class="mp-spin" aria-hidden="true"></span>`;
    } else {
        if (btn.dataset.mpOrigHtml !== undefined) {
            btn.innerHTML = btn.dataset.mpOrigHtml;
            delete btn.dataset.mpOrigHtml;
        }
        btn.disabled = false;
        btn.classList.remove('is-loading');
        btn.removeAttribute('aria-busy');
    }
}

function setBtnLoading(btn, loading, label) {
    if (!btn) return;
    const actName = btn.dataset && btn.dataset.act;
    if (actName && ['settings-save', 'user-perm-save', 'user-form-save', 'cust-save', 'prod-save', 'sale-save'].includes(actName)) {
        document.querySelectorAll(`[data-act="${actName}"]`).forEach(el => setSingleBtnLoading(el, loading, label));
        return;
    }
    setSingleBtnLoading(btn, loading, label);
}

function skeletonRows(count = 6, cols = 5) {
    const widths = ['62%', '44%', '52%', '36%', '28%', '48%'];
    return Array.from({ length: count }, (_, r) => `
        <div class="sk-tr" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">
            ${Array.from({ length: cols }, (__, c) => `<div class="mp-skel sk-line" style="width:${widths[(r + c) % widths.length]}"></div>`).join('')}
        </div>`).join('');
}

function skeletonPage(route) {
    const p = String(route || 'overview').split('/')[0];
    const head = `<div class="ph"><div><div class="mp-skel sk-title"></div><div class="mp-skel sk-sub"></div></div><div class="mp-skel sk-btn"></div></div>`;

    if (p === 'overview') {
        return `<div class="pg sk-pg" aria-busy="true" aria-label="Loading dashboard">
            ${head}
            <div class="sk-kpis">
                ${Array.from({ length: 4 }, () => `<div class="panel sk-kpi"><div class="mp-skel sk-line" style="width:42%"></div><div class="mp-skel sk-val"></div><div class="mp-skel sk-line" style="width:58%"></div></div>`).join('')}
            </div>
            <div class="sk-grid2">
                <div class="panel pad"><div class="mp-skel sk-line" style="width:34%;margin-bottom:16px"></div><div class="mp-skel sk-chart"></div></div>
                <div class="panel pad"><div class="mp-skel sk-line" style="width:38%;margin-bottom:16px"></div><div class="mp-skel sk-chart"></div></div>
            </div>
            <div class="panel sk-table">
                <div class="mp-skel sk-line" style="width:28%;margin:16px 18px 8px"></div>
                ${skeletonRows(4, 4)}
            </div>
        </div>`;
    }

    if (p === 'calendar') {
        return `<div class="pg sk-pg" aria-busy="true" aria-label="Loading calendar">
            ${head}
            <div class="panel pad">
                <div class="sk-bar"><div class="mp-skel sk-pill"></div><div class="mp-skel sk-pill"></div><div class="mp-skel sk-pill"></div></div>
                <div class="sk-cal">
                    ${Array.from({ length: 28 }, () => `<div class="mp-skel sk-cell"></div>`).join('')}
                </div>
            </div>
        </div>`;
    }

    if (p === 'reports') {
        return `<div class="pg sk-pg" aria-busy="true" aria-label="Loading reports">
            ${head}
            <div class="sk-bar"><div class="mp-skel sk-pill"></div><div class="mp-skel sk-pill"></div></div>
            <div class="sk-grid2">
                ${Array.from({ length: 4 }, () => `<div class="panel pad"><div class="mp-skel sk-line" style="width:40%;margin-bottom:16px"></div><div class="mp-skel sk-chart"></div></div>`).join('')}
            </div>
        </div>`;
    }

    if (p === 'settings') {
        return `<div class="pg sk-pg" aria-busy="true" aria-label="Loading settings">
            ${head}
            <div class="panel pad sk-form">
                ${Array.from({ length: 5 }, () => `<div class="sk-field"><div class="mp-skel sk-line" style="width:22%"></div><div class="mp-skel sk-input"></div></div>`).join('')}
            </div>
        </div>`;
    }

    return `<div class="pg sk-pg" aria-busy="true" aria-label="Loading page">
        ${head}
        <div class="sk-bar"><div class="mp-skel sk-search"></div><div class="mp-skel sk-pill"></div><div class="mp-skel sk-pill"></div></div>
        <div class="panel sk-table">
            <div class="sk-thead" style="grid-template-columns:repeat(5,minmax(0,1fr))">
                ${Array.from({ length: 5 }, () => `<div class="mp-skel sk-line" style="width:50%"></div>`).join('')}
            </div>
            ${skeletonRows(6, 5)}
        </div>
    </div>`;
}

function modal(h) {
    $('#mdl').innerHTML = `<div class="ov" data-act="ovl"><div class="md" role="dialog" aria-modal="true">${h}</div></div>`;
    if (typeof nsfInitCustomSelects === 'function') nsfInitCustomSelects($('#mdl'));
    const f = $('#mdl input,#mdl select,#mdl textarea,#mdl .md button');
    f && f.focus();
}

function closeM() {
    const o = $('#mdl .ov');
    if (!o) return;
    o.classList.add('out');
    setTimeout(() => $('#mdl').innerHTML = '', 150);
}

const nmc = c => `<div class="nm"><span class="av">${esc(ini(c.name))}</span><span class="nmt">${esc(c.name)}</span></div>`;

function srvBadge(st, dt) {
    if (st === 'Completed') return B('Completed');
    if (st === 'Sent' || st === 'Reminder Sent') return B('Sent');
    const diff = Math.round((new Date(dt + 'T00:00:00Z') - new Date(D(0) + 'T00:00:00Z')) / 864e5);
    if (diff < 0) return B('Overdue');
    if (diff <= 30) return B('Due soon');
    return B('Upcoming');
}

function userPermSummary(u) {
    const p = u.permissions || {};
    const activeKeys = MODULE_DEFS.filter(m => p[m.id] && p[m.id].enabled).map(m => m.id);
    if (activeKeys.length === MODULE_DEFS.length) return '<span class="b ok">Full Access</span>';
    if (activeKeys.length === 0) return '<span class="b er">No Access</span>';
    return `<span class="b ac">${activeKeys.length}/${MODULE_DEFS.length} Modules</span>`;
}

function dchart(items, o = {}) {
    const fmt = o.fmt || String, mx = Math.max(1, ...items.map(x => x.v)), s = Math.pow(10, Math.floor(Math.log10(mx))), st = [1, 2, 2.5, 5, 10].find(x => x * s * 4 >= mx) * s, top = st * 4, len = items.length;
    let xHTML = '';
    if (o.all) {
        xHTML = `<div class="dc-x wrap">${items.map(x => `<span title="${esc(x.t || x.fl || x.l)}"><span class="xl-s">${esc(x.sl || x.l)}</span><span class="xl-f">${esc(x.fl || x.l)}</span></span>`).join('')}</div>`;
    } else {
        const k = Math.min(len, o.maxL || 5, Math.max(2, Math.floor((len + 1) / 2)));
        const ticks = len <= 1 ? [0] : Array.from({ length: k }, (_, t) => Math.round(t * (len - 1) / (k - 1)));
        xHTML = `<div class="dc-x dc-xt">${ticks.map((idx, ti) => {
            const align = len <= 1 ? 'center' : ti == 0 ? 'left' : ti == ticks.length - 1 ? 'right' : 'center';
            return `<span style="text-align:${align}" title="${esc(items[idx].t || items[idx].fl || items[idx].l)}">${esc(items[idx].l)}</span>`;
        }).join('')}</div>`;
    }
    return `<div class="dc"><div class="dc-p"><div class="dc-g">${[4, 3, 2, 1, 0].map(i => `<span><em>${esc(o.ax ? o.ax(st * i) : cmpN(st * i))}</em></span>`).join('')}</div><div class="dc-b">${items.map(x => `<div class="dc-c" data-tip="${esc(x.t || x.fl || x.l)}|${esc(fmt(x.v))}"><i style="height:${x.v ? Math.max(1.5, x.v / top * 100) : 0}%;background:${x.c || 'var(--ac)'}"></i></div>`).join('')}</div></div>${xHTML}</div>`;
}

function donut(items, fmt, ctr) {
    items = items.filter(x => x.v > 0);
    const T = items.reduce((s, x) => s + x.v, 0);
    if (!T) return '<div class="empty">No data to display</div>';
    const r = 68, C = 2 * Math.PI * r, gp = items.length > 1 ? 2.5 : 0, pc = x => (x.v / T * 100).toFixed(1), top = items.reduce((a, x) => x.v > a.v ? x : a, items[0]);
    let off = 0;
    const seg = items.map((x, i) => {
        const d = Math.max(0, x.v / T * C - gp);
        const s = `<circle class="ds" data-dsi="${i}" cx="100" cy="100" r="${r}" fill="none" stroke="${x.c || rcol(i)}" stroke-width="26" stroke-dasharray="${d} ${C - d}" stroke-dashoffset="${-off}" transform="rotate(-90 100 100)" data-tip="${esc(x.l + '|' + fmt(x.v) + ' · ' + pc(x) + '%')}"></circle>`;
        off += x.v / T * C;
        return s;
    }).join('');
    const cn = [[fmt(T), ctr || 'Total', items.length + (items.length == 1 ? ' brand' : ' brands')], ...items.map(x => [fmt(x.v), x.l, pc(x) + '% of total'])];
    const fz = n => n.length > 9 ? 14 : n.length > 7 ? 16 : 18;
    return `<div class="dn3" data-cn="${esc(JSON.stringify(cn))}"><div class="dn3c"><svg viewBox="0 0 200 200" role="img" aria-label="Donut chart: ${esc(ctr || 'Total')}"><circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--bg)" stroke-width="26"/>${seg}<text class="dcv" x="100" y="97" text-anchor="middle" style="font-size:${fz(cn[0][0])}px">${esc(cn[0][0])}</text><text class="dcl" x="100" y="115" text-anchor="middle">${esc(cn[0][1])}</text><text class="dcs" x="100" y="130" text-anchor="middle">${esc(cn[0][2])}</text></svg></div>
<ul>${items.map((x, i) => `<li data-dsi="${i}"><i style="background:${x.c || rcol(i)}"></i><span class="dl" title="${esc(x.l)}">${esc(x.l)}</span><span class="dv">${esc(fmt(x.v))}<small>${pc(x)}%</small></span><div class="db"><b style="width:${pc(x)}%;background:${x.c || rcol(i)}"></b></div></li>`).join('')}</ul>
<div class="dn3f"><div><span>Total</span><b>${esc(fmt(T))}</b></div><div><span>Top Brand</span><b title="${esc(top.l)}">${esc(top.l)} · ${pc(top)}%</b></div><div><span>Brands</span><b>${items.length}</b></div></div></div>`;
}

function dnSet(root, i) {
    const raw = root.dataset.cn;
    if (!raw) return;
    let data;
    try { data = JSON.parse(raw); } catch (e) { return; }
    const a = data[i == null ? 0 : i + 1] || data[0];
    const fz = a[0].length > 9 ? 14 : a[0].length > 7 ? 16 : 18;
    const vEl = root.querySelector('.dcv');
    if (vEl) {
        vEl.textContent = a[0];
        vEl.style.fontSize = fz + 'px';
    }
    const lEl = root.querySelector('.dcl');
    if (lEl) lEl.textContent = a[1].length > 18 ? a[1].slice(0, 17) + '…' : a[1];
    const sEl = root.querySelector('.dcs');
    if (sEl) sEl.textContent = a[2];
    root.classList.toggle('hv', i != null);
    root.querySelectorAll('[data-dsi]').forEach(x => x.classList.toggle('hot', x.dataset.dsi == i));
}

let REP_RANGE = 'all';


const KEY = 'mpac-v6-data';

const MODULE_DEFS = [
    { id: 'overview', title: 'Dashboard', desc: 'Performance KPIs, active services, and operational overview', icon: 'home', hasEdit: true },
    { id: 'products', title: 'AC Products', desc: 'Minimal AC specifications catalog (brand, model, serials, specs)', icon: 'wind', hasEdit: true, hasDelete: true },
    { id: 'customers', title: 'Customers', desc: 'Customer registry with WhatsApp numbers, complete address, and locality', icon: 'users', hasEdit: true, hasDelete: true },
    { id: 'sales', title: 'Sales Management', desc: 'Record sales, multi-image upload, and automatic service calculation', icon: 'cart', hasEdit: true, hasDelete: true },
    { id: 'invoices', title: 'Invoices', desc: 'Invoice records with store header, address, phone, and GSTIN', icon: 'file', hasEdit: true, hasExport: true },
    { id: 'calendar', title: 'Service Calendar', desc: '1st and 2nd AC service milestones (upcoming, past, and present all)', icon: 'cal', hasEdit: true, hasManage: true },
    { id: 'automations', title: 'WhatsApp Automations', desc: 'Welcome messages, purchase greetings, service reminders, broadcasts', icon: 'zap', hasEdit: true, hasDelete: true, hasManage: true },
    { id: 'reports', title: 'Reports', desc: 'Sales volumes, brand breakdown, and service compliance analytics', icon: 'chart', hasExport: true },
    { id: 'users', title: 'Users', desc: 'Staff user accounts, role presets, and module-level access control', icon: 'team', hasEdit: true, hasDelete: true, hasManage: true },
    { id: 'settings', title: 'Settings', desc: 'Shop details, branch branches, reminder intervals, and configuration', icon: 'gear', hasEdit: true, hasManage: true }
];

const PRESETS = {
    admin: {
        label: 'Full Administrator',
        desc: 'Unrestricted access to all modules and system controls',
        perms: {
            overview: { enabled: true, view: true, edit: true, delete: true },
            products: { enabled: true, view: true, edit: true, delete: true },
            customers: { enabled: true, view: true, edit: true, delete: true },
            sales: { enabled: true, view: true, edit: true, delete: true },
            invoices: { enabled: true, view: true, edit: true, delete: true },
            calendar: { enabled: true, view: true, edit: true, delete: true },
            automations: { enabled: true, view: true, edit: true, delete: true },
            reports: { enabled: true, view: true, export: true },
            users: { enabled: true, view: true, manage: true },
            settings: { enabled: true, view: true, manage: true }
        }
    },
    manager: {
        label: 'Sales & Service Manager',
        desc: 'Manages sales, customer records, calendar, and automations',
        perms: {
            overview: { enabled: true, view: true, edit: true, delete: false },
            products: { enabled: true, view: true, edit: true, delete: false },
            customers: { enabled: true, view: true, edit: true, delete: false },
            sales: { enabled: true, view: true, edit: true, delete: false },
            invoices: { enabled: true, view: true, edit: true, delete: false },
            calendar: { enabled: true, view: true, edit: true, delete: false },
            automations: { enabled: true, view: true, edit: true, delete: false },
            reports: { enabled: true, view: true, export: true },
            users: { enabled: false, view: false, manage: false },
            settings: { enabled: false, view: false, manage: false }
        }
    },
    cashier: {
        label: 'Billing & Front Desk Staff',
        desc: 'Enters customer records, sales, invoices, and image uploads',
        perms: {
            overview: { enabled: true, view: true, edit: false, delete: false },
            products: { enabled: true, view: true, edit: true, delete: false },
            customers: { enabled: true, view: true, edit: true, delete: false },
            sales: { enabled: true, view: true, edit: true, delete: false },
            invoices: { enabled: true, view: true, edit: true, delete: false },
            calendar: { enabled: true, view: true, edit: false, delete: false },
            automations: { enabled: false, view: false, edit: false, delete: false },
            reports: { enabled: false, view: false, export: false },
            users: { enabled: false, view: false, manage: false },
            settings: { enabled: false, view: false, manage: false }
        }
    },
    support: {
        label: 'Customer Support / Engagement',
        desc: 'Customer relations, service calendar tracking, and WhatsApp messages',
        perms: {
            overview: { enabled: true, view: true, edit: false, delete: false },
            products: { enabled: true, view: true, edit: false, delete: false },
            customers: { enabled: true, view: true, edit: true, delete: false },
            sales: { enabled: true, view: true, edit: false, delete: false },
            invoices: { enabled: true, view: true, edit: false, delete: false },
            calendar: { enabled: true, view: true, edit: true, delete: false },
            automations: { enabled: true, view: true, edit: true, delete: false },
            reports: { enabled: false, view: false, export: false },
            users: { enabled: false, view: false, manage: false },
            settings: { enabled: false, view: false, manage: false }
        }
    }
};

const defaultUsers = [
    { id: 'U1', name: 'Rajesh Amin', email: 'rajesh@mobilepoint.in', phone: '+91 98250 11001', status: 'Active', lastLogin: 'Just now', preset: 'admin', permissions: JSON.parse(JSON.stringify(PRESETS.admin.perms)) },
    { id: 'U2', name: 'Hetal Modi', email: 'hetal@mobilepoint.in', phone: '+91 98250 11002', status: 'Active', lastLogin: '2 hours ago', preset: 'manager', permissions: JSON.parse(JSON.stringify(PRESETS.manager.perms)) },
    { id: 'U3', name: 'Suresh Rathod', email: 'suresh@mobilepoint.in', phone: '+91 98250 11003', status: 'Active', lastLogin: 'Yesterday', preset: 'cashier', permissions: JSON.parse(JSON.stringify(PRESETS.cashier.perms)) },
    { id: 'U4', name: 'Pooja Vyas', email: 'pooja@mobilepoint.in', phone: '+91 98250 11004', status: 'Active', lastLogin: '3 days ago', preset: 'support', permissions: JSON.parse(JSON.stringify(PRESETS.support.perms)) }
];

function seed() {
    const customers = [
        { id: 'C101', name: 'Amit Sharma', phone: '+91 98250 12345', altPhone: '+91 98250 54321', address: 'B-402, Samruddhi Residency, Opp. Reliance Mall', landmark: 'Opp. Reliance Mall', locality: 'Alkapuri', pincode: '390007', active: true },
        { id: 'C102', name: 'Priya Patel', phone: '+91 98250 23456', altPhone: '+91 98250 65432', address: 'Plot 18, Shanti Niketan Society, Near Water Tank', landmark: 'Near Water Tank', locality: 'Manjalpur', pincode: '390011', active: true },
        { id: 'C103', name: 'Sunil Mehta', phone: '+91 98250 34567', altPhone: '+91 98250 76543', address: 'C-104, Gokul Heights, Behind Inox Cinema', landmark: 'Behind Inox Cinema', locality: 'Gorwa', pincode: '390016', active: true },
        { id: 'C104', name: 'Anjali Desai', phone: '+91 98250 45678', altPhone: '', address: 'Row House 5, Green Meadows, Near Kalali Bridge', landmark: 'Near Kalali Bridge', locality: 'Kalali', pincode: '390012', active: true },
        { id: 'C105', name: 'Vikram Joshi', phone: '+91 98250 56789', altPhone: '+91 98250 98765', address: 'A-21, Suryoday Bungalows, Beside Navrachana School', landmark: 'Beside Navrachana School', locality: 'Sama', pincode: '390008', active: true },
        { id: 'C106', name: 'Bhavna Shah', phone: '+91 98250 67890', altPhone: '', address: 'Shop 8, Crystal Plaza, Opp. Circuit House', landmark: 'Opp. Circuit House', locality: 'Sayajigunj', pincode: '390005', active: true }
    ];

    const products = [
        { id: 'P1001', brand: 'Daikin', model: 'FTKF35TV16U', name: 'Daikin FTKF35 1.0T Inverter', capacity: '1.0 Ton', star: '3 Star', invType: 'Inverter', condenser: '100% Copper', gas: 'R32', warranty: '1 Year Comprehensive + 10 Years Compressor', units: [{ sn: 'DK-71001', st: 'Sold' }, { sn: 'DK-71002', st: 'In stock' }, { sn: 'DK-71003', st: 'In stock' }] },
        { id: 'P1002', brand: 'LG', model: 'PS-Q19YNZE', name: 'LG PS-Q19 1.5T Dual Inverter', capacity: '1.5 Ton', star: '5 Star', invType: 'Dual Inverter', condenser: '100% Copper Ocean Black', gas: 'R32', warranty: '1 Year Comprehensive + 10 Years Compressor', units: [{ sn: 'LG-72001', st: 'Sold' }, { sn: 'LG-72002', st: 'In stock' }] },
        { id: 'P1003', brand: 'Voltas', model: '185V Vectra Elegant', name: 'Voltas 185V Vectra 1.5T', capacity: '1.5 Ton', star: '5 Star', invType: 'Inverter', condenser: '100% Copper', gas: 'R32', warranty: '1 Year Comprehensive + 10 Years Compressor', units: [{ sn: 'VO-73001', st: 'Sold' }, { sn: 'VO-73002', st: 'In stock' }] },
        { id: 'P1004', brand: 'Hitachi', model: 'RSOG518HDEA', name: 'Hitachi Kashikoi 1.5T 5-Star', capacity: '1.5 Ton', star: '5 Star', invType: 'Inverter', condenser: '100% Copper', gas: 'R32', warranty: '1 Year Comprehensive + 10 Years Compressor', units: [{ sn: 'HI-74001', st: 'Sold' }, { sn: 'HI-74002', st: 'In stock' }] },
        { id: 'P1005', brand: 'Blue Star', model: 'IC318RBTU', name: 'Blue Star IC318 1.5T Inverter', capacity: '1.5 Ton', star: '3 Star', invType: 'Inverter', condenser: '100% Copper', gas: 'R32', warranty: '1 Year Comprehensive + 10 Years Compressor', units: [{ sn: 'BS-75001', st: 'Sold' }, { sn: 'BS-75002', st: 'In stock' }] },
        { id: 'P1006', brand: 'Lloyd', model: 'GLS18I5FWRBP', name: 'Lloyd 1.5T Heavy Duty Inverter', capacity: '1.5 Ton', star: '5 Star', invType: 'Inverter', condenser: '100% Copper', gas: 'R32', warranty: '1 Year Comprehensive + 10 Years Compressor', units: [{ sn: 'LL-76001', st: 'In stock' }, { sn: 'LL-76002', st: 'In stock' }] }
    ];

    const sales = [
        {
            id: 'SALE-2026-001',
            invId: 'INV-5001',
            cid: 'C101',
            custName: 'Amit Sharma',
            custPhone: '+91 98250 12345',
            custAltPhone: '+91 98250 54321',
            custAddress: 'B-402, Samruddhi Residency, Opp. Reliance Mall',
            custLandmark: 'Opp. Reliance Mall',
            custLocality: 'Alkapuri',
            custPincode: '390007',
            pid: 'P1001',
            brand: 'Daikin',
            model: 'FTKF35TV16U',
            sn: 'DK-71001',
            date: D(-110),
            shopName: 'Mobile Point AC Care - Alkapuri Branch',
            installDate: D(-109),
            srv1Date: cdd(D(-110), 120),
            srv1Status: 'Upcoming',
            srv1DoneDate: '',
            srv2Date: cdd(D(-110), 330),
            srv2Status: 'Upcoming',
            srv2DoneDate: '',
            images: [],
            notes: 'Customer requested installation on top floor terrace balcony.'
        },
        {
            id: 'SALE-2026-002',
            invId: 'INV-5002',
            cid: 'C102',
            custName: 'Priya Patel',
            custPhone: '+91 98250 23456',
            custAltPhone: '+91 98250 65432',
            custAddress: 'Plot 18, Shanti Niketan Society, Near Water Tank',
            custLandmark: 'Near Water Tank',
            custLocality: 'Manjalpur',
            custPincode: '390011',
            pid: 'P1002',
            brand: 'LG',
            model: 'PS-Q19YNZE',
            sn: 'LG-72001',
            date: D(-85),
            shopName: 'Mobile Point AC Care - Manjalpur Branch',
            installDate: D(-84),
            srv1Date: cdd(D(-85), 120),
            srv1Status: 'Upcoming',
            srv1DoneDate: '',
            srv2Date: cdd(D(-85), 330),
            srv2Status: 'Upcoming',
            srv2DoneDate: '',
            images: [],
            notes: 'Extra copper piping arranged through LG authorized team.'
        },
        {
            id: 'SALE-2026-003',
            invId: 'INV-5003',
            cid: 'C103',
            custName: 'Sunil Mehta',
            custPhone: '+91 98250 34567',
            custAltPhone: '+91 98250 76543',
            custAddress: 'C-104, Gokul Heights, Behind Inox Cinema',
            custLandmark: 'Behind Inox Cinema',
            custLocality: 'Gorwa',
            custPincode: '390016',
            pid: 'P1003',
            brand: 'Voltas',
            model: '185V Vectra Elegant',
            sn: 'VO-73001',
            date: D(-35),
            shopName: 'Mobile Point AC Care - Alkapuri Branch',
            installDate: D(-34),
            srv1Date: cdd(D(-35), 120),
            srv1Status: 'Upcoming',
            srv1DoneDate: '',
            srv2Date: cdd(D(-35), 330),
            srv2Status: 'Upcoming',
            srv2DoneDate: '',
            images: [],
            notes: 'Standard installation completed by Voltas service branch.'
        },
        {
            id: 'SALE-2026-004',
            invId: 'INV-5004',
            cid: 'C104',
            custName: 'Anjali Desai',
            custPhone: '+91 98250 45678',
            custAltPhone: '',
            custAddress: 'Row House 5, Green Meadows, Near Kalali Bridge',
            custLandmark: 'Near Kalali Bridge',
            custLocality: 'Kalali',
            custPincode: '390012',
            pid: 'P1004',
            brand: 'Hitachi',
            model: 'RSOG518HDEA',
            sn: 'HI-74001',
            date: D(-10),
            shopName: 'Mobile Point AC Care - Alkapuri Branch',
            installDate: D(-9),
            srv1Date: cdd(D(-10), 120),
            srv1Status: 'Upcoming',
            srv1DoneDate: '',
            srv2Date: cdd(D(-10), 330),
            srv2Status: 'Upcoming',
            srv2DoneDate: '',
            images: [],
            notes: 'Warranty card and unit serial plate scanned.'
        },
        {
            id: 'SALE-2026-005',
            invId: 'INV-5005',
            cid: 'C105',
            custName: 'Vikram Joshi',
            custPhone: '+91 98250 56789',
            custAltPhone: '+91 98250 98765',
            custAddress: 'A-21, Suryoday Bungalows, Beside Navrachana School',
            custLandmark: 'Beside Navrachana School',
            custLocality: 'Sama',
            custPincode: '390008',
            pid: 'P1005',
            brand: 'Blue Star',
            model: 'IC318RBTU',
            sn: 'BS-75001',
            date: D(-2),
            shopName: 'Mobile Point AC Care - Sayajigunj Branch',
            installDate: D(1),
            srv1Date: cdd(D(-2), 120),
            srv1Status: 'Upcoming',
            srv1DoneDate: '',
            srv2Date: cdd(D(-2), 330),
            srv2Status: 'Upcoming',
            srv2DoneDate: '',
            images: [],
            notes: 'Installation pending for tomorrow afternoon.'
        }
    ];

    const invoices = sales.map(s => ({
        id: s.invId,
        saleId: s.id,
        cid: s.cid,
        date: s.date,
        shopName: s.shopName,
        brand: s.brand,
        model: s.model,
        sn: s.sn,
        pay: 'UPI',
        srv1Date: s.srv1Date,
        srv2Date: s.srv2Date
    }));

    const automations = [
        {
            id: 'W1',
            name: 'New Customer Welcome Message',
            trig: 'New customer registered',
            ch: 'WhatsApp',
            lead: 0,
            on: true,
            sentCount: 38,
            body: 'Hello {{name}}, welcome to {{store}}! Thank you for registering with us. We are your trusted third-party AC sales & authorized service support partner. We have saved your contact for warranty & assistance. Helpline: {{phone}}.'
        },
        {
            id: 'W2',
            name: 'AC Purchase Greeting & Warranty Confirmation',
            trig: 'Purchased AC recorded',
            ch: 'WhatsApp',
            lead: 0,
            on: true,
            sentCount: 52,
            body: 'Dear {{name}}, congratulations on purchasing your {{brand}} AC (Model: {{model}}, S/N: {{sn}}) from {{shop}}! Your AC includes 2 complimentary services in the 1st year (1st after 3-5 months, 2nd before 11 months). Installation date: {{installDate}}. For any queries, WhatsApp us on {{phone}}.'
        },
        {
            id: 'W3',
            name: '1st AC Service Reminder (3 to 5 Months)',
            trig: '1st service due in 14 days',
            ch: 'WhatsApp',
            lead: 14,
            on: true,
            sentCount: 41,
            body: 'Hi {{name}}, gentle reminder from {{store}}: your 1st complimentary AC service for {{brand}} AC (S/N: {{sn}}) is due on {{date}}. Company authorized technicians are dispatched for service. Please confirm your preferred date and time so we can schedule the OEM technician visit!'
        },
        {
            id: 'W4',
            name: '2nd AC Service Reminder (Before 11 Months)',
            trig: '2nd service due in 14 days',
            ch: 'WhatsApp',
            lead: 14,
            on: true,
            sentCount: 29,
            body: 'Dear {{name}}, this is {{store}} reminding you that your 2nd complimentary AC service for {{brand}} AC (S/N: {{sn}}) is due on {{date}}, before your 1-year warranty cycle completes. Reply to this message to schedule your OEM technician inspection!'
        },
        {
            id: 'W5',
            name: 'Seasonal Promotional Offers Broadcast',
            trig: 'Promotional campaign broadcast',
            ch: 'WhatsApp',
            lead: 0,
            on: true,
            sentCount: 220,
            body: 'Special Season Offer from {{store}}! Upgrade to 5-Star Inverter ACs with heavy exchange bonus & free standard installation. Reply YES or call {{phone}} to claim your voucher!'
        }
    ];

    const msgs = [
        { id: 'M701', cid: 'C101', saleId: 'SALE-2026-001', ch: 'WhatsApp', tpl: 'AC Purchase Greeting & Warranty Confirmation', time: D(-110), status: 'Delivered', text: 'Dear Amit Sharma, congratulations on purchasing your Daikin AC from Mobile Point AC Care!' },
        { id: 'M702', cid: 'C102', saleId: 'SALE-2026-002', ch: 'WhatsApp', tpl: 'AC Purchase Greeting & Warranty Confirmation', time: D(-85), status: 'Delivered', text: 'Dear Priya Patel, congratulations on purchasing your LG AC from Mobile Point AC Care!' },
        { id: 'M703', cid: 'C101', saleId: 'SALE-2026-001', ch: 'WhatsApp', tpl: '1st AC Service Reminder (3 to 5 Months)', time: D(-3), status: 'Delivered', text: 'Hi Amit Sharma, reminder from Mobile Point AC Care: 1st complimentary service for Daikin AC is due soon.' },
        { id: 'M704', cid: 'C105', saleId: 'SALE-2026-005', ch: 'WhatsApp', tpl: 'New Customer Welcome Message', time: D(-2), status: 'Delivered', text: 'Hello Vikram Joshi, welcome to Mobile Point AC Care!' }
    ];

    const feed = [
        { id: 'EV1', t: 'Sale recorded: Daikin FTKF35 for Vikram Joshi', time: 'Just now', k: 'sales', p: 'sales/SALE-2026-005' },
        { id: 'EV2', t: 'WhatsApp Welcome sent to Vikram Joshi', time: '2 hours ago', k: 'messages', p: 'automations' },
        { id: 'EV3', t: '1st Service reminder scheduled for Amit Sharma', time: 'Yesterday', k: 'calendar', p: 'calendar' },
        { id: 'EV4', t: 'Sale recorded: Hitachi Kashikoi for Anjali Desai', time: '8 days ago', k: 'sales', p: 'sales/SALE-2026-004' },
        { id: 'EV5', t: 'LG AC installed for Priya Patel', time: '12 days ago', k: 'sales', p: 'sales/SALE-2026-002' }
    ];

    return {
        customers,
        products,
        sales,
        invoices,
        automations,
        whatsapp: {
            connected: true,
            endpoint: 'https://graph.facebook.com/v19.0',
            apiKey: 'wa_cloud_sec_9942a7b8e10d48f6820c7e2b144fae93',
            wabaId: 'WABA-919825012345',
            phone: '+91 98250 12345',
            displayName: 'Mobile Point AC Care',
            category: 'Air Conditioner Sales & Services',
            locality: 'Alkapuri, Vadodara',
            verified: true,
            qualityRating: 'HIGH',
            dailyLimit: '10,000 / day (Tier 2)',
            status: 'Active',
            lastSync: 'Just now'
        },
        templates: [
        {
            id: 'tpl_welcome',
            name: 'ac_welcome_greeting',
            cat: 'MARKETING',
            status: 'APPROVED',
            lang: 'en_US',
            header: 'Welcome to Mobile Point AC Care',
            body: 'Hello {{customer_name}},\n\nWelcome to {{store_name}}! We are delighted to register you as our valued customer. Our team is committed to delivering premier cooling comfort, genuine AC spares, and OEM authorized service support.\n\nCustomer Care: {{shop_phone}}\nLocation: {{store_address}}',
            footer: 'Mobile Point AC Care • Authorized Sales & Support',
            buttons: [
                { type: 'PHONE_NUMBER', text: 'Call Helpline', val: '+91 98250 00000' },
                { type: 'URL', text: 'Store Location', val: 'https://maps.google.com' }
            ]
        },
        {
            id: 'tpl_purchase',
            name: 'ac_purchase_warranty',
            cat: 'UTILITY',
            status: 'APPROVED',
            lang: 'en_US',
            header: 'AC Purchase & Warranty Confirmation',
            body: 'Dear {{customer_name}},\n\nCongratulations on your purchase of *{{brand}} {{model}}* (S/N: {{serial_number}}) from {{store_name}}!\n\nPurchase Date: {{purchase_date}}\nInstallation Date: {{install_date}}\nComplimentary Services (1st Year):\n• 1st Service: Due around {{srv1_date}} (3-5 Months)\n• 2nd Service: Due around {{srv2_date}} (Before 11 Months)\n\nPlease keep your invoice handy for authorized warranty claims.',
            footer: 'Mobile Point AC Care • Official Warranty Record',
            buttons: [
                { type: 'QUICK_REPLY', text: 'View E-Invoice' },
                { type: 'PHONE_NUMBER', text: 'Need Assistance', val: '+91 98250 00000' }
            ]
        },
        {
            id: 'tpl_srv1',
            name: 'ac_service_reminder_1',
            cat: 'UTILITY',
            status: 'APPROVED',
            lang: 'en_US',
            header: '1st Free AC Service Reminder',
            body: 'Hi {{customer_name}},\n\nGentle reminder from {{store_name}}: Your *1st Free AC Service* for your {{brand}} AC (S/N: {{serial_number}}) is scheduled around *{{due_date}}*.\n\nTimely servicing maximizes cooling efficiency, cleans air filters, and prevents peak summer breakdown. Authorized OEM company technicians are dispatched for service.\n\nPlease reply *CONFIRM* to schedule technician visit or call {{shop_phone}}.',
            footer: 'Complimentary Service • OEM Certified',
            buttons: [
                { type: 'QUICK_REPLY', text: 'Confirm Service Slot' },
                { type: 'QUICK_REPLY', text: 'Request Reschedule' }
            ]
        },
        {
            id: 'tpl_srv2',
            name: 'ac_service_reminder_2',
            cat: 'UTILITY',
            status: 'APPROVED',
            lang: 'en_US',
            header: '2nd Free AC Service (Warranty Due)',
            body: 'Dear {{customer_name}},\n\nUrgent notification from {{store_name}}: Your *2nd Complimentary AC Service* for {{brand}} AC (S/N: {{serial_number}}) is due on *{{due_date}}*, before your 1-year complimentary warranty expires.\n\nDon\'t let your free service lapse! Reply *BOOK NOW* or reach our support team on {{shop_phone}} to schedule your authorized technician visit.',
            footer: 'Expires before 11 months • Free under warranty',
            buttons: [
                { type: 'QUICK_REPLY', text: 'Book Free Service' },
                { type: 'PHONE_NUMBER', text: 'Call Store Helpdesk', val: '+91 98250 00000' }
            ]
        },
        {
            id: 'tpl_summer',
            name: 'summer_cooling_offer',
            cat: 'MARKETING',
            status: 'APPROVED',
            lang: 'en_US',
            header: 'Summer AC Mega Exchange Blitz',
            body: 'Beat the heat with {{store_name}}! Upgrade your existing air conditioner with up to *₹8,000 Exchange Bonus* on 5-Star Inverter Split ACs (Daikin, Voltas, Hitachi, O General).\n\n• 0% Interest EMI Options\n• Free Standard Installation\n• Comprehensive 10-Yr Compressor Warranty\n\nVisit our Alkapuri showroom or WhatsApp OFFER to claim your voucher!',
            footer: 'Limited Period Festive Offer • T&C Apply',
            buttons: [
                { type: 'QUICK_REPLY', text: 'Claim Voucher' },
                { type: 'QUICK_REPLY', text: 'Browse AC Models' }
            ]
        },
        {
            id: 'tpl_monsoon',
            name: 'monsoon_ac_care_tips',
            cat: 'MARKETING',
            status: 'PENDING',
            lang: 'en_US',
            header: 'Monsoon AC Maintenance Guide',
            body: 'Hello {{customer_name}}, high humidity in monsoon affects AC cooling coils and promotes mold growth. Keep your filters clean and run Dry Mode during rains. For deep coil chemical wash, book our monsoon care package at special discounted rates.',
            footer: 'Seasonal Health Tips • Mobile Point',
            buttons: [
                { type: 'QUICK_REPLY', text: 'Book Coil Wash' },
                { type: 'QUICK_REPLY', text: 'Read Tips' }
            ]
        }
    ],
        campaigns: [
        {
            id: 'CAMP-101',
            name: 'Pre-Summer Free AC Service Reminder',
            tplId: 'tpl_srv1',
            tplName: 'ac_service_reminder_1',
            audience: '1st Service Due (<30 Days)',
            sentCount: 48,
            deliveredCount: 47,
            readCount: 45,
            replyCount: 31,
            createdAt: '2026-10-24 10:30 AM',
            status: 'Completed'
        },
        {
            id: 'CAMP-102',
            name: 'Diwali AC Exchange & Inverter Fest',
            tplId: 'tpl_summer',
            tplName: 'summer_cooling_offer',
            audience: 'All Customers (Vadodara)',
            sentCount: 185,
            deliveredCount: 178,
            readCount: 164,
            replyCount: 42,
            createdAt: '2026-10-20 11:15 AM',
            status: 'Completed'
        },
        {
            id: 'CAMP-103',
            name: 'Warranty Expiry 2nd Service Alert',
            tplId: 'tpl_srv2',
            tplName: 'ac_service_reminder_2',
            audience: '2nd Service Due (<30 Days)',
            sentCount: 26,
            deliveredCount: 26,
            readCount: 24,
            replyCount: 19,
            createdAt: '2026-10-27 02:45 PM',
            status: 'Completed'
        }
    ],
        msgs,
        feed,
        read: [],
        users: JSON.parse(JSON.stringify(defaultUsers)),
        set: {
            theme: 'light',
            store: 'Mobile Point AC Care',
            branches: 'Alkapuri (Main Branch), Manjalpur Branch, Sayajigunj Branch',
            addr: 'Shop 12-14, Alkapuri Arcade, RC Dutt Road, Alkapuri, Vadodara, Gujarat 390007',
            phone: '+91 98250 00000',
            email: 'care@mobilepoint.in',
            gstin: '24ABCDE1234F1Z5',
            srv1Days: 120,
            srv2Days: 330,
            leadDays: 14
        }
    };
}

const emptyState = () => ({
    customers: [],
    products: [],
    sales: [],
    invoices: [],
    automations: [],
    templates: [],
    campaigns: [],
    msgs: [],
    feed: [],
    read: [],
    users: [],
    whatsapp: {
        connected: false,
        mode: 'mock',
        endpoint: '',
        apiKey: '',
        wabaId: '',
        phone: '',
        displayName: 'Mobile Point AC Care',
        verified: false,
        qualityRating: '',
        dailyLimit: '',
        status: 'Disconnected',
        lastSync: 'Never'
    },
    set: {
        theme: 'light',
        store: 'Mobile Point AC Care',
        branches: '',
        addr: '',
        phone: '',
        email: '',
        gstin: '',
        srv1Days: 120,
        srv2Days: 330,
        leadDays: 14
    }
});

let S = emptyState();
try { localStorage.removeItem(KEY); } catch (e) { }

const AUTH_KEY = 'mp_auth_user';
let currentUser = null;
try { localStorage.removeItem(AUTH_KEY); } catch (e) { }

function canAccess(mod, action = 'view') {
    if (typeof currentUser === 'undefined' || !currentUser) return false;
    if (currentUser.status && currentUser.status !== 'Active') return false;
    if (currentUser.preset === 'admin') return true;
    const p = currentUser.permissions && currentUser.permissions[mod];
    if (!p || !p.enabled) return false;
    if (action === 'enabled') return true;
    return !!p[action];
}

function canViewRoute(route) {
    const key = String(route || 'overview').split('/')[0];
    if (key === 'notifications' || key === 'activity') return canAccess('overview', 'view');
    const mod = MODULE_DEFS.some(m => m.id === key) ? key : 'overview';
    return canAccess(mod, 'view');
}

function firstAllowedRoute() {
    const hit = NAV.find(n => canViewRoute(n[0]));
    return hit ? hit[0] : 'overview';
}

const save = () => { };
const SS = () => S.set;
const cust = id => S.customers.find(c => c.id === id) || { name: 'Unknown Customer', phone: '', altPhone: '', address: '', landmark: '', locality: '', pincode: '' };
const prod = id => S.products.find(p => p.id === id) || { brand: 'AC', model: 'Model', name: 'AC Model', capacity: '', star: '', invType: '', condenser: '', gas: '', warranty: '', units: [] };
const sale = id => S.sales.find(s => s.id === id);

const NAV = [
    ['overview', 'Dashboard', 'home', 'Overview'],
    ['notifications', 'Notifications', 'bell', 'Overview'],
    ['activity', 'Activity', 'pulse', 'Overview'],
    ['products', 'AC Products', 'wind', 'Sales & Catalog'],
    ['customers', 'Customers', 'users', 'Sales & Catalog'],
    ['sales', 'Sales', 'cart', 'Sales & Catalog'],
    ['invoices', 'Invoices', 'file', 'Sales & Catalog'],
    ['calendar', 'Service Calendar', 'cal', 'Services & Care'],
    ['automations', 'Engagements', 'zap', 'Services & Care'],
    ['reports', 'Reports', 'chart', 'Admin'],
    ['users', 'Users', 'team', 'Admin'],
    ['settings', 'Settings', 'gear', 'Admin']
];

const V = { k: '', q: '', f: 'All', p: 0, page: 'overview' };
let DIRTY = false;
let SALE_IMAGES = [];
let SALE_PENDING_FILES = [];

const P = {
    users: {
        t: 'Users',
        s: 'Manage staff user accounts, operational roles, and module privileges.',
        add: ['Add user', 'user-new'],
        chips: ['All', 'Full Access', 'Partial Access', 'Active', 'Inactive'],
        chip: (r, c) => {
            if (c === 'Active' || c === 'Inactive') return r.status === c;
            const cnt = MODULE_DEFS.filter(m => (r.user.permissions || {})[m.id]?.enabled).length;
            if (c === 'Full Access') return cnt === MODULE_DEFS.length;
            if (c === 'Partial Access') return cnt > 0 && cnt < MODULE_DEFS.length;
            return true;
        },
        rows: () => (S.users || []).map(u => ({
            id: u.id,
            name: u.name,
            email: u.email,
            phone: u.phone || '—',
            status: u.status || 'Active',
            lastLogin: u.lastLogin || 'Never',
            user: u
        })),
        cols: [
            ['User', r => `<div class="nm"><span class="av">${esc(ini(r.name))}</span><span><b>${esc(r.name)}</b><small class="mu" style="display:block;font-weight:400">${esc(r.email)}</small></span></div>`],
            ['Permissions', r => userPermSummary(r.user)],
            ['Mobile', r => esc(r.phone)],
            ['Last login', r => `<span class="mu">${esc(r.lastLogin)}</span>`],
            ['Status', r => B(r.status)]
        ],
        open: id => go('users/' + id)
    },
    customers: {
        t: 'Customers',
        s: 'Minimal customer registry with complete address, WhatsApp, and alternate numbers.',
        add: ['Add customer', 'cust-new'],
        chips: ['All', 'Active', 'Inactive'],
        chip: (r, c) => (c === 'All' ? true : c === 'Active' ? r.active : !r.active),
        rows: () => S.customers.map(c => {
            const ss = S.sales.filter(s => s.cid === c.id);
            return { ...c, salesCount: ss.length };
        }),
        cols: [
            ['Customer', nmc],
            ['WhatsApp Number', r => `<span style="font-weight:600">${esc(r.phone)}</span>`],
            ['Alternate Number', r => esc(r.altPhone || '—')],
            ['Locality & Landmark', r => `<b>${esc(r.locality || '—')}</b><small class="mu" style="display:block">${esc(r.landmark ? 'Near ' + r.landmark : '—')}</small>`],
            ['Complete Address & PIN', r => `<small>${esc(r.address + (r.pincode ? ' - ' + r.pincode : ''))}</small>`],
            ['AC Units', r => `${r.salesCount} unit${r.salesCount === 1 ? '' : 's'}`],
            ['Status', r => B(r.active ? 'Active' : 'Inactive')]
        ],
        open: id => go('customers/' + id)
    },
    products: {
        t: 'AC Products',
        s: 'Minimal AC specifications catalog (brand, model, serials, specs). Strictly no price.',
        add: ['Add AC Model', 'prod-new'],
        chips: ['All', 'Daikin', 'LG', 'Voltas', 'Hitachi', 'Blue Star', 'Lloyd'],
        chip: (r, c) => (c === 'All' ? true : r.brand.toLowerCase() === c.toLowerCase()),
        rows: () => S.products.map(p => {
            const inStock = (p.units || []).filter(u => u.st !== 'Sold').length;
            const sold = (p.units || []).filter(u => u.st === 'Sold').length;
            return { ...p, inStock, sold };
        }),
        cols: [
            ['AC Brand & Model', r => `<div class="nm"><span class="av" style="background:var(--acs);color:var(--ac)">${esc(r.brand.slice(0, 2))}</span><span><b>${esc(r.brand)} ${esc(r.model)}</b><small class="mu" style="display:block">${esc(r.name)}</small></span></div>`],
            ['Capacity', r => `<span class="b">${esc(r.capacity || '1.5 Ton')}</span>`],
            ['Star Rating', r => `<b>${esc(r.star || '5 Star')}</b>`],
            ['Inverter Type', r => esc(r.invType || 'Inverter')],
            ['Condenser & Gas', r => `${esc(r.condenser || 'Copper')} · ${esc(r.gas || 'R32')}`],
            ['Available Stock', r => `<b style="color:var(--ok)">${r.inStock}</b> in stock <small class="mu">(${r.sold} sold)</small>`]
        ],
        open: id => go('products/' + id)
    },
    invoices: {
        t: 'Invoices',
        s: 'Official store tax invoices and 2-service complimentary warranty certificates.',
        chips: ['All', 'This Month', 'Last Month'],
        chip: (r, c) => {
            if (c === 'This Month') return r.date.startsWith(D(0).slice(0, 7));
            if (c === 'Last Month') {
                const prevMonth = cdd(D(0).slice(0, 7) + '-01', -1).slice(0, 7);
                return r.date.startsWith(prevMonth);
            }
            return true;
        },
        rows: () => S.invoices.map(i => {
            const s = S.sales.find(x => x.id === i.saleId) || {};
            const c = cust(i.cid);
            return { ...i, custName: c.name, custPhone: c.phone, modelStr: `${i.brand} ${i.model}`, srv1: s.srv1Date, srv2: s.srv2Date };
        }),
        cols: [
            ['Invoice #', r => `<b>${esc(r.id)}</b><small class="mu" style="display:block">${fd(r.date)}</small>`],
            ['Customer', r => `<b>${esc(r.custName)}</b><small class="mu" style="display:block">${esc(r.custPhone)}</small>`],
            ['AC Unit & Serial', r => `${esc(r.modelStr)}<small class="mu" style="display:block">S/N: ${esc(r.sn)}</small>`],
            ['Shop Branch', r => esc(r.shopName || S.set.store)],
            ['1st Service Due', r => fd(r.srv1)],
            ['2nd Service Due', r => fd(r.srv2)],
            ['Status', () => B('Delivered')]
        ],
        open: id => go('invoices/' + id)
    },
    automations: {
        t: 'WhatsApp Automations',
        s: 'Pre-configured WhatsApp workflow use cases with automatic triggers and instant delivery simulation.',
        chips: ['All', 'Active', 'Paused'],
        chip: (r, c) => (c === 'All' ? true : c === 'Active' ? r.on : !r.on),
        rows: () => S.automations.map(a => ({ ...a, status: a.on ? 'Active' : 'Paused' })),
        cols: [
            ['Workflow Use Case', r => `<div style="max-width:320px"><b>${esc(r.name)}</b><small class="mu" style="display:block;white-space:normal;margin-top:2px">${esc(r.body)}</small></div>`],
            ['Trigger Condition', r => `<span class="tag-pill">${esc(r.trig)}</span>`],
            ['Channel', () => '<span style="font-weight:600;color:#10b981;display:flex;align-items:center;gap:4px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>WhatsApp</span>'],
            ['Lead Time', r => r.lead ? `${r.lead} days prior` : 'Instant on event'],
            ['Sent Count', r => `<b>${r.sentCount || 0}</b> delivered`],
            ['Active', r => `<button class="sw" role="switch" aria-checked="${r.on}" aria-label="Toggle ${esc(r.name)}" data-act="auto-toggle" data-id="${r.id}"></button>`]
        ],
        open: id => autoEditM(id)
    }
};

P.products.open = id => go('products/' + id);
P.customers.open = id => go('customers/' + id);
P.invoices.open = id => go('invoices/' + id);
P.users.open = id => go('users/' + id);


(function () {
    const API_BASE = '/api';
    let csrfToken = '';
    let apiReady = false;

    async function request(path, options = {}) {
        const opts = Object.assign({
            method: 'GET',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
            },
        }, options);

        if (opts.body && !(opts.body instanceof FormData)) {
            opts.headers['Content-Type'] = 'application/json';
            if (typeof opts.body !== 'string') {
                opts.body = JSON.stringify(opts.body);
            }
        }

        if (csrfToken && !['GET', 'HEAD'].includes(opts.method.toUpperCase())) {
            opts.headers['X-CSRF-TOKEN'] = csrfToken;
        }

        const res = await fetch(API_BASE + path, opts);
        let data = null;
        try {
            data = await res.json();
        } catch (e) { }

        if (data && data.csrfToken) {
            csrfToken = data.csrfToken;
        }

        if (!res.ok) {
            const err = new Error((data && data.message) || `Request failed (${res.status})`);
            err.status = res.status;
            err.data = data;
            throw err;
        }
        return data;
    }

    const API = {
        get isReady() { return apiReady; },
        get isBooting() { return booting; },
        isRouteLoading,
        getCsrf: () => request('/csrf-token'),
        login: (email, password, remember = true) =>
            request('/auth/login', { method: 'POST', body: { email, password, remember } }),
        logout: () => request('/auth/logout', { method: 'POST' }),
        me: () => request('/auth/me'),
        bootstrap: () => request('/bootstrap'),

        customers: {
            list: (q = '') => request('/customers' + (q ? `?q=${encodeURIComponent(q)}` : '')),
            create: (payload) => request('/customers', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/customers/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            remove: (id) => request(`/customers/${encodeURIComponent(id)}`, { method: 'DELETE' }),
        },

        catalog: {
            brands: () => request('/catalog/brands'),
            models: (params = {}) => {
                const qs = new URLSearchParams();
                Object.entries(params).forEach(([k, v]) => {
                    if (v !== undefined && v !== null && String(v).trim() !== '') {
                        qs.set(k, String(v).trim());
                    }
                });
                return request('/catalog/models' + (qs.toString() ? `?${qs.toString()}` : ''));
            },
            create: (payload) => request('/catalog/models', { method: 'POST', body: payload }),
        },

        reports: {
            modelPerformance: () => request('/reports/model-performance'),
        },

        products: {
            list: () => request('/products'),
            create: (payload) => request('/products', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/products/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            remove: (id) => request(`/products/${encodeURIComponent(id)}`, { method: 'DELETE' }),
            addUnit: (id, sn, st = 'In stock') =>
                request(`/products/${encodeURIComponent(id)}/units`, { method: 'POST', body: { sn, st } }),
            deleteUnit: (id, sn) =>
                request(`/products/${encodeURIComponent(id)}/units/${encodeURIComponent(sn)}`, { method: 'DELETE' }),
        },

        sales: {
            list: () => request('/sales'),
            create: (payload) => request('/sales', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/sales/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            updateService: (id, num, payload) =>
                request(`/sales/${encodeURIComponent(id)}/service/${num}`, { method: 'PATCH', body: payload }),
            sendFeedbackPrompt: (id, num) =>
                request(`/sales/${encodeURIComponent(id)}/service/${num}/feedback`, { method: 'POST' }),
            recordFeedback: (id, num, payload) =>
                request(`/sales/${encodeURIComponent(id)}/service/${num}/review`, { method: 'POST', body: payload }),
            uploadImages: (id, files) => {
                const fd = new FormData();
                Array.from(files).forEach(f => fd.append('images[]', f));
                return request(`/sales/${encodeURIComponent(id)}/images`, { method: 'POST', body: fd });
            },
            deleteImage: (id, imageId) =>
                request(`/sales/${encodeURIComponent(id)}/images/${imageId}`, { method: 'DELETE' }),
            remove: (id) => request(`/sales/${encodeURIComponent(id)}`, { method: 'DELETE' }),
        },

        invoices: {
            list: () => request('/invoices'),
            update: (id, payload) => request(`/invoices/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
        },

        whatsapp: {
            settings: () => request('/whatsapp/settings'),
            updateSettings: (payload) => request('/whatsapp/settings', { method: 'PUT', body: payload }),
            automations: () => request('/whatsapp/automations'),
            updateAutomation: (id, payload) =>
                request(`/whatsapp/automations/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            deleteAutomation: (id) =>
                request(`/whatsapp/automations/${encodeURIComponent(id)}`, { method: 'DELETE' }),
            templates: () => request('/whatsapp/templates'),
            syncTemplates: () => request('/whatsapp/templates/sync', { method: 'POST' }),
            createTemplate: (payload) => request('/whatsapp/templates', { method: 'POST', body: payload }),
            updateTemplate: (id, payload) =>
                request(`/whatsapp/templates/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            deleteTemplate: (id) => request(`/whatsapp/templates/${encodeURIComponent(id)}`, { method: 'DELETE' }),
            campaigns: () => request('/whatsapp/campaigns'),
            createCampaign: (payload) => request('/whatsapp/campaigns', { method: 'POST', body: payload }),
            messages: () => request('/whatsapp/messages'),
            sendMessage: (payload) => request('/whatsapp/messages', { method: 'POST', body: payload }),
        },

        users: {
            list: () => request('/users'),
            create: (payload) => request('/users', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/users/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            remove: (id) => request(`/users/${encodeURIComponent(id)}`, { method: 'DELETE' }),
        },

        settings: {
            get: () => request('/settings'),
            update: (payload) => request('/settings', { method: 'PUT', body: payload }),
        },
        markNotificationsRead: (keys) =>
            request('/notifications/read', { method: 'POST', body: { keys } }),
        addFeed: (t, k = 'system', p = '') =>
            request('/feed', { method: 'POST', body: { t, k, p } }),

        showLoginView,
        showOfflineView,
        hideLoginView,
        hydrateState,
        loadModule,
        ensureRouteData,
        dashboard: {
            summary: () => request('/dashboard/summary'),
        },
        boot,
    };

    const loadedModules = new Set();
    const inFlightModules = new Map();
    let booting = true;

    function isRouteLoading(page) {
        if (booting) return true;
        const key = String(page || 'overview').split('/')[0];
        const mods = ROUTE_MODULES[key] || [];
        return mods.some(m => canViewModule(m) && !loadedModules.has(m));
    }

    function canViewModule(mod) {
        if (typeof currentUser === 'undefined' || !currentUser) return false;
        if (currentUser.status && currentUser.status !== 'Active') return false;
        if (currentUser.preset === 'admin') return true;
        const p = currentUser.permissions && currentUser.permissions[mod];
        return !!(p && p.enabled && p.view);
    }

    function ensureStateArrays() {
        if (typeof S === 'undefined') return;
        const arrKeys = ['customers', 'products', 'sales', 'invoices', 'automations', 'templates', 'campaigns', 'msgs', 'feed', 'read', 'users'];
        arrKeys.forEach(k => { if (!Array.isArray(S[k])) S[k] = []; });
        if (!S.whatsapp || typeof S.whatsapp !== 'object') S.whatsapp = {};
    }

    function loadModule(mod, force = false) {
        if (!apiReady || !canViewModule(mod)) return Promise.resolve(false);
        if (!force && loadedModules.has(mod)) return Promise.resolve(true);
        if (!force && inFlightModules.has(mod)) return inFlightModules.get(mod);

        let task;
        switch (mod) {
            case 'customers':
                task = API.customers.list().then(rows => { if (typeof S !== 'undefined') S.customers = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'products':
                task = API.products.list().then(rows => { if (typeof S !== 'undefined') S.products = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'sales':
                task = API.sales.list().then(rows => { if (typeof S !== 'undefined') S.sales = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'invoices':
                task = API.invoices.list().then(rows => { if (typeof S !== 'undefined') S.invoices = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'users':
                task = API.users.list().then(rows => { if (typeof S !== 'undefined') S.users = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'automations':
                task = Promise.allSettled([
                    API.whatsapp.settings(),
                    API.whatsapp.automations(),
                    API.whatsapp.templates(),
                    API.whatsapp.campaigns(),
                    API.whatsapp.messages(),
                ]).then(([waSet, autos, tpls, camps, msgs]) => {
                    if (typeof S === 'undefined') return;
                    if (waSet.status === 'fulfilled' && waSet.value) S.whatsapp = waSet.value;
                    if (autos.status === 'fulfilled' && Array.isArray(autos.value)) S.automations = autos.value;
                    if (tpls.status === 'fulfilled' && Array.isArray(tpls.value)) S.templates = tpls.value;
                    if (camps.status === 'fulfilled' && Array.isArray(camps.value)) S.campaigns = camps.value;
                    if (msgs.status === 'fulfilled' && Array.isArray(msgs.value)) S.msgs = msgs.value;
                });
                break;
            default:
                return Promise.resolve(false);
        }

        const p = task
            .then(() => {
                loadedModules.add(mod);
                return true;
            })
            .catch(() => false)
            .finally(() => {
                inFlightModules.delete(mod);
            });

        inFlightModules.set(mod, p);
        return p;
    }

    const ROUTE_MODULES = {
        overview: ['sales', 'customers', 'products', 'invoices'],
        calendar: ['sales', 'customers'],
        reports: ['sales', 'customers', 'products'],
        customers: ['customers', 'sales'],
        products: ['products', 'sales'],
        sales: ['sales', 'customers', 'products', 'invoices'],
        invoices: ['invoices', 'sales', 'customers'],
        automations: ['automations', 'customers', 'sales'],
        users: ['users'],
        notifications: ['sales', 'customers'],
    };

    function ensureRouteData(page, rerenderOnUpdate = true) {
        const key = String(page || 'overview').split('/')[0];
        const mods = ROUTE_MODULES[key] || [];
        const pending = mods.filter(m => canViewModule(m) && !loadedModules.has(m));
        if (!pending.length) return Promise.resolve(false);

        return Promise.allSettled(pending.map(m => loadModule(m))).then(() => {
            if (rerenderOnUpdate && typeof render === 'function') render(true);
            return true;
        });
    }

    function applyState(payload) {
        if (!payload) return;
        if (payload.csrfToken) csrfToken = payload.csrfToken;
        if (payload.user && typeof currentUser !== 'undefined') {
            currentUser = payload.user;
        }
        if (payload.state && typeof S !== 'undefined') {
            Object.assign(S, payload.state);
        }
        ensureStateArrays();
        if (payload.state && payload.state.set && payload.state.set.theme) {
            document.documentElement.setAttribute('data-theme', payload.state.set.theme);
        }
        apiReady = true;
    }

    function showLoginView(errMsg = '') {
        const lv = document.getElementById('login-view');
        const app = document.getElementById('app');
        const bn = document.getElementById('bn');
        if (app) app.style.display = 'none';
        if (bn) bn.style.display = 'none';
        if (!lv) return;

        lv.className = 'mp-login-ov';
        lv.removeAttribute('style');
        const eyeOpenSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
        const eyeOffSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19M1 1l22 22"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/></svg>';
        lv.innerHTML = `
            <div class="mp-login-card">
                <div class="mp-login-brand">
                    <img src="assets/store.webp" alt="Mobile Point" width="40" height="40" class="mp-login-logo">
                    <div>
                        <div class="mp-login-title">Mobile Point AC Care</div>
                        <div class="mp-login-sub">Sign in to manage sales &amp; services</div>
                    </div>
                </div>
                <div id="login-err" class="mp-login-err${errMsg ? '' : ' is-hidden'}">${errMsg ? esc(errMsg) : ''}</div>
                <form id="mp-login-form" class="mp-login-form">
                    <label class="mp-login-field">
                        <span>Email Address</span>
                        <input type="email" name="email" required autocomplete="email" placeholder="Enter your email address" class="mp-login-input">
                    </label>
                    <label class="mp-login-field">
                        <span>Password</span>
                        <div class="mp-pwd-wrap">
                            <input type="password" name="password" id="mp-login-pwd" required autocomplete="current-password" placeholder="Enter your password" class="mp-login-input mp-login-pwd-input">
                            <button type="button" id="mp-login-pwd-toggle" class="mp-pwd-eye" aria-label="Toggle password visibility">${eyeOpenSvg}</button>
                        </div>
                    </label>
                    <button type="submit" id="mp-login-btn" class="btn pri mp-login-btn">
                        Sign In
                    </button>
                </form>
            </div>
        `;

        const pwdInput = document.getElementById('mp-login-pwd');
        const pwdToggle = document.getElementById('mp-login-pwd-toggle');
        if (pwdInput && pwdToggle) {
            pwdToggle.addEventListener('click', () => {
                const showing = pwdInput.type === 'text';
                pwdInput.type = showing ? 'password' : 'text';
                pwdToggle.innerHTML = showing ? eyeOpenSvg : eyeOffSvg;
            });
        }

        const form = document.getElementById('mp-login-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('mp-login-btn');
            const errEl = document.getElementById('login-err');
            if (typeof setBtnLoading === 'function') setBtnLoading(btn, true, 'Signing in...');
            else { btn.disabled = true; btn.textContent = 'Signing in...'; }
            if (errEl) errEl.classList.add('is-hidden');

            try {
                const email = form.email.value.trim();
                const password = form.password.value;
                await API.login(email, password, true);
                await hydrateState();
                hideLoginView();
                if (typeof render === 'function') render();
                if (typeof toast === 'function') toast('Welcome back, ' + (currentUser?.name || 'User'), 'ok');
            } catch (err) {
                if (errEl) {
                    errEl.textContent = err.message || 'Sign in failed';
                    errEl.classList.remove('is-hidden');
                }
            } finally {
                if (typeof setBtnLoading === 'function') setBtnLoading(btn, false);
                else { btn.disabled = false; btn.textContent = 'Sign In'; }
            }
        });
    }

    function hideLoginView() {
        const lv = document.getElementById('login-view');
        const app = document.getElementById('app');
        const bn = document.getElementById('bn');
        if (lv) lv.style.display = 'none';
        if (app) app.style.display = '';
        if (bn) bn.style.display = '';
    }

    function showOfflineView(message = '') {
        const lv = document.getElementById('login-view');
        const app = document.getElementById('app');
        const bn = document.getElementById('bn');
        if (app) app.style.display = 'none';
        if (bn) bn.style.display = 'none';
        if (!lv) return;

        const desc = message || "We're unable to reach Mobile Point AC Care right now. Please make sure the application is open from its hosted URL and try again in a moment.";
        lv.style.cssText = 'display:flex;position:fixed;inset:0;z-index:9999;align-items:center;justify-content:center;padding:24px;background:var(--bg,#f4f6f9);';
        lv.innerHTML = `
            <div style="width:100%;max-width:420px;background:var(--card,#fff);border:1px solid var(--bd,#e5e7eb);border-radius:16px;padding:32px 28px;text-align:center;box-shadow:0 20px 45px rgba(15,23,42,.08)">
                <div style="width:52px;height:52px;border-radius:14px;background:#fef2f2;color:#dc2626;display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 9v4"/><path d="M12 17h.01"/>
                        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/>
                    </svg>
                </div>
                <div style="font-size:19px;font-weight:700;color:var(--tx,#0f172a);margin-bottom:8px">Unable to connect</div>
                <p style="font-size:13.5px;line-height:1.55;color:var(--mu,#64748b);margin:0 0 22px">${desc}</p>
                <button type="button" id="mp-retry-btn" class="btn pri" style="height:40px;padding:0 22px;justify-content:center;font-weight:600">
                    Try again
                </button>
            </div>
        `;
        const retryBtn = document.getElementById('mp-retry-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                retryBtn.disabled = true;
                retryBtn.textContent = 'Reconnecting...';
                boot();
            });
        }
    }

    async function hydrateState() {
        loadedModules.clear();
        inFlightModules.clear();
        const bootData = await API.bootstrap();
        applyState(bootData);

        const activePage = (typeof location !== 'undefined' && location.hash)
            ? location.hash.replace(/^#/, '')
            : 'overview';
        await ensureRouteData(activePage, false);

        // Background-load remaining permitted modules so subsequent tab switches feel instant
        setTimeout(() => {
            ['customers', 'products', 'sales', 'invoices', 'automations', 'users'].forEach(m => {
                if (canViewModule(m) && !loadedModules.has(m)) loadModule(m);
            });
        }, 0);

        return bootData;
    }

    async function boot() {
        booting = true;
        if (!/^https?:$/i.test(window.location.protocol)) {
            booting = false;
            showOfflineView("Please open Mobile Point AC Care from its application URL to sign in and view live records.");
            return;
        }
        if (typeof render === 'function') render();
        try {
            await hydrateState();
            booting = false;
            hideLoginView();
            if (typeof render === 'function') render();
        } catch (err) {
            booting = false;
            if (err && err.status === 401) {
                showLoginView();
            } else {
                showOfflineView("We couldn't load your workspace right now. Please check your connection and try again in a moment.");
            }
        }
    }

    window.API = API;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        setTimeout(boot, 0);
    }
})();


let DB_SRV_FILTER = 'all';
let DB_RANGE = 'all';

function mpdGetDateRange(key) {
    const today = D(0);
    if (key === 'today') return { start: today, end: today, label: 'Today' };
    if (key === '7d') return { start: cdd(today, -6), end: today, label: 'Last 7 days' };
    if (key === '30d') return { start: cdd(today, -29), end: today, label: 'Last 30 days' };
    if (key === 'month') return { start: today.slice(0, 7) + '-01', end: today, label: 'This month' };
    if (key === '90d') return { start: cdd(today, -89), end: today, label: 'Last 90 days' };
    if (key === 'year') return { start: today.slice(0, 4) + '-01-01', end: today, label: 'This year' };
    return { start: '', end: '', label: 'All time' };
}

const MPD_BRAND_COLORS = ['#7C3AED', '#229BFF', '#00C292', '#F59E0B', '#FF5C93', '#6366F1'];

function mpdDaysDiff(dateStr) {
    if (!dateStr) return 9999;
    return Math.round((new Date(dateStr + 'T00:00:00Z') - new Date(D(0) + 'T00:00:00Z')) / 864e5);
}

function mpdAcIcon() {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M6 10h12M6 17c1 1 2 2 2 3M12 17c0 1.2 0 2 0 3M18 17c-1 1-2 2-2 3"/></svg>`;
}

function mpdWaIcon() {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
}

function mpdBarChart(trendItems, opts = {}) {
    const mx = Math.max(2, ...trendItems.map(x => x.v));
    const step = mx <= 4 ? 1 : Math.ceil(mx / 4);
    const top = step * (mx <= 4 ? mx : 4);
    const ticks = [];
    for (let v = top; v >= 0; v -= step) ticks.push(v);

    return `<div class="mpd-barchart">
        <div class="mpd-bc-plot">
            <div class="mpd-bc-grid">
                ${ticks.map(v => `<div class="mpd-bc-line"><em>${v}</em></div>`).join('')}
            </div>
            <div class="mpd-bc-bars">
                ${trendItems.map(m => {
                    const pct = top > 0 && m.v > 0 ? Math.max(4, (m.v / top) * 100) : 0;
                    const tipTitle = `${m.label} ${m.ym.slice(0, 4)}`;
                    const tipVal = `${m.v} ${m.v === 1 ? 'unit' : 'units'}`;
                    return `<div class="mpd-bc-col" data-ctip-title="${esc(tipTitle)}" data-ctip-label="AC sales" data-ctip-val="${esc(tipVal)}" data-ctip-color="#4F46E5">
                        ${opts.showValues ? `<span class="mpd-bc-val">${m.v}</span>` : ''}
                        ${m.v > 0 ? `<div class="mpd-bc-bar" style="height:${pct}%"></div>` : ''}
                    </div>`;
                }).join('')}
            </div>
        </div>
        <div class="mpd-bc-labels">
            ${trendItems.map(m => `<span>${esc(m.label)}</span>`).join('')}
        </div>
    </div>`;
}

function mpdDonut(items, total) {
    if (!total || !items.length) return '<div class="empty">No sales data yet</div>';
    const r = 68;
    const C = 2 * Math.PI * r;
    const gap = items.length > 1 ? 4.5 : 0;
    let off = 0;

    const segs = items.map((x, idx) => {
        const len = Math.max(0, (x.v / total) * C - gap);
        const pct = Math.round((x.v / total) * 100);
        const s = `<circle class="mpd-donut-seg" data-di="${idx}" cx="100" cy="100" r="${r}" fill="none" stroke="${x.c}" stroke-width="30" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 100 100)" data-ctip-title="${esc(x.l)}" data-ctip-label="Share" data-ctip-val="${x.v} ${x.v === 1 ? 'unit' : 'units'} · ${pct}%" data-ctip-color="${x.c}" data-dval="${x.v}" data-dlbl="${esc(x.l)}"/>`;
        off += (x.v / total) * C;
        return s;
    }).join('');

    return `<div class="mpd-donut-wrap" data-total="${total}">
        <svg class="mpd-donut-svg" viewBox="0 0 200 200" role="img" aria-label="Sales by brand">
            <circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--bg)" stroke-width="30"/>
            ${segs}
            <text class="mpd-dc-num" x="100" y="96" text-anchor="middle">${total}</text>
            <text class="mpd-dc-unit" x="100" y="118" text-anchor="middle">${total === 1 ? 'unit' : 'units'}</text>
        </svg>
        <ul class="mpd-donut-leg">
            ${items.map((x, idx) => {
                const pct = Math.round((x.v / total) * 100);
                return `<li data-di="${idx}" data-ctip-title="${esc(x.l)}" data-ctip-label="Share" data-ctip-val="${x.v} ${x.v === 1 ? 'unit' : 'units'} · ${pct}%" data-ctip-color="${x.c}" data-dval="${x.v}" data-dlbl="${esc(x.l)}">
                    <span class="mpd-donut-dot" style="background:${x.c}"></span>
                    <span class="mpd-donut-name">${esc(x.l)}</span>
                    <span class="mpd-donut-val">${x.v} ${x.v === 1 ? 'unit' : 'units'} · ${pct}%</span>
                </li>`;
            }).join('')}
        </ul>
    </div>`;
}

function mpdDueUrgency(diffDays) {
    if (diffDays < 0) return { cls: 'er', label: `${Math.abs(diffDays)}d overdue` };
    if (diffDays === 0) return { cls: 'er', label: 'Due today' };
    if (diffDays <= 30) return { cls: 'wa', label: `In ${diffDays} ${diffDays === 1 ? 'day' : 'days'}` };
    return null;
}

function dashDrawer(saleId, srvType) {
    const s = sale(saleId);
    if (!s) return;
    const c = cust(s.cid) || {};
    const p = S.products.find(x => x.id === s.pid) || {};
    const installed = s.installDate && s.installDate <= D(0);
    const focusSrv = srvType === '2' ? 2 : srvType === '1' ? 1 : 0;
    const custName = s.custName || c.name || 'Customer';
    const initials = custName.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const waPhone = s.custPhone || c.phone || '';
    const altPhone = s.custAltPhone || c.altPhone || '';
    const waDigits = String(waPhone).replace(/\D/g, '');
    const waHref = waDigits ? `https://wa.me/${waDigits.length === 10 ? '91' + waDigits : waDigits}` : '';
    const rawAddr = s.custAddress || c.address || '';
    const pin = s.custPincode || c.pincode || '';
    const fullAddr = rawAddr ? (pin && !rawAddr.includes(pin) ? `${rawAddr}, ${pin}` : rawAddr) : (s.custLocality || c.locality || '—');
    const rawBranch = s.shopName || S.set.store || '';
    const shortBranch = rawBranch
        .replace(/^Mobile Point\s*(AC\s*Care)?\s*[-–]?\s*/i, '')
        .replace(/^AC\s*Care\s*[-–]?\s*/i, '')
        .replace(/\s*\(main\s*branch\)\s*$/i, '')
        .replace(/\s+branch$/i, '')
        .trim() || rawBranch;
    const tech = s.technician || `${s.brand} authorised team`;

    const srvMeta = (dt, status) => {
        if (status === 'Completed') return { cls: 'ok', lbl: 'Completed' };
        if (dt && dt < D(0)) return { cls: 'bad', lbl: 'Overdue' };
        if (dt && dt <= D(30)) return { cls: 'warn', lbl: 'Due soon' };
        return { cls: 'up', lbl: 'Upcoming' };
    };
    const m1 = srvMeta(s.srv1Date, s.srv1Status);
    const m2 = srvMeta(s.srv2Date, s.srv2Status);

    const wrenchSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
    const checkCircSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`;
    const userSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></svg>`;
    const pinSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const acSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M6 10h12M7 18c0-1 1-1.5 1-2.5M12 19c0-1 1-1.5 1-2.5M17 18c0-1 1-1.5 1-2.5"/></svg>`;
    const copySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    const calSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`;
    const fileSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`;
    const moreSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`;

    const existing = $('#mpd-drawer-root');
    if (existing) existing.remove();

    const root = document.createElement('div');
    root.id = 'mpd-drawer-root';
    root.className = 'mpd-drawer-ov';
    root.dataset.act = 'dash-drawer-ovl';
    root.innerHTML = `<aside class="mpd-drawer mpdr" role="dialog" aria-modal="true" aria-label="Customer and AC details">
        <div class="mpdr-hd">
            <div class="mpdr-hd-l">
                <span class="mpdr-av">${esc(initials)}</span>
                <div class="mpdr-hd-txt">
                    <h3>${esc(custName)}</h3>
                    <small>${esc(s.id)} · ${fdt(s.date)}</small>
                </div>
            </div>
            <button type="button" class="mpdr-x" data-act="dash-drawer-close" aria-label="Close drawer">×</button>
        </div>

        <div class="mpdr-body">
            <div class="mpdr-inst ${installed ? 'ok' : 'pend'}">
                <div class="mpdr-inst-top">
                    <span class="mpdr-inst-lbl">${installed ? checkCircSvg : wrenchSvg}<b>${installed ? 'Installation completed' : 'Installation pending'}</b></span>
                    <span class="mpdr-inst-dt">${s.installDate ? fdt(s.installDate) : 'Not scheduled'}</span>
                </div>
                <dl class="mpdr-inst-kv">
                    <dt>Technician</dt><dd>${esc(tech)}</dd>
                    <dt>Branch</dt><dd>${esc(shortBranch)}</dd>
                </dl>
            </div>

            <section class="mpdr-sec">
                <div class="mpdr-sec-hd">
                    <div class="mpdr-sec-t">${userSvg}<span>Customer details</span></div>
                    ${waHref ? `<a class="mpdr-wa" href="${esc(waHref)}" target="_blank" rel="noopener">${mpdWaIcon()}<span>WhatsApp</span></a>` : ''}
                </div>
                <div class="mpdr-phones">
                    <div class="mpdr-phone-col">
                        <span class="mpdr-lbl">WhatsApp</span>
                        <b>${esc(waPhone || '—')}</b>
                    </div>
                    ${altPhone ? `<div class="mpdr-phone-col mpdr-phone-div">
                        <span class="mpdr-lbl">Alternate</span>
                        <b>${esc(altPhone)}</b>
                    </div>` : ''}
                </div>
                <div class="mpdr-addr">
                    ${pinSvg}
                    <span>${esc(fullAddr)}</span>
                </div>
            </section>

            <section class="mpdr-sec">
                <div class="mpdr-ac-hd">
                    <span class="mpdr-ac-ico">${acSvg}</span>
                    <div>
                        <h4>${esc(s.brand)} ${esc(s.model)}</h4>
                        <small>${esc([p.capacity, p.star].filter(Boolean).join(' · ') || 'Split AC')}</small>
                    </div>
                </div>
                <dl class="mpdr-ac-kv">
                    <dt>Serial number</dt>
                    <dd>
                        <span class="mpdr-sn-pill">
                            <span>${esc(s.sn || '—')}</span>
                            ${s.sn ? `<button type="button" class="pd-copy-btn" data-act="pd-copy-sn" data-sn="${esc(s.sn)}" title="Copy serial number" aria-label="Copy serial number">${copySvg}</button>` : ''}
                        </span>
                    </dd>
                    <dt>Warranty</dt>
                    <dd>${esc(p.warranty || '1 year comprehensive + 10 years compressor')}</dd>
                </dl>
            </section>

            <section class="mpdr-sec mpdr-sec-last">
                <div class="mpdr-sec-t mpdr-srv-hd">${calSvg}<span>Free service schedule</span></div>
                <div class="mpdr-srv-list">
                    <div class="mpdr-srv-row${focusSrv === 1 ? ' focus' : ''}">
                        <span class="mpdr-srv-num">1</span>
                        <span class="mpdr-srv-name">First service</span>
                        <span class="mpdr-srv-dt">${fdt(s.srv1Date)}</span>
                        <span class="mpdr-srv-pill ${m1.cls}">${m1.lbl}</span>
                        <button type="button" class="stg-ico-btn mpdr-more" data-act="sd-srv-more" data-id="${esc(s.id)}" data-type="1" aria-label="First service options">${moreSvg}</button>
                    </div>
                    <div class="mpdr-srv-row${focusSrv === 2 ? ' focus' : ''}">
                        <span class="mpdr-srv-num">2</span>
                        <span class="mpdr-srv-name">Second service</span>
                        <span class="mpdr-srv-dt">${fdt(s.srv2Date)}</span>
                        <span class="mpdr-srv-pill ${m2.cls}">${m2.lbl}</span>
                        <button type="button" class="stg-ico-btn mpdr-more" data-act="sd-srv-more" data-id="${esc(s.id)}" data-type="2" aria-label="Second service options">${moreSvg}</button>
                    </div>
                </div>
            </section>
        </div>

        <div class="mpdr-ft">
            ${s.invId
                ? `<button type="button" class="mpd-btn mpd-btn-out mpdr-inv-btn" data-act="nav" data-p="invoices/${esc(s.invId)}">${fileSvg}<span>Invoice ${esc(s.invId)}</span></button>`
                : `<button type="button" class="mpd-btn mpd-btn-out mpdr-inv-btn" data-act="dash-drawer-close">Close</button>`}
            <button type="button" class="mpd-btn mpd-btn-pri mpdr-open-btn" data-act="dash-open-sale" data-id="${esc(s.id)}">Open full sale${mpArrUpRight}</button>
        </div>
    </aside>`;
    document.body.appendChild(root);
}

function closeDashDrawer() {
    const el = $('#mpd-drawer-root');
    if (el) el.remove();
}

function overview() {
    const todayObj = new Date();
    const todayDate = `${todayObj.toLocaleDateString('en-IN', { weekday: 'short' })}, ${todayObj.getDate()} ${todayObj.toLocaleDateString('en-IN', { month: 'short' })} ${todayObj.getFullYear()}`;
    const range = mpdGetDateRange(DB_RANGE);
    const inRange = (dt) => {
        if (!dt) return false;
        if (range.start && dt < range.start) return false;
        if (range.end && dt > range.end) return false;
        return true;
    };

    const filteredSales = DB_RANGE === 'all' ? S.sales : S.sales.filter(s => inRange(s.date));
    const totalSales = filteredSales.length;
    const filteredCustIds = new Set(filteredSales.map(s => s.cid).filter(Boolean));
    const totalCustomers = DB_RANGE === 'all' ? S.customers.length : filteredCustIds.size;

    const currentYm = D(0).slice(0, 7);
    const remindDays = S.set.remindDays || 14;
    const srvInScope = (dt) => DB_RANGE === 'all' ? (dt && dt.startsWith(currentYm)) : inRange(dt);

    let srvScopeTotal = 0;
    let srvScopeDone = 0;
    const allPendingServices = [];
    S.sales.forEach(s => {
        const c = cust(s.cid) || {};
        if (srvInScope(s.srv1Date)) {
            srvScopeTotal++;
            if (s.srv1Status === 'Completed') srvScopeDone++;
        }
        if (srvInScope(s.srv2Date)) {
            srvScopeTotal++;
            if (s.srv2Status === 'Completed') srvScopeDone++;
        }
        if (s.srv1Status !== 'Completed') {
            allPendingServices.push({ sale: s, cust: c, num: '1', type: '1st Free Service', date: s.srv1Date, diff: mpdDaysDiff(s.srv1Date), status: s.srv1Status });
        }
        if (s.srv2Status !== 'Completed') {
            allPendingServices.push({ sale: s, cust: c, num: '2', type: '2nd Free Service', date: s.srv2Date, diff: mpdDaysDiff(s.srv2Date), status: s.srv2Status });
        }
    });
    const srvScopePending = srvScopeTotal - srvScopeDone;
    const srvKpiLabel = DB_RANGE === 'all' ? 'Services this month' : `Services (${range.label})`;
    const srvKpiSub = srvScopeTotal > 0 ? `${srvScopeDone} done · ${srvScopePending} pending` : '';

    const waRemindersDue = allPendingServices.filter(u => {
        if (!u.date) return false;
        const rDate = cdd(u.date, -remindDays);
        return DB_RANGE === 'all' ? mpdDaysDiff(rDate) <= 30 : inRange(rDate);
    }).length;
    const waDueNow = allPendingServices.filter(u => u.date && mpdDaysDiff(cdd(u.date, -remindDays)) <= 0).length;
    const waKpiSub = waDueNow > 0 ? `${waDueNow} ready to send` : '';
    allPendingServices.sort((a, b) => a.date > b.date ? 1 : -1);

    const overdueCount = allPendingServices.filter(u => u.diff < 0).length;
    const todayCount = allPendingServices.filter(u => u.diff === 0).length;
    const next7Count = allPendingServices.filter(u => u.diff >= 0 && u.diff <= 7).length;
    const next30Count = allPendingServices.filter(u => u.diff >= 0 && u.diff <= 30).length;
    const due30Total = allPendingServices.filter(u => u.diff <= 30).length;

    let visibleServices = allPendingServices;
    if (DB_SRV_FILTER === 'overdue') visibleServices = allPendingServices.filter(u => u.diff < 0);
    else if (DB_SRV_FILTER === 'today') visibleServices = allPendingServices.filter(u => u.diff === 0);
    else if (DB_SRV_FILTER === '7d') visibleServices = allPendingServices.filter(u => u.diff >= 0 && u.diff <= 7);
    else if (DB_SRV_FILTER === '30d') visibleServices = allPendingServices.filter(u => u.diff <= 30);

    const srvDone = S.sales.reduce((acc, s) => acc + (s.srv1Status === 'Completed' ? 1 : 0) + (s.srv2Status === 'Completed' ? 1 : 0), 0);
    const srvTotal = totalSales * 2;

    const latestSales = [...filteredSales].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);

    const brandCounts = {};
    filteredSales.forEach(s => { brandCounts[s.brand] = (brandCounts[s.brand] || 0) + 1; });
    const unitsBrandCount = Object.keys(brandCounts).length;
    const unitsKpiSub = unitsBrandCount > 0 ? `${unitsBrandCount} ${unitsBrandCount === 1 ? 'brand' : 'brands'}` : '';
    const donutItems = Object.entries(brandCounts)
        .sort((a, b) => b[1] - a[1])
        .map(([brand, count], idx) => ({ l: brand, v: count, c: MPD_BRAND_COLORS[idx % MPD_BRAND_COLORS.length] }));

    const monthBuckets = {};
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth() - i);
        const ym = d.toISOString().slice(0, 7);
        const label = d.toLocaleDateString('en-IN', { month: 'short' });
        last6Months.push({ ym, label });
        monthBuckets[ym] = 0;
    }
    filteredSales.forEach(s => {
        const ym = (s.date || '').slice(0, 7);
        if (monthBuckets[ym] !== undefined) monthBuckets[ym]++;
    });
    const trendItems = last6Months.map(m => ({ ...m, v: monthBuckets[m.ym] || 0 }));
    const rangeLabel = last6Months.length
        ? `${last6Months[0].label} – ${last6Months[last6Months.length - 1].label} ${last6Months[last6Months.length - 1].ym.slice(0, 4)}`
        : 'Last 6 months';

    const filterTabs = [
        { id: 'all', label: 'All', count: allPendingServices.length },
        { id: 'overdue', label: 'Overdue', count: overdueCount, er: true },
        { id: 'today', label: 'Today', count: todayCount },
        { id: '7d', label: 'Next 7 days', count: next7Count },
        { id: '30d', label: 'Next 30 days', count: due30Total }
    ];

    const mobSrvCards = allPendingServices.slice(0, 6);
    const userIni = (typeof currentUser !== 'undefined' && currentUser && currentUser.name) ? ini(currentUser.name) : 'MP';
    const userTitle = (typeof currentUser !== 'undefined' && currentUser && currentUser.name) ? currentUser.name : 'Profile';

    return `<div class="pg mpd-page">
    <div class="mpd-mob-hero" style="background-image:url('assets/skyline.svg')">
        <div class="mpd-mob-top">
            <div class="mpd-mob-brand">
                <span class="mpd-mob-logo"><img src="assets/store.webp" alt="Mobile Point" width="38" height="38"></span>
                <div class="mpd-mob-btxt">
                    <b>Mobile Point AC Care</b>
                    <button type="button" class="mpd-mob-range-trig" data-act="dash-range-toggle-mob">
                        <span>${esc(range.label)}</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </button>
                </div>
            </div>
            <div class="mpd-mob-tacts">
                <button type="button" class="mpd-mob-bell" data-act="bell" aria-label="Notifications">
                    ${ic('bell')}
                    ${overdueCount > 0 || waDueNow > 0 ? '<span class="mpd-mob-dot"></span>' : ''}
                </button>
                <button type="button" class="mpd-mob-av" data-mob-user-menu="1" aria-haspopup="menu" aria-expanded="false" aria-label="${esc(userTitle)}" title="${esc(userTitle)}">${esc(userIni)}</button>
            </div>
        </div>
        <button type="button" class="mpd-mob-search" data-act="focus-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <span>Search customers, ACs or serials</span>
            <svg class="mpd-mob-scan" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M11 8v8M15 8v8M17 8v8"/></svg>
        </button>
    </div>

    <div class="mpd-mob-qa">
        <button type="button" class="mpd-qa-item" data-act="nav" data-p="sales/new">
            <span class="mpd-qa-img"><img src="assets/new-sale.webp" alt="New sale"></span>
            <b>New sale</b>
        </button>
        <button type="button" class="mpd-qa-item" data-act="nav" data-p="customers/new">
            <span class="mpd-qa-img"><img src="assets/add-customer.webp" alt="Add customer"></span>
            <b>Add customer</b>
        </button>
        <button type="button" class="mpd-qa-item" data-act="nav" data-p="products">
            <span class="mpd-qa-img"><img src="assets/stock.webp" alt="Stock"></span>
            <b>Stock</b>
        </button>
        <button type="button" class="mpd-qa-item" data-act="nav" data-p="invoices">
            <span class="mpd-qa-img"><img src="assets/invoices.webp" alt="Invoices"></span>
            <b>Invoices</b>
        </button>
    </div>

    <div class="mpd-mob-kpis">
        <button type="button" class="mpd-mk" data-act="dash-kpi" data-target="customers">
            <b>${totalCustomers}</b>
            <span>Customers</span>
        </button>
        <button type="button" class="mpd-mk" data-act="dash-kpi" data-target="sales" data-filter="All">
            <b>${totalSales}</b>
            <span>Units sold</span>
        </button>
        <button type="button" class="mpd-mk" data-act="dash-kpi" data-target="calendar" data-filter="pending">
            <b>${srvScopeTotal}</b>
            <span>${DB_RANGE === 'all' ? 'Services this month' : esc(range.label)}</span>
        </button>
        <button type="button" class="mpd-mk" data-act="dash-kpi" data-target="automations">
            <b>${waRemindersDue}</b>
            <span>Reminders</span>
        </button>
    </div>

    <div class="mpd-mob-srv">
        <div class="mpd-mob-sec-hd">
            <h2>Upcoming services</h2>
            <button type="button" class="mpd-mob-link" data-act="dash-kpi" data-target="calendar" data-filter="all">View all ${allPendingServices.length} ›</button>
        </div>
        ${mobSrvCards.length ? `<div class="mpd-mob-car" onscroll="const d=this.nextElementSibling;if(!d)return;const w=this.firstElementChild?this.firstElementChild.offsetWidth+12:1;const i=Math.round(this.scrollLeft/w);[...d.children].forEach((el,idx)=>el.classList.toggle('on',idx===i));">
            ${mobSrvCards.map(u => {
                const urg = mpdDueUrgency(u.diff);
                const name = u.cust.name || u.sale.custName;
                const loc = u.cust.locality || u.sale.custLocality || 'Vadodara';
                return `<div class="mpd-mob-scard" data-act="dash-drawer" data-id="${u.sale.id}" data-type="${u.num}">
                    <div class="mpd-mob-scard-l">
                        <div class="mpd-mob-scard-meta">
                            ${urg ? `<span class="mpd-urgent ${urg.cls}">${esc(urg.label)}</span>` : ''}
                            <span class="mpd-mob-scard-dt">${fd(u.date)}</span>
                        </div>
                        <b class="mpd-mob-scard-name">${esc(name)}</b>
                        <span class="mpd-mob-scard-sub">${esc(u.sale.brand)} · ${esc(loc)}</span>
                        <button type="button" class="mpd-mob-wa-btn" data-act="wa-remind" data-id="${u.sale.id}" data-type="${u.num}">${mpdWaIcon()} Send reminder</button>
                    </div>
                    <img class="mpd-mob-illus" src="assets/ac-service.webp" alt="AC service">
                </div>`;
            }).join('')}
        </div>
        ${mobSrvCards.length > 1 ? `<div class="mpd-mob-dots">${mobSrvCards.slice(0, 6).map((_, i) => `<span${i === 0 ? ' class="on"' : ''}></span>`).join('')}</div>` : ''}` : `<div class="empty">No upcoming services</div>`}
    </div>

    <div class="mpd-hd">
        <div class="mpd-hd-title">
            <h1>Dashboard</h1>
            <p class="mpd-hd-date">${esc(todayDate)}</p>
        </div>
        <div class="mpd-hd-acts">
            <div class="mpd-range-wrap" id="mpd-range-wrap">
                <button type="button" class="mpd-range-btn" data-act="dash-range-toggle" aria-haspopup="listbox" aria-expanded="false">
                    ${ic('cal')}
                    <span>${esc(range.label)}</span>
                    <svg class="mpd-range-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div class="mpd-range-menu" id="mpd-range-menu" role="listbox" aria-label="Date range">
                    ${[
                        ['all', 'All time'],
                        ['today', 'Today'],
                        ['7d', 'Last 7 days'],
                        ['30d', 'Last 30 days'],
                        ['month', 'This month'],
                        ['90d', 'Last 90 days'],
                        ['year', 'This year']
                    ].map(([val, lbl]) => `<button type="button" class="mpd-range-opt${DB_RANGE === val ? ' on' : ''}" role="option" aria-selected="${DB_RANGE === val}" data-act="dash-range-set" data-v="${val}">
                        <span>${lbl}</span>
                        ${DB_RANGE === val ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>` : ''}
                    </button>`).join('')}
                </div>
            </div>
            ${canAccess('customers', 'edit') ? `<button class="mpd-btn mpd-btn-out" data-act="nav" data-p="customers/new">${ic('plus')} Add customer</button>` : ''}
            ${canAccess('sales', 'edit') ? `<button class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/new">${ic('plus')} Record AC sale</button>` : ''}
        </div>
    </div>

    <div class="mpd-kpis">
        <button class="mpd-kpi" data-act="dash-kpi" data-target="customers">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">Total customers</span>
                <b class="mpd-kpi-val">${totalCustomers}</b>
            </div>
            <div class="mpd-kpi-ico indigo">${ic('users')}</div>
        </button>

        <button class="mpd-kpi" data-act="dash-kpi" data-target="sales" data-filter="All">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">Units sold</span>
                <b class="mpd-kpi-val">${totalSales}</b>
            </div>
            <div class="mpd-kpi-ico indigo">${ic('cart')}</div>
        </button>

        <button class="mpd-kpi" data-act="dash-kpi" data-target="calendar" data-filter="pending">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">${esc(srvKpiLabel)}</span>
                <b class="mpd-kpi-val">${srvScopeTotal}</b>
            </div>
            <div class="mpd-kpi-ico amber">${ic('cal')}</div>
        </button>

        <button class="mpd-kpi" data-act="dash-kpi" data-target="automations">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">WhatsApp reminders</span>
                <b class="mpd-kpi-val">${waRemindersDue}</b>
            </div>
            <div class="mpd-kpi-ico green">${mpdWaIcon().replace('width="15" height="15"', 'width="20" height="20"')}</div>
        </button>
    </div>

    <div class="mpd-ops">
        <section class="mpd-card">
            <div class="mpd-card-hd">
                <h2>Upcoming services</h2>
                <button class="mpd-link" data-act="dash-kpi" data-target="calendar" data-filter="all">View calendar${mpArrUpRight}</button>
            </div>
            <div class="mpd-filters" role="tablist" aria-label="Filter upcoming services">
                ${filterTabs.map(f => {
                    const activeCls = DB_SRV_FILTER === f.id ? (f.er ? ' on-er' : ' on') : '';
                    const erBadge = f.er && f.count > 0 ? ' is-er' : '';
                    return `<button class="mpd-fpill${activeCls}${erBadge}" data-act="dash-srv-filter" data-v="${f.id}" role="tab" aria-selected="${DB_SRV_FILTER === f.id}">${esc(f.label)}<span class="mpd-fpill-cnt">${f.count}</span></button>`;
                }).join('')}
            </div>
            <div class="mpd-tbl-wrap">
                <table class="mpd-srv-tbl">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>AC unit</th>
                            <th>Due date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${visibleServices.slice(0, 5).map((u, idx) => {
                            const urg = mpdDueUrgency(u.diff);
                            const name = u.cust.name || u.sale.custName;
                            const loc = u.cust.locality || u.sale.custLocality || 'Vadodara';
                            return `<tr data-act="dash-drawer" data-id="${u.sale.id}" data-type="${u.num}">
                                <td data-label="Customer">
                                    <div class="mpd-cust-cell">
                                        <span class="mpd-av mpd-av-${idx % 5}">${esc(ini(name))}</span>
                                        <div>
                                            <b class="mpd-cell-pri">${esc(name)}</b>
                                            <span class="mpd-cell-sub">${esc(loc)}</span>
                                        </div>
                                    </div>
                                </td>
                                <td data-label="AC unit">
                                    <div class="mpd-ac-wrap">
                                        <b class="mpd-cell-pri">${esc(u.sale.brand)}</b>
                                        <span class="mpd-cell-sub">${esc(u.sale.model)}</span>
                                    </div>
                                </td>
                                <td data-label="Due date">
                                    <div class="mpd-due-wrap">
                                        <b class="mpd-cell-pri">${fd(u.date)}</b>
                                        ${urg ? `<span class="mpd-urgent ${urg.cls}">${esc(urg.label)}</span>` : ''}
                                    </div>
                                </td>
                                <td class="mpd-act-cell" data-label="Action">
                                    <button class="mpd-wa-btn" data-act="wa-remind" data-id="${u.sale.id}" data-type="${u.num}">${mpdWaIcon()} Remind</button>
                                </td>
                            </tr>`;
                        }).join('') || `<tr><td colspan="4" class="empty">No services matching this filter</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>

        <section class="mpd-card">
            <div class="mpd-card-hd">
                <h2>Recent sales</h2>
                <button class="mpd-link" data-act="dash-kpi" data-target="sales" data-filter="All">View all</button>
            </div>
            <div class="mpd-sale-list">
                ${latestSales.map((s, idx) => `<div class="mpd-sale-row" data-act="dash-drawer" data-id="${s.id}" data-type="0">
                    <div class="mpd-ac-ico">${mpdAcIcon()}</div>
                    <span class="mpd-mob-sav mpd-av-${idx % 5}">${esc(ini(s.custName))}</span>
                    <div class="mpd-sale-info">
                        <b class="mpd-cell-pri">${esc(s.custName)}</b>
                        <span class="mpd-cell-sub">${esc(s.brand)}</span>
                    </div>
                    <span class="mpd-sale-date">${fd(s.date)}</span>
                    <span class="mpd-mob-chev" aria-hidden="true">›</span>
                </div>`).join('') || '<div class="empty">No sales recorded yet</div>'}
            </div>
        </section>
    </div>

    <div class="mpd-analytics">
        <section class="mpd-card">
            <div class="mpd-card-hd">
                <h2>Sales by month</h2>
            </div>
            ${mpdBarChart(trendItems)}
        </section>

        <section class="mpd-card">
            <div class="mpd-card-hd">
                <h2>Sales by brand</h2>
            </div>
            ${mpdDonut(donutItems, totalSales)}
        </section>
    </div>
</div>`;
}

if (!window._mobUserMenuBound) {
    window._mobUserMenuBound = true;
    document.addEventListener('click', e => {
        const trig = e.target.closest('[data-mob-user-menu]');
        const existing = document.getElementById('mob-user-menu');
        if (trig) {
            e.stopPropagation();
            if (existing) {
                existing.remove();
                trig.setAttribute('aria-expanded', 'false');
                return;
            }
            const u = (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null;
            const uName = (u && u.name) ? u.name : 'Staff User';
            const uEmail = (u && u.email) ? u.email : '';
            const uIni = ini(uName);
            const profilePath = (u && u.id) ? `users/${esc(u.id)}` : 'users';
            const userSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5"/></svg>`;
            const gearSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`;
            const logoutSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;

            const menu = document.createElement('div');
            menu.id = 'mob-user-menu';
            menu.className = 'mob-user-menu';
            menu.setAttribute('role', 'menu');
            menu.innerHTML = `
                <div class="mum-hd">
                    <span class="mum-av">${esc(uIni)}</span>
                    <div class="mum-info">
                        <b>${esc(uName)}</b>
                        ${uEmail ? `<small>${esc(uEmail)}</small>` : ''}
                    </div>
                </div>
                <div class="mum-sep"></div>
                <button type="button" class="mum-item" role="menuitem" data-act="nav" data-p="${profilePath}">${userSvg}<span>Your profile</span></button>
                <button type="button" class="mum-item" role="menuitem" data-act="nav" data-p="settings">${gearSvg}<span>Settings</span></button>
                <div class="mum-sep"></div>
                <button type="button" class="mum-item mum-danger" role="menuitem" data-act="logout">${logoutSvg}<span>Log out</span></button>
            `;
            document.body.appendChild(menu);
            const r = trig.getBoundingClientRect();
            const mw = Math.min(238, innerWidth - 24);
            menu.style.width = mw + 'px';
            menu.style.left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12)) + 'px';
            menu.style.top = (r.bottom + 8) + 'px';
            trig.setAttribute('aria-expanded', 'true');
            return;
        }
        if (existing) {
            existing.remove();
            document.querySelectorAll('[data-mob-user-menu]').forEach(b => b.setAttribute('aria-expanded', 'false'));
        }
    });
}


let CUL_TAB = 'all';
let CUL_Q = '';
let CUL_LOC = 'all';
let CUL_SORT = 'none';

function customersListPage() {
    const allCusts = S.customers || [];
    const localities = [...new Set(allCusts.map(c => c.locality).filter(Boolean))].sort();
    const activeCount = allCusts.filter(c => c.active !== false).length;
    const inactiveCount = allCusts.length - activeCount;
    const totalAcUnits = (S.sales || []).length;

    const term = CUL_Q.toLowerCase().trim();
    let rows = allCusts.filter(c => {
        const isActive = c.active !== false;
        if (CUL_TAB === 'active' && !isActive) return false;
        if (CUL_TAB === 'inactive' && isActive) return false;
        if (CUL_LOC !== 'all' && c.locality !== CUL_LOC) return false;
        if (term) {
            const hay = [c.name, c.phone, c.altPhone, c.address, c.locality, c.landmark, c.pincode].join(' ').toLowerCase();
            if (!hay.includes(term)) return false;
        }
        return true;
    });

    if (CUL_SORT === 'asc') rows = [...rows].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    else if (CUL_SORT === 'desc') rows = [...rows].sort((a, b) => (b.name || '').localeCompare(a.name || ''));
    const culMeta = mpPaginate(rows, 'customers', 10);
    rows = culMeta.items;

    const waSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const phoneSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const chevRight = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const sortArrow = CUL_SORT === 'desc' ? '↓' : '↑';

    const tabs = [
        { id: 'all', label: 'All', cnt: allCusts.length },
        { id: 'active', label: 'Active', cnt: activeCount },
        { id: 'inactive', label: 'Inactive', cnt: inactiveCount }
    ];

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg acp-page cul-list-page">
    <div class="cul-mob-bar">
        <div class="cul-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>Customers</h1>
        </div>
        ${canAccess('customers', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri cul-mob-add" data-act="nav" data-p="customers/new">${ic('plus')} Add customer</button>` : ''}
    </div>

    <div class="cul-mob-sub">${allCusts.length} ${allCusts.length === 1 ? 'customer' : 'customers'} &bull; ${totalAcUnits} AC ${totalAcUnits === 1 ? 'unit' : 'units'}</div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${ic('users')}</span>
            <div>
                <h1>Customers</h1>
                <p>${allCusts.length} ${allCusts.length === 1 ? 'customer' : 'customers'} &bull; ${totalAcUnits} AC ${totalAcUnits === 1 ? 'unit' : 'units'}</p>
            </div>
        </div>
        ${canAccess('customers', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="customers/new">${ic('plus')} Add customer</button>` : ''}
    </div>

    <div class="acp-card">
        <div class="cul-toolbar">
            <div class="ntp-tabs" role="tablist">
                ${tabs.map(t => `<button type="button" class="ntp-tab${CUL_TAB === t.id ? ' on' : ''}" data-act="cul-tab" data-v="${t.id}" role="tab" aria-selected="${CUL_TAB === t.id}">
                    <span>${t.label}</span>
                    <span class="ntp-tab-cnt">${t.cnt}</span>
                </button>`).join('')}
            </div>
            <div class="cul-tools-right">
                <div class="cul-search">
                    ${ic('search')}
                    <input id="cul-search-input" type="text" placeholder="Search name, phone or PIN" value="${esc(CUL_Q)}" aria-label="Search customers">
                </div>
                <select id="cul-loc-sel" class="cul-loc-sel" aria-label="Filter by locality">
                    <option value="all"${CUL_LOC === 'all' ? ' selected' : ''}>All localities</option>
                    ${localities.map(l => `<option value="${esc(l)}"${CUL_LOC === l ? ' selected' : ''}>${esc(l)}</option>`).join('')}
                </select>
            </div>
        </div>

        <div class="cul-mob-list">
            ${rows.map((c, idx) => {
                const unitCount = (S.sales || []).filter(s => s.cid === c.id).length;
                const isActive = c.active !== false;
                const locLine = [c.locality, c.pincode].filter(Boolean).join(' • ');
                return `<button type="button" class="cul-mob-card" data-act="nav" data-p="customers/${c.id}">
                    <div class="cul-mob-top">
                        <span class="cul-av cul-av-${idx % 6}">${esc(ini(c.name))}</span>
                        <div class="cul-mob-main">
                            <div class="cul-mob-r1">
                                <b>${esc(c.name)}</b>
                                <span class="cul-status ${isActive ? 'on' : 'off'}"><i></i>${isActive ? 'Active' : 'Inactive'}</span>
                                <span class="cul-mob-chev" aria-hidden="true">${chevRight}</span>
                            </div>
                            <div class="cul-mob-r2">
                                <div class="cul-phones">
                                    <span class="cul-phone-line wa">${waSvg}<span>${esc(c.phone || '—')}</span></span>
                                    ${c.altPhone ? `<span class="cul-phone-line alt">${phoneSvg}<span>${esc(c.altPhone)}</span></span>` : ''}
                                </div>
                                <span class="cul-mob-units">${unitCount} AC ${unitCount === 1 ? 'unit' : 'units'}</span>
                            </div>
                        </div>
                    </div>
                    <div class="cul-mob-addr">
                        ${c.address ? `<span>${esc(c.address)}</span>` : ''}
                        ${locLine ? `<b>${esc(locLine)}</b>` : ''}
                    </div>
                </button>`;
            }).join('') || `<div class="empty" style="padding:36px 16px">No customers matching these filters.</div>`}
        </div>

        <div class="cul-tbl-wrap">
            <table class="cul-tbl">
                <thead>
                    <tr>
                        <th><button type="button" class="cul-sort-th" data-act="cul-sort">Customer <span>${sortArrow}</span></button></th>
                        <th>Contact numbers</th>
                        <th>Address</th>
                        <th class="num">AC units</th>
                        <th class="num">Status</th>
                        <th class="chev-col"></th>
                    </tr>
                </thead>
                <tbody>
                    ${rows.map((c, idx) => {
                        const unitCount = (S.sales || []).filter(s => s.cid === c.id).length;
                        const isActive = c.active !== false;
                        const locLine = [c.locality, c.pincode].filter(Boolean).join(' • ');
                        return `<tr data-act="nav" data-p="customers/${c.id}">
                            <td data-label="Customer">
                                <div class="cul-name-cell">
                                    <span class="cul-av cul-av-${idx % 6}">${esc(ini(c.name))}</span>
                                    <b class="acp-pri">${esc(c.name)}</b>
                                </div>
                            </td>
                            <td data-label="Contact numbers">
                                <div class="cul-phones">
                                    <span class="cul-phone-line wa">${waSvg}<span>${esc(c.phone || '—')}</span></span>
                                    ${c.altPhone ? `<span class="cul-phone-line alt">${phoneSvg}<span>${esc(c.altPhone)}</span></span>` : ''}
                                </div>
                            </td>
                            <td data-label="Address">
                                <div>
                                    <b class="cul-addr-pri">${esc(locLine || '—')}</b>
                                    <span class="cul-addr-sub">${esc(c.address || '—')}</span>
                                </div>
                            </td>
                            <td class="num" data-label="AC units"><b>${unitCount}</b></td>
                            <td class="num" data-label="Status">
                                <span class="cul-status ${isActive ? 'on' : 'off'}"><i></i>${isActive ? 'Active' : 'Inactive'}</span>
                            </td>
                            <td class="chev-col"><span class="acp-chev" aria-hidden="true">${chevRight}</span></td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="6" class="empty" style="padding:36px 16px">No customers matching these filters.</td></tr>`}
                </tbody>
            </table>
        </div>
        ${mpPager(culMeta)}
    </div>
</div>`;
}

function custPage(id) {
    const c = cust(id);
    if (!c.id) return nf('customers', 'Customer');
    const ss = (S.sales || []).filter(s => s.cid === id);
    const ms = (S.msgs || []).filter(m => m.cid === id);
    const cleanPhone = (c.phone || '').replace(/\D/g, '');
    const isActive = c.active !== false;
    const mapsQuery = [c.address, c.landmark, c.locality, 'Vadodara', c.pincode].filter(Boolean).join(', ');
    const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapsQuery);

    const waSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const phoneSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const userSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>`;
    const pinSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const acSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
    const calSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
    const editSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const copySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    const ticksSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>`;

    const srvMeta = (status, dt) => {
        if (status === 'Completed') return { cls: 'ok', pill: 'Completed' };
        if (!dt) return { cls: '', pill: '' };
        const diff = Math.round((new Date(dt + 'T00:00:00Z') - new Date(D(0) + 'T00:00:00Z')) / 864e5);
        if (diff < 0) return { cls: 'er', pill: `${Math.abs(diff)}d overdue` };
        if (diff === 0) return { cls: 'er', pill: 'Due today' };
        if (diff <= 30) return { cls: 'wa', pill: `In ${diff} days` };
        return { cls: '', pill: '' };
    };

    const locLine = [c.locality, 'Vadodara', c.pincode].filter(Boolean).join(', ');

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg cd-page">
    <div class="cd-mob-bar">
        <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="customers" aria-label="Back">${backSvg}</button>
        <h1>Customer details</h1>
    </div>

    <div class="nsf-top">
        <nav class="nsf-bc">
            <button type="button" data-act="nav" data-p="customers">Customers</button>
            <span>/</span>
            <span>Customer details</span>
        </nav>
        <div class="cd-hd">
            <div class="cd-title-grp">
                <span class="cd-av">${esc(ini(c.name))}</span>
                <h1>${esc(c.name)}</h1>
                <span class="cul-status ${isActive ? 'on' : 'off'}"><i></i>${isActive ? 'Active' : 'Inactive'}</span>
            </div>
            <div class="cd-hd-acts">
                <a class="cd-wa-hd" href="https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hello ' + c.name + ', greeting from ' + S.set.store)}" target="_blank" rel="noopener">${waSvg}<span>WhatsApp</span></a>
                ${canAccess('customers', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="customers/edit/${id}">${editSvg} Edit customer</button>` : ''}
                ${canAccess('sales', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/new">${ic('plus')} New sale</button>` : ''}
            </div>
        </div>
    </div>

    <div class="cd-mob-ft">
        ${canAccess('customers', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="customers/edit/${id}">${editSvg} Edit customer</button>` : ''}
        ${canAccess('sales', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/new">${ic('plus')} New sale</button>` : ''}
    </div>

    <div class="cd-grid">
        <section class="cd-card">
            <div class="cd-card-hd">
                <div class="cd-card-t">${userSvg}<h2>Contact details</h2></div>
            </div>
            <div class="cd-contact-body">
                <div class="cd-info-row">
                    <span class="cd-info-ico wa">${waSvg}</span>
                    <div>
                        <span class="cd-info-lbl">WhatsApp</span>
                        <b class="cd-info-val">${esc(c.phone || '—')}</b>
                    </div>
                </div>
                ${c.altPhone ? `<div class="cd-info-row">
                    <span class="cd-info-ico ph">${phoneSvg}</span>
                    <div>
                        <span class="cd-info-lbl">Alternate number</span>
                        <b class="cd-info-val">${esc(c.altPhone)}</b>
                    </div>
                </div>` : ''}
                <div class="cd-div"></div>
                <div class="cd-info-row">
                    <span class="cd-info-ico pin">${pinSvg}</span>
                    <div>
                        <span class="cd-info-lbl" style="font-size:15px;font-weight:700;color:var(--tx)">Address</span>
                        <div class="cd-addr-text">
                            ${esc(c.address || '—')}${locLine ? `<br>${esc(locLine)}` : ''}
                        </div>
                        ${c.landmark ? `<div class="cd-landmark">
                            <span class="cd-info-lbl">Landmark</span>
                            <span style="display:block;font-size:14px;font-weight:600;color:var(--tx);margin-top:2px">${esc(c.landmark)}</span>
                        </div>` : ''}
                        <a class="cd-maps-link" href="${mapsUrl}" target="_blank" rel="noopener">Open in Maps${mpArrUpRight}</a>
                    </div>
                </div>
            </div>
        </section>

        <div class="cd-right-stack">
            <section class="cd-card">
                <div class="cd-card-hd">
                    <div class="cd-card-t">${acSvg}<h2>Purchased AC units</h2><span class="cd-cnt-pill">${ss.length}</span></div>
                    ${ss.length === 1 ? `<button type="button" class="pd-act-link" data-act="nav" data-p="sales/${ss[0].id}">View sale${mpArrUpRight}</button>` : ''}
                </div>
                ${ss.map(s => {
                    const m1 = srvMeta(s.srv1Status, s.srv1Date);
                    const m2 = srvMeta(s.srv2Status, s.srv2Date);
                    return `<div class="cd-unit-block">
                        <div class="cd-unit-head">
                            <div>
                                <h3 class="cd-unit-title">${esc(s.brand)} ${esc(s.model)}</h3>
                                <div class="cd-unit-meta">
                                    <span>Serial no. <b style="color:var(--tx)">${esc(s.sn)}</b></span>
                                    <button type="button" class="pd-copy-btn" data-act="pd-copy-sn" data-sn="${esc(s.sn)}" title="Copy serial number" aria-label="Copy ${esc(s.sn)}">${copySvg}</button>
                                    <span>|</span>
                                    <span>Purchased ${esc(fdt(s.date))}</span>
                                </div>
                            </div>
                            ${ss.length > 1 ? `<button type="button" class="pd-act-link" data-act="nav" data-p="sales/${s.id}">View sale${mpArrUpRight}</button>` : ''}
                        </div>
                        <div class="cd-srv-grid">
                            <div class="cd-srv-box ${m1.cls}">
                                <div class="cd-srv-left">
                                    ${calSvg}
                                    <div>
                                        <small>First service</small>
                                        <b>${esc(fdt(s.srv1Date))}</b>
                                    </div>
                                </div>
                                ${m1.pill ? `<span class="cd-srv-pill ${m1.cls}">${esc(m1.pill)}</span>` : ''}
                            </div>
                            <div class="cd-srv-box ${m2.cls}">
                                <div class="cd-srv-left">
                                    ${calSvg}
                                    <div>
                                        <small>Second service</small>
                                        <b>${esc(fdt(s.srv2Date))}</b>
                                    </div>
                                </div>
                                ${m2.pill ? `<span class="cd-srv-pill ${m2.cls}">${esc(m2.pill)}</span>` : ''}
                            </div>
                        </div>
                    </div>`;
                }).join('') || '<div class="empty" style="padding:28px 20px">No AC purchases recorded yet.</div>'}
            </section>

            <section class="cd-card">
                <div class="cd-card-hd">
                    <div class="cd-card-t wa">${waSvg}<h2>WhatsApp history</h2><span class="cd-cnt-pill">${ms.length}</span></div>
                </div>
                ${ms.map(m => `<div class="cd-msg-row">
                    <div class="cd-msg-txt">
                        <b>${esc(m.tpl || 'WhatsApp message')}</b>
                        ${m.text ? `<small>${esc(m.text)}</small>` : ''}
                    </div>
                    <div class="cd-msg-meta">
                        <span class="cd-msg-date">${esc(fdt(m.time))}</span>
                        <span class="cd-msg-ticks" aria-hidden="true">${ticksSvg}</span>
                        <span class="cd-msg-status">${esc(m.status || 'Delivered')}</span>
                    </div>
                </div>`).join('') || '<div class="empty" style="padding:28px 20px">No WhatsApp messages recorded yet.</div>'}
            </section>
        </div>
    </div>
</div>`;
}

function custFormPage(id) {
    const c = id ? S.customers.find(x => x.id === id) : null;
    if (id && !c) return nf('customers', 'Customer');
    DIRTY = false;

    const stripPrefix = v => String(v || '').replace(/^\+?91[\s-]*/, '').trim();
    const userIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>`;
    const pinIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const waSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const phoneSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const userPlusSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-3.5 3.1-6 7-6s7 2.5 7 6M19 8v6M16 11h6"/></svg>`;

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg nsf-page ncf-page">
    <div class="ncf-mob-bar">
        <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="customers" aria-label="Back">${backSvg}</button>
        <h1>${c ? 'Edit customer' : 'Add customer'}</h1>
    </div>

    <div class="nsf-top">
        <nav class="nsf-bc">
            <button type="button" data-act="nav" data-p="customers">Customers</button>
            <span>/</span>
            <span>${c ? esc(c.name) + ' / Edit' : 'Add customer'}</span>
        </nav>
        <div class="nsf-title-row">
            <h1>${c ? 'Edit customer' : 'Add customer'}</h1>
            <span class="nsf-req-note"><span class="nsf-req">*</span> Required fields</span>
        </div>
    </div>

    <form id="cust-form" novalidate onsubmit="return false">
        <input type="hidden" name="cust_id" value="${c ? esc(c.id) : ''}">

        <div class="ncf-grid">
            <section class="nsf-card">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">
                        <span class="ncf-ico-box">${userIcon}</span>
                        <h2>Contact details</h2>
                    </div>
                </div>

                <label class="nsf-field"><span>Full name <span class="nsf-req">*</span></span>
                    <input name="name" value="${esc(c ? c.name : '')}" placeholder="Enter customer name" required>
                </label>

                <label class="nsf-field"><span>WhatsApp number <span class="nsf-req">*</span></span>
                    <div class="ncf-phone-group">
                        <span class="ncf-phone-pre wa">${waSvg}<span>+91</span></span>
                        <input name="phone" type="tel" value="${esc(c ? stripPrefix(c.phone) : '')}" placeholder="Enter 10-digit number" required>
                    </div>
                </label>

                <label class="nsf-field"><span>Alternate number <span class="ncf-opt">(optional)</span></span>
                    <div class="ncf-phone-group">
                        <span class="ncf-phone-pre ph">${phoneSvg}<span>+91</span></span>
                        <input name="altPhone" type="tel" value="${esc(c ? stripPrefix(c.altPhone) : '')}" placeholder="Enter 10-digit number">
                    </div>
                </label>

                <label class="ncf-toggle-row">
                    <span>Active customer</span>
                    <span class="ncf-switch">
                        <input type="checkbox" name="active" ${(c ? c.active : true) ? 'checked' : ''}>
                        <span class="ncf-slider"></span>
                    </span>
                </label>
            </section>

            <section class="nsf-card">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">
                        <span class="ncf-ico-box">${pinIcon}</span>
                        <h2>Address details</h2>
                    </div>
                </div>

                <label class="nsf-field"><span>Street address <span class="nsf-req">*</span></span>
                    <textarea name="address" rows="3" placeholder="Flat or house number, building and street" required>${esc(c ? c.address : '')}</textarea>
                </label>

                <div class="ncf-addr-row">
                    <label class="nsf-field"><span>Locality / Area <span class="nsf-req">*</span></span>
                        <input name="locality" value="${esc(c ? (c.locality || '') : '')}" placeholder="e.g. Alkapuri" required>
                    </label>
                    <label class="nsf-field"><span>PIN code <span class="nsf-req">*</span></span>
                        <input name="pincode" value="${esc(c ? (c.pincode || '') : '')}" placeholder="e.g. 390007" required>
                    </label>
                </div>

                <label class="nsf-field"><span>Landmark <span class="ncf-opt">(optional)</span></span>
                    <input name="landmark" value="${esc(c ? (c.landmark || '') : '')}" placeholder="e.g. Opposite Reliance Mall">
                </label>
            </section>
        </div>

        <div class="ncf-actions">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="customers">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="cust-save">${userPlusSvg} ${c ? 'Save changes' : 'Create customer'}</button>
        </div>
    </form>
</div>`;
}

async function handleCustSave() {
    const f = $('#cust-form');
    if (!f) return;
    const fd = new FormData(f);
    const custId = fd.get('cust_id');
    const name = (fd.get('name') || '').trim();
    const fmtPhone = v => {
        const clean = (v || '').trim();
        if (!clean) return '';
        if (clean.startsWith('+')) return clean;
        const digits = clean.replace(/\D/g, '');
        if (digits.length === 10) return '+91 ' + digits.slice(0, 5) + ' ' + digits.slice(5);
        return '+91 ' + clean;
    };
    const phone = fmtPhone(fd.get('phone'));
    const altPhone = fmtPhone(fd.get('altPhone'));
    const address = (fd.get('address') || '').trim();
    const locality = (fd.get('locality') || '').trim();
    const landmark = (fd.get('landmark') || '').trim();
    const pincode = (fd.get('pincode') || '').trim();
    const active = fd.get('active') !== null;

    if (!name) return toast('Please enter customer name', 'er');
    if (!phone) return toast('Please enter WhatsApp number', 'er');
    if (!address) return toast('Please enter complete address', 'er');
    if (!locality) return toast('Please enter locality', 'er');

    const payload = { name, phone, altPhone, address, locality, landmark, pincode, active };
    const saveBtn = document.querySelector('[data-act="cust-save"]');

    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, custId ? 'Saving...' : 'Creating...');
        try {
            if (custId) {
                const updated = await window.API.customers.update(custId, payload);
                const idx = S.customers.findIndex(x => x.id === custId);
                if (idx >= 0) S.customers[idx] = updated;
                toast('Customer record updated', 'ok');
            } else {
                const created = await window.API.customers.create(payload);
                S.customers.unshift(created);
                S.feed.unshift({ id: 'EV' + Date.now(), t: 'New customer added: ' + created.name, time: 'Just now', k: 'customers', p: 'customers/' + created.id });
                toast('Customer created successfully', 'ok');
            }
            DIRTY = false;
            go('customers');
        } catch (err) {
            toast(err.message || 'Failed to save customer', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }

    if (custId) {
        const c = S.customers.find(x => x.id === custId);
        if (c) Object.assign(c, payload);
        toast('Customer record updated');
    } else {
        const newId = 'C' + (Math.max(100, ...S.customers.map(c => +c.id.replace(/\D/g, '') || 0)) + 1);
        S.customers.unshift({ id: newId, ...payload });
        S.feed.unshift({ id: 'EV' + Date.now(), t: 'New customer added: ' + name, time: 'Just now', k: 'customers', p: 'customers/' + newId });
        toast('Customer created successfully');
    }
    save();
    DIRTY = false;
    go('customers');
}


let ACP_TAB = 'sold'; // 'sold' | 'catalog'
let ACP_Q = '';
let ACP_BRAND = 'all';
let ACP_CAP = 'all';
let ACP_STOCK = 'all';

let ACP_CAT_Q = '';
let ACP_CAT_BRAND = 'all';
let ACP_CAT_CAP = 'all';
let ACP_CAT_STAR = 'all';
let ACP_CAT_TYPE = 'all';
let ACP_CAT_ITEMS = null;
let ACP_CAT_TOTAL = 0;
let ACP_CAT_PAGE = 1;
let ACP_CAT_LIMIT = 8;
let ACP_CAT_LOADING = false;
let ACP_CAT_TIMER = null;
let ACP_MOB_FILTERS = false;

function acpLoadCatalog(resetPage = false) {
    if (resetPage) ACP_CAT_PAGE = 1;
    if (!window.API || !window.API.catalog || typeof window.API.catalog.models !== 'function') {
        ACP_CAT_ITEMS = [];
        ACP_CAT_TOTAL = 0;
        return;
    }
    ACP_CAT_LOADING = true;
    if (typeof render === 'function' && (V.page || '').split('/')[0] === 'products' && ACP_TAB === 'catalog') {
        render(true);
    }
    const params = { limit: ACP_CAT_LIMIT, page: ACP_CAT_PAGE };
    if (ACP_CAT_Q.trim()) params.q = ACP_CAT_Q.trim();
    if (ACP_CAT_BRAND !== 'all') params.brand = ACP_CAT_BRAND;
    if (ACP_CAT_CAP !== 'all') params.capacity = ACP_CAT_CAP;
    if (ACP_CAT_STAR !== 'all') params.star = ACP_CAT_STAR;
    if (ACP_CAT_TYPE !== 'all') params.invType = ACP_CAT_TYPE;

    window.API.catalog.models(params)
        .then(res => {
            ACP_CAT_ITEMS = Array.isArray(res?.models) ? res.models : [];
            ACP_CAT_TOTAL = Number(res?.total || ACP_CAT_ITEMS.length);
            if (res?.page) ACP_CAT_PAGE = Number(res.page);
        })
        .catch(() => {
            ACP_CAT_ITEMS = [];
            ACP_CAT_TOTAL = 0;
        })
        .finally(() => {
            ACP_CAT_LOADING = false;
            if (typeof render === 'function' && (V.page || '').split('/')[0] === 'products') {
                render(true);
            }
        });
}

function acpPaginationHtml(page, total, limit) {
    const last = Math.max(1, Math.ceil(total / limit));
    const from = total ? (page - 1) * limit + 1 : 0;
    const to = Math.min(total, page * limit);
    const pages = [];
    if (last <= 5) {
        for (let i = 1; i <= last; i++) pages.push(i);
    } else {
        pages.push(1);
        if (page > 3) pages.push('...');
        const start = Math.max(2, page - 1);
        const end = Math.min(last - 1, page + 1);
        for (let i = start; i <= end; i++) pages.push(i);
        if (page < last - 2) pages.push('...');
        pages.push(last);
    }
    const prevSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const nextSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    return `<div class="acp-pg-bar">
        <span class="acp-pg-range">${from}–${to} of ${total.toLocaleString('en-IN')} models</span>
        <div class="acp-pg-ctrl">
            <button type="button" class="acp-pg-btn" data-act="acp-cat-page" data-page="${page - 1}"${page <= 1 ? ' disabled' : ''} aria-label="Previous page">${prevSvg}</button>
            ${pages.map(p => p === '...'
                ? `<span class="acp-pg-dots">…</span>`
                : `<button type="button" class="acp-pg-btn${p === page ? ' on' : ''}" data-act="acp-cat-page" data-page="${p}"${p === page ? ' aria-current="page"' : ''}>${p}</button>`
            ).join('')}
            <button type="button" class="acp-pg-btn" data-act="acp-cat-page" data-page="${page + 1}"${page >= last ? ' disabled' : ''} aria-label="Next page">${nextSvg}</button>
        </div>
    </div>`;
}

function acpScheduleCatalogSearch() {
    clearTimeout(ACP_CAT_TIMER);
    ACP_CAT_TIMER = setTimeout(() => acpLoadCatalog(true), 260);
}

function acpBuildSoldModels() {
    const prods = S.products || [];
    const sales = S.sales || [];
    const byKey = new Map();

    sales.forEach(s => {
        const brand = String(s.brand || '').trim();
        const model = String(s.model || '').trim();
        if (!brand && !model) return;
        const key = `${brand.toLowerCase()}||${model.toLowerCase()}`;
        const prod = prods.find(p => p.id === s.pid) ||
            prods.find(p => String(p.brand || '').toLowerCase() === brand.toLowerCase() && String(p.model || '').toLowerCase() === model.toLowerCase());
        const qty = Number(s.quantity) || 1;

        if (!byKey.has(key)) {
            byKey.set(key, {
                key,
                pid: prod ? prod.id : '',
                lastSaleId: s.id || '',
                lastSaleDate: s.date || '',
                brand: prod?.brand || brand || '—',
                model: prod?.model || model || '—',
                name: prod?.name || `${brand} ${model}`.trim(),
                capacity: prod?.capacity || s.capacity || '—',
                star: prod?.star || s.star || '—',
                invType: prod?.invType || s.invType || 'Inverter',
                condenser: prod?.condenser || '100% Copper',
                gas: prod?.gas || 'R32',
                soldCount: qty,
            });
        } else {
            const row = byKey.get(key);
            row.soldCount += qty;
            if (s.date && (!row.lastSaleDate || s.date > row.lastSaleDate)) {
                row.lastSaleDate = s.date;
                row.lastSaleId = s.id || row.lastSaleId;
            }
            if (!row.pid && prod) row.pid = prod.id;
        }
    });

    return [...byKey.values()].sort((a, b) => b.soldCount - a.soldCount || a.brand.localeCompare(b.brand));
}

function productsListPage() {
    const allProds = S.products || [];
    const soldModels = acpBuildSoldModels();
    const totalSold = soldModels.reduce((sum, m) => sum + m.soldCount, 0);

    const acSvg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
    const starSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
    const chevRight = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    const filterIco = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`;
    const slidersIco = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`;
    const subText = `${soldModels.length} ${soldModels.length === 1 ? 'model' : 'models'} sold • ${totalSold} ${totalSold === 1 ? 'unit' : 'units'} sold`;

    const tabsHtml = `<div class="acp-utabs" role="tablist" aria-label="AC Products views">
        <button type="button" role="tab" aria-selected="${ACP_TAB === 'sold'}" class="acp-utab${ACP_TAB === 'sold' ? ' on' : ''}" data-act="acp-tab" data-tab="sold">Models sold <span class="acp-utab-cnt">${soldModels.length}</span></button>
        <button type="button" role="tab" aria-selected="${ACP_TAB === 'catalog'}" class="acp-utab${ACP_TAB === 'catalog' ? ' on' : ''}" data-act="acp-tab" data-tab="catalog"><span class="acp-lbl-desk">BEE catalog</span><span class="acp-lbl-mob">Catalog</span>${ACP_CAT_TOTAL > 0 ? ` <span class="acp-utab-cnt">${ACP_CAT_TOTAL.toLocaleString('en-IN')}</span>` : ''}</button>
    </div>`;

    let bodyHtml = '';

    if (ACP_TAB === 'catalog') {
        if (!Array.isArray(PF_CATALOG_BRANDS) && !PF_CATALOG_BRANDS_LOADING) {
            setTimeout(() => pfLoadCatalogBrands(), 0);
        }
        if (ACP_CAT_ITEMS === null && !ACP_CAT_LOADING) {
            setTimeout(() => acpLoadCatalog(true), 0);
        }
        const catBrands = [...new Set([
            ...(Array.isArray(PF_CATALOG_BRANDS) ? PF_CATALOG_BRANDS : []),
            ...allProds.map(p => p.brand).filter(Boolean)
        ])].sort((a, b) => a.localeCompare(b));
        const items = Array.isArray(ACP_CAT_ITEMS) ? ACP_CAT_ITEMS : [];
        const sellBtn = item => {
            const payload = encodeURIComponent(JSON.stringify({
                brand: item.brand || '',
                model: item.model || '',
                capacity: item.capacity || '1.5 Ton',
                star: item.star || '5 Star',
                invType: item.invType || item.inv_type || 'Inverter',
            }));
            return `<button type="button" class="acp-sell-btn" data-act="acp-cat-sell" data-item="${payload}">Sell</button>`;
        };

        bodyHtml = `<div class="acp-toolbar acp-cat-toolbar${ACP_MOB_FILTERS ? ' filters-open' : ''}">
            <div class="acp-search-row">
                <div class="acp-search">
                    ${ic('search')}
                    <input id="acp-cat-search" type="text" placeholder="Search brand or model number" value="${esc(ACP_CAT_Q)}" aria-label="Search BEE catalog">
                    <kbd class="acp-kbd" aria-hidden="true">/</kbd>
                </div>
                <button type="button" class="acp-mob-filter-btn${ACP_MOB_FILTERS ? ' on' : ''}" data-act="acp-mob-filters" aria-label="Toggle filters">${slidersIco}</button>
            </div>
            <div class="acp-filters">
                <div class="acp-sel-wrap">
                    <select id="acp-cat-brand" aria-label="Filter catalog by brand">
                        <option value="all"${ACP_CAT_BRAND === 'all' ? ' selected' : ''}>Brand</option>
                        ${catBrands.map(b => `<option value="${esc(b)}"${ACP_CAT_BRAND === b ? ' selected' : ''}>${esc(b)}</option>`).join('')}
                    </select>
                </div>
                <div class="acp-sel-wrap">
                    <select id="acp-cat-cap" aria-label="Filter catalog by capacity">
                        <option value="all"${ACP_CAT_CAP === 'all' ? ' selected' : ''}>Capacity</option>
                        ${['0.8', '1.0', '1.5', '2.0', '2.5'].map(c => `<option value="${c}"${ACP_CAT_CAP === c ? ' selected' : ''}>${c} Ton</option>`).join('')}
                    </select>
                </div>
                <div class="acp-sel-wrap">
                    <select id="acp-cat-star" aria-label="Filter catalog by star rating">
                        <option value="all"${ACP_CAT_STAR === 'all' ? ' selected' : ''}>Rating</option>
                        ${['5 Star', '4 Star', '3 Star', '2 Star', '1 Star'].map(st => `<option value="${st}"${ACP_CAT_STAR === st ? ' selected' : ''}>${st}</option>`).join('')}
                    </select>
                </div>
                <div class="acp-sel-wrap">
                    <select id="acp-cat-type" aria-label="Filter catalog by type">
                        <option value="all"${ACP_CAT_TYPE === 'all' ? ' selected' : ''}>Type</option>
                        ${['Inverter', 'Dual Inverter', 'Fixed Speed'].map(tp => `<option value="${tp}"${ACP_CAT_TYPE === tp ? ' selected' : ''}>${tp}</option>`).join('')}
                    </select>
                </div>
            </div>
        </div>
        ${ACP_CAT_LOADING
            ? `<div style="padding:8px 0">${typeof skeletonRows === 'function' ? skeletonRows(ACP_CAT_LIMIT, 6) : '<div class="empty">Loading catalog...</div>'}</div>`
            : `<div class="acp-mob-list acp-cat-mob-list">
                ${items.map((item, idx) => {
                    const capLabel = String(item.capacity || '—').toLowerCase();
                    const starLabel = String(item.star || '—').toLowerCase();
                    const typeLabel = item.invType || item.inv_type || 'Inverter';
                    return `<div class="acp-cat-mob-card" data-act="acp-cat-open" data-idx="${idx}" role="button" tabindex="0">
                        <div class="acp-cat-mob-info">
                            <span class="acp-cat-mob-brand">${esc(item.brand)}</span>
                            <b class="acp-cat-mob-model">${esc(item.model)}</b>
                            <span class="acp-mob-specs">${esc(capLabel)} &bull; <span class="acp-mob-star">${starSvg} ${esc(starLabel)}</span> &bull; ${esc(typeLabel)}</span>
                        </div>
                        ${sellBtn(item)}
                    </div>`;
                }).join('') || `<div class="empty" style="padding:36px 16px">No catalog models match these filters.</div>`}
            </div>
            <div class="acp-tbl-wrap">
                <table class="acp-tbl acp-cat-tbl">
                    <thead>
                        <tr>
                            <th>Model number</th>
                            <th>Brand</th>
                            <th>Capacity</th>
                            <th>Rating</th>
                            <th>Type</th>
                            <th class="num">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.map((item, idx) => {
                            const typeLabel = item.invType || item.inv_type || 'Inverter';
                            return `<tr class="pd-sh-row" data-act="acp-cat-open" data-idx="${idx}">
                                <td data-label="Model number"><b class="acp-pri">${esc(item.model)}</b></td>
                                <td data-label="Brand">${esc(item.brand)}</td>
                                <td data-label="Capacity">${esc(String(item.capacity || '—').toLowerCase())}</td>
                                <td data-label="Rating"><span class="acp-rating">${starSvg}<span>${esc(String(item.star || '—').toLowerCase())}</span></span></td>
                                <td data-label="Type">${esc(typeLabel)}</td>
                                <td class="num" data-label="Action">${sellBtn(item)}</td>
                            </tr>`;
                        }).join('') || `<tr><td colspan="6" class="empty" style="padding:36px 16px">No catalog models match these filters.</td></tr>`}
                    </tbody>
                </table>
            </div>
            ${items.length ? acpPaginationHtml(ACP_CAT_PAGE, ACP_CAT_TOTAL, ACP_CAT_LIMIT) : ''}`}`;
    } else {
        const brands = [...new Set(soldModels.map(m => m.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b));
        const caps = [...new Set(soldModels.map(m => m.capacity).filter(Boolean))].sort();
        const term = ACP_Q.toLowerCase().trim();
        const filtered = soldModels.filter(m => {
            if (ACP_BRAND !== 'all' && m.brand !== ACP_BRAND) return false;
            if (ACP_CAP !== 'all' && m.capacity !== ACP_CAP) return false;
            if (term) {
                const hay = [m.brand, m.model, m.name, m.capacity, m.star, m.invType, m.condenser, m.gas].join(' ').toLowerCase();
                if (!hay.includes(term)) return false;
            }
            return true;
        });

        bodyHtml = `<div class="acp-toolbar acp-cat-toolbar">
            <div class="acp-search-row">
                <div class="acp-search">
                    ${ic('search')}
                    <input id="acp-search-input" type="text" placeholder="Search brand or model" value="${esc(ACP_Q)}" aria-label="Search sold AC models">
                </div>
                <button type="button" class="acp-mob-filter-btn${(ACP_BRAND !== 'all' || ACP_CAP !== 'all') ? ' on' : ''}" data-act="acp-mob-filters" aria-label="Filter models">${slidersIco}</button>
            </div>
            <div class="acp-filters">
                <div class="acp-sel-wrap has-ico">
                    <span class="acp-sel-ico">${ic('search')}</span>
                    <select id="acp-brand-sel" aria-label="Filter by brand">
                        <option value="all"${ACP_BRAND === 'all' ? ' selected' : ''}>All brands</option>
                        ${brands.map(b => `<option value="${esc(b)}"${ACP_BRAND === b ? ' selected' : ''}>${esc(b)}</option>`).join('')}
                    </select>
                </div>
                <div class="acp-sel-wrap">
                    <select id="acp-cap-sel" aria-label="Filter by capacity">
                        <option value="all"${ACP_CAP === 'all' ? ' selected' : ''}>Capacity</option>
                        ${caps.map(c => `<option value="${esc(c)}"${ACP_CAP === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}
                    </select>
                </div>
            </div>
        </div>

        <div class="acp-mob-list acp-sold-mob-list">
            ${filtered.map(m => {
                const target = m.pid ? `products/${m.pid}` : `sales/${m.lastSaleId}`;
                const capLabel = String(m.capacity || '—').toLowerCase();
                const starLabel = String(m.star || '—').toLowerCase();
                return `<button type="button" class="acp-sold-mob-card" data-act="nav" data-p="${target}">
                    <div class="acp-sold-mob-info">
                        <span class="acp-cat-mob-brand">${esc(m.brand)}</span>
                        <b class="acp-cat-mob-model">${esc(m.model)}</b>
                        <span class="acp-mob-specs">${esc(capLabel)} &bull; <span class="acp-mob-star">${starSvg} ${esc(starLabel)}</span> &bull; ${esc(m.invType || 'Inverter')}</span>
                        <span class="acp-mob-gas">${esc(m.condenser || '100% Copper')} &bull; ${esc(m.gas || 'R32')}</span>
                    </div>
                    <div class="acp-sold-mob-r">
                        <span class="acp-mob-sold ok">${m.soldCount} sold</span>
                        <span class="acp-mob-chev" aria-hidden="true">${chevRight}</span>
                    </div>
                </button>`;
            }).join('') || `<div class="empty" style="padding:36px 16px">No sold AC models yet.</div>`}
        </div>

        <div class="acp-tbl-wrap">
            <table class="acp-tbl">
                <thead>
                    <tr>
                        <th>Brand &amp; model</th>
                        <th>Capacity</th>
                        <th>Rating</th>
                        <th>Type</th>
                        <th>Condenser &amp; gas</th>
                        <th class="num">Units sold</th>
                        <th class="chev-col"></th>
                    </tr>
                </thead>
                <tbody>
                    ${mpPaginate(filtered, 'products', 10).items.map(m => {
                        const target = m.pid ? `products/${m.pid}` : `sales/${m.lastSaleId}`;
                        const capLabel = String(m.capacity || '—').toLowerCase();
                        const starLabel = String(m.star || '—').toLowerCase();
                        return `<tr data-act="nav" data-p="${target}">
                            <td data-label="Brand & model">
                                <div>
                                    <b class="acp-pri">${esc(m.brand)}</b>
                                    <span class="acp-sub">${esc(m.model)}</span>
                                </div>
                            </td>
                            <td data-label="Capacity">${esc(capLabel)}</td>
                            <td data-label="Rating"><span class="acp-rating">${starSvg}<span>${esc(starLabel)}</span></span></td>
                            <td data-label="Type">${esc(m.invType || 'Inverter')}</td>
                            <td data-label="Condenser & gas">
                                <div>
                                    <span>${esc(m.condenser || '100% Copper')}</span>
                                    <span class="acp-sub">${esc(m.gas || 'R32')}</span>
                                </div>
                            </td>
                            <td class="num" data-label="Units sold"><span class="acp-stock-pill ok">${m.soldCount}</span></td>
                            <td class="chev-col"><span class="acp-chev" aria-hidden="true">${chevRight}</span></td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="7" class="empty" style="padding:36px 16px">No sold AC models matching these filters.</td></tr>`}
                </tbody>
            </table>
        </div>
        ${mpPager(mpPaginate(filtered, 'products', 10))}`;
    }

    return `<div class="pg acp-page acp-list-page">
    <div class="acp-mob-bar">
        <div class="acp-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>AC Products</h1>
        </div>
        ${canAccess('products', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri acp-mob-add" data-act="nav" data-p="products/new">${ic('plus')} Add model</button>` : ''}
    </div>

    <div class="acp-mob-sub">
        <b>${esc(subText)}</b>
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${acSvg}</span>
            <div>
                <h1>AC Products</h1>
                <p>${esc(subText)}</p>
            </div>
        </div>
        <button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="products/new">${ic('plus')} Add AC model</button>
    </div>

    <div class="acp-card">${tabsHtml}${bodyHtml}</div>
</div>`;
}

function acpOpenFilterSheet() {
    const isCat = ACP_TAB === 'catalog';
    const allProds = S.products || [];
    const soldModels = acpBuildSoldModels();
    const brands = isCat
        ? [...new Set([...(Array.isArray(PF_CATALOG_BRANDS) ? PF_CATALOG_BRANDS : []), ...allProds.map(p => p.brand).filter(Boolean)])].sort((a, b) => a.localeCompare(b))
        : [...new Set(soldModels.map(m => m.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const caps = isCat
        ? [['0.8', '0.8 Ton'], ['1.0', '1.0 Ton'], ['1.5', '1.5 Ton'], ['2.0', '2.0 Ton'], ['2.5', '2.5 Ton']]
        : [...new Set(soldModels.map(m => m.capacity).filter(Boolean))].sort().map(c => [c, c]);
    const curBrand = isCat ? ACP_CAT_BRAND : ACP_BRAND;
    const curCap = isCat ? ACP_CAT_CAP : ACP_CAP;

    modal(`<div class="acp-fs">
        <div class="acp-fs-hd">
            <h2>${isCat ? 'Filter catalog' : 'Filter models'}</h2>
            <button type="button" class="acp-fs-reset" data-act="acp-fs-reset">Reset</button>
        </div>
        <div class="acp-fs-field">
            <label>Brand</label>
            <div class="acp-sel-wrap has-ico">
                <span class="acp-sel-ico">${ic('search')}</span>
                <select id="acp-fs-brand">
                    <option value="all"${curBrand === 'all' ? ' selected' : ''}>All brands</option>
                    ${brands.map(b => `<option value="${esc(b)}"${curBrand === b ? ' selected' : ''}>${esc(b)}</option>`).join('')}
                </select>
            </div>
        </div>
        <div class="acp-fs-field">
            <label>Capacity</label>
            <div class="acp-sel-wrap">
                <select id="acp-fs-cap">
                    <option value="all"${curCap === 'all' ? ' selected' : ''}>All capacities</option>
                    ${caps.map(([v, l]) => `<option value="${esc(v)}"${curCap === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}
                </select>
            </div>
        </div>
        ${isCat ? `
        <div class="acp-fs-field">
            <label>Star rating</label>
            <div class="acp-fs-pills" data-group="star">
                ${[['all', 'All'], ['3 Star', '3 star'], ['4 Star', '4 star'], ['5 Star', '5 star']].map(([v, l]) =>
                    `<button type="button" class="acp-fs-pill${ACP_CAT_STAR === v ? ' on' : ''}" data-act="acp-fs-pill" data-group="star" data-val="${v}">${l}</button>`
                ).join('')}
            </div>
        </div>
        <div class="acp-fs-field">
            <label>Type</label>
            <div class="acp-fs-pills" data-group="type">
                ${[['all', 'All'], ['Inverter', 'Inverter'], ['Fixed Speed', 'Fixed speed']].map(([v, l]) =>
                    `<button type="button" class="acp-fs-pill${ACP_CAT_TYPE === v ? ' on' : ''}" data-act="acp-fs-pill" data-group="type" data-val="${v}">${l}</button>`
                ).join('')}
            </div>
        </div>` : ''}
        <button type="button" class="btn pri acp-fs-apply" data-act="acp-fs-apply">Apply filters</button>
    </div>`);
}

let PD_TAB = 'all';
let PD_SN_Q = '';

function pdServiceState(st, dt) {
    if (st === 'Completed') return { cls: 'ok', label: 'Completed' };
    if (!dt) return { cls: 'mu', label: '—' };
    const diff = Math.round((new Date(dt + 'T00:00:00Z') - new Date(D(0) + 'T00:00:00Z')) / 864e5);
    if (diff < 0) return { cls: 'er', label: 'Overdue' };
    if (diff <= 30) return { cls: 'wa', label: 'Due soon' };
    return { cls: 'ac', label: 'Upcoming' };
}

let PD_SPEC_OPEN = true;

function prodPage(id) {
    const p = S.products.find(x => x.id === id);
    if (!p) return nf('products', 'AC Product');

    const salesForProd = S.sales
        .filter(s => s.pid === id || (String(s.brand || '').toLowerCase() === String(p.brand || '').toLowerCase() && String(s.model || '').toLowerCase() === String(p.model || '').toLowerCase()))
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

    const totalSold = salesForProd.reduce((sum, s) => sum + (+s.quantity || 1), 0);
    let servicesDue = 0;
    let servicesDone = 0;
    salesForProd.forEach(s => {
        const s1 = pdServiceState(s.srv1Status, s.srv1Date);
        const s2 = pdServiceState(s.srv2Status, s.srv2Date);
        if (s1.cls === 'ok') servicesDone++;
        else if (s1.cls === 'wa' || s1.cls === 'er') servicesDue++;
        if (s2.cls === 'ok') servicesDone++;
        else if (s2.cls === 'wa' || s2.cls === 'er') servicesDue++;
    });

    const term = PD_SN_Q.toLowerCase().trim();
    const visibleSales = salesForProd.filter(s => {
        if (!term) return true;
        const hay = [s.sn, s.custName, s.custPhone, s.shopName, s.date].join(' ').toLowerCase();
        return hay.includes(term);
    });

    const capLabel = String(p.capacity || '1.5 Ton').toLowerCase();
    const starLabel = String(p.star || '5 Star').toLowerCase();
    const warrantyClean = String(p.warranty || '1 year comprehensive · 10 years compressor').replace(/\s*\+\s*/g, ' · ');

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const chevUpSvg = `<svg class="pd-spec-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>`;
    const slidersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`;
    const receiptSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h16v18l-2.67-2L14.67 21 12 19l-2.67 2-2.66-2L4 21V3z"/><path d="M8 8h8M8 12h8M8 16h4"/></svg>`;
    const starSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const editSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const copySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    const chevRight = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;

    const subStats = `${totalSold} ${totalSold === 1 ? 'unit' : 'units'} sold • ${servicesDue} ${servicesDue === 1 ? 'service' : 'services'} due • ${servicesDone} completed`;

    return `<div class="pg pd-page pd-detail-has-sticky">
    <div class="pd-mob-bar">
        <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="products" aria-label="Back">${backSvg}</button>
        <h1>Model details</h1>
    </div>

    <div class="nsf-top">
        <nav class="nsf-bc pd-desk-bc">
            <button type="button" data-act="nav" data-p="products">AC Products</button>
            <span>/</span>
            <span>Model details</span>
        </nav>
        <div class="pd-hd">
            <div>
                <h1>${esc(p.brand)} ${esc(p.model)}</h1>
                <p class="pd-hd-sub">${esc(capLabel)} &bull; <span class="acp-rating">${starSvg}<span>${esc(starLabel)}</span></span> &bull; ${esc(p.invType || 'Inverter')}</p>
            </div>
            <div class="pd-hd-acts">
                <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="products/edit/${id}">${editSvg} Edit model</button>
                <button type="button" class="mpd-btn mpd-btn-pri" data-act="pd-record-sale" data-pid="${esc(p.id)}">${ic('plus')} Record sale</button>
            </div>
        </div>
    </div>

    <div class="pd-grid">
        <section class="pd-card pd-spec-card${PD_SPEC_OPEN ? ' open' : ''}">
            <button type="button" class="pd-spec-toggle" data-act="pd-toggle-spec" aria-expanded="${PD_SPEC_OPEN}">
                <div class="pd-card-t">${slidersSvg}<h2>Specifications</h2></div>
                ${chevUpSvg}
            </button>
            <div class="pd-spec-body">
                <dl class="pd-specs-list">
                    <div class="pd-spec-row"><dt>Brand</dt><dd>${esc(p.brand)}</dd></div>
                    <div class="pd-spec-row"><dt>Model number</dt><dd>${esc(p.model)}</dd></div>
                    <div class="pd-spec-row"><dt>Capacity</dt><dd>${esc(capLabel)}</dd></div>
                    <div class="pd-spec-row"><dt>Energy rating</dt><dd><span class="acp-rating">${starSvg}<span>${esc(starLabel)}</span></span></dd></div>
                    <div class="pd-spec-row"><dt>Type</dt><dd>${esc(p.invType || 'Inverter')}</dd></div>
                    <div class="pd-spec-row"><dt>Condenser</dt><dd>${esc(p.condenser || '100% Copper')}</dd></div>
                    <div class="pd-spec-row"><dt>Refrigerant</dt><dd>${esc(p.gas || 'R32')}</dd></div>
                </dl>
                <div class="pd-warranty-clean">
                    ${shieldSvg}
                    <span>${esc(warrantyClean)}</span>
                </div>
            </div>
        </section>

        <section class="pd-card pd-sh-card">
            <div class="pd-card-hd pd-sh-hd">
                <div class="pd-sh-title">
                    <span class="pd-sh-ico">${receiptSvg}</span>
                    <div>
                        <h2>Sales history</h2>
                        <p class="pd-sh-sub">${esc(subStats)}</p>
                    </div>
                </div>
                <div class="pd-sn-search">
                    ${ic('search')}
                    <input id="pd-sn-search-input" type="text" placeholder="Search customer or serial number" value="${esc(PD_SN_Q)}" aria-label="Search customer or serial number">
                </div>
            </div>

            <div class="pd-sh-tbl-wrap">
                <table class="pd-tbl pd-sh-tbl">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Serial number</th>
                            <th>Sale date</th>
                            <th>1st service</th>
                            <th>2nd service</th>
                            <th class="num"></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${visibleSales.map(s => {
                            const s1 = pdServiceState(s.srv1Status, s.srv1Date);
                            const s2 = pdServiceState(s.srv2Status, s.srv2Date);
                            const branch = (s.shopName || '').replace(/^Mobile Point AC Care\s*-\s*/i, '') || S.set.store || '';
                            return `<tr class="pd-sh-row" data-act="nav" data-p="sales/${esc(s.id)}">
                                <td data-label="Customer">
                                    <div class="pd-cust-cell">
                                        <span class="pd-cust-av">${esc(ini(s.custName))}</span>
                                        <div class="pd-cust-meta">
                                            <b>${esc(s.custName)}</b>
                                            <small>${esc(s.custPhone || '')}</small>
                                        </div>
                                    </div>
                                </td>
                                <td data-label="Serial number">
                                    <span class="pd-sn-cell">
                                        <b>${esc(s.sn || '—')}</b>
                                        ${s.sn ? `<button type="button" class="pd-copy-btn" data-act="pd-copy-sn" data-sn="${esc(s.sn)}" title="Copy serial number" aria-label="Copy ${esc(s.sn)}">${copySvg}</button>` : ''}
                                    </span>
                                </td>
                                <td data-label="Sale date">
                                    <div class="pd-date-cell">
                                        <b>${esc(fdt(s.date))}</b>
                                        ${branch ? `<small>${esc(branch)}</small>` : ''}
                                    </div>
                                </td>
                                <td data-label="1st service">
                                    <div class="pd-srv-cell">
                                        <b>${s.srv1Date ? esc(fdt(s.srv1Date)) : '—'}</b>
                                        <span class="pd-srv-st ${s1.cls}"><i></i>${s1.label}</span>
                                    </div>
                                </td>
                                <td data-label="2nd service">
                                    <div class="pd-srv-cell">
                                        <b>${s.srv2Date ? esc(fdt(s.srv2Date)) : '—'}</b>
                                        <span class="pd-srv-st ${s2.cls}"><i></i>${s2.label}</span>
                                    </div>
                                </td>
                                <td class="num" data-label="Action">
                                    <button type="button" class="pd-view-link" data-act="nav" data-p="sales/${esc(s.id)}">View sale ${chevRight}</button>
                                </td>
                            </tr>`;
                        }).join('') || `<tr><td colspan="6" class="empty" style="padding:36px 16px">${term ? 'No matching sales found.' : 'No sales recorded for this model yet.'}</td></tr>`}
                    </tbody>
                </table>
            </div>

            <div class="pd-sh-mob-list">
                ${visibleSales.map(s => {
                    const s1 = pdServiceState(s.srv1Status, s.srv1Date);
                    const s2 = pdServiceState(s.srv2Status, s.srv2Date);
                    const branch = (s.shopName || '').replace(/^Mobile Point AC Care\s*-\s*/i, '') || S.set.store || '';
                    return `<div class="pd-sh-mob-card-v2">
                        <div class="pd-sh-mob-head">
                            <div class="pd-cust-cell">
                                <span class="pd-cust-av">${esc(ini(s.custName))}</span>
                                <div class="pd-cust-meta">
                                    <b>${esc(s.custName)}</b>
                                    <small>${esc(s.custPhone || '')}</small>
                                </div>
                            </div>
                            <button type="button" class="pd-view-link" data-act="nav" data-p="sales/${esc(s.id)}">View sale ${chevRight}</button>
                        </div>
                        <dl class="pd-sh-mob-kv">
                            <div><dt>Serial number</dt><dd><span class="pd-sn-cell"><b>${esc(s.sn || '—')}</b>${s.sn ? `<button type="button" class="pd-copy-btn" data-act="pd-copy-sn" data-sn="${esc(s.sn)}" aria-label="Copy ${esc(s.sn)}">${copySvg}</button>` : ''}</span></dd></div>
                            <div><dt>Sale date</dt><dd>${esc(fdt(s.date))}</dd></div>
                            ${branch ? `<div><dt>Branch</dt><dd>${esc(branch)}</dd></div>` : ''}
                        </dl>
                        <div class="pd-sh-mob-srvs">
                            <div class="pd-sh-mob-srv">
                                <small>1st service</small>
                                <b>${s.srv1Date ? esc(fdt(s.srv1Date)) : '—'}</b>
                                <span class="pd-srv-st ${s1.cls}"><i></i>${s1.label}</span>
                            </div>
                            <div class="pd-sh-mob-srv">
                                <small>2nd service</small>
                                <b>${s.srv2Date ? esc(fdt(s.srv2Date)) : '—'}</b>
                                <span class="pd-srv-st ${s2.cls}"><i></i>${s2.label}</span>
                            </div>
                        </div>
                    </div>`;
                }).join('') || `<div class="empty" style="padding:28px 16px">${term ? 'No matching sales found.' : 'No sales recorded for this model yet.'}</div>`}
            </div>
        </section>
    </div>

    <div class="pd-mob-sticky-bar">
        <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="products/edit/${id}">${editSvg} Edit model</button>
        <button type="button" class="mpd-btn mpd-btn-pri" data-act="pd-record-sale" data-pid="${esc(p.id)}">${ic('plus')} Record sale</button>
    </div>
</div>`;
}

function catalogModelPage() {
    const item = window.__VIEW_CATALOG_MODEL;
    if (!item) return nf('products', 'Catalog model');

    const brand = item.brand || '—';
    const model = item.model || '—';
    const capLabel = String(item.capacity || '1.5 Ton').toLowerCase();
    const starLabel = String(item.star || '5 Star').toLowerCase();
    const typeLabel = item.invType || item.inv_type || 'Inverter';
    const condenser = item.condenser || '100% Copper';
    const gas = item.gas || 'R32';
    const warrantyClean = String(item.warranty || '1 year comprehensive · 10 years compressor').replace(/\s*\+\s*/g, ' · ');
    const payload = encodeURIComponent(JSON.stringify({
        brand: item.brand || '',
        model: item.model || '',
        capacity: item.capacity || '1.5 Ton',
        star: item.star || '5 Star',
        invType: typeLabel,
    }));

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const slidersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`;
    const starSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const infoSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>`;

    return `<div class="pg pd-page pd-cat-detail pd-detail-has-sticky">
    <div class="pd-mob-bar">
        <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="products" aria-label="Back">${backSvg}</button>
        <h1>Catalog model</h1>
    </div>

    <div class="nsf-top">
        <nav class="nsf-bc pd-desk-bc">
            <button type="button" data-act="nav" data-p="products">AC Products</button>
            <span>/</span>
            <span>BEE catalog</span>
            <span>/</span>
            <span>${esc(model)}</span>
        </nav>
        <div class="pd-hd">
            <div>
                <div class="pd-cat-title-row">
                    <h1>${esc(brand)} ${esc(model)}</h1>
                    <span class="pd-cat-badge">BEE Catalog</span>
                </div>
                <p class="pd-hd-sub">${esc(capLabel)} &bull; <span class="acp-rating">${starSvg}<span>${esc(starLabel)}</span></span> &bull; ${esc(typeLabel)}</p>
            </div>
            <div class="pd-hd-acts">
                <button type="button" class="mpd-btn mpd-btn-pri" data-act="acp-cat-sell" data-item="${payload}">${ic('plus')} Sell this model</button>
            </div>
        </div>
    </div>

    <div class="pd-cat-layout">
        <section class="pd-card">
            <div class="pd-card-hd">
                <div class="pd-card-t">${slidersSvg}<h2>Specifications</h2></div>
            </div>
            <dl class="pd-specs-list">
                <div class="pd-spec-row"><dt>Brand</dt><dd>${esc(brand)}</dd></div>
                <div class="pd-spec-row"><dt>Model number</dt><dd>${esc(model)}</dd></div>
                <div class="pd-spec-row"><dt>Capacity</dt><dd>${esc(capLabel)}</dd></div>
                <div class="pd-spec-row"><dt>Energy rating</dt><dd><span class="acp-rating">${starSvg}<span>${esc(starLabel)}</span></span></dd></div>
                <div class="pd-spec-row"><dt>Type</dt><dd>${esc(typeLabel)}</dd></div>
                <div class="pd-spec-row"><dt>Condenser</dt><dd>${esc(condenser)}</dd></div>
                <div class="pd-spec-row"><dt>Refrigerant</dt><dd>${esc(gas)}</dd></div>
            </dl>
            <div class="pd-warranty-clean">
                ${shieldSvg}
                <span>${esc(warrantyClean)}</span>
            </div>
        </section>

        <section class="pd-card pd-cat-info-card">
            <div class="pd-cat-info-ico">${infoSvg}</div>
            <h3>Not sold yet</h3>
            <p>This model comes from the BEE reference catalog and hasn't been sold by your store yet. Record a sale to start tracking serial numbers, warranty, and complimentary service reminders automatically.</p>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="acp-cat-sell" data-item="${payload}">${ic('plus')} Record first sale</button>
        </section>
    </div>

    <div class="pd-mob-sticky-bar single">
        <button type="button" class="mpd-btn mpd-btn-pri" data-act="acp-cat-sell" data-item="${payload}">${ic('plus')} Sell this model</button>
    </div>
</div>`;
}

let PF_SERIALS = [];
let PF_BRAND_CUSTOM = false;

function pfRenderChips() {
    const chipsEl = $('#pf-chip-list');
    const hiddenEl = $('#pf-serials-hidden');
    const pillEl = $('#pf-unit-count');
    if (hiddenEl) hiddenEl.value = PF_SERIALS.join(', ');
    if (pillEl) pillEl.textContent = PF_SERIALS.length + (PF_SERIALS.length === 1 ? ' unit' : ' units');
    if (!chipsEl) return;
    chipsEl.innerHTML = PF_SERIALS.map((sn, i) => `
        <span class="pf-chip">
            <span>${esc(sn)}</span>
            <button type="button" data-act="pf-del-sn" data-idx="${i}" aria-label="Remove ${esc(sn)}">×</button>
        </span>
    `).join('');
}

function pfAddSerials(raw) {
    const parts = String(raw || '').split(/[,\n\r]+/).map(s => s.trim()).filter(Boolean);
    let added = 0;
    parts.forEach(sn => {
        if (!PF_SERIALS.includes(sn)) {
            PF_SERIALS.push(sn);
            added++;
        }
    });
    if (added > 0) pfRenderChips();
}

let PF_CATALOG_BRANDS = null;
let PF_CATALOG_BRANDS_LOADING = false;

function pfPopulateBrandSelect(curBrand) {
    const sel = document.getElementById('pf-brand-select');
    if (!sel) return;
    const merged = [...new Set([
        ...(Array.isArray(PF_CATALOG_BRANDS) ? PF_CATALOG_BRANDS : []),
        ...(S.products || []).map(x => x.brand).filter(Boolean)
    ])].sort((a, b) => a.localeCompare(b));
    const selected = curBrand || sel.value || (merged.includes('Daikin') ? 'Daikin' : (merged[0] || ''));
    if (!merged.length) {
        sel.innerHTML = `<option value="">${PF_CATALOG_BRANDS_LOADING ? 'Loading brands...' : 'No brands yet — click + New brand'}</option>`;
    } else {
        sel.innerHTML = merged.map(b => `<option value="${esc(b)}"${b === selected ? ' selected' : ''}>${esc(b)}</option>`).join('');
    }
    const wrap = document.getElementById('pf-brand-sel-wrap');
    if (wrap && typeof nsfInitCustomSelects === 'function') {
        wrap.querySelectorAll('.mp-csel').forEach(el => el.remove());
        sel.dataset.cselInit = '';
        delete sel.dataset.cselInit;
        sel.style.display = '';
        nsfInitCustomSelects(wrap);
    }
}

function pfLoadCatalogBrands(curBrand) {
    if (Array.isArray(PF_CATALOG_BRANDS) || PF_CATALOG_BRANDS_LOADING) return;
    if (!window.API || !window.API.catalog || typeof window.API.catalog.brands !== 'function') return;
    PF_CATALOG_BRANDS_LOADING = true;
    window.API.catalog.brands()
        .then(res => {
            const list = Array.isArray(res?.brands) ? res.brands : (Array.isArray(res) ? res : []);
            PF_CATALOG_BRANDS = list.map(x => typeof x === 'string' ? x : x.brand).filter(Boolean);
        })
        .catch(() => {
            PF_CATALOG_BRANDS = [];
        })
        .finally(() => {
            PF_CATALOG_BRANDS_LOADING = false;
            pfPopulateBrandSelect(curBrand);
        });
}

function prodFormPage(id) {
    const e = id ? S.products.find(x => x.id === id) : null;
    if (id && !e) return nf('products', 'AC Product');
    DIRTY = false;

    PF_SERIALS = e ? (e.units || []).map(u => u.sn).filter(Boolean) : [];
    PF_BRAND_CUSTOM = false;

    const knownBrands = [...new Set([
        ...(Array.isArray(PF_CATALOG_BRANDS) ? PF_CATALOG_BRANDS : []),
        ...(S.products || []).map(x => x.brand).filter(Boolean)
    ])].sort((a, b) => a.localeCompare(b));
    const curBrand = e ? e.brand : (knownBrands.includes('Daikin') ? 'Daikin' : (knownBrands[0] || ''));
    if (!Array.isArray(PF_CATALOG_BRANDS)) {
        setTimeout(() => pfLoadCatalogBrands(curBrand), 0);
    }
    const capOpts = ['1.0 Ton', '1.5 Ton', '2.0 Ton', '0.8 Ton', '2.5 Ton'];
    const starOpts = ['5 Star', '4 Star', '3 Star', '2 Star', '1 Star'];
    const invOpts = ['Inverter', 'Dual Inverter', 'Triple Inverter', 'Fixed Speed'];
    const coilOpts = ['100% Copper', '100% Copper Ocean Black', 'Copper Gold Fin', 'Aluminium'];
    const gasOpts = ['R32', 'R410A', 'R290'];
    const curCap = e ? e.capacity : '1.0 Ton';
    const curStar = e ? e.star : '5 Star';
    const curInv = e ? e.invType : 'Inverter';
    const curCoil = e ? (e.condenser || '100% Copper') : '100% Copper';
    const curGas = e ? (e.gas || 'R32') : 'R32';
    const curWarranty = e ? (e.warranty || '1 yr comprehensive + 10 yrs compressor') : '1 yr comprehensive + 10 yrs compressor';

    const acSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
    const slidersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`;
    const barcodeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5v14M7 5v14M11 5v14M15 5v14M19 5v14M22 5v14"/></svg>`;
    const starSvg = `<svg class="pf-star-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
    const searchLead = `<svg class="nsf-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg nsf-page pf-page">
    <div class="pf-mob-bar">
        <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="products" aria-label="Back">${backSvg}</button>
        <h1>${e ? 'Edit AC model' : 'Add AC model'}</h1>
    </div>

    <div class="nsf-top">
        <nav class="nsf-bc">
            <button type="button" data-act="nav" data-p="products">AC Products</button>
            <span>/</span>
            <span>${e ? esc(e.brand) + ' ' + esc(e.model) + ' / Edit' : 'Add model'}</span>
        </nav>
        <div class="nsf-title-row">
            <h1>${e ? 'Edit AC model' : 'Add AC model'}</h1>
            <span class="nsf-req-note"><span class="nsf-req">*</span> Required fields</span>
        </div>
    </div>

    <form id="prod-form" novalidate onsubmit="return false">
        <input type="hidden" name="prod_id" value="${e ? esc(e.id) : ''}">

        <div class="pf-grid">
            <section class="nsf-card">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">
                        <span class="ncf-ico-box">${acSvg}</span>
                        <h2>Model details</h2>
                    </div>
                </div>

                <div class="nsf-field">
                    <div class="pf-lbl-row">
                        <span>Brand <span class="nsf-req">*</span></span>
                        <button type="button" class="nsf-link-btn" data-act="pf-toggle-brand">${ic('plus')} New brand</button>
                    </div>
                    <div id="pf-brand-sel-wrap" class="nsf-search-sel">
                        ${searchLead}
                        <select name="brand_select" id="pf-brand-select" aria-label="Select brand">
                            ${knownBrands.length
                                ? knownBrands.map(b => `<option value="${esc(b)}"${b === curBrand ? ' selected' : ''}>${esc(b)}</option>`).join('')
                                : `<option value="">${PF_CATALOG_BRANDS_LOADING || !Array.isArray(PF_CATALOG_BRANDS) ? 'Loading brands...' : 'No brands yet — click + New brand'}</option>`}
                        </select>
                    </div>
                    <input name="brand" id="pf-brand-input" value="${esc(curBrand)}" placeholder="Enter new brand name" style="display:none" required>
                </div>

                <label class="nsf-field"><span>Model number <span class="nsf-req">*</span></span>
                    <input name="model" value="${esc(e ? e.model : '')}" placeholder="e.g. FTKF35TV16U" required>
                </label>

                <label class="nsf-field"><span>Display name</span>
                    <input name="name" value="${esc(e ? e.name : '')}" placeholder="e.g. Daikin FTKF35 1.0T Inverter">
                </label>
            </section>

            <section class="nsf-card">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">
                        <span class="ncf-ico-box">${slidersSvg}</span>
                        <h2>Technical specifications</h2>
                    </div>
                </div>

                <div class="nsf-row2">
                    <label class="nsf-field"><span>Capacity</span>
                        <select name="capacity">
                            ${capOpts.map(c => `<option value="${esc(c)}"${c === curCap ? ' selected' : ''}>${esc(c.toLowerCase())}</option>`).join('')}
                        </select>
                    </label>
                    <label class="nsf-field"><span>Energy rating</span>
                        <div class="pf-star-sel">
                            ${starSvg}
                            <select name="star">
                                ${starOpts.map(s => `<option value="${esc(s)}"${s === curStar ? ' selected' : ''}>${esc(s.toLowerCase())}</option>`).join('')}
                            </select>
                        </div>
                    </label>
                </div>

                <div class="nsf-row2">
                    <label class="nsf-field"><span>Inverter type</span>
                        <select name="invType">
                            ${invOpts.map(t => `<option value="${esc(t)}"${t === curInv ? ' selected' : ''}>${esc(t)}</option>`).join('')}
                        </select>
                    </label>
                    <label class="nsf-field"><span>Condenser coil</span>
                        <select name="condenser">
                            ${[...new Set([...coilOpts, curCoil])].map(c => `<option value="${esc(c)}"${c === curCoil ? ' selected' : ''}>${esc(c)}</option>`).join('')}
                        </select>
                    </label>
                </div>

                <div class="nsf-row2">
                    <label class="nsf-field"><span>Refrigerant</span>
                        <select name="gas">
                            ${[...new Set([...gasOpts, curGas])].map(g => `<option value="${esc(g)}"${g === curGas ? ' selected' : ''}>${esc(g)}</option>`).join('')}
                        </select>
                    </label>
                    <label class="nsf-field"><span>Warranty terms</span>
                        <input name="warranty" value="${esc(curWarranty)}" placeholder="1 yr comprehensive + 10 yrs compressor">
                    </label>
                </div>
            </section>
        </div>

        <section class="nsf-card" style="margin-top:18px">
            <div class="nsf-card-hd">
                <div class="nsf-card-t">
                    <span class="ncf-ico-box">${barcodeSvg}</span>
                    <h2>Opening stock <span class="ncf-opt" style="font-weight:500;font-size:15px">(optional)</span></h2>
                </div>
                <span class="pf-count-pill" id="pf-unit-count">${PF_SERIALS.length} ${PF_SERIALS.length === 1 ? 'unit' : 'units'}</span>
            </div>

            <div class="nsf-field">
                <span>Serial numbers</span>
                <div class="pf-chip-box" id="pf-chip-box">
                    <span id="pf-chip-list" style="display:contents">
                        ${PF_SERIALS.map((sn, i) => `
                            <span class="pf-chip">
                                <span>${esc(sn)}</span>
                                <button type="button" data-act="pf-del-sn" data-idx="${i}" aria-label="Remove ${esc(sn)}">×</button>
                            </span>
                        `).join('')}
                    </span>
                    <input id="pf-sn-input" class="pf-chip-input" type="text" placeholder="Enter another serial number...">
                    <input type="hidden" name="serials" id="pf-serials-hidden" value="${esc(PF_SERIALS.join(', '))}">
                </div>
            </div>
            <p class="pf-chip-help">Press Enter to add a unit, or paste multiple serial numbers separated by commas.</p>
        </section>

        <div class="ncf-actions">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="products">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="prod-save">${ic('plus')} ${e ? 'Save changes' : 'Create AC model'}</button>
        </div>
    </form>
</div>`;
}

async function handleProdSave() {
    const f = $('#prod-form');
    if (!f) return;
    const snPending = $('#pf-sn-input');
    if (snPending && snPending.value.trim()) {
        pfAddSerials(snPending.value);
        snPending.value = '';
    }
    const fd = new FormData(f);
    const prodId = fd.get('prod_id');
    const brand = (PF_BRAND_CUSTOM ? (fd.get('brand') || '') : (fd.get('brand_select') || fd.get('brand') || '')).trim();
    const model = (fd.get('model') || '').trim();
    const name = (fd.get('name') || (brand + ' ' + model)).trim();
    const capacity = fd.get('capacity') || '1.5 Ton';
    const star = fd.get('star') || '5 Star';
    const invType = fd.get('invType') || 'Inverter';
    const condenser = (fd.get('condenser') || '100% Copper').trim();
    const gas = (fd.get('gas') || 'R32').trim();
    const warranty = (fd.get('warranty') || '1 Year Comp + 10 Years Compressor').trim();
    const serials = (fd.get('serials') || '').split(',').map(s => s.trim()).filter(Boolean);

    if (!brand) return toast('Please enter brand name', 'er');
    if (!model) return toast('Please enter model number', 'er');

    const payload = {
        brand,
        model,
        name,
        capacity,
        star,
        invType,
        condenser,
        gas,
        warranty,
        units: serials.map(sn => ({ sn, st: 'In stock' }))
    };

    const saveBtn = document.querySelector('[data-act="prod-save"]');

    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, prodId ? 'Saving...' : 'Creating...');
        try {
            if (prodId) {
                const updated = await window.API.products.update(prodId, payload);
                const idx = S.products.findIndex(x => x.id === prodId);
                if (idx >= 0) S.products[idx] = updated;
                toast('AC Model updated', 'ok');
            } else {
                const created = await window.API.products.create(payload);
                S.products.unshift(created);
                toast('AC Model created', 'ok');
            }
            DIRTY = false;
            go('products');
        } catch (err) {
            toast(err.message || 'Failed to save AC model', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }

    if (prodId) {
        const p = S.products.find(x => x.id === prodId);
        if (p) {
            Object.assign(p, { brand, model, name, capacity, star, invType, condenser, gas, warranty });
            serials.forEach(sn => {
                p.units = p.units || [];
                if (!p.units.some(u => u.sn === sn)) p.units.push({ sn, st: 'In stock' });
            });
        }
        toast('AC Model updated');
    } else {
        const newId = 'P' + (Math.max(1000, ...S.products.map(p => +p.id.replace(/\D/g, '') || 0)) + 1);
        S.products.unshift({ id: newId, ...payload });
        toast('AC Model created');
    }
    save();
    DIRTY = false;
    go('products');
}


let SQ = '';
let SF = 'All';
let SM_DATE = 'all';
let SM_BRANCH = 'all';
let SM_INST = 'all';
let SM_SRV = 'all';
let SM_SORT = 'newest';
let SALE_CUST_MODE = 'existing';
let SALE_PROD_MODE = 'existing';

function smShortBranch(name) {
    if (!name) return '—';
    const cleaned = String(name)
        .replace(/^Mobile Point AC Care\s*[-–—]\s*/i, '')
        .replace(/\s+Branch$/i, '')
        .trim();
    return cleaned || 'Main';
}

function smDaysDiff(dt) {
    if (!dt) return 9999;
    return Math.round((new Date(dt + 'T00:00:00Z') - new Date(D(0) + 'T00:00:00Z')) / 864e5);
}

function smSrvCell(status, dt) {
    if (!dt) return '<span class="mu">—</span>';
    if (status === 'Completed') {
        return `<span class="sm-srv-badge ok"><b>${esc(fdt(dt))}</b><small>Completed</small></span>`;
    }
    const diff = smDaysDiff(dt);
    if (diff < 0) return `<span class="sm-srv-badge er"><b>${esc(fdt(dt))}</b><small>${Math.abs(diff)}d overdue</small></span>`;
    if (diff === 0) return `<span class="sm-srv-badge er"><b>${esc(fdt(dt))}</b><small>Today</small></span>`;
    if (diff <= 30) return `<span class="sm-srv-badge wa"><b>${esc(fdt(dt))}</b><small>In ${diff} ${diff === 1 ? 'day' : 'days'}</small></span>`;
    return `<span class="sm-srv-date">${esc(fdt(dt))}</span>`;
}

function smCloseMenu() {
    const m = $('#sm-row-menu');
    if (m) m.remove();
}

function smOpenMenu(btn, saleId) {
    const existing = $('#sm-row-menu');
    if (existing) {
        const same = existing.dataset.id === saleId;
        existing.remove();
        if (same) return;
    }
    const s = sale(saleId);
    if (!s) return;

    const menu = document.createElement('div');
    menu.id = 'sm-row-menu';
    menu.className = 'sm-menu';
    menu.dataset.id = saleId;
    menu.setAttribute('role', 'menu');

    const eyeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const imgSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/></svg>`;
    const invSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>`;
    const waSvg = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const histSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>`;

    menu.innerHTML = `
        <button type="button" data-act="sm-act" data-op="view" data-id="${s.id}">${eyeSvg} View sale</button>
        <button type="button" data-act="sm-act" data-op="edit" data-id="${s.id}">${editSvg} Edit sale</button>
        <button type="button" data-act="sm-act" data-op="docs" data-id="${s.id}">${imgSvg} View documents</button>
        <button type="button" data-act="sm-act" data-op="inv" data-id="${s.id}">${invSvg} Download invoice</button>
        <div class="sm-menu-div"></div>
        <button type="button" data-act="sm-act" data-op="inst" data-id="${s.id}">${ic('wrench')} Update installation</button>
        <button type="button" class="wa" data-act="sm-act" data-op="wa" data-id="${s.id}">${waSvg} Send WhatsApp reminder</button>
        <button type="button" data-act="sm-act" data-op="hist" data-id="${s.id}">${histSvg} View service history</button>
    `;

    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    const mw = 224;
    const mh = menu.offsetHeight || 290;
    const left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12));
    const top = (r.bottom + mh + 12 > innerHeight) ? Math.max(12, r.top - mh - 6) : r.bottom + 6;
    menu.style.left = left + 'px';
    menu.style.top = top + 'px';
}

function salesPage() {
    const allSales = S.sales || [];
    const totalSales = allSales.length;
    const installedCount = allSales.filter(s => s.installDate && s.installDate <= D(0)).length;
    const pendingInstallCount = totalSales - installedCount;
    const due30Count = allSales.reduce((acc, s) => {
        const d1 = s.srv1Status !== 'Completed' && smDaysDiff(s.srv1Date) <= 30 ? 1 : 0;
        const d2 = s.srv2Status !== 'Completed' && smDaysDiff(s.srv2Date) <= 30 ? 1 : 0;
        return acc + d1 + d2;
    }, 0);

    if (SF === 'Installed') { SM_INST = 'installed'; SF = 'All'; }
    else if (SF === 'Pending Install') { SM_INST = 'pending'; SF = 'All'; }
    else if (SF === '1st Service Due' || SF === '2nd Service Due') { SM_SRV = 'due30'; SF = 'All'; }

    const branches = [...new Set(allSales.map(s => smShortBranch(s.shopName)).filter(Boolean))].sort();

    let list = [...allSales];
    if (SM_DATE === '30d') list = list.filter(s => Math.abs(smDaysDiff(s.date)) <= 30);
    else if (SM_DATE === '90d') list = list.filter(s => Math.abs(smDaysDiff(s.date)) <= 90);
    else if (SM_DATE === 'year') list = list.filter(s => (s.date || '').startsWith(D(0).slice(0, 4)));

    if (SM_BRANCH !== 'all') list = list.filter(s => smShortBranch(s.shopName) === SM_BRANCH);
    if (SM_INST === 'installed') list = list.filter(s => s.installDate && s.installDate <= D(0));
    else if (SM_INST === 'pending') list = list.filter(s => !s.installDate || s.installDate > D(0));

    if (SM_SRV === 'due30') {
        list = list.filter(s =>
            (s.srv1Status !== 'Completed' && smDaysDiff(s.srv1Date) <= 30) ||
            (s.srv2Status !== 'Completed' && smDaysDiff(s.srv2Date) <= 30)
        );
    } else if (SM_SRV === 'overdue') {
        list = list.filter(s =>
            (s.srv1Status !== 'Completed' && smDaysDiff(s.srv1Date) < 0) ||
            (s.srv2Status !== 'Completed' && smDaysDiff(s.srv2Date) < 0)
        );
    } else if (SM_SRV === 'completed') {
        list = list.filter(s => s.srv1Status === 'Completed' || s.srv2Status === 'Completed');
    }

    if (SQ.trim()) {
        const q = SQ.toLowerCase().trim();
        list = list.filter(s =>
            [s.id, s.custName, s.custPhone, s.brand, s.model, s.sn, s.custLocality, s.shopName].join(' ').toLowerCase().includes(q)
        );
    }

    if (SM_SORT === 'oldest') {
        list.sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.id || '').localeCompare(b.id || ''));
    } else {
        list.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
    }

    const activeFilterCount = (SM_BRANCH !== 'all' ? 1 : 0) + (SM_INST !== 'all' ? 1 : 0) + (SM_SRV !== 'all' ? 1 : 0) + (SM_SORT !== 'newest' ? 1 : 0);
    const smDateLbl = { all: 'All dates', '30d': 'Last 30 days', '90d': 'Last 90 days', year: 'This year' }[SM_DATE] || 'All dates';
    const slidersSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>`;

    const bagSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
    const checkCircleSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`;
    const calSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
    const moreSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;

    return `<div class="pg sm-page">
    <div class="sm-mob-hero">
        <div class="sm-mob-title-row">
            <h1>Sales</h1>
            <button type="button" class="mpd-btn mpd-btn-pri sm-mob-rec" data-act="nav" data-p="sales/new">${ic('plus')} Record sale</button>
        </div>
        <div class="mpd-range-wrap" id="sm-mob-date-wrap" style="align-self:flex-start">
            <button type="button" class="sm-mob-date-btn" data-act="sm-mob-date" aria-haspopup="listbox" aria-expanded="false">
                ${calSvg}
                <span>${esc(smDateLbl)}</span>
                <svg class="mpd-range-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div class="mpd-range-menu" role="listbox" aria-label="Filter by date range">
                ${[
                    ['all', 'All dates'],
                    ['30d', 'Last 30 days'],
                    ['90d', 'Last 90 days'],
                    ['year', 'This year']
                ].map(([val, lbl]) => `<button type="button" class="mpd-range-opt${SM_DATE === val ? ' on' : ''}" role="option" aria-selected="${SM_DATE === val}" data-act="sm-mob-date-set" data-v="${val}">
                    <span>${lbl}</span>
                    ${SM_DATE === val ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>` : ''}
                </button>`).join('')}
            </div>
        </div>
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${bagSvg}</span>
            <div>
                <h1>Sales management</h1>
            </div>
        </div>
        <div class="sm-hd-acts">
            <div class="act-date-wrap">
                <span class="act-date-ico">${calSvg}</span>
                <select id="sm-date-sel" aria-label="Filter by date range">
                    <option value="all"${SM_DATE === 'all' ? ' selected' : ''}>All dates</option>
                    <option value="30d"${SM_DATE === '30d' ? ' selected' : ''}>Last 30 days</option>
                    <option value="90d"${SM_DATE === '90d' ? ' selected' : ''}>Last 90 days</option>
                    <option value="year"${SM_DATE === 'year' ? ' selected' : ''}>This year</option>
                </select>
            </div>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/new">${ic('plus')} Record sale</button>
        </div>
    </div>

    <div class="sm-kpis">
        <button type="button" class="sm-kpi${SM_INST === 'all' && SM_SRV === 'all' ? ' on' : ''}" data-act="sm-kpi" data-k="all">
            <span class="sm-kpi-ico indigo">${bagSvg}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">Total sales</span>
                <b class="sm-kpi-val">${totalSales}</b>
            </span>
        </button>
        <button type="button" class="sm-kpi${SM_INST === 'installed' ? ' on' : ''}" data-act="sm-kpi" data-k="installed">
            <span class="sm-kpi-ico green">${checkCircleSvg}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">Installed</span>
                <b class="sm-kpi-val">${installedCount}</b>
            </span>
        </button>
        <button type="button" class="sm-kpi${SM_INST === 'pending' ? ' on' : ''}" data-act="sm-kpi" data-k="pending">
            <span class="sm-kpi-ico amber">${ic('wrench')}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">Pending installation</span>
                <b class="sm-kpi-val">${pendingInstallCount}</b>
            </span>
        </button>
        <button type="button" class="sm-kpi${SM_SRV === 'due30' ? ' on' : ''}" data-act="sm-kpi" data-k="due30">
            <span class="sm-kpi-ico indigo">${calSvg}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">Services due in 30 days</span>
                <b class="sm-kpi-val">${due30Count}</b>
            </span>
        </button>
    </div>

    <div class="acp-card">
        <div class="sm-toolbar">
            <div class="sm-search">
                ${ic('search')}
                <input id="sq" placeholder="Search customer, phone, model or serial" value="${esc(SQ)}" aria-label="Search sales">
            </div>
            <div class="sm-filters-right">
                <select id="sm-branch-sel" class="sm-sel" aria-label="Filter by branch">
                    <option value="all"${SM_BRANCH === 'all' ? ' selected' : ''}>All branches</option>
                    ${branches.map(b => `<option value="${esc(b)}"${SM_BRANCH === b ? ' selected' : ''}>${esc(b)}</option>`).join('')}
                </select>
                <select id="sm-inst-sel" class="sm-sel" aria-label="Filter by installation status">
                    <option value="all"${SM_INST === 'all' ? ' selected' : ''}>Installation</option>
                    <option value="installed"${SM_INST === 'installed' ? ' selected' : ''}>Installed</option>
                    <option value="pending"${SM_INST === 'pending' ? ' selected' : ''}>Pending</option>
                </select>
                <select id="sm-srv-sel" class="sm-sel" aria-label="Filter by service status">
                    <option value="all"${SM_SRV === 'all' ? ' selected' : ''}>Service status</option>
                    <option value="due30"${SM_SRV === 'due30' ? ' selected' : ''}>Due in 30 days</option>
                    <option value="overdue"${SM_SRV === 'overdue' ? ' selected' : ''}>Overdue</option>
                    <option value="completed"${SM_SRV === 'completed' ? ' selected' : ''}>Completed</option>
                </select>
            </div>
        </div>

        <div class="sm-mob-search-row">
            <div class="sm-search sm-mob-s">
                ${ic('search')}
                <input id="sm-mob-sq" placeholder="Search customer, model or serial" value="${esc(SQ)}" aria-label="Search sales">
            </div>
            <button type="button" class="sm-mob-fbtn${activeFilterCount ? ' has-f' : ''}" data-act="sm-mob-filters" aria-label="Filters">
                ${slidersSvg}
                ${activeFilterCount ? '<span class="sm-mob-fdot"></span>' : ''}
            </button>
        </div>

        <div class="sm-mob-meta">
            <b>${list.length} ${list.length === 1 ? 'sale' : 'sales'}</b>
            <button type="button" class="sm-mob-sort" data-act="sm-sort-toggle">${SM_SORT === 'oldest' ? 'Oldest first ↑' : 'Newest first ↓'}</button>
        </div>

        <div class="sm-mob-list">
            ${list.map(s => {
                const isInstalled = s.installDate && s.installDate <= D(0);
                return `<button type="button" class="sm-mob-card" data-act="nav" data-p="sales/${s.id}">
                    <div class="sm-mob-card-b">
                        <div class="sm-mob-card-top">
                            <b>${esc(s.custName)}</b>
                            <span class="sm-mob-pill ${isInstalled ? 'ok' : 'wa'}"><i></i>${isInstalled ? 'Installed' : 'Pending'}</span>
                        </div>
                        <span class="sm-mob-card-mod">${esc(s.brand)} ${esc(s.model)}</span>
                        <span class="sm-mob-card-sub">${esc(s.id)} &middot; ${esc(fdt(s.date))}</span>
                    </div>
                    <span class="sm-mob-card-chev" aria-hidden="true">›</span>
                </button>`;
            }).join('') || `<div class="empty" style="padding:28px 14px">No sales matching these filters.</div>`}
        </div>

        <div class="sm-tbl-wrap">
            <table class="sm-tbl">
                <thead>
                    <tr>
                        <th>Sale ↓</th>
                        <th>Customer</th>
                        <th>AC model &amp; serial</th>
                        <th>Branch</th>
                        <th>Installation</th>
                        <th>1st service</th>
                        <th>2nd service</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${mpPaginate(list, 'sales', 10).items.map(s => {
                        const isInstalled = s.installDate && s.installDate <= D(0);
                        return `<tr data-act="nav" data-p="sales/${s.id}">
                            <td data-label="Sale">
                                <span class="sm-id-link">${esc(s.id)}</span>
                                <span class="sm-sub">${esc(fdt(s.date))}</span>
                            </td>
                            <td data-label="Customer">
                                <b class="sm-pri">${esc(s.custName)}</b>
                                <span class="sm-sub">${esc(s.custPhone || '—')}</span>
                            </td>
                            <td data-label="AC model & serial">
                                <b class="sm-pri">${esc(s.brand)} ${esc(s.model)}</b>
                                <span class="sm-sub">${esc(s.sn || '—')}</span>
                            </td>
                            <td data-label="Branch">${esc(smShortBranch(s.shopName))}</td>
                            <td data-label="Installation">
                                <div class="sm-inst">
                                    <span class="sm-inst-st ${isInstalled ? 'ok' : 'wa'}"><i></i>${isInstalled ? 'Installed' : 'Pending'}</span>
                                    <span class="sm-sub">${s.installDate ? esc(fd(s.installDate)) : 'Not set'}</span>
                                </div>
                            </td>
                            <td data-label="1st service">${smSrvCell(s.srv1Status, s.srv1Date)}</td>
                            <td data-label="2nd service">${smSrvCell(s.srv2Status, s.srv2Date)}</td>
                            <td data-label="Actions">
                                <button type="button" class="sm-more-btn" data-act="sm-more" data-id="${esc(s.id)}" aria-label="More actions">${moreSvg}</button>
                            </td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="8" class="empty" style="padding:36px 16px">No sales matching these filters.</td></tr>`}
                </tbody>
            </table>
        </div>
        ${mpPager(mpPaginate(list, 'sales', 10))}
    </div>
</div>`;
}

function saleFormPage(id) {
    const s = id ? S.sales.find(x => x.id === id) : null;
    if (id && !s) return nf('sales', 'Sale Record');
    DIRTY = false;

    if (s) {
        SALE_IMAGES = [...(s.images || [])];
        SALE_PENDING_FILES = [];
        SALE_CUST_MODE = 'existing';
        SALE_PROD_MODE = 'existing';
    } else {
        SALE_IMAGES = [];
        SALE_PENDING_FILES = [];
        SALE_CUST_MODE = 'existing';
        SALE_PROD_MODE = 'existing';
    }

    const c = s ? (cust(s.cid) || {}) : (S.customers[0] || {});
    const prefill = (!s && window.__PREFILL_MODEL) ? window.__PREFILL_MODEL : null;
    if (prefill) {
        SALE_PROD_MODE = 'new';
        window.__PREFILL_MODEL = null;
    }
    const p = s
        ? (S.products.find(x => x.id === s.pid) || S.products[0] || {})
        : (prefill || S.products[0] || {});

    const purchaseDate = s ? s.date : D(0);
    const installDate = s ? (s.installDate || '') : D(1);
    const defaultShop = S.set.store || 'Mobile Point AC Care';
    const shopOptions = [...new Set([
        defaultShop,
        ...(S.sales || []).map(x => x.shopName).filter(Boolean),
        s ? s.shopName : ''
    ].filter(Boolean))];
    const shopName = s ? s.shopName : defaultShop;
    const srv1 = s ? s.srv1Date : cdd(purchaseDate, S.set.srv1Days || 120);
    const srv2 = s ? s.srv2Date : cdd(purchaseDate, S.set.srv2Days || 330);
    const remindDays = S.set.remindDays || 14;
    const srv1Remind = cdd(srv1, -remindDays);
    const srv2Remind = cdd(srv2, -remindDays);

    const cPhone = s ? s.custPhone : (c.phone || '');
    const cAddr = s ? s.custAddress : (c.address || '');
    const cLocLine = [s ? s.custLocality : c.locality, 'Vadodara', s ? s.custPincode : c.pincode].filter(Boolean).join(', ');

    const custIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>`;
    const acIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
    const calIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
    const calCheckIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18M9 15l2 2 4-4"/></svg>`;
    const clipIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`;
    const cloudUpIcon = `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M12 12v9"/><path d="m8 16 4-4 4 4"/></svg>`;
    const barcodeIcon = `<svg class="nsf-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 5v14M6.5 5v14M10 5v14M14 5v14M17.5 5v14M21 5v14"/></svg>`;
    const phoneMini = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const pinMini = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const editMini = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const waSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const searchLead = `<svg class="nsf-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const camSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
    const upSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>`;

    return `<div class="pg nsf-page nsf-step-1" id="nsf-page">
    <div class="nsf-mob-hdr">
        <div class="nsf-mob-hdr-row">
            <button type="button" class="sd-mob-icon-btn" data-act="nsf-step-back" aria-label="Back">${backSvg}</button>
            <h1>${s ? 'Edit AC sale' : 'Record new AC sale'}</h1>
            <span class="nsf-mob-step-lbl" id="nsf-mob-step-lbl">1 of 2</span>
        </div>
        <div class="nsf-mob-prog" aria-hidden="true">
            <span class="nsf-mob-pseg on" id="nsf-p1"></span>
            <span class="nsf-mob-pseg" id="nsf-p2"></span>
        </div>
    </div>

    <div class="nsf-top">
        <nav class="nsf-bc">
            <button type="button" data-act="nav" data-p="sales">Sales</button>
            <span>/</span>
            <span>${s ? esc(s.id) + ' / Edit' : 'New sale'}</span>
        </nav>
        <div class="nsf-title-row">
            <h1>${s ? 'Edit AC sale' : 'Record new AC sale'}</h1>
            <span class="nsf-req-note"><span class="nsf-req">*</span> Required fields</span>
        </div>
    </div>

    <form id="sale-form" novalidate onsubmit="return false">
        <input type="hidden" name="sale_id" value="${s ? esc(s.id) : ''}">

        <div class="nsf-grid">
            <section class="nsf-card nsf-s1">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">${custIcon}<h2>Customer</h2></div>
                    <button type="button" class="nsf-link-btn" data-act="nsf-toggle-cust">${ic('plus')} New customer</button>
                </div>

                <div id="sale-cust-existing-box" class="nsf-search-sel">
                    ${searchLead}
                    <select name="existing_cid" id="sale-cust-select" aria-label="Select customer">
                        ${S.customers.map(cx => `<option value="${cx.id}" ${(s ? s.cid === cx.id : cx.id === c.id) ? 'selected' : ''}>${esc(cx.name)}</option>`).join('')}
                    </select>
                </div>

                <div class="nsf-summary-box" id="sale-cust-summary">
                    <div class="nsf-summary-lines">
                        <div class="nsf-sum-row">${phoneMini}<span id="sc-sum-phone">${esc(cPhone || '—')}</span></div>
                        <div class="nsf-sum-row">${pinMini}<span><span id="sc-sum-addr">${esc(cAddr || '—')}</span>${cLocLine ? `<br><span id="sc-sum-loc" class="mu">${esc(cLocLine)}</span>` : '<br><span id="sc-sum-loc" class="mu"></span>'}</span></div>
                    </div>
                    <button type="button" class="nsf-link-btn" data-act="nsf-edit-cust">${editMini} Edit details</button>
                </div>

                <div id="sale-cust-fields" class="nsf-inline-fields" style="display:none">
                    <label class="nsf-field"><span>Customer name <span class="nsf-req">*</span></span>
                        <input name="cust_name" id="sc_name" value="${esc(s ? s.custName : c.name || '')}" placeholder="Full name" required>
                    </label>
                    <div class="nsf-row2">
                        <label class="nsf-field"><span>WhatsApp number <span class="nsf-req">*</span></span>
                            <input name="cust_phone" id="sc_phone" value="${esc(cPhone)}" placeholder="+91 98250 XXXXX" required>
                        </label>
                        <label class="nsf-field"><span>Alternate number</span>
                            <input name="cust_alt_phone" id="sc_alt" value="${esc(s ? (s.custAltPhone || '') : c.altPhone || '')}" placeholder="Optional">
                        </label>
                    </div>
                    <label class="nsf-field"><span>Complete address <span class="nsf-req">*</span></span>
                        <textarea name="cust_address" id="sc_addr" rows="2" placeholder="Flat, house, street, building" required>${esc(cAddr)}</textarea>
                    </label>
                    <div class="nsf-row3">
                        <label class="nsf-field"><span>Locality <span class="nsf-req">*</span></span>
                            <input name="cust_locality" id="sc_loc" value="${esc(s ? (s.custLocality || '') : c.locality || '')}" placeholder="Alkapuri" required>
                        </label>
                        <label class="nsf-field"><span>Landmark</span>
                            <input name="cust_landmark" id="sc_land" value="${esc(s ? (s.custLandmark || '') : c.landmark || '')}" placeholder="Near mall">
                        </label>
                        <label class="nsf-field"><span>PIN code <span class="nsf-req">*</span></span>
                            <input name="cust_pincode" id="sc_pin" value="${esc(s ? (s.custPincode || '') : c.pincode || '')}" placeholder="390007" required>
                        </label>
                    </div>
                </div>
            </section>

            <section class="nsf-card nsf-s1">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">${acIcon}<h2>AC product</h2></div>
                    <button type="button" class="nsf-link-btn" data-act="nsf-toggle-prod">${ic('plus')} New model</button>
                </div>

                <div id="sale-prod-existing-box" class="nsf-search-sel">
                    ${searchLead}
                    <select name="existing_pid" id="sale-prod-select" aria-label="Select AC product">
                        ${S.products.map(px => `<option value="${px.id}" data-brand="${esc(px.brand)}" data-model="${esc(px.model)}" data-cap="${esc(px.capacity || '')}" data-star="${esc(px.star || '')}" data-inv="${esc(px.invType || 'Inverter')}" ${(s ? s.pid === px.id : px.id === p.id) ? 'selected' : ''}>${esc(px.brand)} ${esc(px.model)}</option>`).join('')}
                    </select>
                </div>

                <div class="nsf-spec-strip" id="sp-spec-strip">
                    <span>${esc(p.capacity || '1.5 Ton')}</span>
                    <span>•</span>
                    <span>${esc(p.star || '5 Star')}</span>
                    <span>•</span>
                    <span>${esc(p.invType || 'Inverter')}</span>
                </div>

                <label class="nsf-field"><span>Serial number <span class="nsf-req">*</span></span>
                    <div class="nsf-search-sel">
                        ${barcodeIcon}
                        <input name="prod_sn" id="sp_sn" value="${esc(s ? s.sn : '')}" placeholder="Enter serial number" required>
                    </div>
                </label>

                <div id="sale-prod-fields" class="nsf-inline-fields" style="display:none">
                    <div class="nsf-row2">
                        <label class="nsf-field"><span>Brand <span class="nsf-req">*</span></span>
                            <input name="prod_brand" id="sp_brand" value="${esc(s ? s.brand : p.brand || 'Daikin')}" placeholder="e.g. Daikin" required>
                        </label>
                        <label class="nsf-field"><span>Model number <span class="nsf-req">*</span></span>
                            <input name="prod_model" id="sp_model" value="${esc(s ? s.model : p.model || '')}" placeholder="e.g. FTKF35TV16U" required>
                        </label>
                    </div>
                    <div class="nsf-row2">
                        <label class="nsf-field"><span>Capacity</span>
                            <input name="prod_cap" id="sp_cap" value="${esc(p.capacity || '1.5 Ton')}" placeholder="e.g. 1.5 Ton">
                        </label>
                        <label class="nsf-field"><span>Star rating</span>
                            <select name="prod_star" id="sp_star">
                                <option ${p.star === '5 Star' ? 'selected' : ''}>5 Star</option>
                                <option ${p.star === '4 Star' ? 'selected' : ''}>4 Star</option>
                                <option ${p.star === '3 Star' ? 'selected' : ''}>3 Star</option>
                                <option ${p.star === '2 Star' ? 'selected' : ''}>2 Star</option>
                            </select>
                        </label>
                    </div>
                </div>
            </section>

            <section class="nsf-card nsf-s2">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">${calIcon}<h2>Purchase &amp; installation</h2></div>
                </div>

                <div class="nsf-row2">
                    <label class="nsf-field"><span>Purchase date <span class="nsf-req">*</span></span>
                        <input name="sale_date" id="sale-date-input" type="date" value="${purchaseDate}" required>
                    </label>
                    <label class="nsf-field">Installation date
                        <input name="install_date" type="date" value="${installDate}">
                    </label>
                </div>

                <label class="nsf-field"><span>Shop <span class="nsf-req">*</span></span>
                    <select name="shop_name" required>
                        ${shopOptions.map(sh => `<option value="${esc(sh)}" ${sh === shopName ? 'selected' : ''}>${esc(sh)}</option>`).join('')}
                    </select>
                </label>

                <label class="nsf-field">Internal notes
                    <textarea name="sale_notes" rows="2" placeholder="Add a note for your team...">${esc(s ? s.notes : '')}</textarea>
                </label>
            </section>

            <section class="nsf-card nsf-s1">
                <div class="nsf-card-hd">
                    <div class="nsf-card-t">${clipIcon}<h2>Documents &amp; photos</h2><span class="nsf-doc-cnt${SALE_IMAGES.length ? '' : ' is-hidden'}" id="sale-doc-cnt">${SALE_IMAGES.length}</span></div>
                    <span class="nsf-opt-lbl">Optional</span>
                </div>
                <p class="nsf-desc">Attach invoices, warranty cards, installation photos or serial plates.</p>

                <div class="nsf-mob-doc-btns">
                    <button type="button" class="nsf-mob-doc-btn" data-act="nsf-cam-trigger">${camSvg}<span>Take photo</span></button>
                    <button type="button" class="nsf-mob-doc-btn" data-act="nsf-up-trigger">${upSvg}<span>Upload files</span></button>
                    <input type="file" id="sale-cam-input" accept="image/*" capture="environment" class="nsf-file-hidden">
                </div>

                <div class="nsf-upz" id="sale-upz">
                    <span class="nsf-upz-ico">${cloudUpIcon}</span>
                    <b>Drag images here or <span>browse</span></b>
                    <small>JPG, PNG or WebP · Multiple files allowed</small>
                    <input type="file" id="sale-file-input" multiple accept="image/*" class="nsf-file-hidden">
                </div>

                <div id="sale-img-preview-grid" class="nsf-doc-grid${SALE_IMAGES.length ? '' : ' is-hidden'}">
                    ${renderImageThumbnails()}
                </div>
            </section>
        </div>

        <section class="nsf-sched-card nsf-s2" style="margin-top:18px">
            <div class="nsf-sched-hd">
                <div class="nsf-card-t">${calCheckIcon}<h2>Free service schedule</h2></div>
                <span class="nsf-sched-sub">Based on purchase date &middot; <span id="sched-purchase-date">${fdt(purchaseDate)}</span></span>
            </div>
            <div class="nsf-sched-grid">
                <div class="nsf-sched-col">
                    <span class="nsf-step-num">1</span>
                    <div class="nsf-step-body">
                        <small>First service</small>
                        <b id="srv1-preview-date">${fdt(srv1)}</b>
                        <div class="nsf-step-rem">
                            ${waSvg}
                            <span>Reminder on <span id="srv1-remind-date">${fdt(srv1Remind)}</span></span>
                        </div>
                    </div>
                </div>
                <div class="nsf-sched-col">
                    <span class="nsf-step-num">2</span>
                    <div class="nsf-step-body">
                        <small>Second service</small>
                        <b id="srv2-preview-date">${fdt(srv2)}</b>
                        <div class="nsf-step-rem">
                            ${waSvg}
                            <span>Reminder on <span id="srv2-remind-date">${fdt(srv2Remind)}</span></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="nsf-footer" style="margin-top:18px">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="sales">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="sale-save">${ic('check')} ${s ? 'Save changes' : 'Record sale & schedule services'}</button>
        </div>

        <div class="nsf-mob-ft nsf-mob-ft-1">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="sales">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="nsf-step-next">Continue →</button>
        </div>
        <div class="nsf-mob-ft nsf-mob-ft-2">
            <button type="button" class="mpd-btn mpd-btn-pri" style="width:100%" data-act="sale-save">${ic('check')} ${s ? 'Save changes' : 'Record sale & schedule services'}</button>
        </div>
    </form>
</div>`;
}

function renderImageThumbnails() {
    const cntEl = document.getElementById('sale-doc-cnt');
    if (cntEl) {
        const len = (SALE_IMAGES || []).length;
        cntEl.textContent = String(len);
        cntEl.classList.toggle('is-hidden', len === 0);
    }
    const grid = document.getElementById('sale-img-preview-grid');
    if (grid) {
        grid.classList.toggle('is-hidden', !SALE_IMAGES || SALE_IMAGES.length === 0);
        grid.removeAttribute('style');
    }
    if (!SALE_IMAGES || SALE_IMAGES.length === 0) {
        return '';
    }
    const eyeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const xSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
    const fmtSize = bytes => {
        if (!bytes || isNaN(bytes)) return 'Attached image';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return Math.round(bytes / 1024) + ' KB';
        return (bytes / 1048576).toFixed(1) + ' MB';
    };
    return SALE_IMAGES.map((item, idx) => {
        const src = (item && typeof item === 'object') ? item.url : item;
        const pending = (typeof SALE_PENDING_FILES !== 'undefined' && SALE_PENDING_FILES[idx]) || null;
        const rawName = (item && typeof item === 'object' && (item.name || item.filename))
            || (pending && pending.name)
            || `Document_${idx + 1}.jpg`;
        const rawSize = (item && typeof item === 'object' && item.size) || (pending && pending.size) || 0;
        return `<div class="nsf-doc-card">
            <img class="nsf-doc-thumb" src="${esc(src)}" alt="${esc(rawName)}" data-act="img-lightbox" data-idx="${idx}">
            <div class="nsf-doc-meta">
                <b class="nsf-doc-name" title="${esc(rawName)}">${esc(rawName)}</b>
                <span class="nsf-doc-size">${esc(fmtSize(rawSize))}</span>
            </div>
            <div class="nsf-doc-acts">
                <button type="button" class="nsf-doc-ico" data-act="img-lightbox" data-idx="${idx}" aria-label="Preview ${esc(rawName)}" title="Preview">${eyeSvg}</button>
                <button type="button" class="nsf-doc-ico" data-act="img-del" data-idx="${idx}" aria-label="Remove ${esc(rawName)}" title="Remove">${xSvg}</button>
            </div>
        </div>`;
    }).join('');
}

function sdSrvState(status, dt) {
    if (status === 'Completed') return { cls: 'ok', pill: 'Completed', pillCls: 'ok' };
    if (!dt) return { cls: '', pill: 'Upcoming', pillCls: 'up' };
    const diff = smDaysDiff(dt);
    if (diff < 0) return { cls: 'er', pill: `${Math.abs(diff)}d overdue`, pillCls: 'er' };
    if (diff === 0) return { cls: 'er', pill: 'Due today', pillCls: 'er' };
    if (diff <= 30) return { cls: 'wa', pill: `Due in ${diff} ${diff === 1 ? 'day' : 'days'}`, pillCls: 'wa' };
    return { cls: '', pill: 'Upcoming', pillCls: 'up' };
}

function sdOpenSrvMenu(btn, saleId, type) {
    const existing = $('#sm-row-menu');
    if (existing) {
        const same = existing.dataset.id === saleId + '-' + type;
        existing.remove();
        if (same) return;
    }
    const s = sale(saleId);
    if (!s) return;
    const isDone = (type === '1' ? s.srv1Status : s.srv2Status) === 'Completed';
    const waSvg = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;

    const menu = document.createElement('div');
    menu.id = 'sm-row-menu';
    menu.className = 'sm-menu';
    menu.dataset.id = saleId + '-' + type;
    menu.innerHTML = `
        <button type="button" class="wa" data-act="sd-srv-wa" data-id="${s.id}" data-type="${type}">${waSvg} Send reminder</button>
        <button type="button" data-act="sd-srv-mark" data-id="${s.id}" data-type="${type}">${ic('check')} ${isDone ? 'Mark incomplete' : 'Mark complete'}</button>
        <button type="button" data-act="nav" data-p="calendar">${ic('cal')} Open service calendar</button>
    `;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    const mw = 210;
    const mh = menu.offsetHeight || 130;
    menu.style.left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12)) + 'px';
    menu.style.top = (r.bottom + mh + 12 > innerHeight ? Math.max(12, r.top - mh - 6) : r.bottom + 6) + 'px';
}

function saleDetailPage(id) {
    const s = sale(id);
    if (!s) return nf('sales', 'Sale Record');
    const c = cust(s.cid) || {};
    const p = S.products.find(x => x.id === s.pid) || { brand: s.brand, model: s.model, capacity: '1.5 Ton', star: '5 Star' };
    const cleanPhone = (s.custPhone || c.phone || '').replace(/\D/g, '');
    const isInstalled = s.installDate && s.installDate <= D(0);
    const doneCount = (s.srv1Status === 'Completed' ? 1 : 0) + (s.srv2Status === 'Completed' ? 1 : 0);

    const st1 = sdSrvState(s.srv1Status, s.srv1Date);
    const st2 = sdSrvState(s.srv2Status, s.srv2Date);

    const waSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const phoneSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const pinSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const acSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
    const calCheckSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18M9 15l2 2 4-4"/></svg>`;
    const clipSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`;
    const noteSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/></svg>`;
    const editSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const copySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    const starSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
    const uploadSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>`;
    const moreSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;

    const baseAddr = (s.custAddress || c.address || '').trim();
    const locStr = [s.custLocality || c.locality, 'Vadodara', s.custPincode || c.pincode].filter(Boolean).join(', ');
    const imgs = s.images || [];

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg sd-page">
    <div class="sd-mob-bar">
        <div class="sd-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="sales" aria-label="Back to sales">${backSvg}</button>
            <h1>Sale details</h1>
        </div>
        <button type="button" class="sd-mob-icon-btn" data-act="sm-more" data-id="${esc(s.id)}" aria-label="More actions">${moreSvg}</button>
    </div>

    <div class="nsf-top">
        <nav class="nsf-bc">
            <button type="button" data-act="nav" data-p="sales">Sales</button>
            <span>/</span>
            <span>Sale details</span>
        </nav>
        <div class="cd-hd">
            <div>
                <div class="cd-title-grp">
                    <h1>${esc(s.id)}</h1>
                    <span class="cul-status ${isInstalled ? 'on' : 'off'}"${!isInstalled ? ' style="background:#FFF3E0;color:#B45309"' : ''}><i></i>${isInstalled ? 'Installed' : 'Pending'}</span>
                </div>
                <p class="pd-hd-sub">${esc(fdt(s.date))} &bull; ${esc(smShortBranch(s.shopName || S.set.store))} Branch</p>
            </div>
            <div class="cd-hd-acts">
                <a class="cd-wa-hd" href="https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hello ' + s.custName + ', message from ' + S.set.store)}" target="_blank" rel="noopener">${waSvg}<span>WhatsApp</span></a>
                <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="invoices/${s.invId}">${ic('file')} View invoice</button>
                <button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/edit/${s.id}">${editSvg} Edit sale</button>
            </div>
        </div>
    </div>

    <div class="sd-grid">
        <div class="sd-col">
            <section class="sd-card">
                <div class="sd-cust-hd">
                    <div class="sd-cust-name">
                        <span class="cd-av" style="width:40px;height:40px;font-size:14px">${esc(ini(s.custName))}</span>
                        <b>${esc(s.custName)}</b>
                    </div>
                    <button type="button" class="pd-act-link" data-act="nav" data-p="customers/${s.cid}">View profile${mpArrUpRight}</button>
                </div>
                <div class="sd-contact-list">
                    <div class="sd-contact-row wa sd-wa-row">
                        <div class="sd-wa-txt">${waSvg}<span>${esc(s.custPhone || '—')}</span></div>
                        ${cleanPhone ? `<a class="sd-mob-wa-sq" href="https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hello ' + s.custName + ', message from ' + S.set.store)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${waSvg}</a>` : ''}
                    </div>
                    ${s.custAltPhone ? `<div class="sd-contact-row alt">${phoneSvg}<span>${esc(s.custAltPhone)}<span class="sd-alt-tag">Alternate</span></span></div>` : ''}
                    <div class="sd-contact-row pin">${pinSvg}<span>${esc(baseAddr || '—')}${locStr ? `<br><span class="mu">${esc(locStr)}</span>` : ''}</span></div>
                </div>
            </section>

            <section class="sd-card">
                <div class="sd-card-t">${acSvg}<h2>AC details</h2></div>
                <h3 class="sd-ac-title">${esc(s.brand)} ${esc(s.model)}</h3>
                <dl class="sd-kv">
                    <div class="sd-kv-row"><dt>Serial number</dt><dd><span>${esc(s.sn)}</span><button type="button" class="pd-copy-btn" data-act="pd-copy-sn" data-sn="${esc(s.sn)}" title="Copy serial number" aria-label="Copy ${esc(s.sn)}">${copySvg}</button></dd></div>
                    <div class="sd-kv-row"><dt>Capacity</dt><dd>${esc(String(p.capacity || '1.5 Ton').toLowerCase())}</dd></div>
                    <div class="sd-kv-row"><dt>Energy rating</dt><dd><span class="acp-rating">${starSvg}<span>${esc(String(p.star || '5 Star').toLowerCase())}</span></span></dd></div>
                    <div class="sd-kv-row"><dt>Installed on</dt><dd>${s.installDate ? esc(fdt(s.installDate)) : '<span style="color:#B45309">Pending</span>'}</dd></div>
                </dl>
            </section>
        </div>

        <div class="sd-col">
            <section class="sd-card" id="sd-srv-sec">
                <div class="sd-card-hd">
                    <div class="sd-card-t">${calCheckSvg}<h2>Free service schedule</h2></div>
                    <span class="sd-progress-lbl">${doneCount} of 2 completed</span>
                </div>
                <p class="sd-srv-sub">Service visits are handled by the manufacturer's technicians.</p>

                <div class="sd-timeline">
                    <div class="sd-tl-item">
                        <div class="sd-tl-rail">
                            <span class="sd-tl-num${s.srv1Status === 'Completed' ? ' ok' : ''}">${s.srv1Status === 'Completed' ? '✓' : '1'}</span>
                            <span class="sd-tl-line"></span>
                        </div>
                        <div class="sd-srv-card ${st1.cls}">
                            <div>
                                <div class="sd-srv-info-top">
                                    <b>First free service</b>
                                    <span class="sd-srv-pill ${st1.pillCls}">${esc(st1.pill)}</span>
                                </div>
                                <b class="sd-srv-date-lg">${esc(fdt(s.srv1Date))}</b>
                                <span class="sd-srv-window">${s.srv1DoneDate ? 'Completed on ' + esc(fdt(s.srv1DoneDate)) : '3–5 months after purchase'}</span>
                            </div>
                            <div class="sd-srv-acts">
                                <button type="button" class="mpd-wa-btn" data-act="wa-remind" data-id="${s.id}" data-type="1">${waSvg} Send reminder</button>
                                <button type="button" class="sd-mark-btn" data-act="mark-srv" data-id="${s.id}" data-type="1">${ic('check')} ${s.srv1Status === 'Completed' ? 'Undo' : 'Mark complete'}</button>
                            </div>
                        </div>
                    </div>

                    <div class="sd-tl-item">
                        <div class="sd-tl-rail">
                            <span class="sd-tl-num${s.srv2Status === 'Completed' ? ' ok' : ''}">${s.srv2Status === 'Completed' ? '✓' : '2'}</span>
                        </div>
                        <div class="sd-srv-card ${st2.cls}">
                            <div>
                                <div class="sd-srv-info-top">
                                    <b>Second free service</b>
                                    <span class="sd-srv-pill ${st2.pillCls}">${esc(st2.pill)}</span>
                                </div>
                                <b class="sd-srv-date-lg">${esc(fdt(s.srv2Date))}</b>
                                <span class="sd-srv-window">${s.srv2DoneDate ? 'Completed on ' + esc(fdt(s.srv2DoneDate)) : 'Before 11 months'}</span>
                            </div>
                            <div class="sd-srv-acts">
                                <button type="button" class="sd-srv-more" data-act="sd-srv-more" data-id="${s.id}" data-type="2" aria-label="More service actions">${moreSvg}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="sd-card">
                <div class="sd-card-hd">
                    <div class="sd-card-t">${clipSvg}<h2>Documents &amp; photos</h2></div>
                    <button type="button" class="sd-upload-btn" data-act="sd-upload-trigger">${uploadSvg} Upload files</button>
                    <input type="file" id="sd-file-input" data-sale-id="${esc(s.id)}" multiple accept="image/*" style="display:none">
                </div>
                ${imgs.length > 0
                    ? `<div class="sd-docs-grid">${imgs.map((img, idx) => {
                        const src = (img && typeof img === 'object') ? (img.url || '') : String(img || '');
                        return `<div class="sd-doc-thumb">
                            <img src="${esc(src)}" alt="Doc ${idx + 1}" data-act="img-lightbox-view" data-src="${encodeURIComponent(src)}">
                            <button type="button" class="sd-doc-del" data-act="sd-doc-del" data-id="${esc(s.id)}" data-idx="${idx}" title="Remove file" aria-label="Remove file"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
                        </div>`;
                    }).join('')}</div>`
                    : '<p class="sd-empty-line">No files yet. Add invoices, warranty cards or installation photos.</p>'}
                <button type="button" class="sd-mob-upload-box" data-act="sd-upload-trigger">${uploadSvg}<span>Upload files</span></button>
            </section>

            <section class="sd-card">
                <div class="sd-card-hd">
                    <div class="sd-card-t">${noteSvg}<h2>Internal notes</h2></div>
                    <button type="button" class="pd-act-link" data-act="sd-note-toggle">${s.notes ? 'Edit note' : `${mpPlusIco}Add note`}</button>
                </div>
                <p class="sd-note-text" id="sd-note-view"${!s.notes ? ' style="color:var(--mu)"' : ''}>${s.notes ? esc(s.notes) : 'No internal notes added yet.'}</p>
                <div class="sd-note-editor" id="sd-note-editor" style="display:none">
                    <textarea id="sd-note-input" placeholder="Add a note for your team...">${esc(s.notes || '')}</textarea>
                    <div class="sd-note-acts">
                        <button type="button" class="btn sm" data-act="sd-note-cancel">Cancel</button>
                        <button type="button" class="btn sm pri" data-act="sd-note-save" data-id="${esc(s.id)}">Save note</button>
                    </div>
                </div>
            </section>
        </div>
    </div>

    <div class="sd-mob-ft">
        <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="invoices/${s.invId}">${ic('file')} View invoice</button>
        <button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/edit/${s.id}">${editSvg} Edit sale</button>
    </div>
</div>`;
}

async function handleSaleSave() {
    const f = $('#sale-form');
    if (!f) return;
    const fd = new FormData(f);
    const saleId = fd.get('sale_id');

    let cid = fd.get('existing_cid');
    const custName = (fd.get('cust_name') || '').trim();
    const custPhone = (fd.get('cust_phone') || '').trim();
    const custAltPhone = (fd.get('cust_alt_phone') || '').trim();
    const custAddress = (fd.get('cust_address') || '').trim();
    const custLocality = (fd.get('cust_locality') || '').trim();
    const custLandmark = (fd.get('cust_landmark') || '').trim();
    const custPincode = (fd.get('cust_pincode') || '').trim();

    if (!custName) return toast('Please enter customer name', 'er');
    if (!custPhone) return toast('Please enter WhatsApp number', 'er');
    if (!custAddress) return toast('Please enter complete address', 'er');
    if (!custLocality) return toast('Please enter locality', 'er');

    const brand = (fd.get('prod_brand') || '').trim();
    const model = (fd.get('prod_model') || '').trim();
    const sn = (fd.get('prod_sn') || '').trim();
    const capacity = (fd.get('prod_cap') || '1.5 Ton').trim();
    const star = (fd.get('prod_star') || '5 Star').trim();

    if (!brand) return toast('Please enter AC brand name', 'er');
    if (!model) return toast('Please enter AC model number', 'er');
    if (!sn) return toast('Please enter AC serial number', 'er');

    const saleDate = fd.get('sale_date') || D(0);
    const installDate = fd.get('install_date') || '';
    const shopName = (fd.get('shop_name') || S.set.store).trim();
    const notes = (fd.get('sale_notes') || '').trim();
    const srv1Date = cdd(saleDate, S.set.srv1Days || 120);
    const srv2Date = cdd(saleDate, S.set.srv2Days || 330);

    const saveBtn = document.querySelector('[data-act="sale-save"]');

    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, saleId ? 'Saving...' : 'Recording sale...');
        try {
            let customer = S.customers.find(c => c.id === cid);
            const custPayload = {
                name: custName,
                phone: custPhone,
                altPhone: custAltPhone,
                address: custAddress,
                locality: custLocality,
                landmark: custLandmark,
                pincode: custPincode,
                active: true
            };
            if (SALE_CUST_MODE === 'new' || !customer) {
                customer = await window.API.customers.create(custPayload);
                cid = customer.id;
                S.customers.unshift(customer);
            } else {
                customer = await window.API.customers.update(cid, custPayload);
                const ci = S.customers.findIndex(c => c.id === cid);
                if (ci >= 0) S.customers[ci] = customer;
            }

            let prodObj = S.products.find(p => p.brand.toLowerCase() === brand.toLowerCase() && p.model.toLowerCase() === model.toLowerCase());
            if (!prodObj) {
                prodObj = await window.API.products.create({
                    brand,
                    model,
                    name: `${brand} ${model} ${capacity}`,
                    capacity,
                    star,
                    invType: 'Inverter',
                    condenser: '100% Copper',
                    gas: 'R32',
                    warranty: '1 Year Comp + 10 Years Compressor',
                    units: [{ sn, st: 'In stock' }]
                });
                S.products.unshift(prodObj);
            } else {
                const hasUnit = (prodObj.units || []).some(u => u.sn === sn);
                if (!hasUnit) {
                    const updatedProd = await window.API.products.addUnit(prodObj.id, sn, 'In stock');
                    const pi = S.products.findIndex(p => p.id === prodObj.id);
                    if (pi >= 0) S.products[pi] = updatedProd;
                    prodObj = updatedProd;
                }
            }

            let savedSale;
            if (saleId) {
                savedSale = await window.API.sales.update(saleId, {
                    installDate: installDate || null,
                    srv1Date,
                    srv2Date,
                    notes
                });
                const si = S.sales.findIndex(s => s.id === saleId);
                if (si >= 0) S.sales[si] = savedSale;
                toast('Sale record updated successfully');
            } else {
                const resp = await window.API.sales.create({
                    cid,
                    custName,
                    custPhone,
                    custAltPhone,
                    custAddress,
                    custLocality,
                    custLandmark,
                    custPincode,
                    pid: prodObj.id,
                    brand,
                    model,
                    sn,
                    date: saleDate,
                    shopName,
                    installDate: installDate || null,
                    srv1Date,
                    srv2Date,
                    pay: 'UPI',
                    notes
                });
                savedSale = resp.sale;
                S.sales.unshift(savedSale);
                if (resp.invoice) S.invoices.unshift(resp.invoice);
                toast('AC Sale recorded and complimentary services scheduled!', 'ok');
            }

            if (SALE_PENDING_FILES && SALE_PENDING_FILES.length > 0 && savedSale && savedSale.id) {
                try {
                    const withImgs = await window.API.sales.uploadImages(savedSale.id, SALE_PENDING_FILES);
                    const si = S.sales.findIndex(s => s.id === savedSale.id);
                    if (si >= 0) S.sales[si] = withImgs;
                    savedSale = withImgs;
                } catch (imgErr) {
                    toast('Sale saved, but image upload failed: ' + imgErr.message, 'er');
                }
                SALE_PENDING_FILES = [];
            }

            DIRTY = false;
            go('sales/' + savedSale.id);
        } catch (err) {
            toast(err.message || 'Failed to save sale', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }

    let customer = S.customers.find(c => c.id === cid);
    if (SALE_CUST_MODE === 'new' || !customer) {
        cid = 'C' + (Math.max(100, ...S.customers.map(c => +c.id.replace(/\D/g, '') || 0)) + 1);
        customer = {
            id: cid,
            name: custName,
            phone: custPhone,
            altPhone: custAltPhone,
            address: custAddress,
            locality: custLocality,
            landmark: custLandmark,
            pincode: custPincode,
            active: true
        };
        S.customers.unshift(customer);
        S.feed.unshift({ id: 'EV' + Date.now(), t: 'New customer registered: ' + custName, time: 'Just now', k: 'customers', p: 'customers/' + cid });
        S.msgs.unshift({ id: 'M' + Date.now(), cid: cid, ch: 'WhatsApp', tpl: 'New Customer Welcome Message', time: D(0), status: 'Delivered', text: 'Welcome ' + custName + ' to ' + S.set.store });
    } else {
        Object.assign(customer, { name: custName, phone: custPhone, altPhone: custAltPhone, address: custAddress, locality: custLocality, landmark: custLandmark, pincode: custPincode });
    }

    let prodObj = S.products.find(p => p.brand.toLowerCase() === brand.toLowerCase() && p.model.toLowerCase() === model.toLowerCase());
    if (!prodObj) {
        const newPid = 'P' + (Math.max(1000, ...S.products.map(p => +p.id.replace(/\D/g, '') || 0)) + 1);
        prodObj = {
            id: newPid,
            brand,
            model,
            name: brand + ' ' + model + ' ' + capacity,
            capacity,
            star,
            invType: 'Inverter',
            condenser: '100% Copper',
            gas: 'R32',
            warranty: '1 Year Comp + 10 Years Compressor',
            units: [{ sn, st: 'Sold' }]
        };
        S.products.unshift(prodObj);
    } else {
        prodObj.units = prodObj.units || [];
        const existingUnit = prodObj.units.find(u => u.sn === sn);
        if (existingUnit) existingUnit.st = 'Sold';
        else prodObj.units.push({ sn, st: 'Sold' });
    }

    let targetSale = saleId ? S.sales.find(s => s.id === saleId) : null;
    if (targetSale) {
        Object.assign(targetSale, { cid, custName, custPhone, custAltPhone, custAddress, custLocality, custLandmark, custPincode, pid: prodObj.id, brand, model, sn, date: saleDate, installDate, shopName, notes, images: [...SALE_IMAGES], srv1Date, srv2Date });
        toast('Sale record updated successfully');
    } else {
        const newSaleId = 'SALE-2026-' + String(S.sales.length + 1).padStart(3, '0');
        const newInvId = 'INV-' + (Math.max(5000, ...S.invoices.map(i => +i.id.replace(/\D/g, '') || 0)) + 1);
        targetSale = { id: newSaleId, invId: newInvId, cid, custName, custPhone, custAltPhone, custAddress, custLocality, custLandmark, custPincode, pid: prodObj.id, brand, model, sn, date: saleDate, shopName, installDate, srv1Date, srv1Status: 'Upcoming', srv1DoneDate: '', srv2Date, srv2Status: 'Upcoming', srv2DoneDate: '', images: [...SALE_IMAGES], notes };
        S.sales.unshift(targetSale);
        S.invoices.unshift({ id: newInvId, saleId: newSaleId, cid, date: saleDate, shopName, brand, model, sn, pay: 'UPI', srv1Date, srv2Date });
        toast('AC Sale recorded and complimentary services scheduled!', 'ok');
    }

    save();
    DIRTY = false;
    go('sales/' + targetSale.id);
}

function nsfCloseAllDropdowns(except) {
    document.querySelectorAll('.nsf-dd.open').forEach(dd => {
        if (dd !== except) dd.classList.remove('open');
    });
}

function nsfInitCustomSelects(scope) {
    const root = scope || document;
    const selects = [...root.querySelectorAll('select')].filter(s => !s.dataset.nsfEnhanced && !s.multiple);
    if (!selects.length) return;

    const chevSvg = `<svg class="nsf-dd-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const chkSvg = `<svg class="nsf-dd-chk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

    const SEARCHABLE_IDS = new Set([
        'sale-cust-select', 'sale-prod-select', 'pf-brand-select',
        'acp-brand-sel', 'cul-loc-sel', 'sm-branch-sel', 'inv-branch-sel'
    ]);

    selects.forEach(sel => {
        sel.dataset.nsfEnhanced = '1';

        const inSearchSel = !!sel.closest('.nsf-search-sel');
        const inActDate = !!sel.closest('.act-date-wrap');
        const inAcpWrap = !!sel.closest('.acp-sel-wrap');
        const inAcpIco = !!sel.closest('.acp-sel-wrap.has-ico');
        const inPfStar = !!sel.closest('.pf-star-sel');
        const isToolbarCompact = sel.classList.contains('sm-sel') || sel.classList.contains('sc-sel') || sel.classList.contains('cul-loc-sel') || inActDate;
        const isSmallHeight = sel.classList.contains('sc-sel');
        const isFullInToolbar = inAcpWrap;
        const isSearchable = SEARCHABLE_IDS.has(sel.id) || sel.options.length >= 8;

        const getSub = opt => {
            if (sel.id === 'sale-cust-select') {
                const c = cust(opt.value);
                return c ? [c.phone, c.locality].filter(Boolean).join(' · ') : '';
            }
            if (sel.id === 'sale-prod-select') {
                return [opt.dataset.cap, opt.dataset.star, opt.dataset.inv].filter(Boolean).join(' · ');
            }
            return '';
        };

        const wrap = document.createElement('div');
        const cls = ['nsf-dd'];
        if (!inSearchSel && !inActDate && !inAcpIco && !inPfStar) cls.push('no-lead');
        if (isToolbarCompact) cls.push('compact');
        if (isSmallHeight) cls.push('h36');
        if (isFullInToolbar) cls.push('h42');
        if (inActDate) cls.push('in-act-date');
        if (inAcpIco) cls.push('in-acp-ico');
        if (inPfStar) cls.push('in-pf-star');
        wrap.className = cls.join(' ');

        const selOpt = sel.options[sel.selectedIndex] || sel.options[0];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nsf-dd-btn';
        btn.setAttribute('aria-haspopup', 'listbox');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = `<span class="nsf-dd-val">${esc(selOpt ? selOpt.textContent.trim() : 'Select')}</span>${chevSvg}`;

        const menu = document.createElement('div');
        menu.className = 'nsf-dd-menu';
        menu.setAttribute('role', 'listbox');

        let searchInput = null;
        if (isSearchable) {
            const sBox = document.createElement('div');
            sBox.className = 'nsf-dd-search';
            searchInput = document.createElement('input');
            searchInput.type = 'text';
            searchInput.placeholder = sel.id === 'sale-cust-select'
                ? 'Search customer name or phone...'
                : sel.id === 'sale-prod-select'
                    ? 'Search brand or model...'
                    : 'Search...';
            sBox.appendChild(searchInput);
            menu.appendChild(sBox);
        }

        const list = document.createElement('div');
        list.className = 'nsf-dd-list';
        menu.appendChild(list);

        function renderOpts(q = '') {
            const term = q.toLowerCase().trim();
            const opts = [...sel.options].filter(opt => {
                if (!term) return true;
                return (opt.textContent + ' ' + getSub(opt)).toLowerCase().includes(term);
            });
            if (!opts.length) {
                list.innerHTML = '<div class="nsf-dd-empty">No matches found</div>';
                return;
            }
            list.innerHTML = opts.map(opt => {
                const sub = getSub(opt);
                const isOn = opt.value === sel.value;
                return `<button type="button" class="nsf-dd-opt${isOn ? ' on' : ''}${opt.disabled ? ' is-disabled' : ''}" data-val="${esc(opt.value)}" role="option" aria-selected="${isOn}"${opt.disabled ? ' disabled' : ''}>
                    <span class="nsf-dd-opt-txt">
                        <span class="nsf-dd-opt-lbl">${esc(opt.textContent.trim())}</span>
                        ${sub ? `<span class="nsf-dd-opt-sub">${esc(sub)}</span>` : ''}
                    </span>
                    ${isOn ? chkSvg : ''}
                </button>`;
            }).join('');
        }

        renderOpts();

        btn.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            const willOpen = !wrap.classList.contains('open');
            nsfCloseAllDropdowns(willOpen ? wrap : null);
            wrap.classList.toggle('open', willOpen);
            btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            if (willOpen) {

                const br = btn.getBoundingClientRect();
                wrap.classList.toggle('align-right', br.left + 210 > innerWidth - 16);
                if (searchInput) {
                    searchInput.value = '';
                    if (sel.id === 'sale-prod-select' && window.API && window.API.isReady) {
                        fetchCatalog('');
                    } else {
                        renderOpts('');
                    }
                    setTimeout(() => searchInput.focus(), 10);
                }
            }
        });

        let catalogTimer = null;
        let catalogReqId = 0;

        function renderCatalogRows(models, term, total = null) {
            if (!models.length) {
                list.innerHTML = `<div class="nsf-dd-empty">No catalog match for "${esc(term)}" — click "+ New model" to add it</div>`;
                return;
            }
            const header = (total !== null && total > models.length)
                ? `<div class="nsf-dd-empty" style="padding:6px 12px;font-size:11.5px;border-bottom:1px solid var(--bd);text-align:left">Showing ${models.length} of ${total.toLocaleString()} models — type to narrow search</div>`
                : '';
            list.innerHTML = header + models.map(m => {
                const label = `${m.brand} ${m.model}`;
                const sub = [m.capacity, m.star, m.invType, m.source === 'custom' ? 'Custom' : ''].filter(Boolean).join(' · ');
                return `<button type="button" class="nsf-dd-opt" data-val="cat:${esc(m.id)}" data-brand="${esc(m.brand)}" data-model="${esc(m.model)}" data-cap="${esc(m.capacity || '')}" data-star="${esc(m.star || '')}" data-inv="${esc(m.invType || '')}" role="option" aria-selected="false">
                    <span class="nsf-dd-opt-txt">
                        <span class="nsf-dd-opt-lbl">${esc(label)}</span>
                        ${sub ? `<span class="nsf-dd-opt-sub">${esc(sub)}</span>` : ''}
                    </span>
                </button>`;
            }).join('');
        }

        function fetchCatalog(term) {
            if (!(sel.id === 'sale-prod-select' && window.API && window.API.isReady)) return;
            const myReq = ++catalogReqId;
            list.innerHTML = '<div class="nsf-dd-empty">Searching 9,485+ AC models...</div>';
            window.API.catalog.models({ q: term, limit: 30 }).then(res => {
                if (myReq !== catalogReqId) return;
                renderCatalogRows(res.models || [], term, res.total ?? null);
            }).catch(() => {
                if (myReq !== catalogReqId) return;
                renderOpts(term);
            });
        }

        if (searchInput) {
            searchInput.addEventListener('click', e => e.stopPropagation());
            searchInput.addEventListener('input', () => {
                const val = searchInput.value;
                if (sel.id === 'sale-prod-select' && window.API && window.API.isReady) {
                    clearTimeout(catalogTimer);
                    catalogTimer = setTimeout(() => fetchCatalog(val.trim()), 180);
                } else {
                    renderOpts(val);
                }
            });
        }

        list.addEventListener('click', e => {
            const item = e.target.closest('.nsf-dd-opt');
            if (!item) return;
            e.preventDefault();
            e.stopPropagation();
            const val = item.dataset.val;
            if (sel.id === 'sale-prod-select' && String(val).startsWith('cat:')) {
                const brand = item.dataset.brand || '';
                const model = item.dataset.model || '';
                const cap = item.dataset.cap || '1.5 Ton';
                const star = item.dataset.star || '5 Star';
                const inv = item.dataset.inv || 'Inverter';
                let opt = [...sel.options].find(o => o.value === val);
                if (!opt) {
                    opt = document.createElement('option');
                    opt.value = val;
                    opt.textContent = `${brand} ${model}`;
                    opt.dataset.brand = brand;
                    opt.dataset.model = model;
                    opt.dataset.cap = cap;
                    opt.dataset.star = star;
                    opt.dataset.inv = inv;
                    sel.appendChild(opt);
                }
                sel.value = val;
                const valEl = btn.querySelector('.nsf-dd-val');
                if (valEl) valEl.textContent = `${brand} ${model}`;
                const bEl = $('#sp_brand'); if (bEl) bEl.value = brand;
                const mEl = $('#sp_model'); if (mEl) mEl.value = model;
                const cEl = $('#sp_cap'); if (cEl) cEl.value = cap;
                const stEl = $('#sp_star'); if (stEl) stEl.value = star;
                const strip = $('#sp-spec-strip');
                if (strip) strip.innerHTML = `<span>${esc(cap)}</span><span>•</span><span>${esc(star)}</span><span>•</span><span>${esc(inv)}</span>`;
                wrap.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
                return;
            }
            sel.value = val;
            const active = sel.options[sel.selectedIndex];
            const valEl = btn.querySelector('.nsf-dd-val');
            if (valEl && active) valEl.textContent = active.textContent.trim();
            renderOpts('');
            wrap.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
            sel.dispatchEvent(new Event('change', { bubbles: true }));
        });

        sel.classList.add('nsf-dd-native');
        sel.parentNode.insertBefore(wrap, sel);
        wrap.appendChild(sel);
        wrap.appendChild(btn);
        wrap.appendChild(menu);

        const parentLabel = sel.closest('label');
        if (parentLabel) {
            parentLabel.addEventListener('click', e => {
                if (e.target.closest('.nsf-dd')) return;
                e.preventDefault();
                e.stopPropagation();
                btn.click();
            });
        }
        if (sel.id) {
            document.querySelectorAll(`label[for="${CSS.escape(sel.id)}"]`).forEach(lbl => {
                if (lbl === parentLabel) return;
                lbl.addEventListener('click', e => {
                    e.preventDefault();
                    e.stopPropagation();
                    btn.click();
                });
            });
        }
    });
}

if (!window.__nsfDdBound) {
    window.__nsfDdBound = true;
    document.addEventListener('click', e => {
        if (!e.target.closest('.nsf-dd')) nsfCloseAllDropdowns();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') nsfCloseAllDropdowns();
    });
}


let INV_TAB = 'all';
let INV_Q = '';
let INV_BRANCH = 'all';
let INV_DATE = 'all';

function invMonthKey(dateStr) {
    return String(dateStr || '').slice(0, 7);
}

function invPrevMonthKey() {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().slice(0, 7);
}

function invSrvBadge(status, dt) {
    if (!dt) return '<span class="mu">—</span>';
    if (status === 'Completed') return `<span class="inv-srv-pill ok">${esc(fdt(dt))}</span>`;
    const diff = smDaysDiff(dt);
    if (diff < 0) return `<span class="inv-srv-pill er">${esc(fdt(dt))}</span>`;
    if (diff <= 30) return `<span class="inv-srv-pill wa">${esc(fdt(dt))}</span>`;
    return `<span class="sm-srv-date">${esc(fdt(dt))}</span>`;
}

function invExportCsv() {
    const rows = (S.invoices || []).map(inv => {
        const c = cust(inv.cid) || {};
        return [
            inv.id,
            inv.date,
            c.name || '',
            c.phone || '',
            inv.brand + ' ' + inv.model,
            inv.sn || '',
            smShortBranch(inv.shopName || S.set.store),
            inv.srv1Date || '',
            inv.srv2Date || '',
            'Delivered'
        ];
    });
    const header = ['Invoice ID', 'Issue Date', 'Customer', 'Phone', 'AC Model', 'Serial Number', 'Branch', '1st Service', '2nd Service', 'Delivery Status'];
    const csv = [header, ...rows]
        .map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
        .join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mobile-point-invoices-' + D(0) + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Invoice list exported to CSV', 'ok');
}

function invOpenMenu(btn, invId) {
    const existing = $('#sm-row-menu');
    if (existing) {
        const same = existing.dataset.id === 'inv-' + invId;
        existing.remove();
        if (same) return;
    }
    const inv = (S.invoices || []).find(x => x.id === invId);
    if (!inv) return;

    const eyeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const printSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`;
    const waSvg = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const bagSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/></svg>`;
    const userSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>`;

    const menu = document.createElement('div');
    menu.id = 'sm-row-menu';
    menu.className = 'sm-menu';
    menu.dataset.id = 'inv-' + invId;
    menu.innerHTML = `
        <button type="button" data-act="inv-act" data-op="view" data-id="${esc(inv.id)}">${eyeSvg} View invoice</button>
        <button type="button" data-act="inv-act" data-op="print" data-id="${esc(inv.id)}">${printSvg} Print invoice</button>
        <button type="button" class="wa" data-act="inv-act" data-op="wa" data-id="${esc(inv.id)}">${waSvg} Share via WhatsApp</button>
        <button type="button" data-act="inv-act" data-op="warranty" data-id="${esc(inv.id)}">${shieldSvg} Warranty certificate</button>
        <div class="sm-menu-div"></div>
        <button type="button" data-act="inv-act" data-op="sale" data-id="${esc(inv.id)}">${bagSvg} View associated sale</button>
        <button type="button" data-act="inv-act" data-op="cust" data-id="${esc(inv.id)}">${userSvg} View customer profile</button>
    `;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    const mw = 228;
    const mh = menu.offsetHeight || 270;
    menu.style.left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12)) + 'px';
    menu.style.top = (r.bottom + mh + 12 > innerHeight ? Math.max(12, r.top - mh - 6) : r.bottom + 6) + 'px';
}

function invoicesListPage() {
    const allInvs = S.invoices || [];
    const thisMonth = D(0).slice(0, 7);
    const lastMonth = invPrevMonthKey();

    const thisMonthCnt = allInvs.filter(i => invMonthKey(i.date) === thisMonth).length;
    const lastMonthCnt = allInvs.filter(i => invMonthKey(i.date) === lastMonth).length;
    const branches = [...new Set(allInvs.map(i => smShortBranch(i.shopName || S.set.store)).filter(Boolean))].sort();

    let rows = [...allInvs];
    if (INV_TAB === 'this') rows = rows.filter(i => invMonthKey(i.date) === thisMonth);
    else if (INV_TAB === 'last') rows = rows.filter(i => invMonthKey(i.date) === lastMonth);

    if (INV_DATE === '30d') rows = rows.filter(i => Math.abs(smDaysDiff(i.date)) <= 30);
    else if (INV_DATE === '90d') rows = rows.filter(i => Math.abs(smDaysDiff(i.date)) <= 90);
    else if (INV_DATE === 'year') rows = rows.filter(i => (i.date || '').startsWith(D(0).slice(0, 4)));

    if (INV_BRANCH !== 'all') rows = rows.filter(i => smShortBranch(i.shopName || S.set.store) === INV_BRANCH);

    const term = INV_Q.toLowerCase().trim();
    if (term) {
        rows = rows.filter(inv => {
            const c = cust(inv.cid) || {};
            return [inv.id, inv.saleId, c.name, c.phone, inv.brand, inv.model, inv.sn, inv.shopName].join(' ').toLowerCase().includes(term);
        });
    }

    rows.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));

    const receiptSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2-3-2Z"/><path d="M8 9h8M8 13h6"/></svg>`;
    const calSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
    const dlSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`;
    const ticksSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>`;
    const moreSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;

    const tabs = [
        { id: 'all', label: 'All invoices', cnt: allInvs.length },
        { id: 'this', label: 'This month', cnt: thisMonthCnt },
        { id: 'last', label: 'Last month', cnt: lastMonthCnt }
    ];

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const phoneMini = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const pinMini = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const chevR = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;

    return `<div class="pg sm-page inv-list-page">
    <div class="inv-mob-bar">
        <div class="inv-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>Invoices</h1>
        </div>
        <button type="button" class="mpd-btn mpd-btn-pri inv-mob-exp" data-act="inv-export">${dlSvg} Export list</button>
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${receiptSvg}</span>
            <div>
                <h1>Invoices</h1>
                <p>Tax invoices and complimentary service certificates</p>
            </div>
        </div>
        <div class="sm-hd-acts">
            <div class="act-date-wrap">
                <span class="act-date-ico">${calSvg}</span>
                <select id="inv-date-sel" aria-label="Filter by date range">
                    <option value="all"${INV_DATE === 'all' ? ' selected' : ''}>Date range</option>
                    <option value="30d"${INV_DATE === '30d' ? ' selected' : ''}>Last 30 days</option>
                    <option value="90d"${INV_DATE === '90d' ? ' selected' : ''}>Last 90 days</option>
                    <option value="year"${INV_DATE === 'year' ? ' selected' : ''}>This year</option>
                </select>
            </div>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="inv-export">${dlSvg} Export list</button>
        </div>
    </div>

    <div class="acp-card">
        <div class="cul-toolbar">
            <div class="ntp-tabs" role="tablist">
                ${tabs.map(t => `<button type="button" class="ntp-tab${INV_TAB === t.id ? ' on' : ''}" data-act="inv-tab" data-v="${t.id}" role="tab" aria-selected="${INV_TAB === t.id}">
                    <span>${t.label}</span>
                    <span class="ntp-tab-cnt">${t.cnt}</span>
                </button>`).join('')}
            </div>
            <div class="cul-tools-right">
                <div class="cul-search" style="width:290px">
                    ${ic('search')}
                    <input id="inv-search-input" type="text" placeholder="Search invoice, customer or serial" value="${esc(INV_Q)}" aria-label="Search invoices">
                </div>
                <select id="inv-branch-sel" class="cul-loc-sel" aria-label="Filter by branch">
                    <option value="all"${INV_BRANCH === 'all' ? ' selected' : ''}>All branches</option>
                    ${branches.map(b => `<option value="${esc(b)}"${INV_BRANCH === b ? ' selected' : ''}>${esc(b)}</option>`).join('')}
                </select>
            </div>
        </div>

        <div class="inv-mob-list">
            ${rows.map(inv => {
                const c = cust(inv.cid) || {};
                const s = (S.sales || []).find(x => x.id === inv.saleId) || {};
                const branch = smShortBranch(inv.shopName || S.set.store);
                return `<div class="inv-mob-card" data-act="nav" data-p="invoices/${inv.id}">
                    <div class="inv-mob-r1">
                        <span class="inv-mob-id"><b>${esc(inv.id)}</b><span class="inv-mob-sep">|</span><span class="inv-mob-dt">${esc(fdt(inv.date))}</span></span>
                        <span class="inv-deliv-pill">${ticksSvg}<span>Delivered</span></span>
                    </div>
                    <div class="inv-mob-r2">
                        <div class="inv-mob-info">
                            <b>${esc(c.name || s.custName || '—')}</b>
                            <span>${esc(inv.brand)} ${esc(inv.model)}${inv.sn ? ' &bull; ' + esc(inv.sn) : ''}</span>
                        </div>
                        <div class="inv-mob-r2-acts">
                            <button type="button" class="inv-dl-btn" data-act="inv-act" data-op="print" data-id="${esc(inv.id)}" aria-label="Download ${esc(inv.id)}">${dlSvg}</button>
                            <span class="inv-mob-chev" aria-hidden="true">${chevR}</span>
                        </div>
                    </div>
                    <div class="inv-mob-r3">
                        <span class="inv-mob-meta">${phoneMini}<span>${esc(c.phone || s.custPhone || '—')}</span></span>
                        <span class="inv-mob-sep">|</span>
                        <span class="inv-mob-meta pin">${pinMini}<span>${esc(branch)}</span></span>
                    </div>
                </div>`;
            }).join('') || `<div class="empty" style="padding:36px 16px">No invoices matching these filters.</div>`}
        </div>

        <div class="sm-tbl-wrap">
            <table class="sm-tbl inv-tbl">
                <thead>
                    <tr>
                        <th>Invoice ↓</th>
                        <th>Customer</th>
                        <th>AC model &amp; serial</th>
                        <th>Branch</th>
                        <th>1st service</th>
                        <th>2nd service</th>
                        <th>Delivery</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${mpPaginate(rows, 'invoices', 10).items.map(inv => {
                        const c = cust(inv.cid) || {};
                        const s = (S.sales || []).find(x => x.id === inv.saleId) || {};
                        return `<tr data-act="nav" data-p="invoices/${inv.id}">
                            <td data-label="Invoice">
                                <span class="sm-id-link">${esc(inv.id)}</span>
                                <span class="sm-sub">${esc(fdt(inv.date))}</span>
                            </td>
                            <td data-label="Customer">
                                <b class="sm-pri">${esc(c.name || s.custName || '—')}</b>
                                <span class="sm-sub">${esc(c.phone || s.custPhone || '—')}</span>
                            </td>
                            <td data-label="AC model & serial">
                                <b class="sm-pri">${esc(inv.brand)} ${esc(inv.model)}</b>
                                <span class="sm-sub">${esc(inv.sn || '—')}</span>
                            </td>
                            <td data-label="Branch">${esc(smShortBranch(inv.shopName || S.set.store))}</td>
                            <td data-label="1st service">${invSrvBadge(s.srv1Status, inv.srv1Date || s.srv1Date)}</td>
                            <td data-label="2nd service">${invSrvBadge(s.srv2Status, inv.srv2Date || s.srv2Date)}</td>
                            <td data-label="Delivery">
                                <span class="inv-deliv-pill">${ticksSvg}<span>Delivered</span></span>
                            </td>
                            <td data-label="Actions">
                                <span class="inv-acts-cell">
                                    <button type="button" class="inv-dl-btn" data-act="inv-act" data-op="print" data-id="${esc(inv.id)}" title="Download PDF / Print" aria-label="Download ${esc(inv.id)}">${dlSvg}</button>
                                    <button type="button" class="sm-more-btn" data-act="inv-more" data-id="${esc(inv.id)}" aria-label="More actions">${moreSvg}</button>
                                </span>
                            </td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="8" class="empty" style="padding:36px 16px">No invoices matching these filters.</td></tr>`}
                </tbody>
            </table>
        </div>
        ${mpPager(mpPaginate(rows, 'invoices', 10))}
    </div>
</div>`;
}

function invPage(id) {
    const inv = S.invoices.find(x => x.id === id);
    if (!inv) return nf('invoices', 'Invoice');
    const s = S.sales.find(x => x.id === inv.saleId) || {};
    const c = cust(inv.cid);
    const isInstalled = s.installDate && s.installDate <= D(0);
    const cleanPhone = (c.phone || s.custPhone || '').replace(/\D/g, '');
    const waText = `Hello ${c.name || ''}, thank you for choosing ${S.set.store}. Your invoice ref is ${inv.id} for ${inv.brand} ${inv.model} (S/N: ${inv.sn}).`;

    const printSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`;
    const dlSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`;
    const receiptSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2-3-2Z"/><path d="M8 9h8M8 13h6"/></svg>`;
    const waSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const infoSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>`;

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg invd-page">
    <div class="invd-mob-bar">
        <div class="invd-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="invoices" aria-label="Back">${backSvg}</button>
            <h1>Document preview</h1>
        </div>
        <button type="button" class="sd-mob-icon-btn" onclick="window.print()" aria-label="Print">${printSvg}</button>
    </div>

    <div class="nsf-top invd-top">
        <nav class="nsf-bc">
            <button type="button" data-act="nav" data-p="invoices">Invoices</button>
            <span>/</span>
            <span>${esc(inv.id)}</span>
        </nav>
        <div class="invd-hd">
            <h1>Document preview</h1>
            <div class="invd-hd-acts">
                <button type="button" class="mpd-btn mpd-btn-out" onclick="window.print()">${printSvg} Print</button>
                <button type="button" class="mpd-btn mpd-btn-pri" onclick="window.print()">${dlSvg} Download PDF</button>
            </div>
        </div>
    </div>

    <div class="invd-grid">
        <div class="invd-doc-wrap">
            <div class="doc panel pad" style="max-width:850px;margin:0 auto;background:#fff;color:#111">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:14px;border-bottom:2px solid #e5e7eb;padding-bottom:18px;margin-bottom:18px">
            <div>
                <h2 style="font-size:24px;font-weight:700;color:#0284c7;margin:0 0 4px">${esc(S.set.store)}</h2>
                <div style="font-size:13px;color:#4b5563;line-height:1.5">
                    <div>${esc(S.set.addr)}</div>
                    <div>Phone: ${esc(S.set.phone)} | Email: ${esc(S.set.email)}</div>
                    <div><b>GSTIN: ${esc(S.set.gstin)}</b></div>
                </div>
            </div>
            <div style="text-align:right">
                <span class="b ok" style="font-size:13px">OFFICIAL TAX INVOICE</span>
                <div style="font-size:14px;margin-top:6px"><b>Invoice No:</b> ${esc(inv.id)}</div>
                <div style="font-size:13px;color:#4b5563"><b>Date:</b> ${fdt(inv.date)}</div>
                <div style="font-size:13px;color:#4b5563"><b>Payment Mode:</b> ${esc(inv.pay || 'UPI')}</div>
            </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-bottom:20px;font-size:13px">
            <div style="background:#f9fafb;padding:12px;border-radius:6px;border:1px solid #e5e7eb">
                <b style="color:#374151;text-transform:uppercase;font-size:11px;letter-spacing:0.5px">Billed To (Customer Details)</b>
                <div style="font-size:15px;font-weight:700;margin:4px 0">${esc(c.name)}</div>
                <div>WhatsApp: ${esc(c.phone)} ${c.altPhone ? '· Alt: ' + esc(c.altPhone) : ''}</div>
                <div>${esc(c.address)}</div>
                <div>${esc(c.locality || '')} ${c.landmark ? '(Near ' + esc(c.landmark) + ')' : ''} - ${esc(c.pincode || '')}</div>
            </div>
            <div style="background:#f9fafb;padding:12px;border-radius:6px;border:1px solid #e5e7eb">
                <b style="color:#374151;text-transform:uppercase;font-size:11px;letter-spacing:0.5px">Sale &amp; Branch Information</b>
                <div style="margin-top:4px"><b>Branch:</b> ${esc(inv.shopName || S.set.store)}</div>
                <div><b>Linked Sale Ref:</b> ${esc(inv.saleId || '—')}</div>
                <div><b>Installation Date:</b> ${s.installDate ? fdt(s.installDate) : 'Pending Schedule'}</div>
                <div><b>Technician:</b> Dispatched by OEM / Manufacturer Brand</div>
            </div>
        </div>

        <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:20px">
        <table style="width:100%;min-width:480px;border-collapse:collapse;font-size:13px">
            <thead>
                <tr style="background:#f3f4f6;text-align:left">
                    <th style="padding:10px;border:1px solid #e5e7eb">#</th>
                    <th style="padding:10px;border:1px solid #e5e7eb">Description of Goods (Air Conditioner)</th>
                    <th style="padding:10px;border:1px solid #e5e7eb">Product Serial Number</th>
                    <th style="padding:10px;border:1px solid #e5e7eb;text-align:center">Qty</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="padding:10px;border:1px solid #e5e7eb">1</td>
                    <td style="padding:10px;border:1px solid #e5e7eb">
                        <b>${esc(inv.brand)} ${esc(inv.model)}</b>
                        <div style="color:#6b7280;font-size:12px">Split Inverter Air Conditioner Unit with Remote &amp; Accessories</div>
                    </td>
                    <td style="padding:10px;border:1px solid #e5e7eb">
                        <span style="font-family:monospace;font-weight:700">${esc(inv.sn)}</span>
                    </td>
                    <td style="padding:10px;border:1px solid #e5e7eb;text-align:center">1 Unit</td>
                </tr>
            </tbody>
        </table>
        </div>

        <div style="border:2px dashed #0284c7;background:#f0f9ff;border-radius:8px;padding:16px;margin-bottom:20px">
            <h3 style="margin:0 0 8px;color:#0369a1;font-size:15px;display:flex;align-items:center;gap:6px">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg>
                Complimentary 2-Free-Service Warranty Certificate
            </h3>
            <p style="font-size:12px;color:#0369a1;margin:0 0 10px;line-height:1.4">This invoice entitles the registered customer to 2 complimentary free services within the 1st year of purchase. Company OEM authorized service personnel will be arranged upon reminder confirmation.</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;font-size:12px">
                <div style="background:#fff;padding:8px 12px;border-radius:6px;border:1px solid #bae6fd">
                    <b>1st Free Service Milestone:</b>
                    <div>Scheduled Due: <b>${fdt(inv.srv1Date)}</b> (3 to 5 Months)</div>
                </div>
                <div style="background:#fff;padding:8px 12px;border-radius:6px;border:1px solid #bae6fd">
                    <b>2nd Free Service Milestone:</b>
                    <div>Scheduled Due: <b>${fdt(inv.srv2Date)}</b> (Before 11 Months)</div>
                </div>
            </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:20px;margin-top:30px;font-size:12px;color:#6b7280">
            <div>
                <div>Goods once sold are covered under respective brand manufacturer warranty.</div>
                <div>Authorized service &amp; installation handled directly by OEM brand centers.</div>
            </div>
            <div style="text-align:center">
                <div style="margin-bottom:40px;font-weight:600;color:#111">For ${esc(S.set.store)}</div>
                <div style="border-top:1px solid #d1d5db;padding-top:4px;width:160px">Authorized Signatory</div>
            </div>
        </div>
            </div>
        </div>

        <aside class="invd-side">
            <div class="invd-side-card">
                <div class="invd-side-t">${receiptSvg}<h2>Sale details</h2></div>
                <dl class="invd-kv">
                    <div class="invd-kv-row"><dt>Sale ID</dt><dd>${esc(inv.saleId || '—')}</dd></div>
                    <div class="invd-kv-row"><dt>Payment mode</dt><dd>${esc(inv.pay || 'UPI')}</dd></div>
                    <div class="invd-kv-row"><dt>Installation</dt><dd><span class="cul-status ${isInstalled ? 'on' : 'off'}"${!isInstalled ? ' style="background:#FFF3E0;color:#B45309"' : ''}><i></i>${isInstalled ? 'Installed' : 'Pending'}</span></dd></div>
                </dl>
                ${inv.saleId ? `<button type="button" class="invd-view-btn" data-act="nav" data-p="sales/${inv.saleId}">View sale${mpArrUpRight}</button>` : ''}
            </div>

            <div class="invd-side-card">
                <div class="invd-side-t"><h2>Share with customer</h2></div>
                <div class="invd-cust-row">
                    <span class="cd-av" style="width:42px;height:42px;font-size:14px">${esc(ini(c.name))}</span>
                    <div>
                        <b>${esc(c.name || '—')}</b>
                        <small>${esc(c.phone || '—')}</small>
                    </div>
                </div>
                ${cleanPhone ? `<a class="invd-wa-btn" href="https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">${waSvg}<span>Share on WhatsApp</span></a>` : ''}
            </div>

            <div class="invd-print-hint">${infoSvg}<span>Only the document on the left will print.</span></div>
        </aside>
    </div>

    <div class="invd-mob-ft">
        ${cleanPhone ? `<a class="invd-mob-wa" href="https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">${waSvg}<span>Share on WhatsApp</span></a>` : ''}
        <button type="button" class="mpd-btn mpd-btn-pri" onclick="window.print()">${dlSvg} Download PDF</button>
    </div>
</div>`;
}


let CV = 'month';
let CD = D(0);
let CAL_FILTER = 'all';
let CAL_TYPE = 'all';
let CAL_STATUS = 'all';
let CAL_Q = '';

function scWaIcon() {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
}

function scDaysDiff(d, base) {
    return Math.round((new Date(d + 'T00:00:00Z') - new Date(base + 'T00:00:00Z')) / 864e5);
}

function calendar() {
    const t0 = D(0);
    const B0 = new Date(CD + 'T00:00:00Z');
    const y = B0.getUTCFullYear();
    const mo = B0.getUTCMonth();
    const ms = `${y}-${String(mo + 1).padStart(2, '0')}`;
    const L = (d, o) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { timeZone: 'UTC', ...o });

    if (CAL_FILTER === 'pending') { CAL_STATUS = 'pending'; CAL_TYPE = 'all'; CAL_FILTER = 'all'; }
    else if (CAL_FILTER === 'completed') { CAL_STATUS = 'completed'; CAL_TYPE = 'all'; CAL_FILTER = 'all'; }
    else if (['install', 'srv1', 'srv2'].includes(CAL_FILTER)) { CAL_TYPE = CAL_FILTER; CAL_FILTER = 'all'; }

    const allEvents = [];
    (S.sales || []).forEach(s => {
        const c = cust(s.cid) || {};
        if (s.installDate) {
            allEvents.push({
                id: s.id + '-inst',
                saleId: s.id,
                cid: s.cid,
                custName: c.name || s.custName,
                custPhone: c.phone || s.custPhone || '',
                brand: s.brand,
                model: s.model,
                sn: s.sn,
                date: s.installDate,
                shortType: 'Installation',
                cat: 'install',
                status: s.installDate <= t0 ? 'Completed' : 'Pending'
            });
        }
        allEvents.push({
            id: s.id + '-srv1',
            saleId: s.id,
            cid: s.cid,
            custName: c.name || s.custName,
            custPhone: c.phone || s.custPhone || '',
            brand: s.brand,
            model: s.model,
            sn: s.sn,
            date: s.srv1Date,
            shortType: 'First service',
            cat: 'srv1',
            status: s.srv1Status
        });
        allEvents.push({
            id: s.id + '-srv2',
            saleId: s.id,
            cid: s.cid,
            custName: c.name || s.custName,
            custPhone: c.phone || s.custPhone || '',
            brand: s.brand,
            model: s.model,
            sn: s.sn,
            date: s.srv2Date,
            shortType: 'Second service',
            cat: 'srv2',
            status: s.srv2Status
        });
    });

    const term = CAL_Q.toLowerCase().trim();
    const filteredEvents = allEvents.filter(e => {
        if (CAL_TYPE !== 'all' && e.cat !== CAL_TYPE) return false;
        if (CAL_STATUS === 'pending' && e.status === 'Completed') return false;
        if (CAL_STATUS === 'completed' && e.status !== 'Completed') return false;
        if (term && !`${e.custName} ${e.brand} ${e.model} ${e.sn} ${e.shortType}`.toLowerCase().includes(term)) return false;
        return true;
    }).sort((a, b) => a.date > b.date ? 1 : -1);

    const clsOf = e => {
        if (e.status === 'Completed') return 'ok';
        if (e.date < t0) return 'er';
        if (e.date <= cdd(t0, 30)) return 'wa';
        return 'ac';
    };

    const statusLabel = e => {
        if (e.status === 'Completed') return 'Completed';
        if (e.date < t0) return 'Overdue';
        return 'Pending';
    };

    const waUrl = e => {
        const ph = (e.custPhone || '').replace(/\D/g, '');
        if (!ph) return '#';
        const txt = `Hello ${e.custName}, reminder from ${S.set.store} regarding your ${e.shortType} for ${e.brand} ${e.model} scheduled on ${fdt(e.date)}.`;
        return 'https://wa.me/' + ph + '?text=' + encodeURIComponent(txt);
    };

    const monthEvents = allEvents.filter(e => (e.date || '').startsWith(ms));
    const mTotal = monthEvents.length;
    const mDone = monthEvents.filter(e => e.status === 'Completed').length;
    const mPending = mTotal - mDone;
    const monthName = L(ms + '-01', { month: 'long' });

    const upNext = allEvents
        .filter(e => e.status !== 'Completed' && e.date >= t0)
        .sort((a, b) => a.date > b.date ? 1 : -1)
        .slice(0, 3);
    const todayHasEvents = allEvents.some(e => e.date === t0);

    let periodTitle = L(ms + '-01', { month: 'long', year: 'numeric' });
    let periodBadge = '';
    let mainViewHtml = '';

    if (CV === 'month') {
        const firstDay = ms + '-01';
        const startOffset = dow(firstDay);
        const gridStart = cdd(firstDay, -startOffset);
        const daysInMonth = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
        const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

        const cells = [];
        for (let i = 0; i < totalCells; i++) {
            const d = cdd(gridStart, i);
            const isOut = !d.startsWith(ms);
            const isToday = d === t0;
            const dayNum = +d.slice(8, 10);
            const evs = filteredEvents.filter(e => e.date === d);
            cells.push(`<div class="sc-cell${isOut ? ' out' : ''}${isToday ? ' today' : ''}" data-act="cal-day" data-d="${d}">
                <span class="sc-day-num">${dayNum}</span>
                ${evs.map(e => {
                    const cls = clsOf(e);
                    const sub = e.status === 'Completed' && e.cat === 'install' ? '✓ Installed' : (e.status === 'Completed' ? '✓ Done' : e.shortType);
                    return `<div class="sc-pill ${cls}" data-act="nav" data-p="sales/${e.saleId}" title="${esc(e.custName)} · ${esc(e.shortType)} · ${esc(e.brand)} ${esc(e.model)}">
                        <b>${esc(e.custName)}</b>
                        <span>${esc(sub)}</span>
                    </div>`;
                }).join('')}
            </div>`);
        }

        mainViewHtml = `
            <div class="sc-month-hd">
                ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div>${d}</div>`).join('')}
            </div>
            <div class="sc-month-grid">${cells.join('')}</div>
            <div class="sc-legend">
                <span><i style="background:#16A34A"></i>Completed</span>
                <span><i style="background:#4F46E5"></i>Upcoming</span>
                <span><i style="background:#F59E0B"></i>Due soon</span>
                <span><i style="background:#DC2626"></i>Overdue</span>
            </div>`;
    } else if (CV === 'week') {
        const weekStart = cdd(CD, -dow(CD));
        const weekDays = Array.from({ length: 7 }, (_, i) => cdd(weekStart, i));
        const weekEvs = filteredEvents.filter(e => weekDays.includes(e.date));
        periodTitle = `${L(weekDays[0], { day: 'numeric', month: 'short' })} – ${L(weekDays[6], { day: 'numeric', month: 'short' })}`;
        periodBadge = `${weekEvs.length} ${weekEvs.length === 1 ? 'event' : 'events'}`;

        mainViewHtml = `
            <div class="sc-week-strip">
                ${weekDays.map(d => {
                    const isToday = d === t0;
                    const dayEvs = filteredEvents.filter(e => e.date === d);
                    const dotColor = dayEvs.length
                        ? (dayEvs.some(e => clsOf(e) === 'er') ? '#DC2626' : dayEvs.some(e => clsOf(e) === 'wa') ? '#F59E0B' : dayEvs.some(e => clsOf(e) === 'ok') ? '#16A34A' : '#4F46E5')
                        : '';
                    return `<div class="sc-week-day${isToday ? ' today' : ''}" data-act="cal-day" data-d="${d}">
                        <small>${L(d, { weekday: 'short' })}</small>
                        <span class="sc-week-num-row">
                            <span class="sc-day-num" style="${isToday ? 'background:var(--ac);color:#fff' : ''}">${+d.slice(8, 10)}</span>
                            ${dotColor ? `<span class="sc-week-dot" style="background:${dotColor}"></span>` : ''}
                        </span>
                    </div>`;
                }).join('')}
            </div>
            <div class="sc-week-list">
                ${weekEvs.map(e => {
                    const cls = clsOf(e);
                    const stLbl = statusLabel(e);
                    return `<div class="sc-ev-row" data-act="nav" data-p="sales/${e.saleId}">
                        <span class="sc-ev-ico ${cls}">${e.cat === 'install' ? ic('wrench') : ic('cal')}</span>
                        <span class="sc-ev-date">${L(e.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                        <div class="sc-ev-info">
                            <b>${esc(e.custName)}</b>
                            <small>${esc(e.shortType)} &bull; ${esc(e.brand)} ${esc(e.model)}</small>
                        </div>
                        <span class="sm-srv-badge ${cls === 'ac' ? 'ok' : cls}" style="${cls === 'ac' ? 'background:var(--acs);color:var(--ac)' : ''}"><b>${esc(stLbl)}</b></span>
                        <a class="mpd-wa-btn" href="${waUrl(e)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${scWaIcon()} Message</a>
                    </div>`;
                }).join('') || '<div class="empty" style="padding:28px 16px">No visits scheduled this week.</div>'}
            </div>`;
    } else if (CV === 'day') {
        const dayEvs = filteredEvents.filter(e => e.date === CD);
        periodTitle = L(CD, { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
        periodBadge = `${dayEvs.length} ${dayEvs.length === 1 ? 'event' : 'events'}`;
        const nextEv = filteredEvents.find(e => e.date > CD);

        mainViewHtml = dayEvs.length
            ? `<div class="sc-week-list">${dayEvs.map(e => {
                const cls = clsOf(e);
                return `<div class="sc-ev-row" data-act="nav" data-p="sales/${e.saleId}">
                    <span class="sc-ev-ico ${cls}">${e.cat === 'install' ? ic('wrench') : ic('cal')}</span>
                    <div class="sc-ev-info">
                        <b>${esc(e.custName)}</b>
                        <small>${esc(e.shortType)} &bull; ${esc(e.brand)} ${esc(e.model)} &bull; S/N ${esc(e.sn)}</small>
                    </div>
                    <span class="sm-srv-badge ${cls === 'ac' ? 'ok' : cls}" style="${cls === 'ac' ? 'background:var(--acs);color:var(--ac)' : ''}"><b>${esc(statusLabel(e))}</b></span>
                    <a class="mpd-wa-btn" href="${waUrl(e)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${scWaIcon()} Message</a>
                </div>`;
            }).join('')}</div>`
            : `<div class="sc-day-empty">
                <div class="sc-day-empty-left">
                    <span class="sc-day-empty-ico">${ic('cal')}</span>
                    <div>
                        <b>${CD === t0 ? 'No visits today' : 'No visits scheduled'}</b>
                        <small>${nextEv ? `Next up: ${esc(nextEv.custName)} · ${esc(nextEv.shortType)} · ${fd(nextEv.date)}` : 'All clear on this date.'}</small>
                    </div>
                </div>
                ${nextEv ? `<button type="button" class="ntp-open-btn" data-act="cal-day" data-d="${nextEv.date}">${nextEv.date === cdd(t0, 1) ? 'Go to tomorrow →' : 'Go to ' + fd(nextEv.date) + ' →'}</button>` : ''}
            </div>`;
    } else {

        const agEvs = filteredEvents.filter(e => (e.date || '').startsWith(ms));
        periodBadge = `${agEvs.length} ${agEvs.length === 1 ? 'event' : 'events'}`;

        mainViewHtml = `<div class="sm-tbl-wrap">
            <table class="sm-tbl">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Visit</th>
                        <th>Status</th>
                        <th style="text-align:right;width:140px">Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mpPaginate(agEvs, 'calendar', 10).items.map(e => {
                        const cls = clsOf(e);
                        const isDone = e.status === 'Completed';
                        return `<tr data-act="nav" data-p="sales/${e.saleId}">
                            <td data-label="Date"><b>${L(e.date, { weekday: 'short', day: 'numeric', month: 'short' })}</b></td>
                            <td data-label="Customer"><b>${esc(e.custName)}</b></td>
                            <td data-label="Visit"><span class="mu">${esc(e.shortType)} &bull; ${esc(e.brand)}</span></td>
                            <td data-label="Status">
                                <span class="sm-srv-badge ${cls === 'ac' ? 'ok' : cls}" style="${cls === 'ac' ? 'background:var(--acs);color:var(--ac)' : ''}"><b>${isDone ? '✓ ' : ''}${esc(statusLabel(e))}</b></span>
                            </td>
                            <td data-label="Action" style="text-align:right">
                                ${isDone
                                    ? `<button type="button" class="sc-view-btn" style="height:34px;padding:0 13px;font-size:13px" data-act="nav" data-p="sales/${e.saleId}">View sale${mpArrUpRight}</button>`
                                    : `<a class="mpd-wa-btn" href="${waUrl(e)}" target="_blank" rel="noopener">${scWaIcon()} Message</a>`}
                            </td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="5" class="empty" style="padding:32px 16px">No events scheduled in ${esc(monthName)}.</td></tr>`}
                </tbody>
            </table>
        </div>
        ${mpPager(mpPaginate(agEvs, 'calendar', 10))}`;
    }

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const dotColorOf = (evs) => !evs.length ? '' : (evs.some(e => clsOf(e) === 'er') ? '#DC2626' : evs.some(e => clsOf(e) === 'wa') ? '#F59E0B' : evs.some(e => clsOf(e) === 'ok') ? '#16A34A' : '#4F46E5');
    const mobUpRow = (e, showChev = false, pillTxt = '', pillCls = '') => `<div class="scm-row" data-act="nav" data-p="sales/${e.saleId}">
        <span class="scm-dbox"><b>${+e.date.slice(8, 10)}</b><small>${L(e.date, { month: 'short' })}</small></span>
        <div class="scm-row-b">
            <b>${esc(e.custName)}</b>
            <span>${esc(e.shortType)} &bull; ${esc(e.brand)}</span>
        </div>
        ${pillTxt ? `<span class="scm-pill ${pillCls}">${esc(pillTxt)}</span>` : ''}
        ${showChev ? '<span class="scm-chev" aria-hidden="true">›</span>' : ''}
    </div>`;

    let mobBodyHtml = '';
    let mobPeriodLbl = L(ms + '-01', { month: 'long', year: 'numeric' });
    let showTodayBtn = true;

    if (CV === 'month') {
        const firstDay = ms + '-01';
        const startOffset = dow(firstDay);
        const gridStart = cdd(firstDay, -startOffset);
        const daysInMonth = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
        const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
        const mCells = [];
        for (let i = 0; i < totalCells; i++) {
            const d = cdd(gridStart, i);
            const isOut = !d.startsWith(ms);
            const isToday = d === t0;
            const dc = dotColorOf(filteredEvents.filter(e => e.date === d));
            mCells.push(`<button type="button" class="scm-mcell${isOut ? ' out' : ''}${isToday ? ' today' : ''}" data-act="cal-day" data-d="${d}">
                <span class="scm-mnum">${+d.slice(8, 10)}</span>
                ${dc ? `<i class="scm-mdot" style="background:${dc}"></i>` : '<i class="scm-mdot no-dot"></i>'}
            </button>`);
        }
        mobBodyHtml = `
            <div class="scm-card scm-mcard">
                <div class="scm-mhd">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<span>${d}</span>`).join('')}</div>
                <div class="scm-mgrid">${mCells.join('')}</div>
            </div>
            <div class="scm-card">
                <h2 class="scm-ct">${esc(monthName)} overview</h2>
                <div class="scm-ov">
                    <div class="scm-ov-c"><b>${mTotal}</b><small>Total</small></div>
                    <div class="scm-ov-c"><b class="wa">${mPending}</b><small>Pending</small></div>
                    <div class="scm-ov-c"><b class="ok">${mDone}</b><small>Completed</small></div>
                </div>
            </div>
            <div class="scm-card">
                <h2 class="scm-ct">Up next</h2>
                <div class="scm-list">${upNext.map(e => {
                    const diff = scDaysDiff(e.date, t0);
                    const lbl = diff === 0 ? 'Today' : diff === 1 ? 'Tomorrow' : `In ${diff} days`;
                    return mobUpRow(e, false, lbl, diff <= 1 ? 'wa' : 'mu');
                }).join('') || '<div class="scm-empty-sm">Nothing upcoming</div>'}</div>
            </div>`;
    } else if (CV === 'week') {
        const weekStart = cdd(CD, -dow(CD));
        const weekDays = Array.from({ length: 7 }, (_, i) => cdd(weekStart, i));
        const weekEvs = filteredEvents.filter(e => weekDays.includes(e.date));
        const laterEvs = filteredEvents.filter(e => e.date > weekDays[6]).slice(0, 5);
        mobPeriodLbl = `${L(weekDays[0], { day: 'numeric', month: 'short' })} – ${L(weekDays[6], { day: 'numeric', month: 'short' })}`;
        mobBodyHtml = `
            <div class="scm-card scm-wcard">
                ${weekDays.map(d => {
                    const isToday = d === t0;
                    const dc = dotColorOf(filteredEvents.filter(e => e.date === d));
                    return `<button type="button" class="scm-wday${isToday ? ' today' : ''}" data-act="cal-day" data-d="${d}">
                        <small>${L(d, { weekday: 'short' })}</small>
                        <span class="scm-mnum">${+d.slice(8, 10)}</span>
                        ${dc ? `<i class="scm-mdot" style="background:${dc}"></i>` : '<i class="scm-mdot no-dot"></i>'}
                    </button>`;
                }).join('')}
            </div>
            <div class="scm-sec-t">This week &bull; ${weekEvs.length} ${weekEvs.length === 1 ? 'visit' : 'visits'}</div>
            ${weekEvs.length ? weekEvs.map(e => {
                const cls = clsOf(e);
                return `<div class="scm-card scm-feat" data-act="nav" data-p="sales/${e.saleId}">
                    <div class="scm-feat-top">
                        <span class="scm-feat-dt">${L(e.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        <span class="scm-pill ${cls}">${esc(statusLabel(e))}</span>
                    </div>
                    <b class="scm-feat-name">${esc(e.custName)}</b>
                    <span class="scm-feat-sub">${esc(e.shortType)} &bull; ${esc(e.brand)} ${esc(e.model)}</span>
                    <div class="scm-feat-acts">
                        <a class="scm-wa-btn" href="${waUrl(e)}" target="_blank" rel="noopener">${scWaIcon()} Message</a>
                        <button type="button" class="scm-view-btn" data-act="nav" data-p="sales/${e.saleId}">View sale ›</button>
                    </div>
                </div>`;
            }).join('') : `<div class="scm-card scm-empty"><b>No visits this week</b></div>`}
            ${laterEvs.length ? `<div class="scm-sec-t">Later visits</div><div class="scm-card scm-list-box">${laterEvs.map(e => mobUpRow(e, true)).join('')}</div>` : ''}`;
    } else if (CV === 'day') {
        const dayEvs = filteredEvents.filter(e => e.date === CD);
        mobPeriodLbl = L(CD, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
        showTodayBtn = false;
        const tomorrowStr = cdd(CD, 1);
        const dayUp = filteredEvents.filter(e => e.date > CD && e.status !== 'Completed').slice(0, 4);
        mobBodyHtml = `
            ${dayEvs.length ? `<div class="scm-list">${dayEvs.map(e => {
                const cls = clsOf(e);
                return `<div class="scm-card scm-feat" data-act="nav" data-p="sales/${e.saleId}">
                    <div class="scm-feat-top">
                        <span class="scm-feat-dt">${L(e.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        <span class="scm-pill ${cls}">${esc(statusLabel(e))}</span>
                    </div>
                    <b class="scm-feat-name">${esc(e.custName)}</b>
                    <span class="scm-feat-sub">${esc(e.shortType)} &bull; ${esc(e.brand)} ${esc(e.model)}</span>
                    <div class="scm-feat-acts">
                        <a class="scm-wa-btn" href="${waUrl(e)}" target="_blank" rel="noopener">${scWaIcon()} Message</a>
                        <button type="button" class="scm-view-btn" data-act="nav" data-p="sales/${e.saleId}">View sale ›</button>
                    </div>
                </div>`;
            }).join('')}</div>` : `<div class="scm-card scm-empty">
                <span class="scm-empty-ico">${ic('cal')}</span>
                <b>No visits ${CD === t0 ? 'today' : 'on this day'}</b>
                <button type="button" class="scm-tmr-btn" data-act="cal-day" data-d="${tomorrowStr}">Go to tomorrow →</button>
            </div>`}
            ${dayUp.length ? `<div class="scm-card"><h2 class="scm-ct">Up next</h2><div class="scm-list">${dayUp.map(e => {
                const diff = scDaysDiff(e.date, t0);
                const lbl = diff === 0 ? 'Today' : diff === 1 ? 'Tomorrow' : `In ${diff} days`;
                return mobUpRow(e, false, lbl, diff <= 1 ? 'wa' : 'mu');
            }).join('')}</div></div>` : ''}`;
    } else {
        const agGroups = {};
        filteredEvents.forEach(e => {
            const gk = L(e.date.slice(0, 7) + '-01', { month: 'long', year: 'numeric' });
            (agGroups[gk] = agGroups[gk] || []).push(e);
        });
        const gKeys = Object.keys(agGroups);
        mobBodyHtml = gKeys.length ? gKeys.map(gk => `
            <div class="scm-sec-t">${esc(gk)}</div>
            <div class="scm-card scm-list-box">
                ${agGroups[gk].map(e => {
                    const cls = clsOf(e);
                    const lbl = e.status === 'Completed' ? '✓ Completed' : statusLabel(e);
                    return mobUpRow(e, true, lbl, cls);
                }).join('')}
            </div>`).join('') : `<div class="scm-card scm-empty"><b>No events scheduled</b></div>`;
    }

    return `<div class="pg sc-page">
    <div class="sc-mob-bar">
        <div class="sc-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>Service calendar</h1>
        </div>
        <button type="button" class="mpd-btn mpd-btn-pri sc-mob-rec" data-act="nav" data-p="sales/new">${ic('plus')} Record sale</button>
    </div>

    <div class="sc-mob-wrap">
        <div class="sc-mob-search-row">
            <div class="sc-search sc-mob-search">
                ${ic('search')}
                <input id="cal-search-mob" type="text" placeholder="Search customer or AC model" value="${esc(CAL_Q)}" aria-label="Search calendar" oninput="CAL_Q=this.value;const pos=this.selectionStart;render(true);const n=document.getElementById('cal-search-mob');if(n){n.focus();n.setSelectionRange(pos,pos);}">
            </div>
        </div>
        <div class="sc-seg sc-mob-seg" role="tablist">
            ${[['month', 'Month'], ['week', 'Week'], ['day', 'Day'], ['agenda', 'Agenda']].map(([v, lbl]) =>
                `<button type="button" class="${CV === v ? 'on' : ''}" data-act="cal" data-v="${v}" role="tab" aria-selected="${CV === v}">${lbl}</button>`
            ).join('')}
        </div>
        ${CV !== 'agenda' ? `<div class="sc-mob-nav">
            <button type="button" class="sc-nav-btn" data-act="cal" data-v="prev" aria-label="Previous">‹</button>
            <span class="sc-mob-ptitle">${esc(mobPeriodLbl)}</span>
            ${showTodayBtn ? `<button type="button" class="sc-today-btn" data-act="cal" data-v="today">Today</button>` : ''}
            <button type="button" class="sc-nav-btn" data-act="cal" data-v="next" aria-label="Next">›</button>
        </div>` : ''}
        <div class="sc-mob-body">${mobBodyHtml}</div>
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${ic('cal')}</span>
            <div>
                <h1>Service calendar</h1>
            </div>
        </div>
        <div class="sc-hd-right">
            <div class="sc-search">
                ${ic('search')}
                <input id="cal-search-input" type="text" placeholder="Search customer or AC model" value="${esc(CAL_Q)}" aria-label="Search calendar">
            </div>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/new">${ic('plus')} Record sale</button>
        </div>
    </div>

    <div class="sc-toolbar">
        <div class="sc-nav-grp">
            <button type="button" class="sc-nav-btn" data-act="cal" data-v="prev" aria-label="Previous">‹</button>
            <span class="sc-period-title">${esc(periodTitle)}</span>
            ${periodBadge ? `<span class="sc-ev-cnt">${esc(periodBadge)}</span>` : ''}
            <button type="button" class="sc-nav-btn" data-act="cal" data-v="next" aria-label="Next">›</button>
            <button type="button" class="sc-today-btn" data-act="cal" data-v="today">Today</button>
        </div>

        <div class="sc-ctrl-right">
            <select id="cal-type-sel" class="sc-sel" aria-label="Filter by visit type">
                <option value="all"${CAL_TYPE === 'all' ? ' selected' : ''}>All types</option>
                <option value="install"${CAL_TYPE === 'install' ? ' selected' : ''}>Installations</option>
                <option value="srv1"${CAL_TYPE === 'srv1' ? ' selected' : ''}>1st Free Service</option>
                <option value="srv2"${CAL_TYPE === 'srv2' ? ' selected' : ''}>2nd Free Service</option>
            </select>
            <select id="cal-status-sel" class="sc-sel" aria-label="Filter by status">
                <option value="all"${CAL_STATUS === 'all' ? ' selected' : ''}>All statuses</option>
                <option value="pending"${CAL_STATUS === 'pending' ? ' selected' : ''}>Pending</option>
                <option value="completed"${CAL_STATUS === 'completed' ? ' selected' : ''}>Completed</option>
            </select>
            <div class="sc-seg" role="tablist">
                ${[['month', 'Month'], ['week', 'Week'], ['day', 'Day'], ['agenda', 'Agenda']].map(([v, lbl]) =>
                    `<button type="button" class="${CV === v ? 'on' : ''}" data-act="cal" data-v="${v}" role="tab" aria-selected="${CV === v}">${lbl}</button>`
                ).join('')}
            </div>
        </div>
    </div>

    <div class="sc-layout">
        <div class="sc-main-card">${mainViewHtml}</div>

        <aside class="sc-side">
            <div class="sc-side-card">
                <h2>${esc(monthName)} overview</h2>
                <div class="sc-ov-grid">
                    <div class="sc-ov-item"><b>${mTotal}</b><small>Total</small></div>
                    <div class="sc-ov-item"><b class="wa">${mPending}</b><small>Pending</small></div>
                    <div class="sc-ov-item"><b class="ok">${mDone}</b><small>Completed</small></div>
                </div>
            </div>

            <div class="sc-side-card">
                <h2>Up next</h2>
                ${!todayHasEvents ? '<p class="sc-up-empty">Nothing scheduled today</p>' : ''}
                ${upNext.map(e => {
                    const diff = scDaysDiff(e.date, t0);
                    const badgeTxt = diff === 0 ? 'Today' : diff === 1 ? 'Tomorrow' : `In ${diff} days`;
                    const badgeCls = diff <= 1 ? 'wa' : 'mu';
                    return `<div class="sc-up-item">
                        <div class="sc-up-date-col">
                            <div class="sc-up-box">
                                <b>${+e.date.slice(8, 10)}</b>
                                <small>${L(e.date, { month: 'short' })}</small>
                            </div>
                            <span class="sc-up-badge ${badgeCls}">${esc(badgeTxt)}</span>
                        </div>
                        <div class="sc-up-body">
                            <b>${esc(e.custName)}</b>
                            <small>${esc(e.shortType)} &bull; ${esc(e.brand)}</small>
                            <div class="sc-up-acts">
                                <a class="mpd-wa-btn" href="${waUrl(e)}" target="_blank" rel="noopener">${scWaIcon()} Message</a>
                                <button type="button" class="sc-view-btn" data-act="nav" data-p="sales/${e.saleId}">View sale${mpArrUpRight}</button>
                            </div>
                        </div>
                    </div>`;
                }).join('') || '<div class="empty" style="padding:12px 0">All caught up!</div>'}
            </div>
        </aside>
    </div>
</div>`;
}


function notifs() {
    const list = [];
    (S.sales || []).forEach(s => {
        const c = cust(s.cid);
        const cName = c ? c.name : (s.custName || 'Customer');
        const cPhone = c ? c.phone : (s.custPhone || '');
        const todayStr = D(0);
        if (s.srv1Status !== 'Completed' && s.srv1Date) {
            const diff1 = Math.round((new Date(s.srv1Date + 'T00:00:00Z') - new Date(todayStr + 'T00:00:00Z')) / 864e5);
            if (diff1 <= 30) {
                list.push({
                    id: 'N-S1-' + s.id,
                    cat: 'Services',
                    t: '1st AC Service Due: ' + cName,
                    sub: s.brand + ' ' + s.model + ' (S/N: ' + s.sn + ') due ' + fd(s.srv1Date),
                    time: fd(s.srv1Date),
                    rawDate: s.srv1Date,
                    diff: diff1,
                    custName: cName,
                    custPhone: cPhone,
                    brand: s.brand,
                    model: s.model,
                    sn: s.sn,
                    saleId: s.id,
                    type: '1st Service (3-5 Mo)',
                    go: ['sales/' + s.id]
                });
            }
        }
        if (s.srv2Status !== 'Completed' && s.srv2Date) {
            const diff2 = Math.round((new Date(s.srv2Date + 'T00:00:00Z') - new Date(todayStr + 'T00:00:00Z')) / 864e5);
            if (diff2 <= 30) {
                list.push({
                    id: 'N-S2-' + s.id,
                    cat: 'Services',
                    t: '2nd AC Service Due: ' + cName,
                    sub: s.brand + ' ' + s.model + ' (S/N: ' + s.sn + ') due ' + fd(s.srv2Date),
                    time: fd(s.srv2Date),
                    rawDate: s.srv2Date,
                    diff: diff2,
                    custName: cName,
                    custPhone: cPhone,
                    brand: s.brand,
                    model: s.model,
                    sn: s.sn,
                    saleId: s.id,
                    type: '2nd Service (<11 Mo)',
                    go: ['sales/' + s.id]
                });
            }
        }
        if (!s.installDate || s.installDate >= todayStr) {
            const diffIns = s.installDate ? Math.round((new Date(s.installDate + 'T00:00:00Z') - new Date(todayStr + 'T00:00:00Z')) / 864e5) : 0;
            list.push({
                id: 'N-INS-' + s.id,
                cat: 'Sales',
                t: 'Pending Installation: ' + cName,
                sub: s.brand + ' ' + s.model + ' · Scheduled ' + (s.installDate ? fd(s.installDate) : 'Pending'),
                time: s.installDate ? fd(s.installDate) : fd(s.date),
                rawDate: s.installDate || s.date,
                diff: diffIns,
                custName: cName,
                custPhone: cPhone,
                brand: s.brand,
                model: s.model,
                sn: s.sn,
                saleId: s.id,
                type: 'Installation Alert',
                go: ['sales/' + s.id]
            });
        }
    });
    list.sort((a, b) => (a.diff ?? 9999) - (b.diff ?? 9999));
    const catMap = {
        users: 'Users',
        products: 'Products',
        customers: 'Customers',
        sales: 'Sales',
        settings: 'Settings',
        whatsapp: 'WhatsApp',
    };
    (S.feed || []).slice(0, 30).forEach(ev => {
        const title = String(ev.t || '');
        if (/^user signed in:/i.test(title)) return;
        const key = String(ev.k || 'system').toLowerCase();
        const cat = catMap[key] || 'Activity';
        const nid = 'N-EV-' + ev.id;
        if (list.some(x => x.id === nid)) return;
        list.push({
            id: nid,
            isEvent: true,
            cat,
            t: title || 'Activity update',
            sub: ev.time || 'Just now',
            time: ev.time || 'Just now',
            rawDate: D(0),
            diff: 0,
            custName: cat,
            custPhone: '',
            brand: '',
            model: '',
            sn: '',
            saleId: '',
            type: cat,
            go: [ev.p || 'activity']
        });
    });
    return list;
}

const nrd = () => (S.read = S.read || []);
const isRd = id => nrd().includes(id);

let NT = 'All';

function npPos() {
    const p = $('#np'), b = $('#bl');
    if (!p || !b) return;
    const caret = p.querySelector('.np-caret');
    if (innerWidth <= 640) {
        p.style.top = '58px';
        p.style.left = '8px';
        p.style.right = '8px';
        p.style.width = 'calc(100vw - 16px)';
        p.style.maxWidth = 'calc(100vw - 16px)';
        if (caret) {
            const br = b.getBoundingClientRect();
            const cx = Math.max(24, Math.min(innerWidth - 28, br.left + br.width / 2 - 8));
            caret.style.left = cx + 'px';
            caret.style.right = 'auto';
        }
        return;
    }
    const r = b.getBoundingClientRect(), w = 416;
    const left = Math.max(12, Math.min(r.right - w + 6, innerWidth - w - 12));
    p.style.top = (r.bottom + 10) + 'px';
    p.style.left = left + 'px';
    p.style.width = w + 'px';
    p.style.maxWidth = '416px';
    if (caret) {
        const cx = Math.max(24, Math.min(w - 28, (r.left + r.width / 2) - left - 6));
        caret.style.left = cx + 'px';
        caret.style.right = 'auto';
    }
}

function npClose() {
    const p = $('#np');
    const b = $('#bl');
    if (b) b.classList.remove('np-active');
    if (!p) return;
    p.classList.add('out');
    setTimeout(() => p.remove(), 140);
}

function npCheckDoubleIcon() {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>`;
}

function npAcUnitIcon() {
    return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
}

function npMiniCalIcon() {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
}

function npRender(p) {
    const allN = notifs();
    const unreadCount = allN.filter(n => !isRd(n.id)).length;
    const filteredN = allN.filter(n => NT === 'All' || n.cat === NT || (NT === 'Unread' && !isRd(n.id)));

    p.innerHTML = `<span class="np-caret" aria-hidden="true"></span>
    <div class="np-v2-hd">
        <div class="np-v2-title">
            <b>Notifications</b>
            ${unreadCount > 0 ? `<span class="np-v2-cnt">${unreadCount}</span>` : ''}
        </div>
        <div class="np-v2-acts">
            <button type="button" class="np-v2-mark" data-act="nall"${unreadCount === 0 ? ' disabled' : ''}>${npCheckDoubleIcon()}<span>Mark all as read</span></button>
            <button type="button" class="np-v2-x" data-act="close-np" aria-label="Close">×</button>
        </div>
    </div>
    <div class="np-v2-tabs" role="tablist">
        ${['All', 'Services', 'Sales'].map(t => `<button type="button" class="np-v2-tab${NT === t ? ' on' : ''}" data-act="ntab" data-v="${t}" role="tab" aria-selected="${NT === t}">${t}</button>`).join('')}
    </div>
    <div class="np-v2-list">
        ${filteredN.map(n => {
            const isInstall = n.cat === 'Sales';
            const rd = isRd(n.id);
            const shortTitle = isInstall
                ? 'Pending installation'
                : (n.type && n.type.startsWith('2nd') ? '2nd AC service due' : '1st AC service due');
            const isUrgentDate = isInstall || (n.diff !== undefined && n.diff <= 0);
            return `<button type="button" class="np-v2-item${rd ? ' read' : ''}" data-act="nread" data-id="${n.id}" data-p="${n.go[0]}">
                <span class="np-v2-ico ${isInstall ? 'amber' : 'indigo'}">${isInstall ? ic('wrench') : npAcUnitIcon()}</span>
                <span class="np-v2-body">
                    <b class="np-v2-it">${esc(shortTitle)}</b>
                    <span class="np-v2-cust">${esc(n.custName)}</span>
                    <span class="np-v2-unit">${esc(n.brand)} ${esc(n.model)}</span>
                </span>
                <span class="np-v2-meta">
                    <span class="np-v2-date${isUrgentDate ? ' wa' : ''}">${npMiniCalIcon()}<span>${esc(n.time)}</span></span>
                </span>
                <span class="np-v2-dot${rd ? ' hide' : ''}" aria-hidden="true"></span>
            </button>`;
        }).join('') || '<div class="empty" style="padding:28px 16px">No notifications</div>'}
    </div>
    <div class="np-v2-ft">
        <button type="button" class="np-v2-all" data-act="nav" data-p="notifications">View all notifications <span aria-hidden="true">→</span></button>
    </div>`;
    npPos();
}

function npToggle() {
    const o = $('#np');
    if (o) {
        if (!o.classList.contains('out')) npClose();
        return;
    }
    const b = $('#bl');
    if (!b) return;
    b.classList.add('np-active');

    const p = document.createElement('div');
    p.id = 'np';
    p.className = 'np np-v2';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-label', 'Notifications');

    document.body.append(p);
    npRender(p);
}

const bellBdg = () => {
    const unread = notifs().filter(n => !isRd(n.id)).length;
    return unread > 0 ? `<i class="bdg">${unread > 9 ? '9+' : unread}</i>` : '';
};

function npRef() {
    const b = $('#bl');
    if (b) b.innerHTML = ic('bell') + bellBdg();
}

function ntpRelLabel(diff) {
    if (diff < 0) return { cls: 'er', text: `${Math.abs(diff)} ${Math.abs(diff) === 1 ? 'day' : 'days'} overdue` };
    if (diff === 0) return { cls: 'wa', text: 'Today' };
    if (diff === 1) return { cls: 'wa', text: 'Tomorrow' };
    return { cls: 'mu', text: `In ${diff} days` };
}

function notifPage() {
    const allN = notifs();
    const unreadCount = allN.filter(n => !isRd(n.id)).length;
    const servCount = allN.filter(n => n.cat === 'Services').length;
    const insCount = allN.filter(n => n.cat === 'Sales').length;

    const curF = V.notifFilter || 'All';
    const curSort = V.notifSort || 'asc';
    const filteredN = allN.filter(n => {
        if (curF === 'Unread') return !isRd(n.id);
        if (curF === 'Services') return n.cat === 'Services';
        if (curF === 'Sales') return n.cat === 'Sales';
        return true;
    }).sort((a, b) => curSort === 'asc'
        ? (a.diff ?? 9999) - (b.diff ?? 9999)
        : (b.diff ?? -9999) - (a.diff ?? -9999)
    );

    const waSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const sortSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/></svg>`;
    const chevSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;

    const tabs = [
        { id: 'All', label: 'All', cnt: allN.length },
        { id: 'Unread', label: 'Unread', cnt: unreadCount },
        { id: 'Services', label: 'Services', cnt: servCount },
        { id: 'Sales', label: 'Installations', cnt: insCount }
    ];

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const snowSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/><path d="m9 4 3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3"/></svg>`;

    return `<div class="pg ntp-page ntp-main-page">
        <div class="ntp-mob-bar">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>Notifications</h1>
            <button type="button" class="sd-mob-icon-btn" data-act="nall" aria-label="Mark all as read"${unreadCount === 0 ? ' disabled style="opacity:.45"' : ''}>${npCheckDoubleIcon()}</button>
        </div>

        <div class="ntp-hd">
            <div class="ntp-hd-left">
                <span class="ntp-hd-ico">${ic('bell')}</span>
                <div>
                    <h1>Notifications</h1>
                    <p>Track upcoming installations and free AC services.</p>
                </div>
            </div>
            <button type="button" class="ntp-mark-btn${unreadCount === 0 ? ' caught' : ''}" data-act="nall"${unreadCount === 0 ? ' disabled' : ''}>
                ${npCheckDoubleIcon()}
                <span>${unreadCount === 0 ? 'All caught up' : 'Mark all as read'}</span>
            </button>
        </div>

        <div class="ntp-card">
            <div class="ntp-toolbar">
                <div class="ntp-tabs" role="tablist">
                    ${tabs.map(t => `<button type="button" class="ntp-tab${curF === t.id ? ' on' : ''}" data-act="notif-filter" data-v="${t.id}" role="tab" aria-selected="${curF === t.id}">
                        <span>${t.label}</span>
                        <span class="ntp-tab-cnt">${t.cnt}</span>
                    </button>`).join('')}
                </div>
                <button type="button" class="ntp-sort-btn" data-act="notif-sort" title="Toggle sort order">
                    ${sortSvg}
                    <span>${curSort === 'asc' ? 'Earliest first' : 'Latest first'}</span>
                    ${chevSvg}
                </button>
            </div>

            <div class="ntp-mob-meta">
                <span class="ntp-mob-status">${npCheckDoubleIcon()}<span>${unreadCount === 0 ? 'All read' : unreadCount + ' unread'}</span></span>
                <button type="button" class="ntp-sort-btn" data-act="notif-sort" title="Toggle sort order">
                    ${sortSvg}
                    <span>${curSort === 'asc' ? 'Earliest first' : 'Latest first'}</span>
                    ${chevSvg}
                </button>
            </div>

            <div class="ntp-mob-list">
                ${filteredN.map(n => {
                    const isEv = !!n.isEvent;
                    const isInstall = !isEv && n.cat === 'Sales';
                    const rd = isRd(n.id);
                    const shortTitle = isEv
                        ? n.t
                        : (isInstall
                            ? 'Pending installation'
                            : (n.type && n.type.startsWith('2nd') ? 'Second AC service due' : 'First AC service due'));
                    const rel = isEv ? { cls: '', text: n.time || 'Just now' } : ntpRelLabel(n.diff ?? 0);
                    const cleanPhone = (n.custPhone || '').replace(/\D/g, '');
                    const waUrl = !isEv && cleanPhone
                        ? 'https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent('Hello ' + n.custName + ', message from ' + S.set.store + ' regarding your AC ' + n.type + ' due on ' + n.time)
                        : '';
                    const actLabel = isEv ? 'View' : 'Open sale';
                    return `<div class="ntp-mob-card${rd ? ' read' : ' unread'}" data-act="nav" data-p="${n.go[0]}">
                        <div class="ntp-mob-top">
                            <span class="ntp-mob-ico ${isInstall ? 'amber' : 'indigo'}">${isEv ? ic('bell') : (isInstall ? ic('wrench') : snowSvg)}</span>
                            <div class="ntp-mob-txt">
                                <b>${esc(shortTitle)}</b>
                                ${isEv
                                    ? `<span class="ntp-mob-mod">${esc(n.cat)}</span><span class="ntp-rel">${esc(n.time || 'Just now')}</span>`
                                    : `<span class="ntp-mob-mod">${esc(n.brand)} ${esc(n.model)}</span>
                                       <span class="ntp-mob-cust">${esc(n.custName)}${n.custPhone ? ' &bull; ' + esc(n.custPhone) : ''}</span>
                                       <strong class="ntp-mob-dt">${esc(fdt(n.rawDate))}</strong>
                                       <span class="ntp-rel ${rel.cls}">${esc(rel.text)}</span>`}
                            </div>
                        </div>
                        <div class="ntp-mob-acts">
                            ${waUrl ? `<a class="ntp-mob-wa" href="${waUrl}" target="_blank" rel="noopener">${waSvg}<span>WhatsApp</span></a>` : ''}
                            <button type="button" class="ntp-mob-open" data-act="nav" data-p="${n.go[0]}">${actLabel}${mpArrUpRight}</button>
                        </div>
                    </div>`;
                }).join('') || `<div class="empty" style="padding:36px 16px">All clear — no notifications matching this filter.</div>`}
            </div>

            <div class="ntp-tbl-wrap">
                <table class="ntp-tbl">
                    <thead>
                        <tr>
                            <th>Notification</th>
                            <th>Customer</th>
                            <th>Scheduled date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${mpPaginate(filteredN, 'notifications', 10).items.map(n => {
                            const isEv = !!n.isEvent;
                            const isInstall = !isEv && n.cat === 'Sales';
                            const rd = isRd(n.id);
                            const shortTitle = isEv
                                ? n.t
                                : (isInstall
                                    ? 'Pending installation'
                                    : (n.type && n.type.startsWith('2nd') ? '2nd AC service due' : '1st AC service due'));
                            const rel = isEv ? { cls: '', text: n.time || 'Just now' } : ntpRelLabel(n.diff ?? 0);
                            const cleanPhone = (n.custPhone || '').replace(/\D/g, '');
                            const waUrl = !isEv && cleanPhone
                                ? 'https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent('Hello ' + n.custName + ', message from ' + S.set.store + ' regarding your AC ' + n.type + ' due on ' + n.time)
                                : '';
                            const actLabel = isEv ? 'View' : 'Open sale';
                            return `<tr class="${rd ? 'read' : 'unread'}" data-act="nav" data-p="${n.go[0]}">
                                <td data-label="Notification">
                                    <div class="ntp-main-cell">
                                        <span class="np-v2-ico ${isInstall ? 'amber' : 'indigo'}">${isEv ? ic('bell') : (isInstall ? ic('wrench') : npAcUnitIcon())}</span>
                                        <div class="ntp-cell-txt">
                                            <b class="ntp-pri">${esc(shortTitle)}</b>
                                            <span class="ntp-sub">${isEv ? esc(n.cat) : esc(n.brand + ' ' + n.model)}</span>
                                        </div>
                                    </div>
                                </td>
                                <td data-label="Customer">
                                    <div class="ntp-cell-txt">
                                        <b class="ntp-pri">${esc(n.custName)}</b>
                                        <span class="ntp-sub">${esc(n.custPhone || '—')}</span>
                                    </div>
                                </td>
                                <td data-label="Scheduled date">
                                    <div class="ntp-cell-txt">
                                        <b class="ntp-pri">${isEv ? esc(n.time || 'Just now') : esc(fdt(n.rawDate))}</b>
                                        ${isEv ? '' : `<span class="ntp-rel ${rel.cls}">${esc(rel.text)}</span>`}
                                    </div>
                                </td>
                                <td class="ntp-acts-cell" data-label="Actions">
                                    <div class="ntp-acts">
                                        ${waUrl ? `<a class="ntp-wa-btn" href="${waUrl}" target="_blank" rel="noopener">${waSvg}<span>WhatsApp</span></a>` : ''}
                                        <button type="button" class="ntp-open-btn" data-act="nav" data-p="${n.go[0]}">${actLabel}${mpArrUpRight}</button>
                                    </div>
                                </td>
                            </tr>`;
                        }).join('') || `<tr><td colspan="4" class="empty" style="padding:36px 16px">All clear — no notifications matching this filter.</td></tr>`}
                    </tbody>
                </table>
            </div>
            ${mpPager(mpPaginate(filteredN, 'notifications', 10))}
        </div>
    </div>`;
}

function feed() {
    return S.feed || [];
}

const adHTML = () => {
    const list = feed();
    const pulseSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`;
    const chevSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const order = ['Today', 'Yesterday', 'Earlier'];
    const grouped = { Today: [], Yesterday: [], Earlier: [] };
    list.forEach(f => {
        const g = typeof actGroupOf === 'function' ? actGroupOf(f.time) : 'Earlier';
        (grouped[g] || grouped.Earlier).push(f);
    });

    const bodyHtml = order.filter(g => grouped[g].length).map(g => `
        <div class="ad-grp">
            <div class="ad-grp-t">${g}</div>
            <div class="ad-tl">
                ${grouped[g].map(f => {
                    const ev = typeof actParseEvent === 'function' ? actParseEvent(f) : { title: f.t, sub: '', person: '', iconCls: 'indigo', iconSvg: pulseSvg };
                    const detail = [ev.person, ev.sub].filter(Boolean).join(' · ') || '';
                    const isYesterday = g === 'Yesterday';
                    const timeTxt = isYesterday ? '' : (f.time || '');
                    const icoCls = (ev.title || '').toLowerCase().includes('installation') ? 'teal' : (ev.iconCls || 'indigo');
                    return `<button type="button" class="ad-item" data-act="nav" data-p="${esc(f.p || 'activity')}">
                        <span class="ad-item-ico ${icoCls}">${ev.iconSvg || pulseSvg}</span>
                        <span class="ad-item-body">
                            <span class="ad-item-title">${esc(ev.title || f.t)}</span>
                            ${detail ? `<span class="ad-item-sub">${esc(detail)}</span>` : ''}
                            ${timeTxt ? `<span class="ad-item-time">${esc(timeTxt)}</span>` : ''}
                        </span>
                        <span class="ad-chev" aria-hidden="true">${chevSvg}</span>
                    </button>`;
                }).join('')}
            </div>
        </div>
    `).join('');

    return `<div class="ad-h">
        <div class="ad-h-left">
            <span class="ad-h-ico">${pulseSvg}</span>
            <div>
                <b>Recent activity</b>
                <small>${list.length} ${list.length === 1 ? 'event' : 'events'} recorded</small>
            </div>
        </div>
        <button type="button" class="ad-x" data-act="adx" aria-label="Close activity" title="Close">×</button>
    </div>
    <div class="ad-l">
        ${bodyHtml || '<div class="ad-empty">No recent activity yet.</div>'}
    </div>
    <div class="ad-f">
        <button type="button" class="ad-view-all" data-act="nav" data-p="activity">View all activity <span aria-hidden="true">→</span></button>
    </div>`;
};

function adClose() {
    const ab = $('#ab');
    if (ab) ab.classList.remove('ad-active');
    const a = $('#ad');
    if (a) {
        a.classList.remove('open');
        const b = $('#adb');
        b && b.classList.remove('open');
    }
}

function adToggle() {
    let a = $('#ad');
    if (!a) {
        a = document.createElement('aside');
        a.id = 'ad';
        a.className = 'ad';
        a.setAttribute('aria-label', 'Activity');
        const b = document.createElement('div');
        b.id = 'adb';
        b.className = 'adb';
        b.dataset.act = 'adx';
        document.body.append(b, a);
    }
    if (a.classList.contains('open')) {
        adClose();
        return;
    }
    const n = $('#np');
    if (n) npClose();
    const ab = $('#ab');
    if (ab) ab.classList.add('ad-active');
    a.innerHTML = adHTML();
    void a.offsetWidth;
    a.classList.add('open');
    const b = $('#adb');
    if (b) b.classList.add('open');
}

function actGroupOf(timeStr) {
    const t = String(timeStr || '').toLowerCase();
    if (t.includes('just now') || t.includes('min') || t.includes('hour') || t.includes('today')) return 'Today';
    if (t.includes('yesterday')) return 'Yesterday';
    return 'Earlier';
}

function actParseEvent(f) {
    const raw = String(f.t || '');
    const k = f.k || 'system';
    const bagSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
    const waSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const calSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
    const loginSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`;

    let title = raw;
    let sub = '';
    let person = '';
    let iconCls = 'indigo';
    let iconSvg = bagSvg;
    let cta = '';
    let signInUser = '';

    if (/^user signed in:\s*(.+)$/i.test(raw)) {
        const m = raw.match(/^user signed in:\s*(.+)$/i);
        signInUser = m[1].trim();
        title = signInUser;
        sub = 'Signed in';
        person = '';
        iconCls = 'blue';
        iconSvg = loginSvg;
        cta = '';
    } else if (/^user signed out:\s*(.+)$/i.test(raw)) {
        const m = raw.match(/^user signed out:\s*(.+)$/i);
        title = m[1].trim();
        sub = 'Signed out';
        person = '';
        iconCls = 'blue';
        iconSvg = loginSvg;
        cta = '';
    } else if (/^sale recorded:\s*(.+?)\s+for\s+(.+)$/i.test(raw)) {
        const m = raw.match(/^sale recorded:\s*(.+?)\s+for\s+(.+)$/i);
        title = 'Sale recorded';
        sub = m[1].trim();
        person = m[2].trim();
        iconCls = 'indigo';
        iconSvg = bagSvg;
        cta = 'View sale';
    } else if (/whatsapp welcome sent to\s+(.+)/i.test(raw)) {
        const m = raw.match(/whatsapp welcome sent to\s+(.+)/i);
        title = 'Welcome message sent';
        sub = '';
        person = m[1].trim();
        iconCls = 'green';
        iconSvg = waSvg;
        cta = 'View message';
    } else if (/service reminder scheduled for\s+(.+)/i.test(raw)) {
        const m = raw.match(/service reminder scheduled for\s+(.+)/i);
        title = 'Service reminder scheduled';
        sub = raw.toLowerCase().includes('2nd') ? 'Second AC service' : 'First AC service';
        person = m[1].trim();
        iconCls = 'amber';
        iconSvg = calSvg;
        cta = 'View service';
    } else if (/^(.+?)\s+installed for\s+(.+)$/i.test(raw)) {
        const m = raw.match(/^(.+?)\s+installed for\s+(.+)$/i);
        title = 'Installation completed';
        sub = m[1].trim();
        person = m[2].trim();
        iconCls = 'teal';
        iconSvg = ic('wrench');
        cta = 'View sale';
    } else if (k === 'messages' || k === 'whatsapp') {
        title = 'WhatsApp sent';
        sub = raw;
        iconCls = 'green';
        iconSvg = waSvg;
        cta = 'View message';
    } else if (k === 'calendar') {
        title = 'Service update';
        sub = raw;
        iconCls = 'amber';
        iconSvg = calSvg;
        cta = 'View service';
    } else if (k === 'customers') {
        title = 'Customer added';
        sub = raw.replace(/^new customer added:\s*/i, '');
        person = sub;
        iconCls = 'indigo';
        iconSvg = ic('users');
        cta = 'View profile';
    } else if (k === 'sales' || f.p) {
        cta = 'View sale';
    } else {
        iconCls = 'blue';
        iconSvg = ic('pulse');
        cta = '';
    }

    return {
        group: actGroupOf(f.time),
        title,
        sub,
        person,
        iconCls,
        iconSvg,
        cta,
        signInUser
    };
}

function actPage() {
    const list = feed();
    const curF = V.actFilter || 'All';
    const curDate = V.actDate || 'all';
    const curQ = (V.actQ || '').toLowerCase().trim();

    const salesCount = list.filter(f => f.k === 'sales').length;
    const msgCount = list.filter(f => f.k === 'messages' || f.k === 'whatsapp').length;
    const calCount = list.filter(f => f.k === 'calendar').length;

    const filtered = list.filter(f => {
        if (curF === 'sales' && f.k !== 'sales') return false;
        if (curF === 'messages' && f.k !== 'messages' && f.k !== 'whatsapp') return false;
        if (curF === 'calendar' && f.k !== 'calendar') return false;
        if (curDate !== 'all' && actGroupOf(f.time) !== curDate) return false;
        if (curQ && !((f.t || '') + ' ' + (f.time || '') + ' ' + (f.k || '')).toLowerCase().includes(curQ)) return false;
        return true;
    });

    const groups = ['Today', 'Yesterday', 'Earlier'];
    const grouped = {};
    groups.forEach(g => grouped[g] = []);
    filtered.forEach(f => {
        const parsed = actParseEvent(f);
        const bucket = grouped[parsed.group];
        if (parsed.signInUser) {
            const existing = bucket.find(x => x.parsed.signInUser === parsed.signInUser);
            if (existing) {
                existing.count = (existing.count || 1) + 1;
                existing.parsed.sub = `${existing.count} sign-ins`;
                return;
            }
        }
        bucket.push({ f, parsed, count: 1 });
    });

    const tabs = [
        { id: 'All', label: 'All events', shortLabel: 'All', cnt: list.length },
        { id: 'sales', label: 'Sales', shortLabel: 'Sales', cnt: salesCount },
        { id: 'messages', label: 'WhatsApp', shortLabel: 'WhatsApp', cnt: msgCount },
        { id: 'calendar', label: 'Services', shortLabel: 'Services', cnt: calCount }
    ];

    const avPalette = ['av-indigo', 'av-indigo', 'av-amber', 'av-violet', 'av-teal'];
    let rowIdx = 0;
    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg ntp-page act-page">
        <div class="act-mob-hd">
            <div class="act-mob-top">
                <div class="act-mob-top-l">
                    <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
                    <h1>Activity</h1>
                </div>
                <div class="act-date-wrap act-mob-date">
                    <span class="act-date-ico">${ic('cal')}</span>
                    <select id="act-date-sel-mob" aria-label="Filter by date" onchange="V.actDate=this.value;render(true)">
                        <option value="all"${curDate === 'all' ? ' selected' : ''}>All dates</option>
                        <option value="Today"${curDate === 'Today' ? ' selected' : ''}>Today</option>
                        <option value="Yesterday"${curDate === 'Yesterday' ? ' selected' : ''}>Yesterday</option>
                        <option value="Earlier"${curDate === 'Earlier' ? ' selected' : ''}>Earlier</option>
                    </select>
                </div>
            </div>
            <div class="act-search act-mob-search">
                ${ic('search')}
                <input id="act-search-mob" type="text" placeholder="Search activity" value="${esc(V.actQ || '')}" aria-label="Search activity" oninput="V.actQ=this.value;const pos=this.selectionStart;render(true);const n=document.getElementById('act-search-mob');if(n){n.focus();n.setSelectionRange(pos,pos);}">
            </div>
        </div>

        <div class="ntp-hd">
            <div class="ntp-hd-left">
                <span class="ntp-hd-ico">${ic('pulse')}</span>
                <div>
                    <h1>Activity</h1>
                    <p>Track sales, installations, service reminders and WhatsApp messages.</p>
                </div>
            </div>
            <div class="act-date-wrap">
                <span class="act-date-ico">${ic('cal')}</span>
                <select id="act-date-sel" aria-label="Filter by date">
                    <option value="all"${curDate === 'all' ? ' selected' : ''}>All dates</option>
                    <option value="Today"${curDate === 'Today' ? ' selected' : ''}>Today</option>
                    <option value="Yesterday"${curDate === 'Yesterday' ? ' selected' : ''}>Yesterday</option>
                    <option value="Earlier"${curDate === 'Earlier' ? ' selected' : ''}>Earlier</option>
                </select>
            </div>
        </div>

        <div class="ntp-card">
            <div class="ntp-toolbar act-toolbar">
                <div class="ntp-tabs" role="tablist">
                    ${tabs.map(t => `<button type="button" class="ntp-tab${curF === t.id ? ' on' : ''}" data-act="act-filter" data-v="${t.id}" role="tab" aria-selected="${curF === t.id}">
                        <span>${t.label}</span>
                        <span class="ntp-tab-cnt">${t.cnt}</span>
                    </button>`).join('')}
                </div>
                <div class="act-search">
                    ${ic('search')}
                    <input id="act-search-input" type="text" placeholder="Search activity" value="${esc(V.actQ || '')}" aria-label="Search activity">
                </div>
            </div>

            <div class="act-list">
                ${groups.filter(g => grouped[g].length > 0).map(g => `
                    <div class="act-group-hd">${g}</div>
                    <div class="act-group-box">
                    ${grouped[g].map(({ f, parsed }) => {
                        const avCls = avPalette[rowIdx++ % avPalette.length];
                        const hasLink = Boolean(parsed.cta && f.p);
                        const mobSub = [parsed.person, parsed.sub].filter(Boolean).join(' · ');
                        return `<div class="act-row${hasLink ? '' : ' no-link'}"${hasLink ? ` data-act="nav" data-p="${f.p}"` : ''}>
                            <div class="act-ev-cell">
                                <span class="act-ico ${parsed.iconCls}">${parsed.iconSvg}</span>
                                <div class="ntp-cell-txt">
                                    <b class="ntp-pri">${esc(parsed.title)}</b>
                                    ${parsed.sub ? `<span class="ntp-sub act-sub-desk">${esc(parsed.sub)}</span>` : ''}
                                    ${mobSub ? `<span class="ntp-sub act-sub-mob">${esc(mobSub)}</span>` : ''}
                                </div>
                            </div>
                            <div class="act-person-cell">
                                ${parsed.person ? `<span class="act-av ${avCls}">${esc(ini(parsed.person))}</span><span class="act-person-name">${esc(parsed.person)}</span>` : ''}
                            </div>
                            <div class="act-time-cell">${esc(f.time)}</div>
                            <div class="act-cta-cell">
                                ${hasLink ? `<span class="act-cta">${esc(parsed.cta)}${mpArrUpRight}</span><span class="act-mob-chev" aria-hidden="true">›</span>` : ''}
                            </div>
                        </div>`;
                    }).join('')}
                    </div>
                `).join('') || '<div class="empty" style="padding:36px 16px">No activity records matching this filter.</div>'}
            </div>
        </div>
    </div>`;
}

const PAL = ['#0284c7', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#64748b', '#f97316'];
const rcol = i => PAL[i % PAL.length];

const cmpN = v => {
    const a = Math.abs(v);
    const f = (x, s) => +x.toFixed(1) + s;
    return a >= 1e7 ? f(v / 1e7, 'Cr') : a >= 1e5 ? f(v / 1e5, 'L') : a >= 1e3 ? f(v / 1e3, 'k') : String(+v.toFixed(1));
};


function renderWABubble(tpl, customVars, inPhone) {
    if (!customVars) customVars = {};
    const store = S.set.store || 'Mobile Point AC Care';
    const phone = S.set.phone || '+91 98250 00000';
    const addr = S.set.addr || 'Shop 12-14, Alkapuri Arcade, Vadodara';
    const cName = customVars.customer_name || 'Amit Sharma';
    const brand = customVars.brand || 'Daikin';
    const model = customVars.model || 'FTKF35TV16U';
    const sn = customVars.serial_number || 'DK-71001-B';
    const pDate = customVars.purchase_date || fd(D(-90));
    const iDate = customVars.install_date || fd(D(-88));
    const s1Date = customVars.srv1_date || fd(D(30));
    const s2Date = customVars.srv2_date || fd(D(240));
    const dDate = customVars.due_date || fd(D(14));

    let body = (tpl.body || '')
        .replace(/\{\{customer_name\}\}/g, cName)
        .replace(/\{\{name\}\}/g, cName)
        .replace(/\{\{store_name\}\}/g, store)
        .replace(/\{\{store\}\}/g, store)
        .replace(/\{\{shop_phone\}\}/g, phone)
        .replace(/\{\{phone\}\}/g, phone)
        .replace(/\{\{store_address\}\}/g, addr)
        .replace(/\{\{brand\}\}/g, brand)
        .replace(/\{\{model\}\}/g, model)
        .replace(/\{\{serial_number\}\}/g, sn)
        .replace(/\{\{sn\}\}/g, sn)
        .replace(/\{\{purchase_date\}\}/g, pDate)
        .replace(/\{\{install_date\}\}/g, iDate)
        .replace(/\{\{installDate\}\}/g, iDate)
        .replace(/\{\{srv1_date\}\}/g, s1Date)
        .replace(/\{\{srv2_date\}\}/g, s2Date)
        .replace(/\{\{due_date\}\}/g, dDate)
        .replace(/\{\{date\}\}/g, dDate);

    if (Array.isArray(tpl.variableMap) && tpl.variableMap.length) {
        const sampleByKey = {
            'customer.name': cName,
            'customer.phone': phone,
            'sale.brand': brand,
            'sale.model': model,
            'sale.sn': sn,
            'sale.date': pDate,
            'sale.installDate': iDate,
            'sale.srv1Date': s1Date,
            'sale.srv2Date': s2Date,
            'store.name': store,
            'store.phone': phone,
            'store.address': addr,
            'store.branch': store
        };
        body = body.replace(/\{\{(\d+)\}\}/g, (m, idx) => {
            const key = tpl.variableMap[parseInt(idx, 10) - 1];
            return (key && sampleByKey[key]) ? sampleByKey[key] : m;
        });
    }

    let htmlBody = esc(body)
        .replace(/\*(.*?)\*/g, '<b>$1</b>')
        .replace(/\n/g, '<br>');

    const btns = (tpl.buttons || []).map(b => {
        const iconSvg = b.type === 'PHONE_NUMBER'
            ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
            : b.type === 'URL'
            ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
            : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h10a5 5 0 0 1 5 5v2M3 10l6-6M3 10l6 6"/></svg>';
        return `<div class="wa-btn-pill">${iconSvg}<span>${esc(b.text)}</span></div>`;
    }).join('');

    const bubbleInner = `<div class="wa-bubble">
        ${tpl.header ? `<div class="wa-bubble-h">${esc(tpl.header)}</div>` : ''}
        <div>${htmlBody}</div>
        ${tpl.footer ? `<div style="font-size:11px;color:rgba(0,0,0,.5);margin-top:6px">${esc(tpl.footer)}</div>` : ''}
        <div class="wa-bubble-meta">
            <span>10:42 AM</span>
            <svg width="15" height="10" viewBox="0 0 16 11" fill="none"><path d="M11.05 1L5.5 6.55L4.45 5.5" stroke="#53bdeb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 1L9.45 6.55L8.4 5.5" stroke="#53bdeb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 5.5L4.45 9L9.5 3.95" stroke="#53bdeb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
    </div>
    ${btns}`;

    if (inPhone) {
        return `<div class="wa-phone-mockup">
            <div class="wa-phone-h">
                <div style="display:flex;align-items:center;gap:10px">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    <div style="width:34px;height:34px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px">MP</div>
                    <div>
                        <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:4px">
                            ${esc(store)}
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="#10b981"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                        </div>
                        <div style="font-size:11px;opacity:.85">Official Business Account · Online</div>
                    </div>
                </div>
                <div style="display:flex;gap:12px;opacity:.9">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </div>
            </div>
            <div class="wa-chat-wrap" style="border-radius:0;border:none;max-width:100%;min-height:360px">
                <div style="text-align:center;margin-bottom:8px">
                    <span style="background:rgba(0,0,0,.08);padding:3px 10px;border-radius:6px;font-size:10.5px;font-weight:600;color:var(--mu)">TODAY</span>
                </div>
                ${bubbleInner}
            </div>
        </div>`;
    }

    return `<div class="wa-chat-wrap">${bubbleInner}</div>`;
}

const WA_EVENTS = {
    '': {
        label: 'None (Seasonal / Offer / Broadcast)',
        short: '',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    customer_created: {
        label: 'New customer added',
        short: 'New customer',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    sale_created: {
        label: 'AC purchased',
        short: 'AC purchased',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{brand}}', 'AC brand'],
            ['{{model}}', 'Model'],
            ['{{serial_number}}', 'Serial number'],
            ['{{install_date}}', 'Install date'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    srv1_due: {
        label: '1st service reminder',
        short: '1st service',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{brand}}', 'AC brand'],
            ['{{model}}', 'Model'],
            ['{{serial_number}}', 'Serial number'],
            ['{{due_date}}', 'Due date'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    srv2_due: {
        label: '2nd service reminder',
        short: '2nd service',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{brand}}', 'AC brand'],
            ['{{model}}', 'Model'],
            ['{{serial_number}}', 'Serial number'],
            ['{{due_date}}', 'Due date'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    }
};

function waVarChipsHtml(eventKey) {
    const def = WA_EVENTS[eventKey] || WA_EVENTS[''];
    return def.vars.map(([tag, lbl]) => `<button type="button" class="ct-var-chip" data-act="wa-var-pill" data-tag="${tag}">${mpPlusIco}${lbl}</button>`).join('');
}

function waEventLabel(eventKey) {
    return (WA_EVENTS[eventKey] && WA_EVENTS[eventKey].short) || '';
}

function tplBtnRowHtml(btn, idx) {
    const type = btn.type || 'QUICK_REPLY';
    const text = btn.text || '';
    const val = btn.value || '';
    const isUrl = type === 'URL';
    const isPhone = type === 'PHONE_NUMBER';
    return `<div class="ct-btn-row" data-idx="${idx}">
        <select class="ct-btn-type" aria-label="Button type">
            <option value="QUICK_REPLY"${type === 'QUICK_REPLY' ? ' selected' : ''}>Quick reply</option>
            <option value="PHONE_NUMBER"${type === 'PHONE_NUMBER' ? ' selected' : ''}>Phone call</option>
            <option value="URL"${type === 'URL' ? ' selected' : ''}>Website URL</option>
        </select>
        <input class="ct-btn-text" placeholder="Button label" value="${esc(text)}" maxlength="25">
        <input class="ct-btn-val${(isUrl || isPhone) ? '' : ' ct-hidden'}" placeholder="${isUrl ? 'https://example.com' : '+91 9XXXXXXXXX'}" value="${esc(val)}">
        <button type="button" class="au-del-btn ct-btn-rm" data-act="wa-rm-tpl-btn" title="Remove button" aria-label="Remove button">${ic('trash')}</button>
    </div>`;
}

function collectTplButtons() {
    const rows = [...document.querySelectorAll('#tpl-btn-list .ct-btn-row')];
    const out = [];
    rows.forEach(row => {
        const type = row.querySelector('.ct-btn-type')?.value || 'QUICK_REPLY';
        const text = (row.querySelector('.ct-btn-text')?.value || '').trim();
        const val = (row.querySelector('.ct-btn-val')?.value || '').trim();
        if (!text) return;
        const item = { type, text };
        if (type === 'PHONE_NUMBER') item.phone_number = val || S.set.phone || '';
        if (type === 'URL') item.url = val || 'https://mobilepoint.in';
        out.push(item);
    });
    return out;
}

function newTemplatePage() {
    const dummy = {
        header: 'Special AC Care Alert',
        body: 'Hello {{customer_name}}, gentle reminder from {{store_name}}: Ensure your {{brand}} AC (S/N: {{serial_number}}) is ready for optimal cooling. Call {{shop_phone}} to book your OEM technician visit!',
        footer: 'Mobile Point AC Care • Authorized Sales & Support',
        buttons: [
            { type: 'QUICK_REPLY', text: 'Confirm Service' },
            { type: 'PHONE_NUMBER', text: 'Call Support' }
        ]
    };

    const fileSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`;
    const msgSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
    const layersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>`;
    const replySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17 4 12l5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>`;
    const phoneSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const eyeSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const waIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;

    return `<div class="pg nsf-page">
        <div class="nsf-top">
            <button type="button" class="nb-back" data-act="nav" data-p="automations">${ic('arrowLeft')} Back to templates</button>
            <div class="ct-hd">
                <h1>Create template</h1>
                <div class="ct-hd-acts">
                    <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="automations">Cancel</button>
                    <button type="button" class="mpd-btn mpd-btn-pri" data-act="wa-submit-tpl">${ic('check')} Save template</button>
                </div>
            </div>
        </div>

        <div class="ct-grid">
            <div class="ct-left">
                <section class="nsf-card">
                    <div class="nb-sec-t">${fileSvg}<h2>Template details</h2></div>
                    <label class="nsf-field"><span>Template name</span>
                        <input id="tpl-name" placeholder="e.g. ac_service_reminder" value="ac_service_special_offer">
                    </label>
                    <div class="nsf-row2">
                        <label class="nsf-field"><span>Category</span>
                            <select id="tpl-cat">
                                <option value="UTILITY" selected>Utility (Service &amp; Care)</option>
                                <option value="MARKETING">Marketing (Promotions)</option>
                                <option value="AUTHENTICATION">Authentication (OTP)</option>
                            </select>
                        </label>
                        <label class="nsf-field"><span>Language</span>
                            <select id="tpl-lang">
                                <option value="en_US" selected>English (en_US)</option>
                                <option value="hi_IN">Hindi (hi_IN)</option>
                                <option value="gu_IN">Gujarati (gu_IN)</option>
                            </select>
                        </label>
                    </div>
                    <div class="nsf-row2">
                        <label class="nsf-field"><span>Event</span>
                            <select id="tpl-event">
                                ${Object.entries(WA_EVENTS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}
                            </select>
                        </label>
                        <label class="nsf-field ct-hidden" id="tpl-lead-wrap"><span>Days before due date</span>
                            <input id="tpl-lead" type="number" min="0" max="90" value="14" placeholder="e.g. 14">
                        </label>
                    </div>
                </section>

                <section class="nsf-card">
                    <div class="nb-sec-t">${msgSvg}<h2>Message content</h2></div>
                    <label class="nsf-field"><span>Header <span class="ncf-opt">(optional)</span></span>
                        <input id="tpl-hdr" placeholder="e.g. AC Maintenance Alert" value="Special AC Care Alert">
                    </label>
                    <div class="nsf-field">
                        <div class="ct-body-hd">
                            <span>Body</span>
                        </div>
                        <textarea id="tpl-body" rows="4">Hello {{customer_name}}, gentle reminder from {{store_name}}: Ensure your {{brand}} AC (S/N: {{serial_number}}) is ready for optimal cooling. Call {{shop_phone}} to book your OEM technician visit!</textarea>
                        <div class="ct-var-bar" id="tpl-var-bar">
                            ${waVarChipsHtml('')}
                        </div>
                    </div>
                    <label class="nsf-field"><span>Footer <span class="ncf-opt">(optional)</span></span>
                        <input id="tpl-ftr" placeholder="e.g. Mobile Point AC Care" value="Mobile Point AC Care • Authorized Sales &amp; Support">
                    </label>
                </section>

                <section class="nsf-card">
                    <div class="nsf-card-hd">
                        <div class="nb-sec-t">${layersSvg}<h2>Action buttons</h2></div>
                        <button type="button" class="mpd-btn mpd-btn-out ct-add-btn" data-act="wa-add-tpl-btn">${mpPlusIco} Add button</button>
                    </div>
                    <div class="ct-btn-list" id="tpl-btn-list">
                        ${tplBtnRowHtml({ type: 'QUICK_REPLY', text: 'Confirm Service' }, 0)}
                        ${tplBtnRowHtml({ type: 'PHONE_NUMBER', text: 'Call Support', value: S.set.phone || '' }, 1)}
                    </div>
                    <p class="ct-sample-note">Up to 10 buttons total (max 1 phone call, max 2 website URLs).</p>
                </section>
            </div>

            <div class="ct-right">
                <section class="nsf-card">
                    <div class="nsf-card-hd">
                        <div class="nb-sec-t">${waIcon}<h2>WhatsApp preview</h2></div>
                        <span class="nb-live-pill"><i></i>Live</span>
                    </div>
                    <div class="nb-wa-frame" id="tpl-live-phone-preview">
                        ${renderWABubble(dummy, {}, true)}
                    </div>
                    <div class="nb-preview-as">
                        <span class="nb-preview-as-lbl">${eyeSvg}<span>Preview as</span></span>
                        <select id="tpl-preview-cust" aria-label="Preview customer">
                            ${(S.customers || []).map(cx => `<option value="${cx.id}">${esc(cx.name)}</option>`).join('')}
                        </select>
                    </div>
                    <p class="ct-sample-note">Sample customer details appear in the preview.</p>
                </section>
            </div>
        </div>
    </div>`;
}

function newBroadcastPage(preselectedTplId) {
    const tpls = (S.templates || []).filter(t => t.status === 'APPROVED');
    const selectedTplId = preselectedTplId || (tpls[0] ? tpls[0].id : '');
    const currentTpl = tpls.find(t => t.id === selectedTplId) || tpls[0] || { header: 'AC Service Alert', body: 'Service reminder' };
    const previewCust = S.customers[0] || { name: 'Amit Sharma' };

    const megaSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`;
    const clockSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    const checkCircle = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z"/></svg>`;
    const eyeSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;

    return `<div class="pg nsf-page">
        <div class="nsf-top">
            <button type="button" class="nb-back" data-act="nav" data-p="automations">${ic('arrowLeft')} Back to campaigns</button>
            <div class="nsf-title-row">
                <h1>New broadcast</h1>
            </div>
        </div>

        <div class="nb-grid">
            <section class="nsf-card">
                <div class="nb-sec-t">${megaSvg}<h2>Campaign details</h2></div>

                <label class="nsf-field"><span>Campaign name</span>
                    <input id="camp-name" placeholder="e.g. Summer Free Service Drive 2026" value="AC Service Drive ${fd(D(0))}">
                </label>

                <label class="nsf-field"><span>Message template</span>
                    <select id="camp-tpl">
                        ${tpls.map(t => `<option value="${t.id}" ${t.id === selectedTplId ? 'selected' : ''}>${esc(t.name)} (${esc(t.cat)})</option>`).join('')}
                    </select>
                </label>

                <div class="nb-div"></div>

                <div class="nb-sec-t">${ic('users')}<h2>Audience</h2></div>

                <select id="camp-aud" aria-label="Target audience">
                    <option value="all">All registered customers (${S.customers.length})</option>
                    <option value="srv1_due">1st AC Service Due (Next 30 Days)</option>
                    <option value="srv2_due">2nd AC Service Due (Next 30 Days)</option>
                    <option value="brand_daikin">Daikin AC Owners</option>
                    <option value="brand_voltas">Voltas AC Owners</option>
                    <option value="brand_hitachi">Hitachi AC Owners</option>
                    <option value="alkapuri">Alkapuri Locality Customers</option>
                </select>

                <div class="nb-elig-row" id="camp-matched-info">
                    <span class="nb-elig-left">${checkCircle}<span><b>${S.customers.length}</b> eligible recipients</span></span>
                    <button type="button" class="pd-act-link" data-act="nav" data-p="customers">View recipients</button>
                </div>

                <div class="nb-div"></div>

                <div class="nb-sec-t">${clockSvg}<h2>Delivery settings</h2></div>

                <div class="nsf-row2">
                    <label class="nsf-field"><span>Timing</span>
                        <select id="camp-sched">
                            <option value="now" selected>Send immediately</option>
                            <option value="sched">Schedule tomorrow 10:00 AM</option>
                        </select>
                    </label>
                    <label class="nsf-field"><span>Dispatch rate</span>
                        <select id="camp-throttle">
                            <option value="safe" selected>Standard (30 messages/min)</option>
                            <option value="fast">High speed (100 messages/min)</option>
                        </select>
                    </label>
                </div>

                <div class="nb-acts">
                    <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="automations">Cancel</button>
                    <button type="button" class="mpd-btn mpd-btn-pri" data-act="wa-launch-camp-page">${ic('send')} Launch broadcast</button>
                </div>
            </section>

            <section class="nsf-card">
                <div class="nsf-card-hd">
                    <h2 style="font-size:18px;font-weight:700;margin:0">WhatsApp preview</h2>
                    <span class="nb-live-pill"><i></i>Live</span>
                </div>
                <div class="nb-wa-frame" id="camp-live-preview">
                    ${renderWABubble(currentTpl, { name: previewCust.name }, true)}
                </div>
                <div class="nb-preview-as">
                    <span class="nb-preview-as-lbl">${eyeSvg}<span>Preview as</span></span>
                    <select id="camp-preview-cust" aria-label="Preview customer">
                        ${(S.customers || []).map(cx => `<option value="${cx.id}">${esc(cx.name)}</option>`).join('')}
                    </select>
                </div>
            </section>
        </div>
    </div>`;
}

function renderWhatsAppAccountSetup(isSubPage) {
    const wa = S.whatsapp || {
        connected: true,
        phone: '+91 98250 12345',
        displayName: S.set.store,
        category: 'Air Conditioner Sales & Services',
        locality: 'Alkapuri, Vadodara',
        qualityRating: 'HIGH',
        dailyLimit: '10,000 / day (Tier 2)',
        lastSync: 'Just now'
    };
    const isCustom = V.waMode === 'custom';

    const statusBanner = wa.connected ? `<div class="panel pad" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
            <div style="width:38px;height:38px;border-radius:10px;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;flex:none">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <b>${esc(wa.displayName || S.set.store)}</b>
                    <span class="b ok">${ic('check')} Connected</span>
                    <span class="mu" style="font-size:12.5px">${esc(wa.phone)}</span>
                </div>
            </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
            <button class="btn sm" data-act="wa-acc-ping">${ic('refresh')} Ping Test</button>
            <button class="btn sm" data-act="wa-acc-disc" style="color:var(--er)">Disconnect</button>
        </div>
    </div>` : `<div class="panel pad" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
            <div style="width:38px;height:38px;border-radius:10px;background:var(--sf);color:var(--er);display:flex;align-items:center;justify-content:center;flex:none;border:1px solid var(--bd)">
                ${ic('zap')}
            </div>
            <div>
                <b>WhatsApp Gateway Disconnected</b>
                <div class="mu" style="font-size:12px">Enter store details below to activate WhatsApp messaging.</div>
            </div>
        </div>
    </div>`;

    const mainBody = `<div class="g g2">
        <div class="panel pad">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
                <div style="width:32px;height:32px;border-radius:8px;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;flex:none">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <div>
                    <b>Business Profile &amp; Number</b>
                </div>
            </div>

            <div class="fg">
                <label>Business Name
                    <input id="wa-acc-name" value="${esc(wa.displayName || S.set.store)}" placeholder="e.g. Mobile Point AC Care">
                </label>
                <label>WhatsApp Number
                    <input id="wa-acc-phone" value="${esc(wa.phone)}" placeholder="e.g. +91 98250 12345">
                </label>
                <label>Category
                    <select id="wa-acc-cat" class="shadcn-select">
                        <option value="Air Conditioner Sales &amp; Services" ${(!wa.category || wa.category === 'Air Conditioner Sales & Services') ? 'selected' : ''}>Air Conditioner Sales &amp; Services</option>
                        <option value="Consumer Electronics &amp; Appliances" ${wa.category === 'Consumer Electronics & Appliances' ? 'selected' : ''}>Consumer Electronics &amp; Appliances</option>
                        <option value="HVAC Technical Contracting" ${wa.category === 'HVAC Technical Contracting' ? 'selected' : ''}>HVAC Technical Contracting</option>
                        <option value="Multi-brand AC Showroom &amp; Spares" ${wa.category === 'Multi-brand AC Showroom & Spares' ? 'selected' : ''}>Multi-brand AC Showroom &amp; Spares</option>
                    </select>
                </label>
                <label>Locality / City
                    <input id="wa-acc-loc" value="${esc(wa.locality || 'Alkapuri, Vadodara')}" placeholder="e.g. Alkapuri, Vadodara">
                </label>

                <div>
                    <span class="mu" style="font-size:12px;font-weight:600;display:block;margin-bottom:8px">Connection Mode</span>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:8px">
                        <div class="wa-opt-card ${!isCustom ? 'selected' : ''}" data-act="wa-acc-toggle-mode" data-mode="direct">
                            <span class="wa-opt-radio"></span>
                            <div>
                                <b style="font-size:13px;display:block">Cloud Gateway</b>
                                <span class="mu" style="font-size:11px">Direct instant connection</span>
                            </div>
                        </div>
                        <div class="wa-opt-card ${isCustom ? 'selected' : ''}" data-act="wa-acc-toggle-mode" data-mode="custom">
                            <span class="wa-opt-radio"></span>
                            <div>
                                <b style="font-size:13px;display:block">Custom Meta API</b>
                                <span class="mu" style="font-size:11px">Own WABA &amp; API credentials</span>
                            </div>
                        </div>
                    </div>
                </div>

                ${isCustom ? `<div class="panel pad" style="background:var(--bg);margin-top:6px">
                    <label>WABA ID
                        <input id="wa-acc-waba" value="${esc(wa.wabaId || 'WABA-919825012345')}" placeholder="WABA-XXXXXXXXXXXX">
                    </label>
                    <label style="margin-top:8px">Phone Number ID
                        <input id="wa-acc-phoneid" value="${esc(wa.phoneId || '104829104928192')}" placeholder="Phone Number ID">
                    </label>
                    <label style="margin-top:8px">Access Token
                        <input id="wa-acc-token" type="password" value="${esc(wa.apiKey || 'wa_cloud_sec_9942a7b8e10d48f6820c7e2b144fae93')}" placeholder="Bearer Token">
                    </label>
                </div>` : ''}
            </div>

            <div class="acts" style="margin-top:18px">
                <button class="btn pri" data-act="wa-acc-save">${ic('check')} Save &amp; Connect</button>
                <button class="btn" data-act="wa-acc-ping">${ic('refresh')} Ping Test</button>
            </div>
        </div>

        <div class="panel pad" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px">
            <div>
                <b>Gateway Telemetry</b>
                <div class="panel pad" style="background:var(--sf);margin:12px 0 16px">
                    <div class="wa-status-row">
                        <span class="mu">Status</span>
                        <b style="color:#10b981;display:inline-flex;align-items:center;gap:6px">
                            <span class="wa-pulse"></span> Active
                        </b>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">Quality</span>
                        <b style="color:#10b981">${esc(wa.qualityRating || 'HIGH')}</b>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">Daily Limit</span>
                        <b>${esc(wa.dailyLimit || '10,000 / day')}</b>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">WABA ID</span>
                        <span class="tag-pill" style="font-family:monospace;font-size:11px">${esc(wa.wabaId || 'WABA-919825012345')}</span>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">Last Sync</span>
                        <b>${esc(wa.lastSync || 'Just now')}</b>
                    </div>
                </div>

                <b>Test Message</b>
                <div class="mu" style="font-size:12px;margin-bottom:8px">Send test ping to verify handset delivery</div>
                <div class="fg" style="margin-bottom:12px">
                    <label>Recipient Phone
                        <div style="display:flex;gap:8px">
                            <input id="wa-test-acc-phone" value="${esc(wa.phone || '+91 98250 12345')}" placeholder="+91 9XXXXXXXXX">
                            <button class="btn pri sm" data-act="wa-acc-send-test" style="flex:none">${ic('send')} Test</button>
                        </div>
                    </label>
                </div>
            </div>

            <div style="border-top:1px solid var(--bd);padding-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
                <span class="mu" style="font-size:11.5px">Cloud SLA: 99.9% Uptime</span>
                <button class="btn sm" data-act="wa-acc-disc" style="color:var(--er)">Disconnect</button>
            </div>
        </div>
    </div>`;

    if (isSubPage) {
        return `<div class="pg">
            <div class="ph">
                <div>
                    <button class="btn sm" data-act="nav" data-p="automations" style="margin-bottom:8px">${ic('arrowLeft')} Back</button>
                    <h1>WhatsApp Setup</h1>
                </div>
            </div>
            ${statusBanner}
            ${mainBody}
        </div>`;
    }

    return `<div>
        ${statusBanner}
        ${mainBody}
    </div>`;
}

function waAccountPage() {
    return renderWhatsAppAccountSetup(true);
}

function updateTplPageLivePreview() {
    const prevWrap = $('#tpl-live-phone-preview');
    if (!prevWrap) return;
    const hdr = ($('#tpl-hdr') ? $('#tpl-hdr').value : '').trim();
    const body = ($('#tpl-body') ? $('#tpl-body').value : '').trim();
    const ftr = ($('#tpl-ftr') ? $('#tpl-ftr').value : '').trim();
    const btns = collectTplButtons();

    const dummy = {
        header: hdr,
        body: body || 'Hello {{customer_name}}, this is a preview template.',
        footer: ftr,
        buttons: btns
    };
    prevWrap.innerHTML = renderWABubble(dummy, {}, true);
}

function updateCampPageAudience() {
    const sel = $('#camp-aud');
    const info = $('#camp-matched-info');
    if (!sel || !info) return;
    const v = sel.value;

    let matched = [];
    if (v === 'all') {
        matched = S.customers.map(c => c.name);
    } else if (v === 'srv1_due') {
        const sales = S.sales.filter(s => s.srv1Status !== 'Completed');
        matched = sales.map(s => s.custName);
    } else if (v === 'srv2_due') {
        const sales = S.sales.filter(s => s.srv2Status !== 'Completed');
        matched = sales.map(s => s.custName);
    } else if (v === 'brand_daikin') {
        matched = S.sales.filter(s => s.brand === 'Daikin').map(s => s.custName);
    } else if (v === 'brand_voltas') {
        matched = S.sales.filter(s => s.brand === 'Voltas').map(s => s.custName);
    } else if (v === 'brand_hitachi') {
        matched = S.sales.filter(s => s.brand === 'Hitachi').map(s => s.custName);
    } else if (v === 'alkapuri') {
        matched = S.customers.filter(c => (c.locality || '').toLowerCase().includes('alkapuri') || (c.address || '').toLowerCase().includes('alkapuri')).map(c => c.name);
    }

    const count = [...new Set(matched.filter(Boolean))].length;
    info.innerHTML = `<div><b>${count}</b> recipients selected</div>
    <span class="b ${count > 0 ? 'ok' : 'wa'}">${count > 0 ? 'Eligible' : 'None matched'}</span>`;
}

function updateCampPagePreview() {
    const sel = $('#camp-tpl');
    const prevWrap = $('#camp-live-preview');
    if (!sel || !prevWrap) return;
    const tpl = (S.templates || []).find(t => t.id === sel.value);
    const pcSel = $('#camp-preview-cust');
    const pc = pcSel ? cust(pcSel.value) : (S.customers || [])[0];
    if (tpl) {
        prevWrap.innerHTML = renderWABubble(tpl, pc ? { name: pc.name } : {}, true);
    }
}

function automationsPage() {
    if (!V.waTab) V.waTab = 'campaigns';
    if (!V.tplFilter) V.tplFilter = 'All';

    const totalCamps = (S.campaigns || []).length;
    const totalMsgsSent = (S.campaigns || []).reduce((acc, c) => acc + (c.sentCount || 0), 0);
    const totalDelivered = (S.campaigns || []).reduce((acc, c) => acc + (c.deliveredCount || 0), 0);
    const totalRead = (S.campaigns || []).reduce((acc, c) => acc + (c.readCount || 0), 0);
    const delPct = totalMsgsSent ? Math.round((totalDelivered / totalMsgsSent) * 100) : 0;
    const readPct = totalDelivered ? Math.round((totalRead / totalDelivered) * 100) : 0;

    const wa = S.whatsapp || { connected: true, phone: '+91 98250 12345', wabaId: 'WABA-919825012345', qualityRating: 'HIGH', dailyLimit: '10,000 / day (Tier 2)', lastSync: 'Just now' };

    const tabsBar = `<div class="au-tabs" role="tablist">
        <button type="button" class="au-tab${V.waTab === 'campaigns' ? ' on' : ''}" data-act="wa-tab" data-tab="campaigns" role="tab">${ic('send')} <span>Campaigns</span> <span class="au-tab-cnt">${totalCamps}</span></button>
        <button type="button" class="au-tab${V.waTab === 'templates' ? ' on' : ''}" data-act="wa-tab" data-tab="templates" role="tab">${ic('file')} <span>Templates</span> <span class="au-tab-cnt">${(S.templates || []).length}</span></button>
        <button type="button" class="au-tab${V.waTab === 'workflows' ? ' on' : ''}" data-act="wa-tab" data-tab="workflows" role="tab">${ic('zap')} <span>Triggers</span> <span class="au-tab-cnt">${(S.automations || []).length}</span></button>
    </div>`;

    let content = '';

    if (V.waTab === 'campaigns') {
        const kpis = `<div class="au-kpis">
            <div class="au-kpi">
                <span class="au-kpi-lbl">Total Broadcasts</span>
                <b class="au-kpi-val">${totalCamps}</b>
                <span class="au-kpi-pill">All time</span>
            </div>
            <div class="au-kpi">
                <span class="au-kpi-lbl">Messages Sent</span>
                <b class="au-kpi-val">${totalMsgsSent.toLocaleString('en-IN')}</b>
                <span class="au-kpi-pill ok">${totalDelivered} delivered</span>
            </div>
            <div class="au-kpi">
                <span class="au-kpi-lbl">Delivery Rate</span>
                <b class="au-kpi-val">${delPct}%</b>
                <span class="au-kpi-pill ok">Standard SLA</span>
            </div>
            <div class="au-kpi">
                <span class="au-kpi-lbl">Read Rate</span>
                <b class="au-kpi-val">${readPct}%</b>
                <span class="au-kpi-pill info">Read verified</span>
            </div>
        </div>`;

        const campsList = (S.campaigns || []).map(c => {
            const tpl = (S.templates || []).find(t => t.id === c.tplId || t.name === c.tplName) || { name: c.tplName || 'Template' };
            const pct = c.sentCount ? Math.round((c.deliveredCount / c.sentCount) * 100) : 0;
            const rPct = c.deliveredCount ? Math.round((c.readCount / c.deliveredCount) * 100) : 0;
            return `<tr>
                <td data-label="Campaign">
                    <b style="display:block;font-size:14.5px;color:var(--tx)">${esc(c.name)}</b>
                    <small class="mu" style="display:block;white-space:normal">${esc(c.createdAt)}</small>
                </td>
                <td data-label="Template"><span class="au-code-pill">${esc(tpl.name)}</span></td>
                <td data-label="Segment"><span class="au-seg-pill">${esc(c.audience || 'Target Segment')}</span></td>
                <td data-label="Dispatched"><b>${c.sentCount || 0}</b></td>
                <td data-label="Delivered"><span class="au-deliv">${c.deliveredCount || 0}<small>(${pct}%)</small></span></td>
                <td data-label="Read"><span class="au-read">${c.readCount || 0}<small>(${rPct}%)</small></span></td>
                <td data-label="Status"><span class="au-status-pill">${esc(c.status || 'Completed')}</span></td>
                <td data-label="Actions">
                    <div class="au-acts">
                        <button type="button" class="au-prev-btn" data-act="wa-preview-tpl" data-id="${tpl.id || ''}" title="Preview">${ic('send')} Preview</button>
                        <button type="button" class="au-del-btn" data-act="wa-del-camp" data-id="${c.id}" title="Delete" aria-label="Delete campaign">${ic('trash')}</button>
                    </div>
                </td>
            </tr>`;
        }).join('');

        content = `${kpis}
        <div class="au-card">
            <div class="au-card-hd">
                <h2>Broadcast History</h2>
                <button type="button" class="mpd-btn mpd-btn-pri" style="height:36px;padding:0 14px;font-size:13.5px" data-act="nav" data-p="automations/broadcasts/new">${ic('send')} New Broadcast</button>
            </div>
            <div class="au-tbl-wrap">
                <table class="au-tbl">
                    <thead>
                        <tr>
                            <th>Campaign</th>
                            <th>Template</th>
                            <th>Segment</th>
                            <th>Dispatched</th>
                            <th>Delivered</th>
                            <th>Read</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>${campsList || '<tr><td colspan="8" style="text-align:center;padding:28px" class="mu">No campaigns launched yet.</td></tr>'}</tbody>
                </table>
            </div>
        </div>`;
    } else if (V.waTab === 'templates') {
        const filterCat = V.tplCat || 'all';
        const filterSt = V.tplStatus || 'all';
        const term = (V.tplQ || '').toLowerCase().trim();

        const filteredTpls = (S.templates || []).filter(t => {
            if (filterCat !== 'all' && t.cat !== filterCat) return false;
            if (filterSt !== 'all' && t.status !== filterSt) return false;
            if (term && !((t.name || '') + ' ' + (t.body || '') + ' ' + (t.header || '')).toLowerCase().includes(term)) return false;
            return true;
        });

        const selectedTpl = filteredTpls.find(t => t.id === V.tplSelId) || filteredTpls[0] || (S.templates || [])[0];
        if (selectedTpl) V.tplSelId = selectedTpl.id;

        const niceTitle = niceTplTitle;

        const chevR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
        const chkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z"/></svg>`;
        const clkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
        const filterSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`;

        content = `<div class="tplv-grid">
            <section class="au-card tplv-list-card">
                <div class="au-card-hd tplv-list-hd">
                    <h2>Message templates</h2>
                    <div class="tplv-hd-acts">
                        <button type="button" class="mpd-btn mpd-btn-out tplv-sync-btn" data-act="wa-sync-tpls">${ic('pulse')} Sync Meta</button>
                        ${canAccess('automations', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri tplv-new-btn" data-act="nav" data-p="automations/templates/new">${ic('plus')} New template</button>` : ''}
                    </div>
                </div>
                <div class="tplv-toolbar${V.tplFilterOpen ? ' filters-open' : ''}">
                    <div class="acp-search tplv-search">
                        ${ic('search')}
                        <input id="tplv-search-input" type="text" placeholder="Search templates" value="${esc(V.tplQ || '')}" aria-label="Search templates">
                    </div>
                    <button type="button" class="tplv-filter-btn${(filterCat !== 'all' || filterSt !== 'all') ? ' active' : ''}" data-act="tplv-filter-toggle" aria-label="Filters">${filterSvg}</button>
                    <div class="tplv-filters">
                        <select id="tplv-cat-sel" class="sc-sel" aria-label="Filter category">
                            <option value="all"${filterCat === 'all' ? ' selected' : ''}>All categories</option>
                            <option value="UTILITY"${filterCat === 'UTILITY' ? ' selected' : ''}>Utility</option>
                            <option value="MARKETING"${filterCat === 'MARKETING' ? ' selected' : ''}>Marketing</option>
                        </select>
                        <select id="tplv-st-sel" class="sc-sel" aria-label="Filter status">
                            <option value="all"${filterSt === 'all' ? ' selected' : ''}>All statuses</option>
                            <option value="APPROVED"${filterSt === 'APPROVED' ? ' selected' : ''}>Approved</option>
                            <option value="PENDING"${filterSt === 'PENDING' ? ' selected' : ''}>Pending</option>
                        </select>
                    </div>
                </div>
                <table class="tplv-tbl">
                    <thead>
                        <tr>
                            <th>Template</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th class="tplv-col-chev"></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredTpls.map(t => {
                            const isSel = selectedTpl && selectedTpl.id === t.id;
                            const isApp = t.status === 'APPROVED';
                            const catLbl = t.cat === 'MARKETING' ? 'Marketing' : t.cat === 'AUTHENTICATION' ? 'Auth' : 'Utility';
                            return `<tr class="${isSel ? 'active' : ''}" data-act="tplv-sel" data-id="${esc(t.id)}">
                                <td class="tplv-td-main">
                                    <div class="tplv-name">
                                        <b>${esc(niceTitle(t.name))}</b>
                                        <small>${esc(t.name)}</small>
                                        ${t.eventKey ? `<div class="tplv-badges"><span class="tplv-evt-pill">${esc(waEventLabel(t.eventKey))}</span>${t.isActive ? `<span class="tplv-act-pill">Active</span>` : ''}</div>` : ''}
                                    </div>
                                </td>
                                <td class="tplv-td-cat">${esc(catLbl)}</td>
                                <td class="tplv-td-st">
                                    <span class="tplv-st ${isApp ? 'ok' : 'wa'}">${isApp ? chkSvg : clkSvg}${isApp ? 'Approved' : 'Pending'}</span>
                                </td>
                                <td class="tplv-td-chev">${chevR}</td>
                            </tr>`;
                        }).join('') || `<tr><td colspan="4" class="empty tplv-empty">No templates found.</td></tr>`}
                    </tbody>
                </table>
            </section>

            <section class="au-card tplv-prev-card">
                <div class="au-card-hd">
                    <h2>WhatsApp preview</h2>
                    <span class="mu" style="font-size:13px;font-weight:500">${selectedTpl && selectedTpl.lang === 'hi_IN' ? 'Hindi (IN)' : selectedTpl && selectedTpl.lang === 'gu_IN' ? 'Gujarati (IN)' : 'English (US)'}</span>
                </div>
                <div class="tplv-wall">
                    ${selectedTpl ? renderWABubble(selectedTpl) : '<div class="empty">Select a template to preview</div>'}
                </div>
                ${selectedTpl ? `<div class="tplv-evt-bar">
                    <select id="tplv-evt-sel" class="sc-sel tplv-evt-sel" data-id="${esc(selectedTpl.id)}" aria-label="Assign event">
                        ${Object.entries(WA_EVENTS).map(([k, v]) => {
                            const takenBy = k ? (S.templates || []).find(o => o.id !== selectedTpl.id && o.eventKey === k && o.isActive) : null;
                            const lbl = k ? (v.short + (takenBy ? ' (Active)' : '')) : 'No event (Seasonal / Offer)';
                            return `<option value="${k}"${(selectedTpl.eventKey || '') === k ? ' selected' : ''}${takenBy ? ' disabled' : ''}>${esc(lbl)}</option>`;
                        }).join('')}
                    </select>
                    <button type="button" class="mpd-btn ${selectedTpl.isActive ? 'mpd-btn-out' : 'mpd-btn-pri'} tplv-act-btn" data-act="wa-activate-tpl" data-id="${esc(selectedTpl.id)}" ${(selectedTpl.status !== 'APPROVED' || selectedTpl.isActive) ? 'disabled' : ''}>${selectedTpl.isActive ? 'Active for event' : 'Activate for event'}</button>
                </div>
                <div class="tplv-prev-ft">
                    <button type="button" class="au-del-btn" data-act="wa-del-tpl" data-id="${esc(selectedTpl.id)}" title="Delete template" aria-label="Delete template">${ic('trash')}</button>
                    <div class="tplv-prev-ft-r">
                        <button type="button" class="mpd-btn mpd-btn-out" style="height:36px;padding:0 14px;font-size:13.5px" data-act="wa-test-tpl" data-id="${esc(selectedTpl.id)}">${ic('send')} Send test</button>
                        <button type="button" class="mpd-btn mpd-btn-pri" style="height:36px;padding:0 15px;font-size:13.5px" data-act="nav" data-p="automations/broadcasts/new/${esc(selectedTpl.id)}">${ic('send')} Broadcast</button>
                    </div>
                </div>` : ''}
            </section>
        </div>`;
    } else if (V.waTab === 'workflows') {
        const allAutos = S.automations || [];
        const activeCnt = allAutos.filter(a => a.on).length;
        const term = (V.trvQ || '').toLowerCase().trim();
        if (V.trvOpenId === undefined) {
            V.trvOpenId = allAutos[2] ? allAutos[2].id : (allAutos[0] ? allAutos[0].id : '');
        }
        const expandedId = V.trvOpenId;

        const filteredAutos = allAutos.filter(a => {
            if (!term) return true;
            return ((a.name || '') + ' ' + (a.trig || '') + ' ' + (a.body || '')).toLowerCase().includes(term);
        });

        const chevR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
        const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
        const waMini = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
        const highlightVars = txt => esc(txt).replace(/(\{\{[^}]+\}\})/g, '<span class="trv-var-tok">$1</span>');

        content = `<section class="au-card">
            <div class="au-card-hd">
                <div class="trv-hd-left">
                    <h2>Message triggers</h2>
                    <span class="trv-active-pill"><i></i>${activeCnt} active</span>
                </div>
                <div class="acp-search" style="height:38px;width:260px">
                    ${ic('search')}
                    <input id="trv-search-input" type="text" placeholder="Search triggers" value="${esc(V.trvQ || '')}" aria-label="Search triggers">
                </div>
            </div>
            <table class="trv-tbl">
                <thead>
                    <tr>
                        <th style="width:36px"></th>
                        <th>Trigger &amp; template</th>
                        <th>Event</th>
                        <th>Send time</th>
                        <th>Enabled</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredAutos.map(a => {
                        const kw = a.id === 'W1' ? 'welcome' : a.id === 'W2' ? 'purchase' : a.id === 'W3' ? 'reminder_1' : a.id === 'W4' ? 'reminder_2' : 'offer';
                        const matchedTpl = (S.templates || []).find(t => (a.tplId && t.id === a.tplId) || (a.tplName && t.name === a.tplName) || t.name.toLowerCase().includes(kw)) || null;
                        const tplLabel = matchedTpl ? matchedTpl.name : 'No verified template attached';
                        const isOpen = expandedId === a.id;
                        return `<tr class="trv-row${isOpen ? ' open' : ''}" data-act="trv-toggle" data-id="${esc(a.id)}">
                            <td style="width:36px;padding-right:0"><span class="trv-chev">${chevR}</span></td>
                            <td>
                                <div class="trv-name">
                                    <b>${esc(a.name)}</b>
                                    <small>${esc(tplLabel)}</small>
                                </div>
                            </td>
                            <td>${esc(a.trig)}</td>
                            <td>${a.lead ? a.lead + ' days before' : 'Immediately'}</td>
                            <td>
                                <button type="button" class="trv-sw" role="switch" aria-checked="${a.on}" aria-label="Toggle ${esc(a.name)}" data-act="auto-toggle" data-id="${esc(a.id)}"></button>
                            </td>
                            <td>
                                <div class="trv-acts">
                                    <button type="button" class="trv-act-btn" data-act="auto-test" data-id="${esc(a.id)}">${ic('send')} Test</button>
                                    <button type="button" class="trv-act-btn" data-act="auto-edit" data-id="${esc(a.id)}">${editSvg} Edit</button>
                                    ${canAccess('automations', 'delete') ? `<button type="button" class="au-del-btn" data-act="auto-del" data-id="${esc(a.id)}" title="Delete trigger" aria-label="Delete trigger">${ic('trash')}</button>` : ''}
                                </div>
                            </td>
                        </tr>
                        ${isOpen ? `<tr class="trv-prev-row">
                            <td colspan="6">
                                <div class="trv-prev-box">
                                    <div class="trv-prev-hd">${waMini}<span>Message preview</span></div>
                                    <p class="trv-prev-body">${highlightVars(a.body || '')}</p>
                                </div>
                            </td>
                        </tr>` : ''}`;
                    }).join('') || `<tr><td colspan="6" class="empty" style="padding:28px">No triggers matching this search.</td></tr>`}
                </tbody>
            </table>
        </section>`;
    } else if (V.waTab === 'gateway') {
        content = renderWhatsAppAccountSetup(false);
    }

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg au-page">
        <div class="au-mob-bar">
            <div class="au-mob-bar-l">
                <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
                <h1>Automations</h1>
            </div>
            ${V.waTab === 'templates' && canAccess('automations', 'edit')
                ? `<button type="button" class="mpd-btn mpd-btn-pri au-mob-new" data-act="nav" data-p="automations/templates/new">${mpPlusIco} New template</button>`
                : `<button type="button" class="mpd-btn mpd-btn-out au-mob-sync" data-act="wa-sync" title="Sync">${ic('refresh')} Sync</button>`}
        </div>
        <div class="au-mob-live">
            <span class="au-live-pill"><i></i><b>WhatsApp Cloud</b> <span>${esc(wa.phone)}</span></span>
            ${V.waTab === 'templates' ? `<button type="button" class="au-mob-refresh" data-act="wa-sync-tpls" title="Sync Meta" aria-label="Sync Meta">${ic('refresh')}</button>` : ''}
        </div>

        <div class="au-hd">
            <div class="au-hd-left">
                <h1>Automations</h1>
                <span class="au-live-pill"><i></i><b>WhatsApp Cloud</b> <span>${esc(wa.phone)}</span></span>
            </div>
            <div class="au-hd-acts">
                <button type="button" class="mpd-btn mpd-btn-out" style="height:38px;padding:0 14px;font-size:13.5px" data-act="wa-sync" title="Sync">${ic('refresh')} Sync</button>
                <button type="button" class="mpd-btn mpd-btn-out" style="height:38px;padding:0 14px;font-size:13.5px" data-act="nav" data-p="automations/templates/new">${ic('plus')} Template</button>
                <button type="button" class="mpd-btn mpd-btn-pri" style="height:38px;padding:0 15px;font-size:13.5px" data-act="nav" data-p="automations/broadcasts/new">${ic('send')} New Campaign</button>
            </div>
        </div>
        ${tabsBar}
        ${content}
    </div>`;
}

function niceTplTitle(n) {
    return String(n || '')
        .replace(/^ac_/, '')
        .replace(/_/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
}

function templateDetailPage(tplId) {
    const t = (S.templates || []).find(x => x.id === tplId);
    if (!t) {
        return `<div class="pg tpld-page">
            <div class="tpld-hd">
                <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="automations" aria-label="Back">${ic('arrowLeft')}</button>
                <h1>Template</h1>
            </div>
            <div class="au-card"><div class="empty tpld-empty">Template not found.</div></div>
        </div>`;
    }

    const isApp = t.status === 'APPROVED';
    const langLbl = t.lang === 'hi_IN' ? 'Hindi (IN)' : t.lang === 'gu_IN' ? 'Gujarati (IN)' : 'English (US)';
    const chkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z"/></svg>`;
    const clkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const moreSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;
    const bcastSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`;
    const canToggle = isApp && !!t.eventKey;

    return `<div class="pg tpld-page">
        <div class="tpld-hd">
            <div class="tpld-hd-l">
                <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="automations" aria-label="Back">${backSvg}</button>
                <h1>${esc(niceTplTitle(t.name))}</h1>
            </div>
            <div class="tpld-more-wrap">
                <button type="button" class="sd-mob-icon-btn" data-act="tpld-more" aria-label="More options">${moreSvg}</button>
                <div class="tpld-menu ct-hidden" id="tpld-menu">
                    ${canAccess('automations', 'delete') ? `<button type="button" class="tpld-menu-item danger" data-act="wa-del-tpl" data-id="${esc(t.id)}">${ic('trash')} Delete template</button>` : ''}
                </div>
            </div>
        </div>

        <div class="tpld-meta">
            <span class="tplv-st ${isApp ? 'ok' : 'wa'}">${isApp ? chkSvg : clkSvg}${isApp ? 'Approved' : 'Pending'}</span>
            <span class="tpld-sep">|</span>
            <span class="tpld-slug">${esc(t.name)}</span>
        </div>

        <section class="au-card tpld-card">
            <div class="tpld-card-hd">
                <h2>WhatsApp preview</h2>
                <span class="tpld-lang">${esc(langLbl)}</span>
            </div>
            <div class="tplv-wall tpld-wall">
                ${renderWABubble(t)}
            </div>
        </section>

        <section class="au-card tpld-card tpld-evt-card">
            <div class="tpld-card-hd">
                <h2>Event trigger</h2>
                <button type="button" class="trv-sw tpld-sw" role="switch" aria-checked="${t.isActive ? 'true' : 'false'}" aria-label="Toggle event trigger" data-act="tpld-evt-toggle" data-id="${esc(t.id)}"${canToggle ? '' : ' disabled'}></button>
            </div>
            <div class="tpld-evt-body">
                <select id="tpld-evt-sel" class="sc-sel tpld-evt-sel" data-id="${esc(t.id)}" aria-label="Select an event">
                    <option value=""${!t.eventKey ? ' selected' : ''}>Select an event</option>
                    ${Object.entries(WA_EVENTS).filter(([k]) => !!k).map(([k, v]) => {
                        const takenBy = (S.templates || []).find(o => o.id !== t.id && o.eventKey === k && o.isActive);
                        const lbl = v.short + (takenBy ? ' (Active)' : '');
                        return `<option value="${k}"${t.eventKey === k ? ' selected' : ''}${takenBy ? ' disabled' : ''}>${esc(lbl)}</option>`;
                    }).join('')}
                </select>
            </div>
        </section>

        <div class="tpld-foot">
            <button type="button" class="mpd-btn mpd-btn-out tpld-foot-btn" data-act="wa-test-tpl" data-id="${esc(t.id)}">${ic('send')} Send test</button>
            <button type="button" class="mpd-btn mpd-btn-pri tpld-foot-btn" data-act="nav" data-p="automations/broadcasts/new/${esc(t.id)}">${bcastSvg} Broadcast</button>
        </div>
    </div>`;
}

function waPreviewM(tplId) {
    const tpl = (S.templates || []).find(t => t.id === tplId || t.name === tplId) || (S.templates || [])[0];
    if (!tpl) return;
    modal(`<h1>WhatsApp Chat Preview: ${esc(tpl.name)}</h1>
    <div style="margin:16px 0;display:flex;justify-content:center">
        ${renderWABubble(tpl)}
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Close</button>
        <button class="btn" data-act="wa-test-tpl" data-id="${tpl.id}">${ic('phone')} Test Send to Phone</button>
        <button class="btn pri" data-act="nav" data-p="automations/broadcasts/new/${tpl.id}">${ic('send')} Use in Broadcast</button>
    </div>`);
}

function waTestM(tplId) {
    const tpl = (S.templates || []).find(t => t.id === tplId) || (S.templates || [])[0];
    if (!tpl) return;
    const defaultPhone = (S.whatsapp && S.whatsapp.phone) || '';
    modal(`<h1>Send WhatsApp Test Message</h1>
    <p class="mu">Enter the WhatsApp number to send this template to via Meta Cloud API.</p>
    <div class="fg">
        <label>Recipient WhatsApp Mobile Number
            <input id="wa-test-num" value="${esc(defaultPhone)}" placeholder="+91 9XXXXXXXXX">
        </label>
    </div>
    <div>${renderWABubble(tpl)}</div>
    <div class="acts">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn pri" data-act="wa-send-test-msg" data-id="${tpl.id}">${ic('send')} Send Test Message</button>
    </div>`);
}

function autoTestM(autoId) {
    const auto = (S.automations || []).find(x => x.id === autoId);
    if (!auto) return;
    const defaultPhone = (S.whatsapp && S.whatsapp.phone) || '';
    modal(`<h1>Send Trigger Test Message</h1>
    <p class="mu">Enter the WhatsApp number to send a test for <b>${esc(auto.name)}</b>.</p>
    <div class="fg">
        <label>Recipient WhatsApp Mobile Number
            <input id="auto-test-num" value="${esc(defaultPhone)}" placeholder="+91 9XXXXXXXXX">
        </label>
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn pri" data-act="auto-send-test-msg" data-id="${esc(auto.id)}">${ic('send')} Send Test Message</button>
    </div>`);
}

function autoEditM(id) {
    const a = S.automations.find(x => x.id === id);
    if (!a) return;
    modal(`<h1>WhatsApp Automation: ${esc(a.name)}</h1>
    <div class="fg" style="margin-top:12px">
        <label>Trigger Condition
            <input value="${esc(a.trig)}" readonly style="background:var(--bg)">
        </label>
        <label>Channel
            <input value="WhatsApp Cloud API (Official Integration)" readonly style="background:var(--bg)">
        </label>
        <label>Message Template Body (Supports {{name}}, {{brand}}, {{model}}, {{date}}, {{store}}, {{phone}})
            <textarea id="auto-body" rows="4">${esc(a.body)}</textarea>
        </label>
        <div class="panel pad" style="background:#dcfce7;border:1px solid #86efac;color:#166534">
            <b>WhatsApp Message Bubble Preview:</b>
            <div style="margin-top:6px;font-size:13px;line-height:1.4" id="auto-preview-bubble">${esc(a.body.replace(/\{\{name\}\}/g, 'Amit Sharma').replace(/\{\{store\}\}/g, S.set.store).replace(/\{\{phone\}\}/g, S.set.phone).replace(/\{\{brand\}\}/g, 'Daikin').replace(/\{\{model\}\}/g, 'FTKF35TV16U').replace(/\{\{sn\}\}/g, 'DK-71001').replace(/\{\{date\}\}/g, fd(D(14))).replace(/\{\{installDate\}\}/g, fd(D(1))))}</div>
        </div>
    </div>
    <div class="acts" style="margin-top:16px">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn" data-act="auto-test" data-id="${a.id}">${ic('send')} Send Test Message</button>
        <button class="btn pri" data-act="auto-save" data-id="${a.id}">Save Template</button>
    </div>`);
}

function waRemindM(saleId, type) {
    const s = sale(saleId);
    if (!s) return;
    const c = cust(s.cid);
    const dateStr = fd(type === '1' ? s.srv1Date : s.srv2Date);
    const tplName = type === '1' ? '1st AC Service Reminder (3 to 5 Months)' : '2nd AC Service Reminder (Before 11 Months)';
    const autoDef = S.automations.find(a => a.id === (type === '1' ? 'W3' : 'W4'));
    let text = (autoDef ? autoDef.body : 'Hi {{name}}, your AC service is due on {{date}}.')
        .replace(/\{\{name\}\}/g, s.custName)
        .replace(/\{\{store\}\}/g, S.set.store)
        .replace(/\{\{phone\}\}/g, S.set.phone)
        .replace(/\{\{brand\}\}/g, s.brand)
        .replace(/\{\{model\}\}/g, s.model)
        .replace(/\{\{sn\}\}/g, s.sn)
        .replace(/\{\{date\}\}/g, dateStr);

    modal(`<h1>Trigger WhatsApp ${type === '1' ? '1st' : '2nd'} Service Reminder</h1>
    <p class="mu">Customer: <b>${esc(s.custName)}</b> · WhatsApp: <b>${esc(s.custPhone)}</b></p>
    <div class="panel pad" style="background:#dcfce7;border:1px solid #86efac;color:#166534;margin:14px 0">
        <div style="display:flex;align-items:center;gap:6px;font-weight:600;margin-bottom:6px">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Message Preview (Template: ${esc(tplName)})
        </div>
        <div style="font-size:13px;line-height:1.5">${esc(text)}</div>
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn pri" data-act="wa-send-now" data-id="${s.id}" data-type="${type}">Send WhatsApp Reminder Now</button>
    </div>`);
}


let RP_AUDIT_Q = '';

function reports() {
    const allSales = S.sales || [];
    const t0 = D(0);

    const sales = allSales.filter(s => {
        const dt = s.date || '';
        if (REP_RANGE === 'year') return dt.startsWith(t0.slice(0, 4));
        if (REP_RANGE === 'month') return dt.startsWith(t0.slice(0, 7));
        if (REP_RANGE === '30d') return dt >= D(-30);
        if (REP_RANGE === '7d') return dt >= D(-7);
        return true;
    });

    const totalSales = sales.length;
    const totalCust = (S.customers || []).filter(c => c.active !== false).length;
    const srv1Done = sales.filter(s => s.srv1Status === 'Completed').length;
    const srv2Done = sales.filter(s => s.srv2Status === 'Completed').length;
    const srv1Upcoming = totalSales - srv1Done;
    const srv2Upcoming = totalSales - srv2Done;
    const totalSrvDone = srv1Done + srv2Done;
    const totalSrvAll = totalSales * 2;
    const srvPct = totalSrvAll > 0 ? Math.round((totalSrvDone / totalSrvAll) * 100) : 0;

    const due30 = sales.reduce((acc, s) => {
        const d1 = s.srv1Status !== 'Completed' && mpdDaysDiff(s.srv1Date) <= 30 ? 1 : 0;
        const d2 = s.srv2Status !== 'Completed' && mpdDaysDiff(s.srv2Date) <= 30 ? 1 : 0;
        return acc + d1 + d2;
    }, 0);

    const nextDueList = [];
    sales.forEach(s => {
        if (s.srv1Status !== 'Completed' && s.srv1Date) nextDueList.push({ custName: s.custName, date: s.srv1Date });
        if (s.srv2Status !== 'Completed' && s.srv2Date) nextDueList.push({ custName: s.custName, date: s.srv2Date });
    });
    nextDueList.sort((a, b) => a.date > b.date ? 1 : -1);
    const nextDue = nextDueList[0] || null;

    const monthBuckets = {};
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth() - i);
        const ym = d.toISOString().slice(0, 7);
        const label = d.toLocaleDateString('en-IN', { month: 'short' });
        last6Months.push({ ym, label });
        monthBuckets[ym] = 0;
    }
    sales.forEach(s => {
        const ym = (s.date || '').slice(0, 7);
        if (monthBuckets[ym] !== undefined) monthBuckets[ym]++;
    });
    const trendItems = last6Months.map(m => ({ ...m, v: monthBuckets[m.ym] || 0 }));

    const brandCounts = {};
    sales.forEach(s => { brandCounts[s.brand] = (brandCounts[s.brand] || 0) + 1; });
    const brandItems = Object.entries(brandCounts)
        .sort((a, b) => b[1] - a[1])
        .map(([brand, count], idx) => ({ l: brand, v: count, c: MPD_BRAND_COLORS[idx % MPD_BRAND_COLORS.length] }));

    const locCounts = {};
    sales.forEach(s => {
        const loc = s.custLocality || 'Other';
        locCounts[loc] = (locCounts[loc] || 0) + 1;
    });
    const locItems = Object.entries(locCounts).sort((a, b) => b[1] - a[1]);
    const maxLoc = Math.max(1, ...locItems.map(x => x[1]));

    const q = RP_AUDIT_Q.toLowerCase().trim();
    const auditRowsAll = [...sales]
        .sort((a, b) => (b.date || '').localeCompare(a.date || '') || String(b.id || '').localeCompare(String(a.id || '')))
        .filter(s => !q || [s.id, s.custName, s.custPhone, s.custLocality, s.brand, s.model, s.sn].join(' ').toLowerCase().includes(q));
    const auditMeta = mpPaginate(auditRowsAll, 'rp-audit', 10);
    const auditRows = auditMeta.items;

    const acSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
    const dlSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`;
    const calSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;

    const rangeTabs = [
        { id: 'all', label: 'All time' },
        { id: 'year', label: 'This year' },
        { id: 'month', label: 'This month' },
        { id: '30d', label: 'Last 30 days' },
        { id: '7d', label: 'Last 7 days' }
    ];

    const srvPill = (status, dt) => {
        if (!dt) return '—';
        const diff = mpdDaysDiff(dt);
        if (status === 'Completed') return `${esc(fd(dt))} <span class="sm-srv-badge ok" style="padding:2px 7px;margin-left:4px"><small>Done</small></span>`;
        if (diff < 0) return `${esc(fd(dt))} <span class="sm-srv-badge er" style="padding:2px 7px;margin-left:4px"><small>Overdue</small></span>`;
        if (diff <= 30) return `${esc(fd(dt))} <span class="sm-srv-badge wa" style="padding:2px 7px;margin-left:4px"><small>Due soon</small></span>`;
        return esc(fd(dt));
    };

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const chevD = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const mobTab = window.RP_MOB_TAB || 'overview';
    const mobOpen = window.RP_MOB_OPEN === undefined ? (auditRows[0] ? auditRows[0].id : '') : window.RP_MOB_OPEN;
    const rangeLbl = (rangeTabs.find(t => t.id === REP_RANGE) || rangeTabs[0]).label;

    const mobAuditStatus = (s) => {
        const isInst = s.installDate && s.installDate <= t0;
        if (!isInst) return { lbl: 'Pending', cls: 'ac' };
        const d1 = s.srv1Status !== 'Completed' && s.srv1Date ? mpdDaysDiff(s.srv1Date) : 9999;
        const d2 = s.srv2Status !== 'Completed' && s.srv2Date ? mpdDaysDiff(s.srv2Date) : 9999;
        const mn = Math.min(d1, d2);
        if (mn < 0) return { lbl: 'Overdue', cls: 'er' };
        if (mn <= 30) return { lbl: 'Due soon', cls: 'wa' };
        return null;
    };

    return `<div class="pg rp-page">
    <div class="rp-mob-bar">
        <div class="rp-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>Reports &amp; analytics</h1>
        </div>
        <button type="button" class="rp-mob-dl-ico" data-act="export" aria-label="Export JSON">${dlSvg}</button>
    </div>

    <div class="rp-mob-wrap">
        <div class="rp-mob-tools">
            <div class="act-date-wrap rp-mob-range">
                <span class="act-date-ico">${calSvg}</span>
                <select aria-label="Report date range" onchange="REP_RANGE=this.value;render(true)">
                    ${rangeTabs.map(t => `<option value="${t.id}"${REP_RANGE === t.id ? ' selected' : ''}>${esc(t.label)}</option>`).join('')}
                </select>
            </div>
            <button type="button" class="rp-mob-exp-lnk" data-act="export">Export JSON</button>
        </div>

        <div class="rp-mob-tabs" role="tablist">
            ${[['overview', 'Overview'], ['breakdown', 'Breakdown'], ['audit', 'Audit']].map(([id, lbl]) =>
                `<button type="button" class="${mobTab === id ? 'on' : ''}" onclick="window.RP_MOB_TAB='${id}';render(true)">${lbl}</button>`
            ).join('')}
        </div>

        ${mobTab === 'overview' ? `
            <div class="rp-mob-kpis">
                <div class="rp-mob-kpi" data-act="nav" data-p="sales">
                    <span class="sm-kpi-ico indigo">${acSvg}</span>
                    <div><small>Units sold</small><b>${totalSales}</b></div>
                </div>
                <div class="rp-mob-kpi" data-act="nav" data-p="customers">
                    <span class="sm-kpi-ico green">${ic('users')}</span>
                    <div><small>Active customers</small><b>${totalCust}</b></div>
                </div>
                <div class="rp-mob-kpi" data-act="nav" data-p="calendar">
                    <span class="sm-kpi-ico rp-kpi-ico-blue">${ic('wrench')}</span>
                    <div><small>Free services done</small><b>${totalSrvDone} of ${totalSrvAll}</b></div>
                </div>
                <div class="rp-mob-kpi" data-act="nav" data-p="calendar">
                    <span class="sm-kpi-ico amber">${calSvg}</span>
                    <div><small>Due in 30 days</small><b>${due30}</b></div>
                </div>
            </div>
            <section class="rp-card rp-mob-card">
                <div class="rp-card-hd"><h2>Monthly AC sales</h2><span class="mu" style="font-size:12.5px;font-weight:600">${new Date().getFullYear()}</span></div>
                ${mpdBarChart(trendItems, { showValues: true })}
            </section>
            <section class="rp-card rp-mob-card">
                <div class="rp-card-hd">
                    <h2>Free service milestones</h2>
                    <span class="rp-pct-pill">${srvPct}% complete</span>
                </div>
                <table class="rp-ms-tbl">
                    <thead><tr><th>Service</th><th class="num">Done</th><th class="num">Upcoming</th></tr></thead>
                    <tbody>
                        <tr><td>First &bull; 3–5 months</td><td class="num"><b>${srv1Done}</b></td><td class="num"><b>${srv1Upcoming}</b></td></tr>
                        <tr><td>Second &bull; Before 11 months</td><td class="num"><b>${srv2Done}</b></td><td class="num"><b>${srv2Upcoming}</b></td></tr>
                    </tbody>
                </table>
                ${nextDue ? `<div class="rp-next-due">${calSvg}<span><b>Next due</b> &bull; ${esc(nextDue.custName)} &bull; ${esc(fdt(nextDue.date))}</span></div>` : ''}
            </section>
        ` : mobTab === 'breakdown' ? `
            <section class="rp-card rp-mob-card">
                <div class="rp-card-hd"><h2>Sales by brand</h2></div>
                ${mpdDonut(brandItems, totalSales)}
            </section>
            <section class="rp-card rp-mob-card">
                <div class="rp-card-hd"><h2>Sales by locality</h2></div>
                <div class="rp-loc-list">
                    ${locItems.map(([loc, cnt]) => {
                        const pct = Math.max(8, Math.round((cnt / maxLoc) * 100));
                        return `<div class="rp-loc-row">
                            <span class="rp-loc-name">${esc(loc)}</span>
                            <div class="rp-loc-track"><div class="rp-loc-fill" style="width:${pct}%"></div></div>
                            <span class="rp-loc-val">${cnt} ${cnt === 1 ? 'unit' : 'units'}</span>
                        </div>`;
                    }).join('') || '<div class="empty">No locality data in this range</div>'}
                </div>
            </section>
        ` : `
            <section class="rp-card rp-mob-card">
                <div class="rp-card-hd">
                    <h2>Sales &amp; service audit</h2>
                    <span class="rp-pct-pill">${auditRowsAll.length}</span>
                </div>
                <div class="acp-search" style="height:40px;width:100%;border-radius:11px;margin-bottom:4px">
                    ${ic('search')}
                    <input id="rp-mob-audit-q" type="text" placeholder="Search records" value="${esc(RP_AUDIT_Q)}" oninput="RP_AUDIT_Q=this.value;const pos=this.selectionStart;render(true);const n=document.getElementById('rp-mob-audit-q');if(n){n.focus();n.setSelectionRange(pos,pos);}">
                </div>
                <div class="rp-mob-aud-list">
                    ${auditRows.map(s => {
                        const isOpen = mobOpen === s.id;
                        const st = mobAuditStatus(s);
                        const isInst = s.installDate && s.installDate <= t0;
                        return `<div class="rp-aud-item${isOpen ? ' open' : ''}">
                            <button type="button" class="rp-aud-hd" onclick="window.RP_MOB_OPEN='${isOpen ? '' : esc(s.id)}';render(true)">
                                <div class="rp-aud-hl">
                                    <div class="rp-aud-r1">
                                        <b>${esc(s.custName)}</b>
                                        ${st ? `<span class="scm-pill ${st.cls}">${st.lbl}</span>` : ''}
                                    </div>
                                    <span class="rp-aud-sub">${esc(s.id)} &bull; ${esc(isOpen ? fdt(s.date) : fd(s.date))}</span>
                                </div>
                                <span class="rp-aud-chev" aria-hidden="true">${chevD}</span>
                            </button>
                            ${isOpen ? `<div class="rp-aud-body">
                                <span class="rp-aud-ph">${esc(s.custPhone || '—')}${s.custLocality ? ' &bull; ' + esc(s.custLocality) : ''}</span>
                                <div class="rp-aud-mod"><b>${esc(s.brand)} ${esc(s.model)}</b><span>${esc(s.sn || '—')}</span></div>
                                <dl class="rp-aud-kv">
                                    <div><dt>Installed</dt><dd>${s.installDate ? esc(fdt(s.installDate)) : 'Pending'}${!isInst && s.installDate ? ' (Pending)' : ''}</dd></div>
                                    <div><dt>First service</dt><dd>${s.srv1Date ? esc(fdt(s.srv1Date)) : '—'}</dd></div>
                                    <div><dt>Second service</dt><dd>${s.srv2Date ? esc(fdt(s.srv2Date)) : '—'}</dd></div>
                                </dl>
                                <button type="button" class="rp-aud-go" data-act="nav" data-p="sales/${s.id}">Open sale${mpArrUpRight}</button>
                            </div>` : ''}
                        </div>`;
                    }).join('') || '<div class="empty" style="padding:20px">No records found.</div>'}
                </div>
                ${mpPager(auditMeta)}
            </section>
        `}
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${ic('chart')}</span>
            <div>
                <h1>Reports &amp; analytics</h1>
            </div>
        </div>
        <div class="sm-hd-acts">
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="export">${dlSvg} Export JSON</button>
        </div>
    </div>

    <div class="au-tabs" role="tablist">
        ${rangeTabs.map(t => `<button type="button" class="au-tab${REP_RANGE === t.id ? ' on' : ''}" data-act="rep-range" data-v="${t.id}" role="tab" aria-selected="${REP_RANGE === t.id}">${t.label}</button>`).join('')}
    </div>

    <div class="rp-kpis">
        <div class="sm-kpi" data-act="nav" data-p="sales">
            <span class="sm-kpi-ico indigo">${acSvg}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">AC units sold</span>
                <b class="sm-kpi-val">${totalSales}</b>
            </span>
        </div>
        <div class="sm-kpi" data-act="nav" data-p="customers">
            <span class="sm-kpi-ico green">${ic('users')}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">Active customers</span>
                <b class="sm-kpi-val">${totalCust}</b>
            </span>
        </div>
        <div class="sm-kpi" data-act="nav" data-p="calendar">
            <span class="sm-kpi-ico rp-kpi-ico-blue">${ic('wrench')}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">Free services completed</span>
                <b class="sm-kpi-val">${totalSrvDone} of ${totalSrvAll}</b>
            </span>
        </div>
        <div class="sm-kpi" data-act="nav" data-p="calendar">
            <span class="sm-kpi-ico amber">${calSvg}</span>
            <span class="sm-kpi-meta">
                <span class="sm-kpi-lbl">Due in next 30 days</span>
                <b class="sm-kpi-val">${due30}</b>
            </span>
        </div>
    </div>

    <div class="rp-grid2">
        <section class="rp-card">
            <div class="rp-card-hd"><h2>Monthly AC sales</h2></div>
            ${mpdBarChart(trendItems, { showValues: true })}
        </section>

        <section class="rp-card">
            <div class="rp-card-hd"><h2>Sales by brand</h2></div>
            ${mpdDonut(brandItems, totalSales)}
        </section>
    </div>

    <div class="rp-grid2">
        <section class="rp-card">
            <div class="rp-card-hd">
                <h2>Free service milestones</h2>
                <span class="rp-pct-pill">${srvPct}% complete</span>
            </div>
            <table class="rp-ms-tbl">
                <thead>
                    <tr>
                        <th>Service</th>
                        <th class="num">Done</th>
                        <th class="num">Upcoming</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>First service (3–5 months)</td>
                        <td class="num"><b>${srv1Done}</b></td>
                        <td class="num"><b>${srv1Upcoming}</b></td>
                    </tr>
                    <tr>
                        <td>Second service (before 11 months)</td>
                        <td class="num"><b>${srv2Done}</b></td>
                        <td class="num"><b>${srv2Upcoming}</b></td>
                    </tr>
                </tbody>
            </table>
            ${nextDue ? `<div class="rp-next-due">${calSvg}<span><b>Next due:</b> ${esc(nextDue.custName)} &bull; ${esc(fdt(nextDue.date))}</span></div>` : ''}
        </section>

        <section class="rp-card">
            <div class="rp-card-hd"><h2>Sales by locality</h2></div>
            <div class="rp-loc-list">
                ${locItems.map(([loc, cnt]) => {
                    const pct = Math.max(8, Math.round((cnt / maxLoc) * 100));
                    const share = totalSales > 0 ? Math.round((cnt / totalSales) * 100) : 0;
                    return `<div class="rp-loc-row" data-ctip-title="${esc(loc)}" data-ctip-label="Units sold" data-ctip-val="${cnt} ${cnt === 1 ? 'unit' : 'units'} (${share}%)" data-ctip-color="#4F46E5">
                        <span class="rp-loc-name">${esc(loc)}</span>
                        <div class="rp-loc-track"><div class="rp-loc-fill" style="width:${pct}%"></div></div>
                        <span class="rp-loc-val">${cnt} ${cnt === 1 ? 'unit' : 'units'}</span>
                    </div>`;
                }).join('') || '<div class="empty">No locality data in this range</div>'}
            </div>
        </section>
    </div>

    <section class="au-card">
        <div class="au-card-hd">
            <h2>Sales &amp; service audit</h2>
            <div class="acp-search" style="height:36px;width:240px">
                ${ic('search')}
                <input id="rp-audit-q" type="text" placeholder="Search records" value="${esc(RP_AUDIT_Q)}" aria-label="Search audit records">
            </div>
        </div>
        <div class="sm-tbl-wrap">
            <table class="sm-tbl">
                <thead>
                    <tr>
                        <th>Sale / Date</th>
                        <th>Customer</th>
                        <th>Locality</th>
                        <th>AC model / Serial</th>
                        <th>Installation</th>
                        <th>1st service</th>
                        <th>2nd service</th>
                    </tr>
                </thead>
                <tbody>
                    ${auditRows.map(s => {
                        const isInst = s.installDate && s.installDate <= t0;
                        return `<tr data-act="nav" data-p="sales/${s.id}">
                            <td data-label="Sale">
                                <b class="sm-pri">${esc(s.id)}</b>
                                <span class="sm-sub">${esc(fd(s.date))}</span>
                            </td>
                            <td data-label="Customer">
                                <b class="sm-pri">${esc(s.custName)}</b>
                                <span class="sm-sub">${esc(s.custPhone || '—')}</span>
                            </td>
                            <td data-label="Locality">${esc(s.custLocality || '—')}</td>
                            <td data-label="AC model">
                                <b class="sm-pri">${esc(s.brand)} ${esc(s.model)}</b>
                                <span class="sm-sub">${esc(s.sn || '—')}</span>
                            </td>
                            <td data-label="Installation">
                                ${isInst
                                    ? esc(fd(s.installDate))
                                    : `${s.installDate ? esc(fd(s.installDate)) + '<br>' : ''}<span class="sm-srv-badge" style="background:var(--acs);color:var(--ac);padding:2px 7px"><small>Pending</small></span>`}
                            </td>
                            <td data-label="1st service">${srvPill(s.srv1Status, s.srv1Date)}</td>
                            <td data-label="2nd service">${srvPill(s.srv2Status, s.srv2Date)}</td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="7" class="empty" style="padding:28px">No records matching this range.</td></tr>`}
                </tbody>
            </table>
        </div>
        ${mpPager(auditMeta)}
    </section>
</div>`;
}


function stgParseBranches(raw) {
    return String(raw || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
}

function stgRenderBranchRows(branches) {
    const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const trashSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
    if (!branches.length) {
        return `<div class="stg-br-empty">No branches added yet. Click <b>+ Add branch</b> to add one.</div>`;
    }
    return branches.map((b, i) => {
        const displayName = i === 0 ? b.replace(/\s*\(main\s*branch\)\s*$/i, '').trim() : b;
        return `
        <div class="stg-br-row" data-br-idx="${i}">
            <div class="stg-br-name">
                <span>${esc(displayName)}</span>
                ${i === 0 ? `<span class="stg-br-main">Main branch</span>` : ''}
            </div>
            <div class="stg-br-acts">
                <button type="button" class="stg-ico-btn" data-act="stg-br-edit" data-idx="${i}" aria-label="Edit ${esc(b)}" title="Rename branch">${editSvg}</button>
                <button type="button" class="stg-ico-btn stg-ico-danger" data-act="stg-br-del" data-idx="${i}" aria-label="Delete ${esc(b)}" title="Delete branch">${trashSvg}</button>
            </div>
        </div>
    `;
    }).join('');
}

function stgSyncBranches(branches) {
    const h = $('#stg-branches-val');
    if (h) h.value = branches.join(', ');
    const list = $('#stg-br-list');
    if (list) list.innerHTML = stgRenderBranchRows(branches);
    const cnt = $('#stg-br-cnt');
    if (cnt) cnt.textContent = String(branches.length);
}

function stgBranchMenu(btn, idx) {
    const existing = document.getElementById('sm-row-menu');
    if (existing) {
        const same = existing.dataset.id === 'br-' + idx;
        existing.remove();
        if (same) return;
    }
    const branches = stgParseBranches($('#stg-branches-val')?.value);
    const name = branches[idx];
    if (!name) return;

    const starSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const trashSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;

    const menu = document.createElement('div');
    menu.id = 'sm-row-menu';
    menu.className = 'sm-menu';
    menu.dataset.id = 'br-' + idx;
    menu.innerHTML = `
        ${idx !== 0 ? `<button type="button" data-act="stg-br-main" data-idx="${idx}">${starSvg} Set as main branch</button>` : ''}
        <button type="button" data-act="stg-br-edit" data-idx="${idx}">${editSvg} Rename branch</button>
        <button type="button" class="danger" data-act="stg-br-del" data-idx="${idx}">${trashSvg} Remove branch</button>
    `;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    const mw = 200;
    const mh = menu.offsetHeight || 110;
    menu.style.left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12)) + 'px';
    menu.style.top = (r.bottom + mh + 12 > innerHeight ? Math.max(12, r.top - mh - 6) : r.bottom + 6) + 'px';
}

function settings() {
    const branches = stgParseBranches(S.set.branches);
    const gearSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`;
    const storeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>`;
    const pinSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const calSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`;
    const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`;
    const waSvg = `<svg viewBox="0 0 24 24" fill="#22c55e" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;

    return `<div class="pg stg-page">
    <div class="stg-mob-bar">
        <button type="button" class="stg-mob-back" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
        <h1>Settings</h1>
    </div>

    <div class="stg-hd">
        <div class="stg-hd-left">
            <span class="stg-hd-ico">${gearSvg}</span>
            <div>
                <h1>Settings</h1>
                <p>Third-Party AC Seller details, branch stores, and WhatsApp automation lead times.</p>
            </div>
        </div>
        <div class="stg-hd-acts">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="settings-cancel">Cancel</button>
            ${canAccess('settings', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri" data-act="settings-save">${checkSvg} Save changes</button>` : ''}
        </div>
    </div>

    <form id="settings-form" novalidate onsubmit="return false">
        <input type="hidden" name="branches" id="stg-branches-val" value="${esc(branches.join(', '))}">
        <div class="stg-grid">
            <section class="stg-card">
                <div class="stg-card-hd">
                    <span class="stg-sec-ico">${storeSvg}</span>
                    <h2>Store profile</h2>
                </div>
                <div class="stg-fields">
                    <label class="stg-field">
                        <span>Store name <span class="nsf-req">*</span></span>
                        <input name="store" value="${esc(S.set.store)}" placeholder="Enter store name" required>
                    </label>
                    <label class="stg-field">
                        <span>Store address</span>
                        <textarea name="addr" rows="3" placeholder="Complete store address">${esc(S.set.addr)}</textarea>
                    </label>
                    <label class="stg-field">
                        <span>Phone / Helpline</span>
                        <input name="phone" value="${esc(S.set.phone)}" placeholder="+91 98250 00000">
                    </label>
                    <label class="stg-field">
                        <span>Email</span>
                        <input name="email" type="email" value="${esc(S.set.email)}" placeholder="care@example.in">
                    </label>
                    <label class="stg-field">
                        <span>GSTIN</span>
                        <input name="gstin" value="${esc(S.set.gstin)}" placeholder="24ABCDE1234F1Z5">
                    </label>
                </div>
            </section>

            <div class="stg-right">
                <section class="stg-card stg-br-card">
                    <div class="stg-card-hd stg-card-hd-split">
                        <div class="stg-card-hd-l">
                            <span class="stg-sec-ico">${pinSvg}</span>
                            <h2>Branch locations</h2>
                            <span class="stg-cnt" id="stg-br-cnt">${branches.length}</span>
                        </div>
                        ${canAccess('settings', 'edit') ? `<button type="button" class="stg-add-lnk" data-act="stg-br-add">${mpPlusIco}Add branch</button>` : ''}
                    </div>
                    <div class="stg-br-list" id="stg-br-list">
                        ${stgRenderBranchRows(branches)}
                    </div>
                </section>

                <section class="stg-card stg-rem-card">
                    <div class="stg-card-hd">
                        <span class="stg-sec-ico">${calSvg}</span>
                        <h2>Service reminders</h2>
                    </div>
                    <div class="stg-rem-list">
                        <div class="stg-rem-row">
                            <div>
                                <div class="stg-rem-title">First service target</div>
                                <div class="stg-rem-sub">After purchase</div>
                            </div>
                            <label class="stg-days-box">
                                <input name="srv1Days" type="number" min="1" value="${S.set.srv1Days || 120}">
                                <span>days</span>
                            </label>
                        </div>
                        <div class="stg-rem-row">
                            <div>
                                <div class="stg-rem-title">Second service target</div>
                                <div class="stg-rem-sub">After purchase</div>
                            </div>
                            <label class="stg-days-box">
                                <input name="srv2Days" type="number" min="1" value="${S.set.srv2Days || 330}">
                                <span>days</span>
                            </label>
                        </div>
                        <div class="stg-rem-row">
                            <div class="stg-rem-wa-l">
                                <span class="stg-wa-ico" aria-hidden="true">${waSvg}</span>
                                <div>
                                    <div class="stg-rem-title">WhatsApp reminder</div>
                                    <div class="stg-rem-sub">Before each service due date</div>
                                </div>
                            </div>
                            <label class="stg-days-box">
                                <input name="leadDays" type="number" min="0" value="${S.set.leadDays || 14}">
                                <span>days</span>
                            </label>
                        </div>
                    </div>
                </section>
            </div>
        </div>

        <section class="stg-card stg-theme-card">
            <div class="stg-card-hd">
                <span class="stg-sec-ico">${gearSvg}</span>
                <h2>Theme colour</h2>
            </div>
            <div class="stg-theme-grid">
                ${[
                    ['indigo', 'Indigo'],
                    ['blue', 'Blue'],
                    ['emerald', 'Emerald'],
                    ['teal', 'Teal'],
                    ['violet', 'Violet'],
                    ['rose', 'Rose'],
                    ['amber', 'Amber'],
                    ['slate', 'Slate']
                ].map(([id, label]) => {
                    const active = (localStorage.getItem('mp-accent') || 'indigo') === id;
                    return `<button type="button" class="stg-swatch${active ? ' on' : ''}" data-act="stg-accent" data-v="${id}">
                        <span class="stg-swatch-dot ${id}"></span>
                        <span>${label}</span>
                    </button>`;
                }).join('')}
            </div>
        </section>

        <div class="stg-mob-ft">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="settings-cancel">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="settings-save">${checkSvg} Save changes</button>
        </div>
    </form>
</div>`;
}

function userPermissionsPage(id) {
    const u = S.users.find(x => x.id === id);
    if (!u) return nf('users', 'User');
    const p = u.permissions || {};
    const initials = (u.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const activePreset = u.preset && PRESETS[u.preset] ? u.preset : '';
    const presetBadge = activePreset
        ? (activePreset === 'admin' ? 'Administrator' : PRESETS[activePreset].label)
        : 'Custom role';
    const mobTab = window.UPM_MOB_TAB === 'modules' ? 'modules' : 'roles';

    const modIcons = {
        overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
        products: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M6 10h12M7 18c0-1 1-1.5 1-2.5M12 19c0-1 1-1.5 1-2.5M17 18c0-1 1-1.5 1-2.5"/></svg>`,
        customers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        sales: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M6 16v-4M12 16V8M18 16v-7"/></svg>`,
        invoices: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`,
        calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
        automations: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>`,
        reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10Z"/></svg>`,
        users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`
    };
    const presetIcons = {
        admin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        manager: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M6 16v-4M12 16V8M18 16v-7"/></svg>`,
        cashier: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        support: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`
    };
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const searchSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`;
    const chevDownSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const chevRightSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const reviewSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`;

    const naDash = `<span class="upm-na" tabindex="0" data-tip="Not applicable" aria-label="Not applicable">—</span>`;

    return `<div class="pg upm-page">
    <div class="upm-mob-bar">
        <button type="button" class="upm-mob-back" data-act="nav" data-p="users" aria-label="Back to users">${backSvg}</button>
        <h1>Manage access</h1>
    </div>

    <div class="upm-mob-user">
        <div class="upm-av">${esc(initials)}</div>
        <div class="upm-mob-uinfo">
            <div class="upm-mob-uname">${esc(u.name)}</div>
            <div class="upm-mob-uemail">${esc(u.email)}</div>
        </div>
    </div>

    <div class="upm-mob-tabs" role="tablist">
        <button type="button" class="upm-mob-tab${mobTab === 'roles' ? ' on' : ''}" data-upm-tab="roles" role="tab" aria-selected="${mobTab === 'roles'}">Role presets</button>
        <button type="button" class="upm-mob-tab${mobTab === 'modules' ? ' on' : ''}" data-upm-tab="modules" role="tab" aria-selected="${mobTab === 'modules'}">Modules (${MODULE_DEFS.length})</button>
    </div>

    <nav class="upm-bc">
        <button type="button" class="upm-bc-lnk" data-act="nav" data-p="users">Users</button>
        <span class="upm-bc-sep">/</span>
        <span>Manage access</span>
    </nav>

    <div class="upm-hd">
        <div class="upm-hd-left">
            <div class="upm-av">${esc(initials)}</div>
            <div>
                <div class="upm-title-row">
                    <h1>${esc(u.name)}</h1>
                    <span class="upm-role-pill" id="upm-role-pill">${shieldSvg}<span>${esc(presetBadge)}</span></span>
                </div>
                <p class="upm-email">${esc(u.email)}</p>
            </div>
        </div>
        <div class="upm-hd-acts">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="users">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="user-perm-save">${checkSvg} Save changes</button>
        </div>
    </div>

    <form id="user-perm-form" novalidate onsubmit="return false">
        <input type="hidden" name="user_id" value="${esc(u.id)}">
        <input type="hidden" name="preset" id="upm-preset-val" value="${esc(activePreset)}">

        <section class="upm-card upm-mob-sec-roles${mobTab === 'roles' ? '' : ' upm-mob-hide'}">
            <h2 class="upm-card-title upm-desk-title">Role presets</h2>
            <h2 class="upm-card-title upm-mob-title">Choose a role</h2>
            <div class="upm-presets" role="radiogroup" aria-label="Role presets">
                ${Object.entries(PRESETS).map(([k, def]) => {
                    const isOn = activePreset === k;
                    return `<button type="button" class="upm-preset${isOn ? ' on' : ''}" data-act="apply-preset" data-preset="${esc(k)}" role="radio" aria-checked="${isOn}">
                        <span class="upm-preset-ico" aria-hidden="true">${presetIcons[k] || shieldSvg}</span>
                        <span class="upm-preset-body">
                            <span class="upm-preset-lbl">${esc(def.label)}</span>
                            <span class="upm-preset-desc">${esc(def.desc || '')}</span>
                        </span>
                        <span class="upm-radio" aria-hidden="true"></span>
                    </button>`;
                }).join('')}
            </div>
            <button type="button" class="upm-mob-review" data-upm-tab="modules">
                <span class="upm-mob-review-ico">${reviewSvg}</span>
                <span>Review module permissions</span>
                <span class="upm-mob-review-arr">${chevRightSvg}</span>
            </button>
        </section>

        <section class="upm-card upm-mod-card upm-mob-sec-mods${mobTab === 'modules' ? '' : ' upm-mob-hide'}">
            <div class="upm-mod-hd">
                <h2 class="upm-card-title">Module permissions</h2>
                <div class="upm-search">
                    ${searchSvg}
                    <input type="search" id="upm-search" placeholder="Search modules" autocomplete="off">
                </div>
            </div>

            <div class="upm-tbl-wrap">
                <table class="upm-tbl">
                    <thead>
                        <tr>
                            <th>Module</th>
                            <th class="c">Enabled</th>
                            <th class="c">View</th>
                            <th class="c">Edit</th>
                            <th class="c">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${MODULE_DEFS.map(m => {
                            const mp = p[m.id] || { enabled: false, view: false, edit: false, delete: false };
                            const q = `${m.title} ${m.desc} ${m.id}`.toLowerCase();
                            return `<tr data-mod-search="${esc(q)}">
                                <td class="upm-td-mod">
                                    <div class="upm-mod-cell">
                                        <span class="upm-mod-ico">${modIcons[m.id] || shieldSvg}</span>
                                        <div>
                                            <div class="upm-mod-title">${esc(m.title)}</div>
                                            <div class="upm-mod-desc">${esc(m.desc)}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="c upm-td-en">
                                    <label class="upm-switch" aria-label="Enable ${esc(m.title)}">
                                        <input type="checkbox" name="mod_${m.id}_enabled" ${mp.enabled ? 'checked' : ''}>
                                        <span class="upm-switch-track"></span>
                                    </label>
                                    <button type="button" class="upm-mob-chev" aria-label="Toggle ${esc(m.title)} permissions">${chevDownSvg}</button>
                                </td>
                                <td class="c upm-td-chk">
                                    <label class="upm-chk" aria-label="View ${esc(m.title)}">
                                        <input type="checkbox" name="mod_${m.id}_view" ${mp.view ? 'checked' : ''}>
                                        <span class="upm-chk-box"></span>
                                        <span class="upm-mob-chk-lbl">View</span>
                                    </label>
                                </td>
                                <td class="c upm-td-chk${m.hasEdit ? '' : ' upm-td-na'}">${m.hasEdit
                                    ? `<label class="upm-chk" aria-label="Edit ${esc(m.title)}"><input type="checkbox" name="mod_${m.id}_edit" ${mp.edit ? 'checked' : ''}><span class="upm-chk-box"></span><span class="upm-mob-chk-lbl">Edit</span></label>`
                                    : naDash}</td>
                                <td class="c upm-td-chk${m.hasDelete ? '' : ' upm-td-na'}">${m.hasDelete
                                    ? `<label class="upm-chk" aria-label="Delete ${esc(m.title)}"><input type="checkbox" name="mod_${m.id}_delete" ${mp.delete ? 'checked' : ''}><span class="upm-chk-box"></span><span class="upm-mob-chk-lbl">Delete</span></label>`
                                    : naDash}</td>
                            </tr>`;
                        }).join('')}
                        <tr id="upm-empty-row" style="display:none">
                            <td colspan="5" class="empty">No modules matching your search.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <div class="upm-mob-ft">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="users">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="user-perm-save">${checkSvg} Save changes</button>
        </div>
    </form>
</div>`;
}

async function handleSettingsSave() {
    const f = $('#settings-form');
    if (!f) return;
    const fd = new FormData(f);
    const payload = {
        store: (fd.get('store') || 'Mobile Point AC Care').trim(),
        branches: (fd.get('branches') || '').trim(),
        addr: (fd.get('addr') || '').trim(),
        phone: (fd.get('phone') || '').trim(),
        email: (fd.get('email') || '').trim(),
        gstin: (fd.get('gstin') || '').trim(),
        srv1Days: +fd.get('srv1Days') || 120,
        srv2Days: +fd.get('srv2Days') || 330,
        leadDays: +fd.get('leadDays') || 14
    };
    const saveBtn = document.querySelector('[data-act="settings-save"]');
    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, 'Saving...');
        try {
            const updated = await window.API.settings.update(payload);
            Object.assign(S.set, updated);
            toast('Settings saved successfully', 'ok');
            render(true);
        } catch (err) {
            toast(err.message || 'Failed to save settings', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }
    Object.assign(S.set, payload);
    save();
    toast('Settings saved successfully');
    render(true);
}

async function handleUserPermSave() {
    const f = $('#user-perm-form');
    if (!f) return;
    const fd = new FormData(f);
    const uid = fd.get('user_id');
    const u = S.users.find(x => x.id === uid);
    if (!u) return;

    const chosenPreset = (fd.get('preset') || '').trim();
    const permissions = {};
    MODULE_DEFS.forEach(m => {
        permissions[m.id] = {
            enabled: fd.get(`mod_${m.id}_enabled`) !== null,
            view: fd.get(`mod_${m.id}_view`) !== null,
            edit: fd.get(`mod_${m.id}_edit`) !== null,
            delete: fd.get(`mod_${m.id}_delete`) !== null
        };
    });

    const saveBtn = document.querySelector('[data-act="user-perm-save"]');
    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, 'Saving...');
        try {
            const payload = { permissions };
            if (chosenPreset && PRESETS[chosenPreset]) payload.preset = chosenPreset;
            const updated = await window.API.users.update(uid, payload);
            const idx = S.users.findIndex(x => x.id === uid);
            if (idx >= 0) S.users[idx] = updated;
            if (currentUser && currentUser.id === uid) currentUser = updated;
            toast('Permissions saved for ' + updated.name, 'ok');
            go('users');
        } catch (err) {
            toast(err.message || 'Failed to save permissions', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }

    if (chosenPreset && PRESETS[chosenPreset]) u.preset = chosenPreset;
    u.permissions = permissions;
    save();
    toast('Permissions saved for ' + u.name);
    go('users');
}

function usrModIcons() {
    return {
        overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
        products: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M6 10h12M7 18c0-1 1-1.5 1-2.5M12 19c0-1 1-1.5 1-2.5M17 18c0-1 1-1.5 1-2.5"/></svg>`,
        customers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        sales: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M6 16v-4M12 16V8M18 16v-7"/></svg>`,
        invoices: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`,
        calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
        automations: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>`,
        reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10Z"/></svg>`,
        users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`
    };
}

function userFormPage(id) {
    const isEdit = !!id;
    const u = isEdit ? (S.users || []).find(x => x.id === id) : null;
    if (isEdit && !u) return nf('users', 'User');
    DIRTY = false;

    const stripPrefix = v => String(v || '').replace(/^\+?91[\s-]*/, '').trim();
    const activePreset = isEdit && u.preset && PRESETS[u.preset] ? u.preset : '';
    const isActive = isEdit ? (u.status !== 'Inactive') : true;
    const perms = isEdit ? (u.permissions || {}) : {};
    const modIcons = usrModIcons();

    const userSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>`;
    const mailSvg = `<svg class="um-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    const phoneSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const lockSvg = `<svg class="um-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
    const eyeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const shieldSvg = `<svg class="um-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    const searchSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const plusSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const chevDownSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const shieldCardSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const initials = isEdit ? (u.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() : '';
    const enabledCount = MODULE_DEFS.filter(m => perms[m.id] && perms[m.id].enabled).length;

    return `<div class="pg uform-page${isEdit ? ' is-edit' : ' is-add'}">
    <div class="u-mob-bar">
        <button type="button" class="u-mob-back" data-act="nav" data-p="${isEdit ? 'users/' + esc(u.id) : 'users'}" aria-label="Back">${backSvg}</button>
        <h1>${isEdit ? 'Edit staff user' : 'Add staff user'}</h1>
    </div>

    <div class="uform-hd">
        <div>
            <nav class="uform-bc">
                <button type="button" data-act="nav" data-p="users">Users</button>
                <span>/</span>
                <span>${isEdit ? 'Edit user' : 'Add user'}</span>
            </nav>
            <h1>${isEdit ? 'Edit staff user' : 'Add staff user'}</h1>
        </div>
        <div class="uform-hd-acts">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="${isEdit ? 'users/' + esc(u.id) : 'users'}">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="user-form-save">${isEdit ? checkSvg + ' Save changes' : plusSvg + ' Create user'}</button>
        </div>
    </div>

    <form id="user-editor-form" novalidate onsubmit="return false">
        <input type="hidden" name="user_id" value="${isEdit ? esc(u.id) : ''}">
        <div class="uform-grid">
            <div class="uform-left-col">
                <section class="uform-card uform-details-card${isEdit ? ' mob-collapsed' : ''}">
                    ${isEdit ? `<button type="button" class="uform-mob-user-acc" data-uform-acc="1" aria-expanded="false">
                        <span class="ud-av">${esc(initials)}</span>
                        <span class="uform-mob-uinfo">
                            <b>${esc(u.name)}</b>
                            <small>${esc(u.email)}</small>
                        </span>
                        <span class="uform-mob-acc-chev">${chevDownSvg}</span>
                    </button>` : ''}
                    <div class="uform-card-hd uform-details-hd">
                        <div class="uform-card-t"><span class="u-ico-box">${userSvg}</span><h2>Staff details</h2></div>
                    </div>
                    <div class="uform-body uform-details-body">
                        <label class="nsf-field"><span>Full name <span class="nsf-req">*</span></span>
                            <input name="name" required placeholder="Enter full name" value="${isEdit ? esc(u.name) : ''}">
                        </label>
                        <label class="nsf-field"><span>Email address <span class="nsf-req">*</span></span>
                            <div class="um-ico-input">
                                ${mailSvg}
                                <input name="email" type="email" required placeholder="name@mobilepoint.in" value="${isEdit ? esc(u.email) : ''}">
                            </div>
                        </label>
                        <label class="nsf-field"><span>Phone <span class="ncf-opt">(optional)</span></span>
                            <div class="ncf-phone-group">
                                <span class="ncf-phone-pre" style="color:var(--tx)">${phoneSvg}<span style="margin-left:6px">+91</span></span>
                                <input name="phone" type="tel" placeholder="Enter 10-digit number" value="${isEdit ? esc(stripPrefix(u.phone)) : ''}">
                            </div>
                        </label>
                        <label class="nsf-field"><span>Password ${isEdit ? '<span class="ncf-opt">(optional)</span>' : '<span class="nsf-req">*</span>'}</span>
                            <div class="uform-pwd-wrap">
                                ${lockSvg}
                                <input name="password" id="uform-password" type="password" ${isEdit ? '' : 'required'} autocomplete="new-password" placeholder="${isEdit ? 'Leave blank to keep current' : 'Minimum 6 characters'}">
                                <button type="button" class="uform-pwd-eye" data-act="uform-pwd-toggle" aria-label="Toggle password visibility">${eyeSvg}</button>
                            </div>
                        </label>
                        <label class="nsf-field uform-role-desk"><span>Role preset <span class="nsf-req">*</span></span>
                            <div class="um-ico-input">
                                ${shieldSvg}
                                <select name="preset" id="uform-role-sel">
                                    <option value="">Select a role</option>
                                    ${Object.entries(PRESETS).map(([k, def]) => `<option value="${k}"${activePreset === k ? ' selected' : ''}>${esc(def.label)}</option>`).join('')}
                                </select>
                            </div>
                        </label>
                        <p class="uform-hint uform-role-desk-hint" id="uform-role-hint">${isEdit ? 'You can adjust individual permissions.' : 'Choose a role to fill in permissions.'}</p>
                        <div class="uform-status-row">
                            <span>Active user</span>
                            <label class="upm-switch" aria-label="Active user">
                                <input type="checkbox" name="active" ${isActive ? 'checked' : ''}>
                                <span class="upm-switch-track"></span>
                            </label>
                        </div>
                    </div>
                </section>
            </div>

            <section class="uform-card uform-perm-card">
                <div class="uform-card-hd">
                    <div class="uform-card-t"><span class="u-ico-box">${shieldCardSvg}</span><h2>Module permissions</h2><span class="uform-mob-cnt" id="uform-mob-cnt">${enabledCount}</span></div>
                    <div class="upm-search">
                        ${searchSvg}
                        <input type="search" id="uform-mod-search" placeholder="Search modules" autocomplete="off">
                    </div>
                </div>
                <p class="uform-mob-perm-hint">${isEdit ? 'Tap a module to expand permissions.' : 'Choose a role to fill in permissions.'}</p>
                <div class="upm-tbl-wrap">
                    <table class="upm-tbl uform-perm-tbl">
                        <thead>
                            <tr>
                                <th>Module</th>
                                <th class="c">Enabled</th>
                                <th class="c">View</th>
                                <th class="c">Edit</th>
                                <th class="c">Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${MODULE_DEFS.map((m, idx) => {
                                const mp = perms[m.id] || { enabled: false, view: false, edit: false, delete: false };
                                const q = `${m.title} ${m.desc} ${m.id}`.toLowerCase();
                                const startOpen = isEdit && idx < 3;
                                return `<tr data-uform-mod="${esc(q)}" class="uform-mod-row${startOpen ? ' mob-open' : ''}">
                                    <td class="upm-td-mod">
                                        <div class="upm-mod-cell">
                                            <span class="upm-mod-ico">${modIcons[m.id] || shieldSvg}</span>
                                            <div class="upm-mod-title">${esc(m.title)}</div>
                                        </div>
                                    </td>
                                    <td class="c upm-td-en">
                                        <label class="upm-switch" aria-label="Enable ${esc(m.title)}">
                                            <input type="checkbox" name="mod_${m.id}_enabled" ${mp.enabled ? 'checked' : ''}>
                                            <span class="upm-switch-track"></span>
                                        </label>
                                        <button type="button" class="uform-mod-chev" data-uform-mod-toggle="1" aria-label="Expand ${esc(m.title)}">${chevDownSvg}</button>
                                    </td>
                                    <td class="c upm-td-chk uform-td-perm">
                                        <label class="upm-chk" aria-label="View ${esc(m.title)}">
                                            <input type="checkbox" name="mod_${m.id}_view" ${mp.view ? 'checked' : ''}>
                                            <span class="upm-chk-box"></span>
                                            <span class="uform-mob-chk-lbl">View</span>
                                        </label>
                                    </td>
                                    <td class="c upm-td-chk uform-td-perm${m.hasEdit ? '' : ' is-na'}">${m.hasEdit
                                        ? `<label class="upm-chk" aria-label="Edit ${esc(m.title)}"><input type="checkbox" name="mod_${m.id}_edit" ${mp.edit ? 'checked' : ''}><span class="upm-chk-box"></span><span class="uform-mob-chk-lbl">Edit</span></label>`
                                        : ''}</td>
                                    <td class="c upm-td-chk uform-td-perm${m.hasDelete ? '' : ' is-na'}">${m.hasDelete
                                        ? `<label class="upm-chk" aria-label="Delete ${esc(m.title)}"><input type="checkbox" name="mod_${m.id}_delete" ${mp.delete ? 'checked' : ''}><span class="upm-chk-box"></span><span class="uform-mob-chk-lbl">Delete</span></label>`
                                        : ''}</td>
                                </tr>`;
                            }).join('')}
                            <tr id="uform-empty-row" style="display:none">
                                <td colspan="5" class="empty">No modules matching your search.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
        <div class="u-mob-ft">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="${isEdit ? 'users/' + esc(u.id) : 'users'}">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="user-form-save">${isEdit ? checkSvg + ' Save changes' : plusSvg + ' Create user'}</button>
        </div>
    </form>
</div>`;
}

function userDetailPage(id) {
    const u = (S.users || []).find(x => x.id === id);
    if (!u) return nf('users', 'User');
    const p = u.permissions || {};
    const initials = (u.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const roleLabel = (u.preset && PRESETS[u.preset]) ? PRESETS[u.preset].label : 'Custom role';
    const isActive = u.status !== 'Inactive';
    const modCount = MODULE_DEFS.filter(m => p[m.id] && p[m.id].enabled).length;
    const isFull = modCount === MODULE_DEFS.length;
    const levelText = isFull ? 'Full access' : (modCount === 0 ? 'No access' : 'Partial access');
    const levelCls = isFull ? '' : (modCount === 0 ? ' none' : ' partial');
    const modIcons = usrModIcons();

    const editSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const userSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>`;
    const mailSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    const phoneSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const clockSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    const shieldCheckSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const searchSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const chevRightSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;

    const grantList = m => {
        const mp = p[m.id] || { enabled: false, view: false, edit: false, delete: false };
        if (!mp.enabled) return 'No access';
        const parts = [];
        if (mp.view) parts.push('View');
        if (m.hasEdit && mp.edit) parts.push('Edit');
        if (m.hasDelete && mp.delete) parts.push('Delete');
        return parts.length ? parts.join(', ') : 'Enabled';
    };

    return `<div class="pg ud-page">
    <div class="u-mob-bar">
        <button type="button" class="u-mob-back" data-act="nav" data-p="users" aria-label="Back">${backSvg}</button>
        <h1>User details</h1>
    </div>

    <div class="ud-top-wrap">
        <nav class="ud-bc">
            <button type="button" data-act="nav" data-p="users">Users</button>
            <span>/</span>
            <span>User details</span>
        </nav>
        <div class="ud-hd">
            <div class="ud-hd-left">
                <span class="ud-av">${esc(initials)}</span>
                <div>
                    <div class="ud-title-row">
                        <h1>${esc(u.name)}</h1>
                        <span class="cul-status ${isActive ? 'on' : 'off'}"><i></i>${isActive ? 'Active' : 'Inactive'}</span>
                    </div>
                    <p class="ud-role-sub">${esc(roleLabel)}</p>
                </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
                ${(canAccess('users', 'delete') && (!currentUser || currentUser.id !== u.id)) ? `<button type="button" class="mpd-btn mpd-btn-out ud-edit-desk" style="color:#dc2626;border-color:#fecaca" data-act="usr-delete" data-id="${esc(u.id)}">Delete</button>` : ''}
                ${canAccess('users', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri ud-edit-desk" data-act="nav" data-p="users/edit/${esc(u.id)}">${editSvg} Edit user</button>` : ''}
            </div>
        </div>
    </div>

    <div class="ud-grid">
        <section class="ud-card">
            <div class="ud-card-hd">
                <div class="ud-card-t"><span class="u-ico-box">${userSvg}</span><h2>Staff details</h2></div>
            </div>
            <div class="ud-left-body">
                <div class="ud-info-row">
                    <span class="ud-info-ico">${mailSvg}</span>
                    <div>
                        <span class="ud-info-lbl">Email address</span>
                        <b class="ud-info-val">${esc(u.email || '—')}</b>
                    </div>
                </div>
                <div class="ud-info-row">
                    <span class="ud-info-ico">${phoneSvg}</span>
                    <div>
                        <span class="ud-info-lbl">Phone</span>
                        <b class="ud-info-val">${esc(u.phone || '—')}</b>
                    </div>
                </div>
                <div class="ud-info-row">
                    <span class="ud-info-ico">${clockSvg}</span>
                    <div>
                        <span class="ud-info-lbl">Last login</span>
                        <b class="ud-info-val">${esc(u.lastLogin || 'Never')}</b>
                    </div>
                </div>

                <div class="ud-div"></div>

                <div class="ud-mob-access-row">
                    <span class="u-ico-box sm">${shieldSvg}</span>
                    <span class="ud-mob-access-lbl">Module access</span>
                    <b>${modCount} of ${MODULE_DEFS.length}</b>
                    <span class="ud-level-pill${levelCls}">${esc(levelText)}</span>
                </div>

                <div class="ud-desk-sum">
                    <div class="ud-sum-title">${shieldSvg}<h3>Access summary</h3></div>
                    <div class="ud-sum-rows">
                        <div class="ud-sum-row">
                            <span>Role preset</span>
                            <b>${esc(roleLabel)}</b>
                        </div>
                        <div class="ud-sum-row">
                            <span>Module access</span>
                            <b>${modCount} of ${MODULE_DEFS.length}</b>
                        </div>
                        <div class="ud-sum-row">
                            <span>Access level</span>
                            <span class="ud-level-pill${levelCls}">${esc(levelText)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="ud-card ud-perm-card" id="ud-perm-card">
            <div class="ud-card-hd">
                <div class="ud-card-t"><span class="u-ico-box">${shieldCheckSvg}</span><h2>Module permissions</h2></div>
                <div class="upm-search">
                    ${searchSvg}
                    <input type="search" id="ud-mod-search" placeholder="Search modules" autocomplete="off">
                </div>
            </div>
            <div class="upm-tbl-wrap">
                <table class="ud-perm-tbl">
                    <thead>
                        <tr>
                            <th>Module</th>
                            <th class="c">View</th>
                            <th class="c">Edit</th>
                            <th class="c">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${MODULE_DEFS.map((m, idx) => {
                            const mp = p[m.id] || { enabled: false, view: false, edit: false, delete: false };
                            const q = `${m.title} ${m.desc} ${m.id}`.toLowerCase();
                            return `<tr data-ud-mod="${esc(q)}"${idx >= 5 ? ' class="ud-mob-extra"' : ''}>
                                <td>
                                    <div class="upm-mod-cell">
                                        <span class="upm-mod-ico">${modIcons[m.id] || shieldSvg}</span>
                                        <div>
                                            <div class="upm-mod-title">${esc(m.title)}</div>
                                            <div class="ud-mob-grants">${esc(grantList(m))}</div>
                                        </div>
                                    </div>
                                    ${mp.enabled ? `<span class="ud-mob-chk">${checkSvg}</span>` : ''}
                                </td>
                                <td class="c">${mp.enabled && mp.view ? `<span class="ud-check">${checkSvg}</span>` : ''}</td>
                                <td class="c">${mp.enabled && m.hasEdit && mp.edit ? `<span class="ud-check">${checkSvg}</span>` : ''}</td>
                                <td class="c">${mp.enabled && m.hasDelete && mp.delete ? `<span class="ud-check">${checkSvg}</span>` : ''}</td>
                            </tr>`;
                        }).join('')}
                        <tr id="ud-empty-row" style="display:none">
                            <td colspan="4" class="empty">No modules matching your search.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            ${MODULE_DEFS.length > 5 ? `<button type="button" class="ud-mob-more-btn" data-ud-expand="1"><span>View all ${MODULE_DEFS.length} modules</span>${chevRightSvg}</button>` : ''}
            <div class="ud-legend">
                <span class="ud-legend-item">${checkSvg}<span>Granted</span></span>
                <span>Blank cells indicate unavailable actions</span>
            </div>
        </section>
    </div>

    ${(canAccess('users', 'edit') || (canAccess('users', 'delete') && (!currentUser || currentUser.id !== u.id))) ? `<div class="u-mob-ft">
        ${(canAccess('users', 'delete') && (!currentUser || currentUser.id !== u.id)) ? `<button type="button" class="mpd-btn mpd-btn-out" style="color:#dc2626;border-color:#fecaca" data-act="usr-delete" data-id="${esc(u.id)}">Delete</button>` : ''}
        ${canAccess('users', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri u-mob-ft-full" data-act="nav" data-p="users/edit/${esc(u.id)}">${editSvg} Edit user</button>` : ''}
    </div>` : ''}
</div>`;
}

async function handleUserFormSave() {
    const f = $('#user-editor-form');
    if (!f) return;
    const fd = new FormData(f);
    const uid = (fd.get('user_id') || '').trim();
    const isEdit = !!uid;
    const name = (fd.get('name') || '').trim();
    const email = (fd.get('email') || '').trim();
    const rawPhone = (fd.get('phone') || '').trim();
    const digits = rawPhone.replace(/\D/g, '');
    const phone = !rawPhone ? '' : rawPhone.startsWith('+') ? rawPhone : (digits.length === 10 ? '+91 ' + digits.slice(0, 5) + ' ' + digits.slice(5) : '+91 ' + rawPhone);
    const password = (fd.get('password') || '').trim();
    const preset = (fd.get('preset') || '').trim();
    const status = fd.get('active') !== null ? 'Active' : 'Inactive';

    if (!name || !email) return toast('Name and email are required', 'er');
    if (!isEdit && !password) return toast('Password is required for a new user', 'er');
    if (password && password.length < 6) return toast('Password must be at least 6 characters', 'er');
    if (!preset || !PRESETS[preset]) return toast('Please select a role preset', 'er');

    const permissions = {};
    MODULE_DEFS.forEach(m => {
        permissions[m.id] = {
            enabled: fd.get(`mod_${m.id}_enabled`) !== null,
            view: fd.get(`mod_${m.id}_view`) !== null,
            edit: m.hasEdit && fd.get(`mod_${m.id}_edit`) !== null,
            delete: m.hasDelete && fd.get(`mod_${m.id}_delete`) !== null
        };
    });

    const payload = { name, email, phone, preset, status, permissions };
    if (password) payload.password = password;

    const saveBtn = document.querySelector('[data-act="user-form-save"]');
    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, isEdit ? 'Saving...' : 'Creating...');
        try {
            if (isEdit) {
                const updated = await window.API.users.update(uid, payload);
                const idx = S.users.findIndex(x => x.id === uid);
                if (idx >= 0) S.users[idx] = updated;
                if (currentUser && currentUser.id === uid) currentUser = updated;
                toast('User updated', 'ok');
                go('users/' + updated.id);
            } else {
                const created = await window.API.users.create(payload);
                S.users.push(created);
                toast('Staff user created', 'ok');
                go('users/' + created.id);
            }
        } catch (err) {
            toast(err.message || 'Failed to save user', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }

    if (isEdit) {
        const u = S.users.find(x => x.id === uid);
        if (u) {
            Object.assign(u, { name, email, phone, preset, status, permissions });
            save();
            toast('User updated', 'ok');
            go('users/' + u.id);
        }
    } else {
        const newU = {
            id: 'U' + (S.users.length + 1),
            name, email, phone, status, lastLogin: 'Never', preset, permissions
        };
        S.users.push(newU);
        save();
        toast('Staff user created', 'ok');
        go('users/' + newU.id);
    }
}

function userNewM() {
    return go('users/new');
}

let USR_TAB = 'all';
let USR_Q = '';
let USR_ACCESS = 'all';

function usrOpenMenu(btn, uid) {
    const existing = $('#sm-row-menu');
    if (existing) {
        const same = existing.dataset.id === 'usr-' + uid;
        existing.remove();
        if (same) return;
    }
    const u = (S.users || []).find(x => x.id === uid);
    if (!u) return;
    const isActive = u.status === 'Active';
    const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;

    const menu = document.createElement('div');
    menu.id = 'sm-row-menu';
    menu.className = 'sm-menu';
    menu.dataset.id = 'usr-' + uid;
    const eyeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const canEditUsers = canAccess('users', 'edit');
    const canDelUsers = canAccess('users', 'delete') && (!currentUser || currentUser.id !== u.id);
    const trashSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
    menu.innerHTML = `
        <button type="button" data-act="nav" data-p="users/${esc(u.id)}">${eyeSvg} View details</button>
        ${canEditUsers ? `<button type="button" data-act="nav" data-p="users/edit/${esc(u.id)}">${editSvg} Edit user</button>
        <button type="button" data-act="usr-toggle-status" data-id="${esc(u.id)}">${shieldSvg} ${isActive ? 'Deactivate user' : 'Activate user'}</button>` : ''}
        ${canDelUsers ? `<div class="sm-menu-div"></div><button type="button" class="danger" data-act="usr-delete" data-id="${esc(u.id)}">${trashSvg} Delete user</button>` : ''}
    `;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    const mw = 200;
    const mh = menu.offsetHeight || 100;
    menu.style.left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12)) + 'px';
    menu.style.top = (r.bottom + mh + 12 > innerHeight ? Math.max(12, r.top - mh - 6) : r.bottom + 6) + 'px';
}

function usersListPage() {
    const allUsers = S.users || [];
    const activeCount = allUsers.filter(u => u.status === 'Active').length;
    const inactiveCount = allUsers.length - activeCount;

    const modCount = u => {
        const p = u.permissions || {};
        return MODULE_DEFS.filter(m => p[m.id] && p[m.id].enabled).length;
    };
    const fullCount = allUsers.filter(u => modCount(u) === MODULE_DEFS.length).length;
    const partialCount = allUsers.length - fullCount;

    const term = USR_Q.toLowerCase().trim();
    const rows = allUsers.filter(u => {
        const isActive = u.status === 'Active';
        if (USR_TAB === 'active' && !isActive) return false;
        if (USR_TAB === 'inactive' && isActive) return false;
        const mc = modCount(u);
        if (USR_ACCESS === 'full' && mc !== MODULE_DEFS.length) return false;
        if (USR_ACCESS === 'partial' && (mc === MODULE_DEFS.length || mc === 0)) return false;
        if (USR_ACCESS === 'none' && mc !== 0) return false;
        if (term) {
            const hay = [u.name, u.email, u.phone, u.preset, u.status].join(' ').toLowerCase();
            if (!hay.includes(term)) return false;
        }
        return true;
    });

    const userShieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M2 20c0-3.5 3.1-6 7-6 1 0 2 .2 2.9.5"/><path d="M19 13.5c0 2.6-1.9 4.5-3.5 5.2-1.6-.7-3.5-2.6-3.5-5.2v-2.2L15.5 10l3.5 1.3v2.2Z"/></svg>`;
    const userPlusSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-3.5 3.1-6 7-6s7 2.5 7 6M19 8v6M16 11h6"/></svg>`;
    const editSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const moreSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`;
    const slidersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2" fill="var(--bg,#fff)"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2" fill="var(--bg,#fff)"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="10" cy="18" r="2" fill="var(--bg,#fff)"/></svg>`;
    const phoneSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const clockSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    const usersSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
    const layersSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
    const avClasses = ['cul-av-0', 'cul-av-2', 'cul-av-4', 'cul-av-3', 'cul-av-1', 'cul-av-5'];

    const tabs = [
        { id: 'all', label: 'All users', cnt: allUsers.length },
        { id: 'active', label: 'Active', cnt: activeCount },
        { id: 'inactive', label: 'Inactive', cnt: inactiveCount }
    ];

    return `<div class="pg acp-page usr-list-page">
    <div class="usr-mob-bar">
        <button type="button" class="usr-mob-back" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
        <div class="usr-mob-hd-txt">
            <h1>Users</h1>
            <p>${allUsers.length} staff &middot; ${fullCount} full access &middot; ${partialCount} partial</p>
        </div>
        ${canAccess('users', 'edit') ? `<button type="button" class="usr-mob-add" data-act="user-new">${mpPlusIco}Add user</button>` : ''}
    </div>

    <div class="usr-mob-search-row">
        <div class="usr-mob-search">
            ${ic('search')}
            <input id="usr-mob-search-input" type="text" placeholder="Search name, email or phone" value="${esc(USR_Q)}" aria-label="Search users">
        </div>
        <button type="button" class="usr-mob-filter-btn${USR_ACCESS !== 'all' ? ' on' : ''}" data-usr-filter-open="1" aria-label="Filter by access level">${slidersSvg}</button>
    </div>

    <div class="usr-mob-tabs" role="tablist">
        ${tabs.map(t => `<button type="button" class="usr-mob-tab${USR_TAB === t.id ? ' on' : ''}" data-act="usr-tab" data-v="${t.id}" role="tab" aria-selected="${USR_TAB === t.id}">
            <span>${t.label}</span>
            <span class="usr-mob-tab-cnt">${t.cnt}</span>
        </button>`).join('')}
    </div>

    <div class="usr-mob-list">
        ${rows.map((u, idx) => {
            const mc = modCount(u);
            const isFull = mc === MODULE_DEFS.length;
            const isActive = u.status === 'Active';
            const chipCls = isFull ? 'full' : (mc === 0 ? 'none' : 'partial');
            const chipTxt = isFull ? 'Full access' : (mc === 0 ? 'No access' : `${mc}/${MODULE_DEFS.length} modules`);
            return `<div class="usr-mob-card" data-act="nav" data-p="users/${esc(u.id)}">
                <span class="usr-mob-av ${avClasses[idx % avClasses.length]}">${esc(ini(u.name))}</span>
                <div class="usr-mob-cbody">
                    <div class="usr-mob-ctop">
                        <b class="usr-mob-cname">${esc(u.name)}</b>
                        <div class="usr-mob-cright">
                            <span class="usr-mob-status ${isActive ? 'act' : 'inact'}">${esc(u.status || 'Active')}</span>
                            <button type="button" class="usr-mob-more" data-act="usr-more" data-id="${esc(u.id)}" aria-label="More actions">${moreSvg}</button>
                        </div>
                    </div>
                    <div class="usr-mob-email">${esc(u.email)}</div>
                    <div class="usr-mob-phone">${phoneSmSvg}<span>${esc(u.phone || '—')}</span></div>
                    <div class="usr-mob-cfoot">
                        <span class="usr-mob-chip ${chipCls}">${isFull ? usersSmSvg : layersSmSvg}<span>${chipTxt}</span></span>
                        <span class="usr-mob-time">${clockSmSvg}<span>${esc(u.lastLogin || 'Never')}</span></span>
                    </div>
                </div>
            </div>`;
        }).join('') || `<div class="usr-mob-empty">No staff members matching these filters.</div>`}
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${userShieldSvg}</span>
            <div>
                <h1>Users</h1>
                <p>${allUsers.length} staff ${allUsers.length === 1 ? 'member' : 'members'} &bull; ${fullCount} full access &bull; ${partialCount} partial access</p>
            </div>
        </div>
        ${canAccess('users', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri" data-act="user-new">${userPlusSvg} Add user</button>` : ''}
    </div>

    <div class="acp-card">
        <div class="cul-toolbar">
            <div class="ntp-tabs" role="tablist">
                ${tabs.map(t => `<button type="button" class="ntp-tab${USR_TAB === t.id ? ' on' : ''}" data-act="usr-tab" data-v="${t.id}" role="tab" aria-selected="${USR_TAB === t.id}">
                    <span>${t.label}</span>
                    <span class="ntp-tab-cnt">${t.cnt}</span>
                </button>`).join('')}
            </div>
            <div class="cul-tools-right">
                <div class="cul-search">
                    ${ic('search')}
                    <input id="usr-search-input" type="text" placeholder="Search name, email or phone" value="${esc(USR_Q)}" aria-label="Search users">
                </div>
                <select id="usr-access-sel" class="cul-loc-sel" aria-label="Filter by access level">
                    <option value="all"${USR_ACCESS === 'all' ? ' selected' : ''}>All access levels</option>
                    <option value="full"${USR_ACCESS === 'full' ? ' selected' : ''}>Full access</option>
                    <option value="partial"${USR_ACCESS === 'partial' ? ' selected' : ''}>Partial access</option>
                    <option value="none"${USR_ACCESS === 'none' ? ' selected' : ''}>No access</option>
                </select>
            </div>
        </div>

        <div class="sm-tbl-wrap">
            <table class="sm-tbl">
                <thead>
                    <tr>
                        <th>Staff member</th>
                        <th>Mobile</th>
                        <th>Module access</th>
                        <th>Last login</th>
                        <th>Status</th>
                        <th style="text-align:right;width:128px">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${mpPaginate(rows, 'users', 10).items.map((u, idx) => `<tr data-act="nav" data-p="users/${esc(u.id)}">
                        <td data-label="Staff member">
                            <div class="cul-name-cell">
                                <span class="cul-av ${avClasses[idx % avClasses.length]}">${esc(ini(u.name))}</span>
                                <div>
                                    <b class="acp-pri">${esc(u.name)}</b>
                                    <span class="acp-sub">${esc(u.email)}</span>
                                </div>
                            </div>
                        </td>
                        <td data-label="Mobile" style="white-space:nowrap">${esc(u.phone || '—')}</td>
                        <td data-label="Module access">${userPermSummary(u)}</td>
                        <td data-label="Last login" style="color:var(--mu);white-space:nowrap">${esc(u.lastLogin || 'Never')}</td>
                        <td data-label="Status">${B(u.status)}</td>
                        <td data-label="Actions" style="text-align:right">
                            <span style="display:inline-flex;align-items:center;gap:4px">
                                ${canAccess('users', 'edit') ? `<button type="button" class="pd-act-link" style="display:inline-flex;align-items:center;gap:5px" data-act="nav" data-p="users/edit/${esc(u.id)}">${editSvg} Edit</button>` : ''}
                                <button type="button" class="sm-more-btn" data-act="usr-more" data-id="${esc(u.id)}" aria-label="More actions">${moreSvg}</button>
                            </span>
                        </td>
                    </tr>`).join('') || `<tr><td colspan="6" class="empty" style="padding:36px 16px">No staff members matching these filters.</td></tr>`}
                </tbody>
            </table>
        </div>
        ${mpPager(mpPaginate(rows, 'users', 10))}
    </div>
</div>`;
}

if (!window._usrMobBound) {
    window._usrMobBound = true;
    document.addEventListener('click', e => {
        const tabBtn = e.target.closest('[data-upm-tab]');
        if (tabBtn) {
            const tab = tabBtn.dataset.upmTab === 'modules' ? 'modules' : 'roles';
            window.UPM_MOB_TAB = tab;
            document.querySelectorAll('.upm-mob-tab').forEach(b => {
                const on = b.dataset.upmTab === tab;
                b.classList.toggle('on', on);
                b.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            const rSec = document.querySelector('.upm-mob-sec-roles');
            const mSec = document.querySelector('.upm-mob-sec-mods');
            if (rSec) rSec.classList.toggle('upm-mob-hide', tab !== 'roles');
            if (mSec) mSec.classList.toggle('upm-mob-hide', tab !== 'modules');
            return;
        }
        const chev = e.target.closest('.upm-mob-chev');
        if (chev) {
            const tr = chev.closest('tr');
            if (tr) tr.classList.toggle('upm-mob-collapsed');
            return;
        }
        const uAcc = e.target.closest('[data-uform-acc]');
        if (uAcc) {
            const card = uAcc.closest('.uform-details-card');
            if (card) {
                const collapsed = card.classList.toggle('mob-collapsed');
                uAcc.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
            }
            return;
        }
        const uModTgl = e.target.closest('[data-uform-mod-toggle]');
        if (uModTgl) {
            const tr = uModTgl.closest('tr');
            if (tr) tr.classList.toggle('mob-open');
            return;
        }
        const udExp = e.target.closest('[data-ud-expand]');
        if (udExp) {
            const card = document.getElementById('ud-perm-card');
            if (card) {
                const isExp = card.classList.toggle('mob-expanded');
                const sp = udExp.querySelector('span');
                if (sp) sp.textContent = isExp ? 'Show fewer modules' : `View all ${MODULE_DEFS.length} modules`;
            }
            return;
        }
        const fBtn = e.target.closest('[data-usr-filter-open]');
        if (fBtn) {
            e.stopPropagation();
            const existing = document.getElementById('usr-mob-filter-pop');
            if (existing) { existing.remove(); return; }
            const pop = document.createElement('div');
            pop.id = 'usr-mob-filter-pop';
            pop.className = 'sm-menu usr-mob-filter-pop';
            const opts = [
                { v: 'all', label: 'All access levels' },
                { v: 'full', label: 'Full access' },
                { v: 'partial', label: 'Partial access' },
                { v: 'none', label: 'No access' }
            ];
            pop.innerHTML = opts.map(o => `<button type="button" data-usr-access-pick="${o.v}" class="${USR_ACCESS === o.v ? 'on' : ''}">${esc(o.label)}</button>`).join('');
            document.body.appendChild(pop);
            const r = fBtn.getBoundingClientRect();
            const pw = 196;
            pop.style.width = pw + 'px';
            pop.style.left = Math.max(12, Math.min(r.right - pw, document.documentElement.clientWidth - pw - 12)) + 'px';
            pop.style.top = (r.bottom + 8) + 'px';
            return;
        }
        const pick = e.target.closest('[data-usr-access-pick]');
        if (pick) {
            USR_ACCESS = pick.dataset.usrAccessPick || 'all';
            const pop = document.getElementById('usr-mob-filter-pop');
            if (pop) pop.remove();
            render(true);
            return;
        }
        const pop = document.getElementById('usr-mob-filter-pop');
        if (pop && !e.target.closest('#usr-mob-filter-pop')) pop.remove();
    });
    document.addEventListener('change', e => {
        if (e.target && e.target.closest('#user-editor-form') && /^mod_.*_enabled$/.test(e.target.name || '')) {
            const cntEl = document.getElementById('uform-mob-cnt');
            if (cntEl) {
                const cnt = document.querySelectorAll('#user-editor-form input[name^="mod_"][name$="_enabled"]:checked').length;
                cntEl.textContent = String(cnt);
            }
        }
    });
    document.addEventListener('input', e => {
        if (e.target && e.target.id === 'usr-mob-search-input') {
            USR_Q = e.target.value;
            const pos = e.target.selectionStart;
            render(true);
            const ni = document.getElementById('usr-mob-search-input');
            if (ni) {
                ni.focus();
                try { ni.setSelectionRange(pos, pos); } catch (_) {}
            }
        }
    });
}


const rr = () => { if (V.k !== '' && !/\/(new|edit)/.test(V.page)) render(true); };

function noAccessPage(label) {
    const back = typeof firstAllowedRoute === 'function' ? firstAllowedRoute() : 'overview';
    return `<div class="pg">
        <div class="panel pad" style="max-width:460px;margin:48px auto;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px">
            <span style="width:48px;height:48px;border-radius:14px;background:#fef2f2;color:#dc2626;display:grid;place-items:center">${ic('lock') || ic('gear')}</span>
            <h1 style="margin:0;font-size:20px;font-weight:800">Access restricted</h1>
            <p class="mu" style="margin:0">You don't have permission to access ${esc(label || 'this page')}.</p>
            <button type="button" class="btn pri" data-act="nav" data-p="${esc(back)}" style="margin-top:6px">Go back</button>
        </div>
    </div>`;
}

function subPage(p) {
    if (p === 'notifications') return canAccess('overview', 'view') ? notifPage() : noAccessPage('Notifications');
    if (p === 'activity') return canAccess('overview', 'view') ? actPage() : noAccessPage('Activity');
    const a = p.split('/');
    if (a[0] === 'automations') {
        if (!canAccess('automations', 'view')) return noAccessPage('Engagements');
        if (a[1] === 'templates' && a[2] === 'new') return canAccess('automations', 'edit') ? newTemplatePage() : noAccessPage('New template');
        if (a[1] === 'templates' && a[2]) return templateDetailPage(a[2]);
        if (a[1] === 'broadcasts' && a[2] === 'new') return canAccess('automations', 'edit') ? newBroadcastPage(a[3]) : noAccessPage('New broadcast');
        if (a[1] === 'account') return waAccountPage();
    }
    if (a[0] === 'users') {
        if (!canAccess('users', 'view')) return noAccessPage('Users');
        if (a[1] === 'new') return canAccess('users', 'edit') ? userFormPage() : noAccessPage('Add user');
        if (a[1] === 'edit' && a[2]) return canAccess('users', 'edit') ? userFormPage(a[2]) : noAccessPage('Edit user');
        if (a[1]) return userDetailPage(a[1]);
    }
    if (a[0] === 'customers') {
        if (!canAccess('customers', 'view')) return noAccessPage('Customers');
        if (a[1] === 'new') return canAccess('customers', 'edit') ? custFormPage() : noAccessPage('Add customer');
        if (a[1] === 'edit') return canAccess('customers', 'edit') ? custFormPage(a[2]) : noAccessPage('Edit customer');
        if (a[1]) return custPage(a[1]);
    }
    if (a[0] === 'products') {
        if (!canAccess('products', 'view')) return noAccessPage('AC Products');
        if (a[1] === 'new') return canAccess('products', 'edit') ? prodFormPage() : noAccessPage('Add AC model');
        if (a[1] === 'edit') return canAccess('products', 'edit') ? prodFormPage(a[2]) : noAccessPage('Edit AC model');
        if (a[1] === 'catalog') return catalogModelPage();
        if (a[1]) return prodPage(a[1]);
    }
    if (a[0] === 'sales') {
        if (!canAccess('sales', 'view')) return noAccessPage('Sales');
        if (a[1] === 'new') return canAccess('sales', 'edit') ? saleFormPage() : noAccessPage('New sale');
        if (a[1] === 'edit') return canAccess('sales', 'edit') ? saleFormPage(a[2]) : noAccessPage('Edit sale');
        if (a[1]) return saleDetailPage(a[1]);
    }
    if (a[0] === 'invoices' && a[1]) return canAccess('invoices', 'view') ? invPage(a[1]) : noAccessPage('Invoices');
    return null;
}

function newM() {
    const items = [];
    if (canAccess('sales', 'edit')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="sales/new">${ic('cart')} Record AC Sale</button>`);
    if (canAccess('customers', 'edit')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="customers/new">${ic('users')} Add Customer</button>`);
    if (canAccess('products', 'edit')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="products/new">${ic('wind')} Add AC Model</button>`);
    if (canAccess('calendar', 'view')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="calendar">${ic('cal')} Service Calendar</button>`);
    if (!items.length) return toast('No quick actions available for your role', 'er');
    modal(`<h1>+ New Action</h1>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0">
        ${items.join('')}
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Close</button>
    </div>`);
}

function nf(back, type) {
    return `<div class="pg">
        <nav class="bc mu"><button class="lnk" data-act="nav" data-p="${back}">${back}</button> / Not found</nav>
        <div class="ph"><div><h1>${type || 'Page'} not found</h1><p>The requested record does not exist or was deleted.</p></div></div>
        <div class="panel pad"><button class="btn pri" data-act="nav" data-p="${back}">Back to ${back}</button></div>
    </div>`;
}

function listPage(k) {
    const def = P[k];
    if (!def) return nf('overview', 'Page');
    let rows = def.rows();

    if (V.f && V.f !== 'All' && def.chip) {
        rows = rows.filter(r => def.chip(r, V.f));
    }
    if (V.q.trim()) {
        const q = V.q.toLowerCase().trim();
        rows = rows.filter(r => JSON.stringify(r).toLowerCase().includes(q));
    }

    const total = rows.length;
    const pageRows = rows.slice(V.p * 25, (V.p + 1) * 25);

    return `<div class="pg">
    <div class="ph">
        <div>
            <h1>${esc(def.t)}</h1>
            <p>${esc(def.s)}</p>
        </div>
        ${def.add ? `<button class="btn pri" data-act="${def.add[1]}">${ic('plus')}${esc(def.add[0])}</button>` : ''}
    </div>

    <div class="bar">
        <div class="sb">${ic('search')}<input id="lq" placeholder="Search ${esc(def.t).toLowerCase()}..." value="${esc(V.q)}" aria-label="Search"></div>
        ${def.chips ? `<div class="chips">
            ${def.chips.map(c => `<button class="chip${V.f === c ? ' on' : ''}" data-act="chip" data-v="${c}">${c}</button>`).join('')}
        </div>` : ''}
    </div>

    <div class="panel">
        <div class="tw">
            <table class="tbl">
                <thead>
                    <tr>
                        ${def.cols.map(c => `<th>${c[0]}</th>`).join('')}
                    </tr>
                </thead>
                <tbody id="tb">
                    ${pageRows.map(r => `
                        <tr style="cursor:pointer" data-act="open-row" data-k="${k}" data-id="${r.id}">
                            ${def.cols.map(c => `<td data-label="${esc(c[0])}"${['Status', 'Permissions', 'Available Stock'].includes(c[0]) ? ' data-status="1"' : ''}>${c[1](r)}</td>`).join('')}
                        </tr>
                    `).join('') || `<tr><td colspan="${def.cols.length}" class="empty">No records found matching filter</td></tr>`}
                </tbody>
            </table>
        </div>
    </div>
</div>`;
}

function render(keep) {
    const main = $('#main');
    if (!main) return;
    const p0 = V.page || 'overview';
    const p = p0.split('/')[0];
    document.body.classList.toggle('is-overview', p === 'overview');

    const nv = $('#nv');
    if (nv) {
        const unreadNCount = notifs().filter(n => !isRd(n.id)).length;
        const allowedNav = NAV.filter(n => canViewRoute(n[0]));
        nv.innerHTML = allowedNav.map((n, i) => {
            const bdg = (n[0] === 'notifications' && unreadNCount > 0) ? `<span class="nav-bdg">${unreadNCount > 9 ? '9+' : unreadNCount}</span>` : '';
            return (n[3] != (allowedNav[i - 1] || [])[3] ? '<div class="gh lb">' + esc(n[3]) + '</div>' : '') + `<button class="ni${n[0] == p ? ' on' : ''}" data-act="nav" data-p="${n[0]}" title="${esc(n[1])}"${n[0] == p ? ' aria-current="page"' : ''}>${ic(n[2])}<span class="lb">${esc(n[1])}</span>${bdg}</button>`;
        }).join('');
    }

    const ub = $('#user-badge');
    if (ub && currentUser) {
        ub.innerHTML = `<span class="av" title="${esc(currentUser.name)}">${esc(ini(currentUser.name))}</span><div class="lb us-info"><b title="${esc(currentUser.name)}">${esc(currentUser.name)}</b><small title="${esc(currentUser.email)}">${esc(currentUser.email)}</small></div><button class="ib lb" data-act="logout" aria-label="Sign out" title="Sign out">${ic('logout')}</button>`;
    }

    const bn = $('#bn');
    if (bn) {
        const bagSvg = `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/><path d="M9 11a3 3 0 0 0 6 0"/></svg>`;
        const bnItems = [
            ['overview', 'Home', ic('home')],
            ['sales', 'Sales', bagSvg],
            ['calendar', 'Calendar', ic('cal')],
            ['customers', 'Customers', ic('users')]
        ].filter(n => canViewRoute(n[0]));
        bn.innerHTML = bnItems.map(n => `<button class="${n[0] == p ? 'on' : ''}" data-act="nav" data-p="${n[0]}">${n[2]}<span>${n[1]}</span></button>`).join('') + `<button data-act="mob-more">${ic('more')}<span>More</span></button>`;
    }

    syncSidebarToggle();
try {
    const savedAccent = localStorage.getItem('mp-accent');
    if (savedAccent) document.documentElement.setAttribute('data-accent', savedAccent);
} catch (err) { }
    const canAnyNew = canAccess('sales', 'edit') || canAccess('customers', 'edit') || canAccess('products', 'edit') || canAccess('calendar', 'view');
    const nb = $('#nb'); if (nb) { nb.innerHTML = ic('plus') + '<span class="cl">New</span>'; nb.style.display = canAnyNew ? '' : 'none'; }
    const bl = $('#bl'); if (bl) { bl.innerHTML = ic('bell') + bellBdg(); bl.style.display = canAccess('overview', 'view') ? '' : 'none'; }
    const th = $('#th'); if (th) th.innerHTML = ic('moon');
    const ab = $('#ab'); if (ab) { ab.innerHTML = ic('pulse'); ab.style.display = canAccess('overview', 'view') ? '' : 'none'; }

    const sub = (window.API && typeof window.API.isRouteLoading === 'function' && window.API.isRouteLoading(p0)) ? null : subPage(p0);
    if (window.API && typeof window.API.isRouteLoading === 'function' && window.API.isRouteLoading(p0) && typeof skeletonPage === 'function') {
        main.innerHTML = skeletonPage(p0);
    } else if (!canViewRoute(p0)) {
        main.innerHTML = noAccessPage((NAV.find(n => n[0] === p) || [])[1] || p);
    } else if (sub) {
        main.innerHTML = sub;
    } else if (p === 'products') {
        main.innerHTML = productsListPage();
    } else if (p === 'customers') {
        main.innerHTML = customersListPage();
    } else if (p === 'invoices') {
        main.innerHTML = invoicesListPage();
    } else if (p === 'users') {
        main.innerHTML = usersListPage();
    } else if (p === 'sales') {
        main.innerHTML = salesPage();
    } else if (p === 'overview') {
        main.innerHTML = overview();
    } else if (p === 'calendar') {
        main.innerHTML = calendar();
    } else if (p === 'reports') {
        main.innerHTML = reports();
    } else if (p === 'settings') {
        main.innerHTML = settings();
    } else if (p === 'automations') {
        main.innerHTML = automationsPage();
    } else if (P[p]) {
        main.innerHTML = listPage(p);
    } else {
        main.innerHTML = overview();
    }

    npRef();
    if (keep) {
        const pgEl = main.querySelector('.pg');
        if (pgEl) {
            pgEl.classList.add('no-anim');
            pgEl.querySelectorAll('.ntp-tbl tbody, .sm-tbl tbody, .cul-tbl tbody, .acp-tbl tbody, .inv-tbl tbody, .au-tbl tbody, .trv-tbl tbody, .tplv-body, .act-groups, .sc-main, .rp-grid, .mpd-srv-tbl tbody').forEach(el => {
                el.classList.add('mp-tab-fade');
            });
        }
    }
    if (typeof nsfInitCustomSelects === 'function') nsfInitCustomSelects();
    if (!keep) window.scrollTo(0, 0);
}

function go(p, f, q) {
    if (DIRTY && !confirm('You have unsaved changes. Leave this page?')) return;
    DIRTY = false;
    smCloseMenu();
    npClose();
    adClose();
    if (typeof mpHideTip === 'function') mpHideTip();
    V.k = ['overview', 'calendar', 'reports', 'settings', 'sales', 'notifications', 'activity', 'automations'].includes(p.split('/')[0]) ? '' : p.split('/')[0];
    V.f = f || 'All';
    V.q = q || '';
    V.p = 0;
    V.page = p;
    location.hash = p;
    render();
    if (window.API && typeof window.API.ensureRouteData === 'function') {
        window.API.ensureRouteData(p, true);
    }
}

function act(a, e) {
    const d = a.dataset;
    switch (d.act) {
        case 'ovl':
            if (e && e.target !== a) return;
            return closeM();
        case 'close':
            return closeM();
        case 'close-np':
            return npClose();
        case 'menu':
            if (innerWidth <= 820) {
                $('#app').classList.toggle('dr');
            } else {
                $('#app').classList.toggle('col');
                syncSidebarToggle();
try {
    const savedAccent = localStorage.getItem('mp-accent');
    if (savedAccent) document.documentElement.setAttribute('data-accent', savedAccent);
} catch (err) { }
            }
            return;
        case 'drawer':
            return $('#app').classList.remove('dr');
        case 'nav':
            $('#app').classList.remove('dr');
            return go(d.p);
        case 'nav-close':
            closeM();
            $('#app').classList.remove('dr');
            return go(d.p);
        case 'theme': {
            const r = document.documentElement;
            const next = r.dataset.theme === 'dark' ? 'light' : 'dark';
            r.dataset.theme = next;
            SS().theme = next;
            save();
            return;
        }
        case 'stg-accent': {
            const accent = d.v || 'indigo';
            document.documentElement.setAttribute('data-accent', accent);
            try { localStorage.setItem('mp-accent', accent); } catch (err) { }
            document.querySelectorAll('.stg-swatch').forEach(btn => {
                btn.classList.toggle('on', btn.dataset.v === accent);
            });
            toast('Theme colour updated', 'ok');
            return;
        }
        case 'bell':
            return npToggle();
        case 'actd':
            return adToggle();
        case 'adx':
            return adClose();
        case 'new':
            return newM();
        case 'chip':
            V.f = d.v;
            V.p = 0;
            return render(true);
        case 'mp-page': {
            const pk = d.pk;
            const pv = parseInt(d.pv, 10);
            if (pk && !isNaN(pv) && pv >= 1) {
                MP_PAGES[pk] = pv;
                render(true);
            }
            return;
        }
                case 'rep-range':
            REP_RANGE = d.v;
            return render(true);
        case 'export': {
            const u = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
            const l = document.createElement('a');
            l.href = u;
            l.download = 'mobile-point-data-backup.json';
            l.click();
            toast('Backup exported successfully');
            return;
        }
        case 'notif-filter':
            V.notifFilter = d.v;
            return render(true);
        case 'notif-sort':
            V.notifSort = V.notifSort === 'desc' ? 'asc' : 'desc';
            return render(true);
        case 'act-filter':
            V.actFilter = d.v;
            return render(true);
        case 'sales-chip':
            SF = d.v;
            return render(true);
        case 'sm-kpi':
            if (d.k === 'all') { SM_INST = 'all'; SM_SRV = 'all'; }
            else if (d.k === 'installed') { SM_INST = 'installed'; SM_SRV = 'all'; }
            else if (d.k === 'pending') { SM_INST = 'pending'; SM_SRV = 'all'; }
            else if (d.k === 'due30') { SM_INST = 'all'; SM_SRV = 'due30'; }
            return render(true);
        case 'sm-more':
            return smOpenMenu(a, d.id);
        case 'sm-act': {
            smCloseMenu();
            const s = sale(d.id);
            if (!s) return;
            if (d.op === 'view' || d.op === 'docs') return go('sales/' + s.id);
            if (d.op === 'edit') return go('sales/edit/' + s.id);
            if (d.op === 'inv') return go('invoices/' + s.invId);
            if (d.op === 'hist') { CAL_FILTER = 'all'; return go('calendar'); }
            if (d.op === 'wa') return waRemindM(s.id, s.srv1Status !== 'Completed' ? '1' : '2');
            if (d.op === 'inst') {
                modal(`<h1>Update installation</h1>
                    <p class="mu" style="margin-top:4px">${esc(s.id)} · ${esc(s.custName)} · ${esc(s.brand)} ${esc(s.model)}</p>
                    <label style="display:block;margin:14px 0">Installation date
                        <input id="sm-inst-date-inp" type="date" value="${esc(s.installDate || D(0))}">
                    </label>
                    <div class="acts">
                        <button type="button" class="btn" data-act="close">Cancel</button>
                        <button type="button" class="btn pri" data-act="sm-inst-save" data-id="${esc(s.id)}">Save date</button>
                    </div>`);
                return;
            }
            return;
        }
        case 'sm-inst-save': {
            const s = sale(d.id);
            const inp = $('#sm-inst-date-inp');
            if (s && inp) {
                const newDate = inp.value;
                s.installDate = newDate;
                if (window.API && window.API.isReady) {
                    window.API.sales.update(s.id, { installDate: newDate || null }).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Installation date updated', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update date', 'er'));
                } else {
                    save();
                    toast('Installation date updated', 'ok');
                    render(true);
                }
                closeM();
            }
            return;
        }
        case 'sd-srv-more':
            return sdOpenSrvMenu(a, d.id, d.type);
        case 'sd-srv-wa':
            smCloseMenu();
            return waRemindM(d.id, d.type);
        case 'sd-srv-mark': {
            smCloseMenu();
            const s = sale(d.id);
            if (s) {
                const num = d.type === '1' ? 1 : 2;
                const nextStatus = (num === 1 ? s.srv1Status : s.srv2Status) === 'Completed' ? 'Upcoming' : 'Completed';
                const doneDate = nextStatus === 'Completed' ? D(0) : null;
                if (num === 1) {
                    s.srv1Status = nextStatus;
                    s.srv1DoneDate = doneDate || '';
                } else {
                    s.srv2Status = nextStatus;
                    s.srv2DoneDate = doneDate || '';
                }
                if (window.API && window.API.isReady) {
                    window.API.sales.updateService(s.id, num, { status: nextStatus, doneDate }).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Service milestone updated', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update service', 'er'));
                } else {
                    save();
                    toast('Service milestone updated', 'ok');
                    render(true);
                }
            }
            return;
        }
        case 'sd-upload-trigger': {
            const fi = $('#sd-file-input');
            if (fi) fi.click();
            return;
        }
        case 'sd-doc-del': {
            const s = sale(d.id);
            const idx = +d.idx;
            if (s && s.images && !isNaN(idx)) {
                const target = s.images[idx];
                if (window.API && window.API.isReady && target && typeof target === 'object' && target.id) {
                    window.API.sales.deleteImage(s.id, target.id).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Document removed');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to delete document', 'er'));
                } else {
                    s.images.splice(idx, 1);
                    save();
                    toast('Document removed');
                    render(true);
                }
            }
            return;
        }
        case 'sd-note-toggle': {
            const v = $('#sd-note-view');
            const ed = $('#sd-note-editor');
            if (v && ed) {
                const opening = ed.style.display === 'none';
                ed.style.display = opening ? 'flex' : 'none';
                v.style.display = opening ? 'none' : 'block';
                if (opening) {
                    const inp = $('#sd-note-input');
                    if (inp) inp.focus();
                }
            }
            return;
        }
        case 'sd-note-cancel': {
            const v = $('#sd-note-view');
            const ed = $('#sd-note-editor');
            if (v && ed) {
                ed.style.display = 'none';
                v.style.display = 'block';
            }
            return;
        }
        case 'sd-note-save': {
            const s = sale(d.id);
            const inp = $('#sd-note-input');
            if (s && inp) {
                const notes = inp.value.trim();
                s.notes = notes;
                if (window.API && window.API.isReady) {
                    window.API.sales.update(s.id, { notes }).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Internal note saved', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to save note', 'er'));
                } else {
                    save();
                    toast('Internal note saved', 'ok');
                    render(true);
                }
            }
            return;
        }
        case 'pd-tab':
            PD_TAB = d.v;
            return render(true);
        case 'cul-tab':
            CUL_TAB = d.v;
            return render(true);
        case 'cul-sort':
            CUL_SORT = CUL_SORT === 'asc' ? 'desc' : 'asc';
            return render(true);
        case 'inv-tab':
            INV_TAB = d.v;
            return render(true);
        case 'usr-tab':
            USR_TAB = d.v;
            return render(true);
        case 'usr-more':
            return usrOpenMenu(a, d.id);
        case 'usr-toggle-status': {
            smCloseMenu();
            if (!canAccess('users', 'edit')) return toast('No permission to edit users', 'er');
            const u = (S.users || []).find(x => x.id === d.id);
            if (u) {
                const nextStatus = u.status === 'Active' ? 'Inactive' : 'Active';
                if (window.API && window.API.isReady) {
                    window.API.users.update(u.id, { status: nextStatus }).then(updated => {
                        const i = S.users.findIndex(x => x.id === u.id);
                        if (i >= 0) S.users[i] = updated;
                        toast(updated.name + ' marked ' + updated.status, 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update status', 'er'));
                } else {
                    u.status = nextStatus;
                    save();
                    toast(u.name + ' marked ' + u.status);
                    render(true);
                }
            }
            return;
        }
        case 'usr-delete': {
            smCloseMenu();
            if (!canAccess('users', 'delete')) return toast('No permission to delete users', 'er');
            const u = (S.users || []).find(x => x.id === d.id);
            if (!u) return;
            if (currentUser && currentUser.id === u.id) return toast('You cannot delete your own account', 'er');
            modal(`<h1>Delete user</h1>
                <p class="mu" style="margin:10px 0 18px">Are you sure you want to delete <b>${esc(u.name)}</b> (${esc(u.email)})? This will remove their access immediately.</p>
                <div class="acts">
                    <button type="button" class="btn" data-act="close">Cancel</button>
                    <button type="button" class="btn" style="background:#dc2626;color:#fff;border-color:#dc2626" data-act="usr-delete-confirm" data-id="${esc(u.id)}">Delete user</button>
                </div>`);
            return;
        }
        case 'usr-delete-confirm': {
            if (!canAccess('users', 'delete')) return toast('No permission to delete users', 'er');
            const uid = d.id;
            const u = (S.users || []).find(x => x.id === uid);
            if (!u) return closeM();
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Deleting...');
                window.API.users.remove(uid).then(() => {
                    S.users = (S.users || []).filter(x => x.id !== uid);
                    closeM();
                    toast(u.name + ' deleted', 'ok');
                    go('users');
                }).catch(err => {
                    toast(err.message || 'Failed to delete user', 'er');
                    if (typeof setBtnLoading === 'function') setBtnLoading(a, false);
                });
            } else {
                S.users = (S.users || []).filter(x => x.id !== uid);
                save();
                closeM();
                toast(u.name + ' deleted');
                go('users');
            }
            return;
        }
        case 'inv-export':
            return invExportCsv();
        case 'inv-more':
            return invOpenMenu(a, d.id);
        case 'inv-act': {
            smCloseMenu();
            const inv = (S.invoices || []).find(x => x.id === d.id);
            if (!inv) return;
            const c = cust(inv.cid) || {};
            if (d.op === 'view' || d.op === 'warranty') return go('invoices/' + inv.id);
            if (d.op === 'print') {
                go('invoices/' + inv.id);
                setTimeout(() => window.print(), 220);
                return;
            }
            if (d.op === 'wa') {
                const ph = (c.phone || '').replace(/\D/g, '');
                if (ph) {
                    const txt = `Hello ${c.name || ''}, thank you for choosing ${S.set.store}. Your invoice ref is ${inv.id} for ${inv.brand} ${inv.model} (S/N: ${inv.sn}).`;
                    window.open('https://wa.me/' + ph + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
                }
                return;
            }
            if (d.op === 'sale' && inv.saleId) return go('sales/' + inv.saleId);
            if (d.op === 'cust' && inv.cid) return go('customers/' + inv.cid);
            return;
        }
        case 'pf-toggle-brand': {
            PF_BRAND_CUSTOM = !PF_BRAND_CUSTOM;
            const wrap = $('#pf-brand-sel-wrap');
            const inp = $('#pf-brand-input');
            if (wrap) wrap.style.display = PF_BRAND_CUSTOM ? 'none' : 'flex';
            if (inp) {
                inp.style.display = PF_BRAND_CUSTOM ? 'block' : 'none';
                if (PF_BRAND_CUSTOM) {
                    inp.value = '';
                    inp.focus();
                }
            }
            a.innerHTML = PF_BRAND_CUSTOM ? 'Select brand' : `${ic('plus')} New brand`;
            return;
        }
        case 'pf-del-sn': {
            const idx = +d.idx;
            if (!isNaN(idx)) {
                PF_SERIALS.splice(idx, 1);
                pfRenderChips();
            }
            return;
        }
        case 'pd-copy-sn': {
            const sn = d.sn || '';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(sn).then(() => toast('Serial copied: ' + sn, 'ok')).catch(() => toast('Serial: ' + sn));
            } else {
                toast('Serial: ' + sn);
            }
            return;
        }
        case 'pd-record-sale': {
            const pid = d.pid || '';
            const sn = d.sn || '';
            go('sales/new');
            setTimeout(() => {
                const ps = $('#sale-prod-select');
                if (ps && pid) {
                    ps.value = pid;
                    ps.dispatchEvent(new Event('change', { bubbles: true }));
                    const ddVal = ps.closest('.nsf-dd')?.querySelector('.nsf-dd-val');
                    const activeOpt = ps.options[ps.selectedIndex];
                    if (ddVal && activeOpt) ddVal.textContent = activeOpt.textContent.trim();
                }
                const snEl = $('#sp_sn');
                if (snEl && sn) snEl.value = sn;
            }, 30);
            return;
        }
        case 'dash-srv-filter':
            DB_SRV_FILTER = d.v;
            return render(true);
        case 'dash-range-toggle': {
            const wrap = $('#mpd-range-wrap');
            if (!wrap) return;
            const open = wrap.classList.toggle('open');
            a.setAttribute('aria-expanded', open ? 'true' : 'false');
            return;
        }
        case 'dash-range-set':
            DB_RANGE = d.v;
            return render(true);
        case 'dash-range-toggle-mob': {
            const opts = [
                ['all', 'All time'],
                ['today', 'Today'],
                ['7d', 'Last 7 days'],
                ['30d', 'Last 30 days'],
                ['month', 'This month'],
                ['90d', 'Last 90 days'],
                ['year', 'This year']
            ];
            const idx = opts.findIndex(x => x[0] === DB_RANGE);
            DB_RANGE = opts[(idx + 1) % opts.length][0];
            return render(true);
        }
        case 'mob-more':
            return openMobMore();
        case 'mob-more-close':
            if (e && e.target !== a && !a.classList.contains('mpd-more-x')) return;
            return closeMobMore();
        case 'mob-more-nav':
            closeMobMore();
            return go(d.p);
        case 'sm-sort-toggle':
            SM_SORT = SM_SORT === 'oldest' ? 'newest' : 'oldest';
            return render(true);
        case 'sm-mob-date': {
            const wrap = $('#sm-mob-date-wrap');
            if (!wrap) return;
            const open = wrap.classList.toggle('open');
            a.setAttribute('aria-expanded', open ? 'true' : 'false');
            return;
        }
        case 'sm-mob-date-set':
            SM_DATE = d.v;
            return render(true);
        case 'nsf-step-next': {
            const pg = $('#nsf-page');
            if (!pg) return;
            const sn = $('#sp_sn');
            if (sn && !sn.value.trim()) {
                sn.focus();
                return toast('Please enter AC serial number', 'er');
            }
            pg.classList.remove('nsf-step-1');
            pg.classList.add('nsf-step-2');
            const lbl = $('#nsf-mob-step-lbl');
            if (lbl) lbl.textContent = '2 of 2';
            const p2 = $('#nsf-p2');
            if (p2) p2.classList.add('on');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        case 'nsf-step-back': {
            const pg = $('#nsf-page');
            if (pg && pg.classList.contains('nsf-step-2')) {
                pg.classList.remove('nsf-step-2');
                pg.classList.add('nsf-step-1');
                const lbl = $('#nsf-mob-step-lbl');
                if (lbl) lbl.textContent = '1 of 2';
                const p2 = $('#nsf-p2');
                if (p2) p2.classList.remove('on');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            return go('sales');
        }
        case 'nsf-cam-trigger': {
            const ci = $('#sale-cam-input');
            if (ci) ci.click();
            return;
        }
        case 'nsf-up-trigger': {
            const fi = $('#sale-file-input');
            if (fi) fi.click();
            return;
        }
        case 'sm-mob-filters':
            return openSmMobFilters();
        case 'sm-mf-close':
            if (e && e.target !== a && !a.classList.contains('sm-mf-apply')) return;
            return closeSmMobFilters();
        case 'sm-mf-reset':
            SM_BRANCH = 'all'; SM_INST = 'all'; SM_SRV = 'all'; SM_SORT = 'newest';
            return openSmMobFilters();
        case 'sm-mf-inst':
            SM_INST = d.v;
            return openSmMobFilters();
        case 'sm-mf-srv':
            SM_SRV = d.v;
            return openSmMobFilters();
        case 'sm-mf-dd-toggle': {
            const box = a.closest('.sm-mf-dd');
            if (!box) return;
            const wasOpen = box.classList.contains('open');
            document.querySelectorAll('.sm-mf-dd.open').forEach(el => el.classList.remove('open'));
            if (!wasOpen) box.classList.add('open');
            return;
        }
        case 'sm-mf-branch-set':
            SM_BRANCH = d.v;
            return openSmMobFilters();
        case 'sm-mf-sort-set':
            SM_SORT = d.v;
            return openSmMobFilters();
        case 'sm-mf-apply':
            closeSmMobFilters();
            return render(true);
        case 'focus-search': {
            const si = document.querySelector('#gsb input');
            if (si) {
                si.scrollIntoView({ behavior: 'smooth', block: 'center' });
                si.focus();
            }
            return;
        }
        case 'dash-kpi':
            if (d.target === 'sales') {
                SF = d.filter || 'All';
                return go('sales');
            }
            if (d.target === 'calendar') {
                CAL_FILTER = d.filter || 'all';
                return go('calendar');
            }
            return go(d.target);
        case 'dash-drawer':
            return dashDrawer(d.id, d.type);
        case 'dash-drawer-ovl':
            if (e && e.target !== a) return;
            return closeDashDrawer();
        case 'dash-drawer-close':
            return closeDashDrawer();
        case 'dash-open-sale':
            closeDashDrawer();
            return go('sales/' + d.id);
        case 'dash-mark-srv': {
            const s = sale(d.id);
            if (s) {
                if (d.type === '1') {
                    s.srv1Status = s.srv1Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv1DoneDate = s.srv1Status === 'Completed' ? D(0) : '';
                } else {
                    s.srv2Status = s.srv2Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv2DoneDate = s.srv2Status === 'Completed' ? D(0) : '';
                }
                save();
                toast('Service milestone updated');
                render(true);
                dashDrawer(d.id, d.type);
            }
            return;
        }
        case 'cal':
            if (d.v === 'prev') {
                if (CV === 'month') {
                    const dt = new Date(CD + 'T00:00:00Z');
                    dt.setUTCDate(1);
                    dt.setUTCMonth(dt.getUTCMonth() - 1);
                    CD = dt.toISOString().slice(0, 10);
                } else if (CV === 'week') {
                    CD = cdd(CD, -7);
                } else {
                    CD = cdd(CD, -1);
                }
            } else if (d.v === 'next') {
                if (CV === 'month') {
                    const dt = new Date(CD + 'T00:00:00Z');
                    dt.setUTCDate(1);
                    dt.setUTCMonth(dt.getUTCMonth() + 1);
                    CD = dt.toISOString().slice(0, 10);
                } else if (CV === 'week') {
                    CD = cdd(CD, 7);
                } else {
                    CD = cdd(CD, 1);
                }
            } else if (d.v === 'today') {
                CD = D(0);
            } else {
                CV = d.v;
            }
            return render(true);
        case 'cal-filter':
            CAL_FILTER = d.v;
            return render(true);
        case 'cal-day':
            CD = d.d;
            CV = 'day';
            return render(true);
        case 'open-row':
            if (P[d.k] && P[d.k].open) return P[d.k].open(d.id);
            return;
        case 'sale-cmode': {
            SALE_CUST_MODE = d.v;
            const box = $('#sale-cust-existing-box');
            if (box) box.style.display = d.v === 'existing' ? 'block' : 'none';
            $$e($('#sale-form'), '[data-act="sale-cmode"]').forEach(b => b.classList.toggle('on', b.dataset.v === d.v));
            return;
        }
        case 'sale-pmode': {
            SALE_PROD_MODE = d.v;
            const box = $('#sale-prod-existing-box');
            if (box) box.style.display = d.v === 'existing' ? 'block' : 'none';
            $$e($('#sale-form'), '[data-act="sale-pmode"]').forEach(b => b.classList.toggle('on', b.dataset.v === d.v));
            return;
        }
        case 'nsf-toggle-cust': {
            const fields = $('#sale-cust-fields');
            const summary = $('#sale-cust-summary');
            const selBox = $('#sale-cust-existing-box');
            const goingNew = SALE_CUST_MODE !== 'new';
            SALE_CUST_MODE = goingNew ? 'new' : 'existing';
            if (fields) fields.style.display = goingNew ? 'flex' : 'none';
            if (summary) summary.style.display = goingNew ? 'none' : 'flex';
            if (selBox) selBox.style.display = goingNew ? 'none' : 'flex';
            a.innerHTML = goingNew ? 'Select existing' : `${ic('plus')} New customer`;
            if (goingNew) {
                ['#sc_name', '#sc_phone', '#sc_alt', '#sc_addr', '#sc_loc', '#sc_land', '#sc_pin'].forEach(sel => {
                    const el = $(sel);
                    if (el) el.value = '';
                });
                const nm = $('#sc_name');
                if (nm) nm.focus();
            } else {
                const cs = $('#sale-cust-select');
                if (cs) cs.dispatchEvent(new Event('change', { bubbles: true }));
            }
            return;
        }
        case 'nsf-edit-cust': {
            const fields = $('#sale-cust-fields');
            if (!fields) return;
            const isOpen = fields.style.display === 'flex';
            fields.style.display = isOpen ? 'none' : 'flex';
            if (!isOpen) {
                const ph = $('#sc_phone');
                if (ph) ph.focus();
            }
            return;
        }
        case 'nsf-toggle-prod': {
            const fields = $('#sale-prod-fields');
            const strip = $('#sp-spec-strip');
            const selBox = $('#sale-prod-existing-box');
            const goingNew = SALE_PROD_MODE !== 'new';
            SALE_PROD_MODE = goingNew ? 'new' : 'existing';
            if (fields) fields.style.display = goingNew ? 'flex' : 'none';
            if (strip) strip.style.display = goingNew ? 'none' : 'flex';
            if (selBox) selBox.style.display = goingNew ? 'none' : 'flex';
            a.innerHTML = goingNew ? 'From catalog' : `${ic('plus')} New model`;
            if (goingNew) {
                ['#sp_brand', '#sp_model'].forEach(sel => {
                    const el = $(sel);
                    if (el) el.value = '';
                });
                const br = $('#sp_brand');
                if (br) br.focus();
            } else {
                const ps = $('#sale-prod-select');
                if (ps) ps.dispatchEvent(new Event('change', { bubbles: true }));
            }
            return;
        }
        case 'img-del': {
            e.stopPropagation();
            const idx = +d.idx;
            if (!isNaN(idx)) {
                SALE_IMAGES.splice(idx, 1);
                const g = $('#sale-img-preview-grid');
                if (g) g.innerHTML = renderImageThumbnails();
            }
            return;
        }
        case 'img-lightbox': {
            const idx = +d.idx;
            const item = SALE_IMAGES[idx];
            const src = (item && typeof item === 'object') ? item.url : item;
            if (src) openImgLightbox(src);
            return;
        }
        case 'img-lightbox-view': {
            const src = decodeURIComponent(d.src);
            if (src) openImgLightbox(src);
            return;
        }
        case 'lb-close': {
            if (e && e.target !== a && !a.classList.contains('mp-lb-close')) return;
            const lb = document.getElementById('mp-lb-ov');
            if (lb) lb.remove();
            return;
        }
        case 'auto-edit':
            return autoEditM(d.id);
        case 'auto-toggle': {
            const auto = S.automations.find(x => x.id === d.id);
            if (auto) {
                auto.on = !auto.on;
                if (window.API && window.API.isReady) {
                    window.API.whatsapp.updateAutomation(auto.id, { on: auto.on }).then(() => {
                        toast(auto.name + (auto.on ? ' activated' : ' paused'));
                        render(true);
                    }).catch(err => {
                        auto.on = !auto.on;
                        toast(err.message || 'Failed to update automation', 'er');
                    });
                } else {
                    save();
                    toast(auto.name + (auto.on ? ' activated' : ' paused'));
                    render(true);
                }
            }
            return;
        }
        case 'auto-test': {
            autoTestM(d.id);
            return;
        }
        case 'auto-del': {
            const auto = S.automations.find(x => x.id === d.id);
            if (!auto) return;
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, '');
                window.API.whatsapp.deleteAutomation(d.id).then(() => {
                    S.automations = S.automations.filter(x => x.id !== d.id);
                    if (V.trvOpenId === d.id) V.trvOpenId = '';
                    toast('Trigger deleted', 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Failed to delete trigger', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.automations = S.automations.filter(x => x.id !== d.id);
            if (V.trvOpenId === d.id) V.trvOpenId = '';
            save();
            toast('Trigger deleted', 'ok');
            render(true);
            return;
        }
        case 'auto-send-test-msg': {
            const auto = S.automations.find(x => x.id === d.id);
            const numInput = $('#auto-test-num');
            const phone = numInput ? numInput.value.trim() : '';
            if (!phone) return toast('Enter a recipient WhatsApp number', 'er');
            if (!auto) return;
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Sending...');
                window.API.whatsapp.sendMessage({ phone, tpl: auto.name, text: auto.body }).then(() => {
                    auto.sentCount = (auto.sentCount || 0) + 1;
                    closeM();
                    toast('Test message sent to ' + phone, 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Test send failed', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            auto.sentCount = (auto.sentCount || 0) + 1;
            S.feed.unshift({ id: 'EV' + Date.now(), t: 'Simulated WhatsApp message sent: ' + auto.name, time: 'Just now', k: 'messages', p: 'automations' });
            save();
            closeM();
            toast('Test WhatsApp message sent to ' + phone, 'ok');
            render(true);
            return;
        }
        case 'auto-save': {
            const auto = S.automations.find(x => x.id === d.id);
            const tb = $('#auto-body');
            if (auto && tb) {
                const body = tb.value.trim();
                auto.body = body;
                if (window.API && window.API.isReady) {
                    if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Saving...');
                    window.API.whatsapp.updateAutomation(auto.id, { body }).then(() => {
                        closeM();
                        toast('Automation template saved', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to save template', 'er'))
                      .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                } else {
                    save();
                    closeM();
                    toast('Automation template saved');
                    render(true);
                }
            }
            return;
        }
        case 'wa-tab': {
            V.waTab = d.tab;
            render(true);
            return;
        }
        case 'tpl-filter': {
            V.tplFilter = d.cat;
            render(true);
            return;
        }
        case 'wa-sync': {
            if (!window.API || !window.API.isReady) return toast('API not connected', 'er');
            if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Syncing...');
            window.API.whatsapp.syncTemplates().then(res => {
                S.templates = Array.isArray(res) ? res : (res?.templates || []);
                if (res?.settings) S.whatsapp = res.settings;
                if (S.whatsapp) S.whatsapp.lastSync = 'Just now';
                toast('Synced ' + S.templates.length + ' templates from Meta', 'ok');
                render(true);
            }).catch(err => toast(err.message || 'Failed to sync templates from Meta', 'er'))
              .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
            return;
        }
        case 'wa-acc-save': {
            const nameEl = $('#wa-acc-name');
            const phoneEl = $('#wa-acc-phone');
            const catEl = $('#wa-acc-cat');
            const locEl = $('#wa-acc-loc');
            const wabaEl = $('#wa-acc-waba');
            const phoneIdEl = $('#wa-acc-phoneid');
            const tokenEl = $('#wa-acc-token');
            const payload = { connected: true };
            if (nameEl && nameEl.value) payload.displayName = nameEl.value.trim();
            if (phoneEl && phoneEl.value) payload.phone = phoneEl.value.trim();
            if (catEl && catEl.value) payload.category = catEl.value.trim();
            if (locEl && locEl.value) payload.locality = locEl.value.trim();
            if (wabaEl && wabaEl.value) payload.wabaId = wabaEl.value.trim();
            if (phoneIdEl && phoneIdEl.value) payload.phoneNumberId = phoneIdEl.value.trim();
            if (tokenEl && tokenEl.value) payload.apiKey = tokenEl.value.trim();
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Saving...');
                window.API.whatsapp.updateSettings(payload).then(updated => {
                    S.whatsapp = updated;
                    toast('WhatsApp Business connection verified & saved', 'ok');
                    if (V.page === 'automations/account') go('automations');
                    else render(true);
                }).catch(err => toast(err.message || 'Failed to save WhatsApp settings', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            if (S.whatsapp) Object.assign(S.whatsapp, payload, { lastSync: 'Just now' });
            save();
            toast('WhatsApp Business connection verified & saved', 'ok');
            if (V.page === 'automations/account') go('automations');
            else render(true);
            return;
        }
        case 'wa-acc-ping': {
            toast('WhatsApp Business API ping test successful (42ms, Status 200 OK)', 'ok');
            return;
        }
        case 'wa-acc-disc': {
            if (S.whatsapp) S.whatsapp.connected = false;
            save();
            toast('WhatsApp Business number disconnected');
            render(true);
            return;
        }
        case 'wa-acc-send-test': {
            const numEl = $('#wa-test-acc-phone');
            const testNum = numEl && numEl.value.trim() ? numEl.value.trim() : (S.whatsapp ? S.whatsapp.phone : '');
            if (!testNum) return toast('Enter a recipient WhatsApp number', 'er');
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Sending...');
                window.API.whatsapp.sendMessage({ phone: testNum, tpl: 'Connection Test', text: 'WhatsApp connection test from Mobile Point AC Care.' }).then(() => {
                    toast('Test message sent to ' + testNum, 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Test send failed', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.feed.unshift({
                id: 'EV' + Date.now(),
                t: 'Live WhatsApp connection test sent to ' + testNum,
                time: 'Just now',
                k: 'messages',
                p: 'automations'
            });
            save();
            toast('Test message delivered to ' + testNum + ' (200 OK)', 'ok');
            render(true);
            return;
        }
        case 'wa-acc-toggle-mode': {
            V.waMode = d.mode || (V.waMode === 'custom' ? 'direct' : 'custom');
            render(true);
            return;
        }
        case 'wa-save-conn': {
            const nameEl = $('#wa-gw-name');
            const phoneEl = $('#wa-gw-phone');
            if (S.whatsapp) {
                if (nameEl && nameEl.value) S.whatsapp.displayName = nameEl.value.trim();
                if (phoneEl && phoneEl.value) S.whatsapp.phone = phoneEl.value.trim();
                S.whatsapp.connected = true;
                S.whatsapp.lastSync = 'Just now';
            }
            save();
            toast('Gateway settings saved successfully', 'ok');
            render(true);
            return;
        }
        case 'wa-var-pill': {
            const tag = d.tag;
            const tb = $('#tpl-body');
            if (tb && tag) {
                const start = tb.selectionStart || tb.value.length;
                const end = tb.selectionEnd || tb.value.length;
                tb.value = tb.value.substring(0, start) + tag + tb.value.substring(end);
                tb.focus();
                tb.selectionStart = tb.selectionEnd = start + tag.length;
                updateTplPageLivePreview();
            }
            return;
        }
        case 'wa-add-tpl-btn': {
            const list = $('#tpl-btn-list');
            if (!list) return;
            const count = list.querySelectorAll('.ct-btn-row').length;
            if (count >= 10) return toast('Meta allows a maximum of 10 buttons per template', 'er');
            list.insertAdjacentHTML('beforeend', tplBtnRowHtml({ type: 'QUICK_REPLY', text: '' }, count));
            if (typeof nsfInitCustomSelects === 'function') nsfInitCustomSelects(list.lastElementChild);
            updateTplPageLivePreview();
            return;
        }
        case 'wa-rm-tpl-btn': {
            const row = a.closest('.ct-btn-row');
            if (row) {
                row.remove();
                updateTplPageLivePreview();
            }
            return;
        }
        case 'wa-submit-tpl': {
            const nameEl = $('#tpl-name');
            const catEl = $('#tpl-cat');
            const langEl = $('#tpl-lang');
            const hdrEl = $('#tpl-hdr');
            const bodyEl = $('#tpl-body');
            const ftrEl = $('#tpl-ftr');
            const evtEl = $('#tpl-event');
            const leadEl = $('#tpl-lead');
            if (!nameEl || !bodyEl) return;
            const eventKey = evtEl ? (evtEl.value || null) : null;
            const leadDays = (eventKey === 'srv1_due' || eventKey === 'srv2_due') && leadEl ? Math.max(0, Math.min(90, parseInt(leadEl.value, 10) || 14)) : null;
            const tName = nameEl.value.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
            if (!tName) return toast('Template identifier is required', 'er');
            const rawBody = bodyEl.value.trim();
            if (!rawBody) return toast('Message body text cannot be empty', 'er');

            const friendlyToKey = {
                customer_name: 'customer.name',
                name: 'customer.name',
                brand: 'sale.brand',
                model: 'sale.model',
                serial_number: 'sale.sn',
                sn: 'sale.sn',
                due_date: 'sale.srv1Date',
                date: 'sale.srv1Date',
                install_date: 'sale.installDate',
                store_name: 'store.name',
                store: 'store.name',
                shop_phone: 'store.phone',
                branch: 'store.branch'
            };
            const variableMap = [];
            const metaBody = rawBody.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (match, token) => {
                const lower = token.toLowerCase();
                if (/^\d+$/.test(lower)) return match;
                const mapped = friendlyToKey[lower] || lower;
                variableMap.push(mapped);
                return `{{${variableMap.length}}}`;
            });

            const btns = typeof collectTplButtons === 'function' ? collectTplButtons() : [];
            const phoneCount = btns.filter(b => b.type === 'PHONE_NUMBER').length;
            const urlCount = btns.filter(b => b.type === 'URL').length;
            if (phoneCount > 1) return toast('Meta allows at most 1 Phone call button', 'er');
            if (urlCount > 2) return toast('Meta allows at most 2 Website URL buttons', 'er');

            const payload = {
                name: tName,
                cat: catEl ? catEl.value : 'UTILITY',
                lang: langEl ? langEl.value : 'en_US',
                header: hdrEl ? hdrEl.value.trim() : '',
                body: metaBody,
                footer: ftrEl ? ftrEl.value.trim() : '',
                buttons: btns,
                variableMap,
                eventKey,
                leadDays
            };

            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Submitting...');
                window.API.whatsapp.createTemplate(payload).then(created => {
                    S.templates.unshift(created);
                    toast('Template "' + created.name + '" submitted to Meta (' + created.status + ')', 'ok');
                    V.waTab = 'templates';
                    go('automations');
                }).catch(err => toast(err.message || 'Failed to submit template to Meta', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.templates.unshift({ id: 'tpl_' + Date.now(), status: 'PENDING', ...payload });
            save();
            toast('Template "' + tName + '" saved', 'ok');
            V.waTab = 'templates';
            go('automations');
            return;
        }
        case 'wa-activate-tpl': {
            const tplId = d.id;
            const selEl = $('#tplv-evt-sel');
            const eventKey = selEl ? (selEl.value || null) : null;
            const tplObj = S.templates.find(t => t.id === tplId);
            if (!tplObj) return;
            if (!eventKey) {
                if (!tplObj.eventKey) return toast('No event is assigned to this template', 'er');
                if (window.API && window.API.isReady) {
                    if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Removing...');
                    window.API.whatsapp.updateTemplate(tplId, { eventKey: null, isActive: false }).then(updated => {
                        S.templates = S.templates.map(t => t.id === updated.id ? updated : t);
                        toast('Event removed from template', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update template', 'er'))
                      .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                    return;
                }
                S.templates = S.templates.map(t => t.id === tplId ? { ...t, eventKey: null, isActive: false } : t);
                save();
                toast('Event removed from template', 'ok');
                render(true);
                return;
            }
            if (tplObj.status !== 'APPROVED') return toast('Only APPROVED templates can be activated for an event', 'er');
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Activating...');
                window.API.whatsapp.updateTemplate(tplId, { eventKey, isActive: true }).then(updated => {
                    S.templates = S.templates.map(t => {
                        if (t.id === updated.id) return updated;
                        if (t.eventKey === updated.eventKey) return { ...t, isActive: false };
                        return t;
                    });
                    toast('Template activated for ' + (waEventLabel(updated.eventKey) || updated.eventKey), 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Failed to activate template', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.templates = S.templates.map(t => {
                if (t.id === tplId) return { ...t, eventKey, isActive: true };
                if (t.eventKey === eventKey) return { ...t, isActive: false };
                return t;
            });
            save();
            toast('Template activated for ' + (waEventLabel(eventKey) || eventKey), 'ok');
            render(true);
            return;
        }
        case 'wa-del-tpl': {
            const tplIdx = S.templates.findIndex(t => t.id === d.id);
            if (tplIdx !== -1) {
                const removed = S.templates.splice(tplIdx, 1)[0];
                save();
                toast('Template ' + removed.name + ' deleted');
                if (CUR.startsWith('automations/templates/')) return go('automations');
                render(true);
            }
            return;
        }
        case 'wa-launch-camp-page': {
            const cNameEl = $('#camp-name');
            const cTplEl = $('#camp-tpl');
            const cAudEl = $('#camp-aud');
            if (!cNameEl || !cTplEl) return;
            const cName = cNameEl.value.trim() || ('Broadcast ' + fd(D(0)));
            const tpl = S.templates.find(t => t.id === cTplEl.value) || S.templates[0];
            const audVal = cAudEl ? cAudEl.value : 'all';
            let recipients = [];
            if (audVal === 'all') {
                recipients = S.customers.map(c => c.name);
            } else if (audVal === 'srv1_due') {
                recipients = S.sales.filter(s => s.srv1Status !== 'Completed').map(s => s.custName);
            } else if (audVal === 'srv2_due') {
                recipients = S.sales.filter(s => s.srv2Status !== 'Completed').map(s => s.custName);
            } else if (audVal === 'brand_daikin') {
                recipients = S.sales.filter(s => s.brand === 'Daikin').map(s => s.custName);
            } else if (audVal === 'brand_voltas') {
                recipients = S.sales.filter(s => s.brand === 'Voltas').map(s => s.custName);
            } else if (audVal === 'brand_hitachi') {
                recipients = S.sales.filter(s => s.brand === 'Hitachi').map(s => s.custName);
            } else if (audVal === 'alkapuri') {
                recipients = S.customers.filter(c => (c.locality || '').toLowerCase().includes('alkapuri') || (c.address || '').toLowerCase().includes('alkapuri')).map(c => c.name);
            }
            const uniqueRecipients = [...new Set(recipients.filter(Boolean))];
            const count = Math.max(uniqueRecipients.length, 1);
            const deliv = Math.max(1, Math.round(count * 0.98));
            const read = Math.max(1, Math.round(deliv * 0.94));
            const newCamp = {
                id: 'CAMP-' + (S.campaigns.length + 101),
                name: cName,
                tplId: tpl.id,
                tplName: tpl.name,
                audience: cAudEl ? cAudEl.options[cAudEl.selectedIndex].text.split('(')[0].trim() : 'Audience',
                sentCount: count,
                deliveredCount: deliv,
                readCount: read,
                replyCount: Math.round(read * 0.3),
                createdAt: 'Just now',
                status: 'Completed'
            };
            S.campaigns.unshift(newCamp);
            S.feed.unshift({
                id: 'EV' + Date.now(),
                t: 'WhatsApp Broadcast launched: ' + cName + ' (' + count + ' recipients)',
                time: 'Just now',
                k: 'messages',
                p: 'automations'
            });
            save();
            toast('Broadcast campaign "' + cName + '" dispatched to ' + count + ' customers!', 'ok');
            V.waTab = 'campaigns';
            go('automations');
            return;
        }
        case 'wa-del-camp': {
            const campIdx = S.campaigns.findIndex(c => c.id === d.id);
            if (campIdx !== -1) {
                const removed = S.campaigns.splice(campIdx, 1)[0];
                save();
                toast('Campaign "' + removed.name + '" removed');
                render(true);
            }
            return;
        }
        case 'tplv-sel':
            V.tplSelId = d.id;
            if (window.innerWidth <= 768) return go('automations/templates/' + encodeURIComponent(d.id));
            return render(true);
        case 'tplv-filter-toggle':
            V.tplFilterOpen = !V.tplFilterOpen;
            return render(true);
        case 'tpld-more': {
            const m = $('#tpld-menu');
            if (m) m.classList.toggle('ct-hidden');
            return;
        }
        case 'tpld-evt-toggle': {
            const tplObj = S.templates.find(x => x.id === d.id);
            const selEl = $('#tpld-evt-sel');
            const eventKey = (selEl && selEl.value) || (tplObj && tplObj.eventKey) || null;
            if (!tplObj || !eventKey) return toast('Select an event first', 'er');
            if (tplObj.status !== 'APPROVED') return toast('Only APPROVED templates can be activated', 'er');
            const nextActive = !tplObj.isActive;
            if (window.API && window.API.isReady) {
                a.disabled = true;
                window.API.whatsapp.updateTemplate(tplObj.id, { eventKey, isActive: nextActive }).then(updated => {
                    S.templates = S.templates.map(t => {
                        if (t.id === updated.id) return updated;
                        if (updated.isActive && t.eventKey === updated.eventKey) return { ...t, isActive: false };
                        return t;
                    });
                    toast(updated.isActive ? 'Event trigger enabled' : 'Event trigger disabled', 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Failed to update trigger', 'er'))
                  .finally(() => { a.disabled = false; });
                return;
            }
            S.templates = S.templates.map(t => {
                if (t.id === tplObj.id) return { ...t, eventKey, isActive: nextActive };
                if (nextActive && t.eventKey === eventKey) return { ...t, isActive: false };
                return t;
            });
            save();
            toast(nextActive ? 'Event trigger enabled' : 'Event trigger disabled', 'ok');
            render(true);
            return;
        }
        case 'trv-toggle':
            V.trvOpenId = V.trvOpenId === d.id ? '' : d.id;
            return render(true);
        case 'wa-preview-tpl': {
            waPreviewM(d.id);
            return;
        }
        case 'wa-test-tpl': {
            waTestM(d.id);
            return;
        }
        case 'wa-send-test-msg': {
            const numInput = $('#wa-test-num');
            const testNum = numInput ? numInput.value.trim() : '';
            if (!testNum) return toast('Enter a recipient WhatsApp number', 'er');
            const tpl = S.templates.find(t => t.id === d.id) || S.templates[0];
            if (!tpl) return toast('Template not found', 'er');
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Sending...');
                window.API.whatsapp.sendMessage({ phone: testNum, tplId: tpl.id, tpl: tpl.name, text: tpl.body }).then(() => {
                    closeM();
                    toast('Test template sent to ' + testNum, 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Test send failed', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.feed.unshift({
                id: 'EV' + Date.now(),
                t: 'WhatsApp test message sent (' + tpl.name + ') to ' + testNum,
                time: 'Just now',
                k: 'messages',
                p: 'automations'
            });
            save();
            closeM();
            toast('Test message dispatched to ' + testNum + ' (Delivered)', 'ok');
            render(true);
            return;
        }
        case 'wa-remind':
            return waRemindM(d.id, d.type);
        case 'wa-send-now': {
            const s = sale(d.id);
            if (s) {
                if (d.type === '1') s.srv1Status = 'Sent';
                else s.srv2Status = 'Sent';
                S.feed.unshift({ id: 'EV' + Date.now(), t: (d.type === '1' ? '1st' : '2nd') + ' Service reminder sent to ' + s.custName, time: 'Just now', k: 'calendar', p: 'sales/' + s.id });
                S.msgs.unshift({ id: 'M' + Date.now(), cid: s.cid, saleId: s.id, ch: 'WhatsApp', tpl: d.type === '1' ? '1st AC Service Reminder' : '2nd AC Service Reminder', time: D(0), status: 'Delivered', text: 'Service reminder sent to ' + s.custName });
                save();
                closeM();
                toast('WhatsApp reminder sent successfully to ' + s.custPhone, 'ok');
                render(true);
            }
            return;
        }
        case 'mark-srv': {
            const s = sale(d.id);
            if (s) {
                if (d.type === '1') {
                    s.srv1Status = s.srv1Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv1DoneDate = s.srv1Status === 'Completed' ? D(0) : '';
                } else {
                    s.srv2Status = s.srv2Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv2DoneDate = s.srv2Status === 'Completed' ? D(0) : '';
                }
                save();
                toast('Service milestone updated');
                render(true);
            }
            return;
        }
        case 'sale-save':
            return handleSaleSave();
        case 'cust-save':
            return handleCustSave();
        case 'prod-save':
            return handleProdSave();
        case 'acp-tab':
            ACP_TAB = d.tab === 'catalog' ? 'catalog' : 'sold';
            if (ACP_TAB === 'catalog' && ACP_CAT_ITEMS === null && !ACP_CAT_LOADING) {
                acpLoadCatalog(true);
            }
            render(true);
            return;
        case 'acp-cat-page': {
            const nextPage = Math.max(1, parseInt(d.page, 10) || 1);
            if (nextPage === ACP_CAT_PAGE) return;
            ACP_CAT_PAGE = nextPage;
            acpLoadCatalog(false);
            return;
        }
        case 'acp-mob-filters':
            if (typeof acpOpenFilterSheet === 'function') acpOpenFilterSheet();
            return;
        case 'acp-fs-pill': {
            const grp = d.group;
            const val = d.val;
            document.querySelectorAll(`.acp-fs-pill[data-group="${grp}"]`).forEach(btn => {
                btn.classList.toggle('on', btn.dataset.val === val);
            });
            return;
        }
        case 'acp-fs-reset': {
            if (ACP_TAB === 'catalog') {
                ACP_CAT_BRAND = 'all';
                ACP_CAT_CAP = 'all';
                ACP_CAT_STAR = 'all';
                ACP_CAT_TYPE = 'all';
                closeM();
                acpLoadCatalog(true);
            } else {
                ACP_BRAND = 'all';
                ACP_CAP = 'all';
                closeM();
                render(true);
            }
            return;
        }
        case 'acp-fs-apply': {
            const bSel = document.getElementById('acp-fs-brand');
            const cSel = document.getElementById('acp-fs-cap');
            if (ACP_TAB === 'catalog') {
                ACP_CAT_BRAND = bSel ? bSel.value : 'all';
                ACP_CAT_CAP = cSel ? cSel.value : 'all';
                const starOn = document.querySelector('.acp-fs-pill[data-group="star"].on');
                const typeOn = document.querySelector('.acp-fs-pill[data-group="type"].on');
                ACP_CAT_STAR = starOn ? starOn.dataset.val : 'all';
                ACP_CAT_TYPE = typeOn ? typeOn.dataset.val : 'all';
                closeM();
                acpLoadCatalog(true);
            } else {
                ACP_BRAND = bSel ? bSel.value : 'all';
                ACP_CAP = cSel ? cSel.value : 'all';
                closeM();
                render(true);
            }
            return;
        }
        case 'acp-cat-open': {
            if (e && e.target && e.target.closest('[data-act="acp-cat-sell"]')) return;
            const idx = parseInt(d.idx, 10);
            const item = Array.isArray(ACP_CAT_ITEMS) ? ACP_CAT_ITEMS[idx] : null;
            if (!item) return;
            window.__VIEW_CATALOG_MODEL = item;
            go('products/catalog');
            return;
        }
        case 'pd-toggle-spec':
            PD_SPEC_OPEN = !PD_SPEC_OPEN;
            render(true);
            return;
        case 'acp-cat-sell': {
            let item;
            try { item = JSON.parse(decodeURIComponent(d.item || '')); } catch (_) { return; }
            if (!item || !item.brand || !item.model) return;
            window.__PREFILL_MODEL = item;
            go('sales/new');
            return;
        }
        case 'settings-save':
            return handleSettingsSave();
        case 'settings-cancel':
            render(true);
            toast('Changes discarded');
            return;
        case 'stg-br-add': {
            modal(`<h1>Add branch</h1>
                <label class="stg-field stg-modal-field">
                    <span>Branch name <span class="nsf-req">*</span></span>
                    <input id="stg-br-inp" type="text" placeholder="e.g. Gotri Branch" autofocus>
                </label>
                <div class="acts">
                    <button type="button" class="btn" data-act="close">Cancel</button>
                    <button type="button" class="btn pri" data-act="stg-br-save" data-idx="-1">Add branch</button>
                </div>`);
            return;
        }
        case 'stg-br-edit': {
            const m = document.getElementById('sm-row-menu');
            if (m) m.remove();
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            if (idx < 0 || idx >= list.length) return;
            modal(`<h1>Rename branch</h1>
                <label class="stg-field stg-modal-field">
                    <span>Branch name <span class="nsf-req">*</span></span>
                    <input id="stg-br-inp" type="text" value="${esc(list[idx])}" autofocus>
                </label>
                <div class="acts">
                    <button type="button" class="btn" data-act="close">Cancel</button>
                    <button type="button" class="btn pri" data-act="stg-br-save" data-idx="${idx}">Save name</button>
                </div>`);
            return;
        }
        case 'stg-br-save': {
            const inp = document.getElementById('stg-br-inp');
            const name = (inp?.value || '').trim();
            if (!name) return toast('Please enter a branch name', 'er');
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            const dup = list.some((x, i) => i !== idx && x.toLowerCase() === name.toLowerCase());
            if (dup) return toast('Branch already exists', 'er');
            if (idx >= 0 && idx < list.length) {
                list[idx] = name;
                stgSyncBranches(list);
                closeM();
                toast('Branch renamed', 'ok');
            } else {
                list.push(name);
                stgSyncBranches(list);
                closeM();
                toast('Branch added — click Save changes to apply', 'ok');
            }
            return;
        }
        case 'stg-br-main': {
            const m = document.getElementById('sm-row-menu');
            if (m) m.remove();
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            if (idx <= 0 || idx >= list.length) return;
            const [picked] = list.splice(idx, 1);
            list.unshift(picked);
            stgSyncBranches(list);
            toast(picked + ' set as main branch', 'ok');
            return;
        }
        case 'stg-br-del': {
            const m = document.getElementById('sm-row-menu');
            if (m) m.remove();
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            if (idx < 0 || idx >= list.length) return;
            const [removed] = list.splice(idx, 1);
            stgSyncBranches(list);
            toast(removed + ' removed — click Save changes to apply', 'wa');
            return;
        }
        case 'stg-br-more':
            return stgBranchMenu(a, +d.idx);
        case 'wa-sync-tpls': {
            if (!window.API || !window.API.isReady) return toast('API not connected', 'er');
            if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Syncing...');
            window.API.whatsapp.syncTemplates().then(res => {
                S.templates = Array.isArray(res) ? res : (res?.templates || []);
                if (res?.settings) S.whatsapp = res.settings;
                toast('Synced ' + S.templates.length + ' templates from Meta', 'ok');
                render(true);
            }).catch(err => toast(err.message || 'Failed to sync templates from Meta', 'er'))
              .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
            return;
        }
        case 'user-perm-save':
            return handleUserPermSave();
        case 'user-form-save':
            return handleUserFormSave();
        case 'uform-pwd-toggle': {
            const inp = $('#uform-password');
            if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
            return;
        }
        case 'apply-preset': {
            const pDef = PRESETS[d.preset];
            if (!pDef) return;
            const pInput = $('#upm-preset-val');
            if (pInput) pInput.value = d.preset;
            document.querySelectorAll('.upm-preset').forEach(btn => {
                const on = btn.dataset.preset === d.preset;
                btn.classList.toggle('on', on);
                btn.setAttribute('aria-checked', on ? 'true' : 'false');
            });
            const pillSpan = $('#upm-role-pill span');
            if (pillSpan) pillSpan.textContent = d.preset === 'admin' ? 'Administrator' : pDef.label;
            MODULE_DEFS.forEach(m => {
                const mp = pDef.perms[m.id] || { enabled: false };
                const en = document.querySelector(`[name="mod_${m.id}_enabled"]`);
                if (en) en.checked = !!mp.enabled;
                const vw = document.querySelector(`[name="mod_${m.id}_view"]`);
                if (vw) vw.checked = !!mp.view;
                const ed = document.querySelector(`[name="mod_${m.id}_edit"]`);
                if (ed) ed.checked = !!mp.edit;
                const del = document.querySelector(`[name="mod_${m.id}_delete"]`);
                if (del) del.checked = !!mp.delete;
            });
            toast('Applied preset: ' + pDef.label);
            return;
        }
        case 'cust-new':
            return go('customers/new');
        case 'prod-new':
            return go('products/new');
        case 'user-new':
            return go('users/new');
        case 'logout': {
            if (window.API && window.API.isReady) {
                window.API.logout().catch(() => { }).finally(() => {
                    currentUser = null;
                    localStorage.removeItem(AUTH_KEY);
                    window.API.showLoginView();
                    toast('Logged out');
                });
                return;
            }
            currentUser = null;
            localStorage.removeItem(AUTH_KEY);
            localStorage.setItem('mp_logged_out', '1');
            toast('Logged out');
            render();
            return;
        }
        case 'nall': {
            const ids = notifs().filter(n => !isRd(n.id)).map(n => n.id);
            ids.forEach(id => nrd().push(id));
            if (window.API && window.API.isReady && ids.length) {
                window.API.markNotificationsRead(ids).catch(() => {});
            } else {
                save();
            }
            npRef();
            toast('All notifications marked as read');
            {
                const p = $('#np');
                if (p) npRender(p);
            }
            render(true);
            return;
        }
        case 'ntab':
            NT = d.v;
            npRef();
            {
                const p = $('#np');
                if (p) npRender(p);
            }
            return;
        case 'nread':
            if (!isRd(d.id)) {
                nrd().push(d.id);
                if (window.API && window.API.isReady) {
                    window.API.markNotificationsRead([d.id]).catch(() => {});
                } else {
                    save();
                }
            }
            npClose();
            if (d.p) go(d.p);
            return;
    }
}

function openMobMore() {
    closeMobMore();
    const shieldSvg = `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const xSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
    const activePage = V.page.split('/')[0];
    const unread = (typeof getNotifications === 'function') ? getNotifications().filter(n => !n.read).length : 0;
    const sections = [
        ['OVERVIEW', [
            ['overview', 'Dashboard', 'purple', ic('home'), ''],
            ['notifications', 'Notifications', 'amber', ic('bell'), unread > 0 ? (unread > 9 ? '9+' : String(unread)) : ''],
            ['activity', 'Activity', 'blue', ic('pulse'), '']
        ]],
        ['SALES & CATALOG', [
            ['products', 'AC Products', 'purple', ic('wind'), ''],
            ['customers', 'Customers', 'blue', ic('users'), ''],
            ['sales', 'Sales', 'green', ic('cart'), ''],
            ['invoices', 'Invoices', 'amber', ic('file'), '']
        ]],
        ['SERVICES & CARE', [
            ['calendar', 'Service Calendar', 'blue', ic('cal'), ''],
            ['automations', 'Engagements', 'green', ic('zap'), '']
        ]],
        ['ADMIN', [
            ['reports', 'Reports', 'purple', ic('chart'), ''],
            ['users', 'Users', 'blue', shieldSvg, ''],
            ['settings', 'Settings', 'gray', ic('gear'), '']
        ]]
    ];
    const rowHtml = ([p, label, cls, icon, bdg]) => `<button type="button" class="mpd-more-row${activePage === p ? ' on' : ''}" data-act="mob-more-nav" data-p="${p}">
        <span class="mpd-more-ico ${cls}">${icon}</span>
        <span class="mpd-more-lbl">${label}</span>
        ${bdg ? `<span class="mpd-more-bdg">${bdg}</span>` : ''}
        <span class="mpd-more-chev" aria-hidden="true">›</span>
    </button>`;
    const userFooter = (typeof currentUser !== 'undefined' && currentUser) ? `<div class="mpd-more-user">
        <span class="mpd-more-uav">${esc(ini(currentUser.name))}</span>
        <div class="mpd-more-uinfo">
            <b>${esc(currentUser.name)}</b>
            <small>${esc(currentUser.email || '')}</small>
        </div>
        <button type="button" class="mpd-more-logout" data-act="logout" aria-label="Sign out" title="Sign out">${ic('logout')}</button>
    </div>` : '';
    const ov = document.createElement('div');
    ov.id = 'mpd-more-ov';
    ov.className = 'mpd-more-ov';
    ov.dataset.act = 'mob-more-close';
    ov.innerHTML = `<div class="mpd-more-sheet" role="dialog" aria-modal="true" aria-label="More menu">
        <div class="mpd-more-top">
            <span class="mpd-more-handle" aria-hidden="true"></span>
            <div class="mpd-more-hd">
                <h3>Menu</h3>
                <button type="button" class="mpd-more-x" data-act="mob-more-close" aria-label="Close menu">${xSvg}</button>
            </div>
        </div>
        <div class="mpd-more-scroll">
            ${sections.map(([title, items]) => {
                const allowed = items.filter(it => canViewRoute(it[0]));
                return allowed.length ? `<div class="mpd-more-gh">${title}</div><div class="mpd-more-list">${allowed.map(rowHtml).join('')}</div>` : '';
            }).join('')}
            ${userFooter}
        </div>
    </div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('open'));
}

function closeMobMore() {
    const ov = $('#mpd-more-ov');
    if (ov) ov.remove();
}

function closeSmMobFilters() {
    const ov = $('#sm-mf-ov');
    if (ov) ov.remove();
}

function openSmMobFilters() {
    closeSmMobFilters();
    const allSales = S.sales || [];
    const branches = [...new Set(allSales.map(s => smShortBranch(s.shopName)).filter(Boolean))].sort();
    let list = [...allSales];
    if (SM_DATE === '30d') list = list.filter(s => Math.abs(smDaysDiff(s.date)) <= 30);
    else if (SM_DATE === '90d') list = list.filter(s => Math.abs(smDaysDiff(s.date)) <= 90);
    else if (SM_DATE === 'year') list = list.filter(s => (s.date || '').startsWith(D(0).slice(0, 4)));
    if (SM_BRANCH !== 'all') list = list.filter(s => smShortBranch(s.shopName) === SM_BRANCH);
    if (SM_INST === 'installed') list = list.filter(s => s.installDate && s.installDate <= D(0));
    else if (SM_INST === 'pending') list = list.filter(s => !s.installDate || s.installDate > D(0));
    if (SM_SRV === 'due30') list = list.filter(s => (s.srv1Status !== 'Completed' && smDaysDiff(s.srv1Date) <= 30) || (s.srv2Status !== 'Completed' && smDaysDiff(s.srv2Date) <= 30));
    else if (SM_SRV === 'overdue') list = list.filter(s => (s.srv1Status !== 'Completed' && smDaysDiff(s.srv1Date) < 0) || (s.srv2Status !== 'Completed' && smDaysDiff(s.srv2Date) < 0));
    else if (SM_SRV === 'completed') list = list.filter(s => s.srv1Status === 'Completed' || s.srv2Status === 'Completed');
    if (SQ.trim()) {
        const q = SQ.toLowerCase().trim();
        list = list.filter(s => [s.id, s.custName, s.custPhone, s.brand, s.model, s.sn, s.custLocality, s.shopName].join(' ').toLowerCase().includes(q));
    }

    const chk = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const chev = `<svg class="sm-mf-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const chip = (act, val, lbl, on) => `<button type="button" class="sm-mf-chip${on ? ' on' : ''}" data-act="${act}" data-v="${val}">${on ? chk : ''}<span>${lbl}</span></button>`;
    const ddItem = (act, val, lbl, on) => `<button type="button" class="sm-mf-dd-opt${on ? ' on' : ''}" data-act="${act}" data-v="${esc(val)}"><span>${esc(lbl)}</span>${on ? chk : ''}</button>`;
    const branchLbl = SM_BRANCH === 'all' ? 'All branches' : SM_BRANCH;
    const sortLbl = SM_SORT === 'oldest' ? 'Oldest first' : 'Newest first';

    const ov = document.createElement('div');
    ov.id = 'sm-mf-ov';
    ov.className = 'mpd-more-ov open';
    ov.dataset.act = 'sm-mf-close';
    ov.innerHTML = `<div class="mpd-more-sheet sm-mf-sheet" role="dialog" aria-modal="true" aria-label="Sales filters">
        <div class="mpd-more-top" style="border-bottom:0;padding-bottom:6px">
            <span class="mpd-more-handle" aria-hidden="true"></span>
            <div class="mpd-more-hd">
                <h3>Filters</h3>
                <button type="button" class="sm-mf-reset" data-act="sm-mf-reset">Reset</button>
            </div>
        </div>
        <div class="mpd-more-scroll sm-mf-body">
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Branch</span>
                <div class="sm-mf-dd">
                    <button type="button" class="sm-mf-dd-btn" data-act="sm-mf-dd-toggle"><span>${esc(branchLbl)}</span>${chev}</button>
                    <div class="sm-mf-dd-menu">
                        ${ddItem('sm-mf-branch-set', 'all', 'All branches', SM_BRANCH === 'all')}
                        ${branches.map(b => ddItem('sm-mf-branch-set', b, b, SM_BRANCH === b)).join('')}
                    </div>
                </div>
            </div>
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Installation</span>
                <div class="sm-mf-chips">
                    ${chip('sm-mf-inst', 'all', 'All', SM_INST === 'all')}
                    ${chip('sm-mf-inst', 'installed', 'Installed', SM_INST === 'installed')}
                    ${chip('sm-mf-inst', 'pending', 'Pending', SM_INST === 'pending')}
                </div>
            </div>
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Service status</span>
                <div class="sm-mf-chips">
                    ${chip('sm-mf-srv', 'all', 'All', SM_SRV === 'all')}
                    ${chip('sm-mf-srv', 'due30', 'Due in 30 days', SM_SRV === 'due30')}
                    ${chip('sm-mf-srv', 'overdue', 'Overdue', SM_SRV === 'overdue')}
                    ${chip('sm-mf-srv', 'completed', 'Completed', SM_SRV === 'completed')}
                </div>
            </div>
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Sort by</span>
                <div class="sm-mf-dd">
                    <button type="button" class="sm-mf-dd-btn" data-act="sm-mf-dd-toggle"><span>${esc(sortLbl)}</span>${chev}</button>
                    <div class="sm-mf-dd-menu">
                        ${ddItem('sm-mf-sort-set', 'newest', 'Newest first', SM_SORT === 'newest')}
                        ${ddItem('sm-mf-sort-set', 'oldest', 'Oldest first', SM_SORT === 'oldest')}
                    </div>
                </div>
            </div>
            <button type="button" class="mpd-btn mpd-btn-pri sm-mf-apply" data-act="sm-mf-apply">Show ${list.length} ${list.length === 1 ? 'sale' : 'sales'}</button>
        </div>
    </div>`;
    document.body.appendChild(ov);
}

document.addEventListener('click', e => {
    const rw = $('#mpd-range-wrap');
    if (rw && rw.classList.contains('open') && !e.target.closest('#mpd-range-wrap')) {
        rw.classList.remove('open');
        const rb = rw.querySelector('.mpd-range-btn');
        if (rb) rb.setAttribute('aria-expanded', 'false');
    }
    const sw = $('#sm-mob-date-wrap');
    if (sw && sw.classList.contains('open') && !e.target.closest('#sm-mob-date-wrap')) {
        sw.classList.remove('open');
        const sb = sw.querySelector('.sm-mob-date-btn');
        if (sb) sb.setAttribute('aria-expanded', 'false');
    }
    const t = e.target.closest('[data-act]');
    if (t) {
        if (e.target.closest('a[href]') && !e.target.closest('a[href]').hasAttribute('data-act')) return;
        act(t, e);
        return;
    }
    const upz = e.target.closest('#sale-upz');
    if (upz) {
        const fi = $('#sale-file-input');
        if (fi) fi.click();
        return;
    }
    const np = $('#np');
    if (np && !e.target.closest('#np') && !e.target.closest('#bl')) {
        npClose();
    }
    if ($('#sm-row-menu') && !e.target.closest('#sm-row-menu') && !e.target.closest('[data-act="sm-more"]') && !e.target.closest('[data-act="sd-srv-more"]') && !e.target.closest('[data-act="inv-more"]') && !e.target.closest('[data-act="usr-more"]') && !e.target.closest('[data-act="stg-br-more"]')) {
        smCloseMenu();
    }
});

function openImgLightbox(src) {
    const old = document.getElementById('mp-lb-ov');
    if (old) old.remove();
    const ov = document.createElement('div');
    ov.id = 'mp-lb-ov';
    ov.className = 'mp-lb-ov';
    ov.dataset.act = 'lb-close';
    ov.innerHTML = `<button type="button" class="mp-lb-close" data-act="lb-close" aria-label="Close preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>` +
        `<img class="mp-lb-img" src="${esc(src)}" alt="Document preview">`;
    document.body.appendChild(ov);
}

function addSaleFiles(fileList) {
    const files = [...fileList].filter(f => f && f.type && f.type.startsWith('image/'));
    if (!files.length) return toast('Please drop image files (JPG, PNG or WebP)', 'er');
    files.forEach(f => {
        SALE_PENDING_FILES.push(f);
        const r = new FileReader();
        r.onload = ev => {
            SALE_IMAGES.push(ev.target.result);
            const g = $('#sale-img-preview-grid');
            if (g) {
                g.classList.remove('is-hidden');
                g.innerHTML = renderImageThumbnails();
            }
        };
        r.readAsDataURL(f);
    });
}

document.addEventListener('dragover', e => {
    const upz = e.target.closest && e.target.closest('#sale-upz');
    if (!upz) return;
    e.preventDefault();
    upz.classList.add('drag-over');
});

document.addEventListener('dragleave', e => {
    const upz = e.target.closest && e.target.closest('#sale-upz');
    if (!upz) return;
    if (upz.contains(e.relatedTarget)) return;
    upz.classList.remove('drag-over');
});

document.addEventListener('drop', e => {
    const upz = e.target.closest && e.target.closest('#sale-upz');
    if (!upz) return;
    e.preventDefault();
    upz.classList.remove('drag-over');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        addSaleFiles(e.dataTransfer.files);
    }
});

document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'sd-file-input' && t.files) {
        const s = sale(t.dataset.saleId);
        if (s) {
            const files = [...t.files];
            if (window.API && window.API.isReady) {
                window.API.sales.uploadImages(s.id, files).then(updated => {
                    const i = S.sales.findIndex(x => x.id === s.id);
                    if (i >= 0) S.sales[i] = updated;
                    toast(files.length + (files.length === 1 ? ' file uploaded' : ' files uploaded'), 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Upload failed', 'er'));
            } else {
                s.images = s.images || [];
                let done = 0;
                files.forEach(f => {
                    const r = new FileReader();
                    r.onload = ev => {
                        s.images.push(ev.target.result);
                        done++;
                        if (done === files.length) {
                            save();
                            toast(done + (done === 1 ? ' file uploaded' : ' files uploaded'), 'ok');
                            render(true);
                        }
                    };
                    r.readAsDataURL(f);
                });
            }
        }
        t.value = '';
    } else if ((t.id === 'sale-file-input' || t.id === 'sale-cam-input') && t.files) {
        const files = [...t.files];
        files.forEach(f => {
            SALE_PENDING_FILES.push(f);
            const r = new FileReader();
            r.onload = ev => {
                SALE_IMAGES.push(ev.target.result);
                const g = $('#sale-img-preview-grid');
                if (g) {
                    g.style.display = 'grid';
                    g.innerHTML = renderImageThumbnails();
                }
            };
            r.readAsDataURL(f);
        });
        t.value = '';
    } else if (t.id === 'sale-cust-select') {
        const c = cust(t.value);
        if (c.id) {
            const scn = $('#sc_name'), scp = $('#sc_phone'), sca = $('#sc_alt'), scad = $('#sc_addr'), scl = $('#sc_loc'), sclm = $('#sc_land'), scpin = $('#sc_pin');
            if (scn) scn.value = c.name;
            if (scp) scp.value = c.phone;
            if (sca) sca.value = c.altPhone || '';
            if (scad) scad.value = c.address;
            if (scl) scl.value = c.locality || '';
            if (sclm) sclm.value = c.landmark || '';
            if (scpin) scpin.value = c.pincode || '';
            const sphone = $('#sc-sum-phone'), saddr = $('#sc-sum-addr'), sloc = $('#sc-sum-loc');
            if (sphone) sphone.textContent = c.phone || '—';
            if (saddr) saddr.textContent = c.address || '—';
            if (sloc) sloc.textContent = [c.locality, 'Vadodara', c.pincode].filter(Boolean).join(', ');
        }
    } else if (t.id === 'sale-prod-select') {
        const p = S.products.find(x => x.id === t.value);
        if (p) {
            const spb = $('#sp_brand'), spm = $('#sp_model'), spc = $('#sp_cap'), sps = $('#sp_star');
            if (spb) spb.value = p.brand;
            if (spm) spm.value = p.model;
            if (spc) spc.value = p.capacity;
            if (sps) sps.value = p.star;
            const strip = $('#sp-spec-strip');
            if (strip) {
                strip.innerHTML = `<span>${esc(p.capacity || '1.5 Ton')}</span><span>•</span><span>${esc(p.star || '5 Star')}</span><span>•</span><span>${esc(p.invType || 'Inverter')}</span>`;
            }
        }
    } else if (t.id === 'sale-date-input') {
        const d = t.value;
        if (d) {
            const s1 = cdd(d, S.set.srv1Days || 120);
            const s2 = cdd(d, S.set.srv2Days || 330);
            const rDays = S.set.remindDays || 14;
            const pd = $('#sched-purchase-date');
            const p1 = $('#srv1-preview-date'), p2 = $('#srv2-preview-date');
            const r1 = $('#srv1-remind-date'), r2 = $('#srv2-remind-date');
            if (pd) pd.textContent = fdt(d);
            if (p1) p1.textContent = fdt(s1);
            if (p2) p2.textContent = fdt(s2);
            if (r1) r1.textContent = fdt(cdd(s1, -rDays));
            if (r2) r2.textContent = fdt(cdd(s2, -rDays));
        }
    } else if (t.id === 'camp-tpl' || t.id === 'camp-preview-cust') {
        updateCampPagePreview();
    } else if (t.id === 'act-date-sel') {
        V.actDate = t.value;
        render(true);
    } else if (t.id === 'acp-brand-sel') {
        ACP_BRAND = t.value;
        render(true);
    } else if (t.id === 'acp-cat-brand') {
        ACP_CAT_BRAND = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cat-cap') {
        ACP_CAT_CAP = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cat-star') {
        ACP_CAT_STAR = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cat-type') {
        ACP_CAT_TYPE = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cap-sel') {
        ACP_CAP = t.value;
        render(true);
    } else if (t.id === 'acp-stock-sel') {
        ACP_STOCK = t.value;
        render(true);
    } else if (t.id === 'cul-loc-sel') {
        CUL_LOC = t.value;
        render(true);
    } else if (t.id === 'sm-mf-branch') {
        SM_BRANCH = t.value;
        openSmMobFilters();
    } else if (t.id === 'sm-mf-sort') {
        SM_SORT = t.value;
        openSmMobFilters();
    } else if (t.id === 'sm-date-sel') {
        SM_DATE = t.value;
        render(true);
    } else if (t.id === 'sm-branch-sel') {
        SM_BRANCH = t.value;
        render(true);
    } else if (t.id === 'sm-inst-sel') {
        SM_INST = t.value;
        render(true);
    } else if (t.id === 'sm-srv-sel') {
        SM_SRV = t.value;
        render(true);
    } else if (t.id === 'inv-date-sel') {
        INV_DATE = t.value;
        render(true);
    } else if (t.id === 'inv-branch-sel') {
        INV_BRANCH = t.value;
        render(true);
    } else if (t.id === 'uform-role-sel') {
        const hint = $('#uform-role-hint');
        const pDef = PRESETS[t.value];
        if (hint) {
            if (pDef) {
                const cnt = MODULE_DEFS.filter(m => pDef.perms[m.id] && pDef.perms[m.id].enabled).length;
                hint.textContent = `${pDef.desc} (${cnt}/${MODULE_DEFS.length} modules enabled). You can adjust individual permissions.`;
            } else {
                hint.textContent = 'Choose a role to fill in permissions.';
            }
        }
        MODULE_DEFS.forEach(m => {
            const mp = (pDef && pDef.perms && pDef.perms[m.id]) ? pDef.perms[m.id] : { enabled: false, view: false, edit: false, delete: false };
            const en = document.querySelector(`#user-editor-form [name="mod_${m.id}_enabled"]`);
            if (en) en.checked = !!mp.enabled;
            const vw = document.querySelector(`#user-editor-form [name="mod_${m.id}_view"]`);
            if (vw) vw.checked = !!mp.view;
            const ed = document.querySelector(`#user-editor-form [name="mod_${m.id}_edit"]`);
            if (ed) ed.checked = !!mp.edit;
            const del = document.querySelector(`#user-editor-form [name="mod_${m.id}_delete"]`);
            if (del) del.checked = !!mp.delete;
        });
        const cntEl = $('#uform-mob-cnt');
        if (cntEl) {
            cntEl.textContent = String(document.querySelectorAll('#user-editor-form input[name^="mod_"][name$="_enabled"]:checked').length);
        }
    } else if (t.id === 'um-role-sel') {
        const hint = $('#um-role-hint');
        const pDef = PRESETS[t.value];
        if (hint) {
            if (pDef) {
                const cnt = MODULE_DEFS.filter(m => pDef.perms[m.id] && pDef.perms[m.id].enabled).length;
                hint.textContent = `${pDef.desc} (${cnt}/${MODULE_DEFS.length} modules enabled).`;
            } else {
                hint.textContent = 'Choose a role to preview module access.';
            }
        }
    } else if (t.id === 'usr-access-sel') {
        USR_ACCESS = t.value;
        render(true);
    } else if (t.id === 'cal-type-sel') {
        CAL_TYPE = t.value;
        render(true);
    } else if (t.id === 'cal-status-sel') {
        CAL_STATUS = t.value;
        render(true);
    } else if (t.classList.contains('ct-btn-type')) {
        const row = t.closest('.ct-btn-row');
        const valEl = row && row.querySelector('.ct-btn-val');
        if (valEl) {
            const show = t.value === 'URL' || t.value === 'PHONE_NUMBER';
            valEl.classList.toggle('ct-hidden', !show);
            valEl.placeholder = t.value === 'URL' ? 'https://example.com' : '+91 9XXXXXXXXX';
        }
        updateTplPageLivePreview();
    } else if (t.id === 'tpl-event') {
        const lw = $('#tpl-lead-wrap');
        if (lw) lw.classList.toggle('ct-hidden', !(t.value === 'srv1_due' || t.value === 'srv2_due'));
        const vb = $('#tpl-var-bar');
        if (vb && typeof waVarChipsHtml === 'function') vb.innerHTML = waVarChipsHtml(t.value);
    } else if (t.id === 'tpld-evt-sel') {
        const tplObj = S.templates.find(x => x.id === t.dataset.id);
        if (!tplObj) return;
        const eventKey = t.value || null;
        if (window.API && window.API.isReady) {
            window.API.whatsapp.updateTemplate(tplObj.id, { eventKey, isActive: eventKey ? tplObj.isActive : false }).then(updated => {
                S.templates = S.templates.map(x => x.id === updated.id ? updated : x);
                toast(eventKey ? 'Event updated' : 'Event removed', 'ok');
                render(true);
            }).catch(err => toast(err.message || 'Failed to update event', 'er'));
            return;
        }
        S.templates = S.templates.map(x => x.id === tplObj.id ? { ...x, eventKey, isActive: eventKey ? x.isActive : false } : x);
        save();
        render(true);
    } else if (t.id === 'tplv-evt-sel') {
        const btn = document.querySelector('[data-act="wa-activate-tpl"]');
        const tplObj = S.templates.find(x => x.id === t.dataset.id);
        if (btn && tplObj) {
            if (!t.value) {
                const hasEvent = !!tplObj.eventKey;
                btn.disabled = !hasEvent;
                btn.textContent = hasEvent ? 'Remove event' : 'Activate for event';
                btn.className = 'mpd-btn ' + (hasEvent ? 'mpd-btn-out' : 'mpd-btn-pri') + ' tplv-act-btn';
            } else {
                const sameActive = tplObj.isActive && (tplObj.eventKey || '') === t.value;
                btn.disabled = tplObj.status !== 'APPROVED' || sameActive;
                btn.textContent = sameActive ? 'Active for event' : 'Activate for event';
                btn.className = 'mpd-btn ' + (sameActive ? 'mpd-btn-out' : 'mpd-btn-pri') + ' tplv-act-btn';
            }
        }
    } else if (t.id === 'tplv-cat-sel') {
        V.tplCat = t.value;
        render(true);
    } else if (t.id === 'tplv-st-sel') {
        V.tplStatus = t.value;
        render(true);
    } else if (t.id === 'camp-aud') {
        updateCampPageAudience();
    }
});

document.addEventListener('input', e => {
    if (e.target.id === 'uform-mod-search') {
        const q = (e.target.value || '').toLowerCase().trim();
        let shown = 0;
        document.querySelectorAll('#user-editor-form tr[data-uform-mod]').forEach(tr => {
            const match = !q || (tr.dataset.uformMod || '').includes(q);
            tr.style.display = match ? '' : 'none';
            if (match) shown++;
        });
        const emptyRow = $('#uform-empty-row');
        if (emptyRow) emptyRow.style.display = shown === 0 ? '' : 'none';
        return;
    }
    if (e.target.id === 'ud-mod-search') {
        const q = (e.target.value || '').toLowerCase().trim();
        let shown = 0;
        const card = $('#ud-perm-card');
        if (card) card.classList.toggle('is-searching', !!q);
        document.querySelectorAll('.ud-perm-tbl tr[data-ud-mod]').forEach(tr => {
            const match = !q || (tr.dataset.udMod || '').includes(q);
            tr.style.display = match ? '' : 'none';
            if (match) shown++;
        });
        const emptyRow = $('#ud-empty-row');
        if (emptyRow) emptyRow.style.display = shown === 0 ? '' : 'none';
        return;
    }
    if (e.target.id === 'upm-search') {
        const q = (e.target.value || '').toLowerCase().trim();
        let shown = 0;
        document.querySelectorAll('#user-perm-form tr[data-mod-search]').forEach(tr => {
            const match = !q || (tr.dataset.modSearch || '').includes(q);
            tr.style.display = match ? '' : 'none';
            if (match) shown++;
        });
        const emptyRow = $('#upm-empty-row');
        if (emptyRow) emptyRow.style.display = shown === 0 ? '' : 'none';
        return;
    }
    if (e.target.id === 'usr-search-input') {
        USR_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#usr-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'rp-audit-q') {
        RP_AUDIT_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#rp-audit-q');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'trv-search-input') {
        V.trvQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#trv-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'tplv-search-input') {
        V.tplQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#tplv-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'cal-search-input') {
        CAL_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#cal-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'inv-search-input') {
        INV_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#inv-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'cul-search-input') {
        CUL_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#cul-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'pd-sn-search-input') {
        PD_SN_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#pd-sn-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'acp-search-input') {
        ACP_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#acp-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'acp-cat-search') {
        ACP_CAT_Q = e.target.value;
        acpScheduleCatalogSearch();
    } else if (e.target.id === 'act-search-input') {
        V.actQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#act-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (['tpl-hdr', 'tpl-body', 'tpl-ftr', 'tpl-name'].includes(e.target.id) || e.target.classList.contains('ct-btn-text') || e.target.classList.contains('ct-btn-val')) {
        updateTplPageLivePreview();
    } else if (e.target.id === 'sq' || e.target.id === 'sm-mob-sq') {
        const tid = e.target.id;
        SQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#' + tid);
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'lq') {
        V.q = e.target.value;
        V.p = 0;
        const tb = $('#tb');
        if (tb && P[V.page]) {
            const def = P[V.page];
            let rows = def.rows();
            if (V.f && V.f !== 'All' && def.chip) rows = rows.filter(r => def.chip(r, V.f));
            if (V.q.trim()) {
                const q = V.q.toLowerCase().trim();
                rows = rows.filter(r => JSON.stringify(r).toLowerCase().includes(q));
            }
            tb.innerHTML = rows.slice(0, 25).map(r => `
                <tr style="cursor:pointer" data-act="open-row" data-k="${V.page}" data-id="${r.id}">
                    ${def.cols.map(c => `<td data-label="${esc(c[0])}"${['Status', 'Permissions', 'Available Stock'].includes(c[0]) ? ' data-status="1"' : ''}>${c[1](r)}</td>`).join('')}
                </tr>
            `).join('') || `<tr><td colspan="${def.cols.length}" class="empty">No records found matching filter</td></tr>`;
        }
    } else if (e.target.id === 'gq') {
        const q = e.target.value.toLowerCase().trim();
        let existing = $('.gsr');
        if (existing) existing.remove();
        if (!q) return;
        const matches = [];
        S.customers.filter(c => c.name.toLowerCase().includes(q) || c.phone.includes(q)).slice(0, 4).forEach(c => matches.push({ t: c.name, s: 'Customer · ' + c.phone, p: 'customers/' + c.id }));
        S.products.filter(p => p.brand.toLowerCase().includes(q) || p.model.toLowerCase().includes(q)).slice(0, 4).forEach(p => matches.push({ t: p.brand + ' ' + p.model, s: 'AC Product', p: 'products/' + p.id }));
        S.sales.filter(s => s.id.toLowerCase().includes(q) || s.sn.toLowerCase().includes(q)).slice(0, 4).forEach(s => matches.push({ t: s.id + ' · ' + s.custName, s: 'Sale · S/N ' + s.sn, p: 'sales/' + s.id }));
        const r = e.target.getBoundingClientRect();
        const popup = document.createElement('div');
        popup.className = 'gsr';
        popup.style.cssText = `left:${r.left}px;top:${r.bottom + 6}px;width:${Math.max(r.width, 320)}px;position:fixed;background:var(--sf);border:1px solid var(--bd);border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,0.18);z-index:9999;max-height:360px;overflow-y:auto;padding:6px`;
        popup.innerHTML = matches.map(m => `
            <div data-act="nav" data-p="${m.p}" style="padding:8px 12px;border-radius:6px;cursor:pointer">
                <b>${esc(m.t)}</b>
                <small class="mu" style="display:block">${esc(m.s)}</small>
            </div>
        `).join('') || '<div class="mu" style="padding:10px">No matching records found</div>';
        document.body.append(popup);
    }
});

document.addEventListener('keydown', e => {
    if (e.target && e.target.id === 'pf-sn-input' && (e.key === 'Enter' || e.key === ',')) {
        e.preventDefault();
        if (e.target.value.trim()) {
            pfAddSerials(e.target.value);
            e.target.value = '';
        }
        return;
    }
    if (e.target && e.target.id === 'pf-sn-input' && e.key === 'Backspace' && !e.target.value && PF_SERIALS.length > 0) {
        PF_SERIALS.pop();
        pfRenderChips();
        return;
    }
    if (e.key === 'Escape') {
        smCloseMenu();
        closeDashDrawer();
        closeM();
        npClose();
        adClose();
        const g = $('.gsr');
        if (g) g.remove();
    }
});

window.addEventListener('resize', npPos);

document.addEventListener('paste', e => {
    if (e.target && e.target.id === 'pf-sn-input') {
        const text = (e.clipboardData || window.clipboardData).getData('text');
        if (text && /[,\n\r]/.test(text)) {
            e.preventDefault();
            pfAddSerials(text);
            e.target.value = '';
        }
    }
});

document.addEventListener('submit', e => {
    if (e.target && e.target.dataset && e.target.dataset.act === 'save-new-user') {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = (fd.get('name') || '').trim();
        const email = (fd.get('email') || '').trim();
        const rawPhone = (fd.get('phone') || '').trim();
        const digits = rawPhone.replace(/\D/g, '');
        const phone = !rawPhone ? '' : rawPhone.startsWith('+') ? rawPhone : (digits.length === 10 ? '+91 ' + digits.slice(0, 5) + ' ' + digits.slice(5) : '+91 ' + rawPhone);
        const preset = fd.get('preset') || '';
        if (!name || !email) return toast('Name and email are required', 'er');
        if (!preset || !PRESETS[preset]) return toast('Please select a role preset', 'er');
        const submitBtn = e.target.querySelector('[type="submit"], button.pri');
        if (window.API && window.API.isReady) {
            if (typeof setBtnLoading === 'function') setBtnLoading(submitBtn, true, 'Adding...');
            window.API.users.create({ name, email, phone, preset, status: 'Active' }).then(created => {
                S.users.push(created);
                closeM();
                toast('Staff user added', 'ok');
                go('users');
            }).catch(err => toast(err.message || 'Failed to add user', 'er'))
              .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(submitBtn, false); });
            return;
        }
        const newU = {
            id: 'U' + (S.users.length + 1),
            name,
            email,
            phone,
            status: 'Active',
            lastLogin: 'Never',
            preset,
            permissions: JSON.parse(JSON.stringify(PRESETS[preset].perms))
        };
        S.users.push(newU);
        save();
        closeM();
        toast('Staff user added', 'ok');
        go('users');
    }
});

function syncSidebarToggle() {
    const mb = $('#mb');
    if (!mb) return;
    const isCol = $('#app') && $('#app').classList.contains('col');
    mb.innerHTML = ic(isCol ? 'panelLeftOpen' : 'panelLeft');
    const lbl = isCol ? 'Expand sidebar' : 'Collapse sidebar';
    mb.setAttribute('aria-label', lbl);
    mb.setAttribute('data-sh-tip', lbl);
    mb.removeAttribute('title');
}
syncSidebarToggle();
try {
    const savedAccent = localStorage.getItem('mp-accent');
    if (savedAccent) document.documentElement.setAttribute('data-accent', savedAccent);
} catch (err) { }
const bl = $('#bl');
if (bl) bl.innerHTML = ic('bell');
const ab = $('#ab');
if (ab) ab.innerHTML = ic('pulse');
const th = $('#th');
if (th) th.innerHTML = ic('moon');
const nb = $('#nb');
if (nb) nb.innerHTML = ic('plus') + '<span>New</span>';
const gsb = $('#gsb');
if (gsb) gsb.innerHTML = ic('search') + '<input id="gq" placeholder="Search customers, models or serial numbers" aria-label="Global search">';

window.addEventListener('hashchange', () => {
    const next = location.hash.slice(1) || 'overview';
    if (next === V.page) return;
    if (DIRTY && !confirm('You have unsaved changes. Leave this page?')) {
        location.hash = V.page;
        return;
    }
    DIRTY = false;
    smCloseMenu();
    npClose();
    adClose();
    if (typeof mpHideTip === 'function') mpHideTip();
    const base = next.split('/')[0];
    V.k = ['overview', 'calendar', 'reports', 'settings', 'sales', 'notifications', 'activity', 'automations'].includes(base) ? '' : base;
    V.f = 'All';
    V.q = '';
    V.p = 0;
    V.page = next;
    render();
    if (window.API && typeof window.API.ensureRouteData === 'function') {
        window.API.ensureRouteData(next, true);
    }
});

V.page = location.hash.slice(1) || 'overview';
if (!NAV.some(n => n[0] === V.page.split('/')[0])) V.page = 'overview';
V.k = ['overview', 'calendar', 'reports', 'settings', 'sales', 'notifications', 'activity', 'automations'].includes(V.page.split('/')[0]) ? '' : V.page.split('/')[0];
render();

document.addEventListener('mouseover', e => {
    const r = e.target.closest && e.target.closest('.dn3');
    if (!r) return;
    const t = e.target.closest('[data-dsi]');
    dnSet(r, t ? +t.dataset.dsi : null);
});
document.addEventListener('mouseout', e => {
    const r = e.target.closest && e.target.closest('.dn3');
    if (r && !(e.relatedTarget && r.contains(e.relatedTarget))) dnSet(r, null);
});

(function initChartTooltips() {
    let tipEl = null;
    function getTip() {
        if (!tipEl) {
            tipEl = document.createElement('div');
            tipEl.className = 'mp-ctip';
            tipEl.setAttribute('role', 'tooltip');
            document.body.appendChild(tipEl);
        }
        return tipEl;
    }

    function setDonutHover(wrap, idx) {
        if (!wrap) return;
        const isActive = idx !== null && idx !== undefined;
        wrap.classList.toggle('hv', isActive);
        wrap.querySelectorAll('[data-di]').forEach(el => {
            el.classList.toggle('hot', isActive && el.dataset.di === String(idx));
        });
        const mainT = wrap.querySelector('.mpd-dc-main');
        const subT = wrap.querySelector('.mpd-dc-sub');
        if (!mainT) return;
        if (isActive) {
            const ref = wrap.querySelector(`[data-di="${idx}"]`);
            if (ref) {
                const v = +ref.dataset.dval || 0;
                mainT.textContent = `${v} ${v === 1 ? 'unit' : 'units'}`;
                if (subT) subT.textContent = ref.dataset.dlbl || '';
            }
        } else {
            const tot = +wrap.dataset.total || 0;
            mainT.textContent = `${tot} ${tot === 1 ? 'unit' : 'units'}`;
            if (subT) subT.textContent = '';
        }
    }

    document.addEventListener('pointermove', e => {
        const target = e.target.closest && e.target.closest('[data-ctip-title]');
        const tip = getTip();
        if (!target) {
            tip.classList.remove('show');
            return;
        }
        const title = target.dataset.ctipTitle || '';
        const label = target.dataset.ctipLabel || '';
        const val = target.dataset.ctipVal || '';
        const color = target.dataset.ctipColor || '#4F46E5';
        tip.innerHTML = `<div class="mp-ctip-title">${esc(title)}</div>
            <div class="mp-ctip-row">
                <span class="mp-ctip-lbl"><span class="mp-ctip-dot" style="background:${esc(color)}"></span>${esc(label)}</span>
                <span class="mp-ctip-val">${esc(val)}</span>
            </div>`;
        tip.style.left = Math.max(84, Math.min(innerWidth - 84, e.clientX)) + 'px';
        tip.style.top = Math.max(60, e.clientY - 6) + 'px';
        tip.classList.add('show');

        const dWrap = target.closest('.mpd-donut-wrap');
        if (dWrap && target.dataset.di !== undefined) {
            setDonutHover(dWrap, target.dataset.di);
        }
    });

    document.addEventListener('pointerleave', () => {
        if (tipEl) tipEl.classList.remove('show');
        document.querySelectorAll('.mpd-donut-wrap.hv').forEach(w => setDonutHover(w, null));
    }, true);

    document.addEventListener('pointerout', e => {
        const dWrap = e.target.closest && e.target.closest('.mpd-donut-wrap');
        if (dWrap && !(e.relatedTarget && dWrap.contains(e.relatedTarget))) {
            setDonutHover(dWrap, null);
        }
    });
})();

let _mpTipEl = null;
let _mpTipTarget = null;

function mpGetTipEl() {
    if (!_mpTipEl) {
        _mpTipEl = document.createElement('div');
        _mpTipEl.id = 'mp-ui-tip';
        _mpTipEl.setAttribute('role', 'tooltip');
        document.body.appendChild(_mpTipEl);
    }
    return _mpTipEl;
}

function mpHideTip() {
    if (_mpTipEl) _mpTipEl.classList.remove('show');
    _mpTipTarget = null;
}

let _mpLastTouch = 0;

function mpCanHover() {
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return false;
    return (Date.now() - _mpLastTouch) > 600;
}

function mpShowTip(el) {
    if (!el || !mpCanHover()) return;
    if (el.hasAttribute('data-ctip-title') || el.closest('.upm-na')) return;
    const app = $('#app');
    const isCollapsed = app && app.classList.contains('col');

    if (el.closest('#sd .ni') && !isCollapsed) return;
    if (el.closest('#user-badge .av, #user-badge .us-info') && !isCollapsed) return;
    if (el.hasAttribute('title')) {
        const raw = el.getAttribute('title');
        if (raw && raw.trim()) {
            el.setAttribute('data-sh-tip', raw.trim());
            el.removeAttribute('title');
        }
    }
    const text = el.getAttribute('data-sh-tip');
    if (!text) return;

    const tip = mpGetTipEl();
    tip.textContent = text;
    tip.classList.remove('show');
    tip.style.left = '-9999px';
    tip.style.top = '-9999px';
    tip.dataset.pos = 'top';

    const r = el.getBoundingClientRect();
    const tw = tip.offsetWidth || 100;
    const th = tip.offsetHeight || 28;
    if (el.closest('#sd') && isCollapsed) {
        tip.dataset.pos = 'right';
        tip.style.left = (r.right + 10) + 'px';
        tip.style.top = (r.top + r.height / 2) + 'px';
    } else {
        const cx = Math.max(tw / 2 + 8, Math.min(r.left + r.width / 2, window.innerWidth - tw / 2 - 8));
        let top = r.top - th - 8;
        let pos = 'top';
        if (top < 8) {
            top = r.bottom + 8;
            pos = 'bottom';
        }
        tip.dataset.pos = pos;
        tip.style.left = cx + 'px';
        tip.style.top = top + 'px';
    }
    _mpTipTarget = el;
    requestAnimationFrame(() => {
        if (_mpTipTarget === el) tip.classList.add('show');
    });
}

document.addEventListener('touchstart', () => {
    _mpLastTouch = Date.now();
    mpHideTip();
}, { passive: true });

document.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        _mpLastTouch = Date.now();
    }
    mpHideTip();
}, { passive: true });

document.addEventListener('mouseover', e => {
    if (!mpCanHover()) return;
    const el = e.target.closest && e.target.closest('[title],[data-sh-tip]');
    if (!el || el === _mpTipTarget) return;
    mpShowTip(el);
});

document.addEventListener('mouseout', e => {
    if (!_mpTipTarget) return;
    if (e.relatedTarget && _mpTipTarget.contains(e.relatedTarget)) return;
    const next = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[title],[data-sh-tip]');
    if (next === _mpTipTarget) return;
    mpHideTip();
});

document.addEventListener('focusin', e => {
    if (!mpCanHover()) return;
    const el = e.target.closest && e.target.closest('[title],[data-sh-tip]');
    if (el && el.matches(':focus-visible')) mpShowTip(el);
});

document.addEventListener('focusout', () => mpHideTip());
document.addEventListener('mousedown', () => mpHideTip());
document.addEventListener('click', () => mpHideTip());
window.addEventListener('scroll', () => {
    mpHideTip();
    if ($('#sm-row-menu')) smCloseMenu();
}, { passive: true });
