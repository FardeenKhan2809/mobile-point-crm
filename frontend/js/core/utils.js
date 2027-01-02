"use strict";

"use strict";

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
