"use strict";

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
