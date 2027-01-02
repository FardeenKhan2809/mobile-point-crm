"use strict";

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
