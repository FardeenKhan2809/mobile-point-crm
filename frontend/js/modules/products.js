"use strict";

let ACP_Q = '';
let ACP_BRAND = 'all';
let ACP_CAP = 'all';
let ACP_STOCK = 'all';

function productsListPage() {
    const allProds = S.products || [];
    const sales = S.sales || [];
    const brands = [...new Set(allProds.map(p => p.brand).filter(Boolean))].sort();
    const caps = [...new Set(allProds.map(p => p.capacity).filter(Boolean))].sort();

    const getSoldCount = p => sales
        .filter(s => s.pid === p.id || (String(s.brand || '').toLowerCase() === String(p.brand || '').toLowerCase() && String(s.model || '').toLowerCase() === String(p.model || '').toLowerCase()))
        .reduce((sum, s) => sum + (+s.quantity || 1), 0);

    const totalSold = sales.reduce((sum, s) => sum + (+s.quantity || 1), 0);

    const term = ACP_Q.toLowerCase().trim();
    const filtered = allProds.filter(p => {
        if (ACP_BRAND !== 'all' && p.brand !== ACP_BRAND) return false;
        if (ACP_CAP !== 'all' && p.capacity !== ACP_CAP) return false;
        if (term) {
            const hay = [
                p.brand,
                p.model,
                p.name,
                p.capacity,
                p.star,
                p.invType,
                p.condenser,
                p.gas
            ].join(' ').toLowerCase();
            if (!hay.includes(term)) return false;
        }
        return true;
    });

    const acSvg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
    const starSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
    const chevRight = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg acp-page acp-list-page">
    <div class="acp-mob-bar">
        <div class="acp-mob-bar-l">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>AC Products</h1>
        </div>
        <button type="button" class="mpd-btn mpd-btn-pri acp-mob-add" data-act="nav" data-p="products/new">${ic('plus')} Add model</button>
    </div>

    <div class="acp-mob-sub">
        <b>${allProds.length} ${allProds.length === 1 ? 'model' : 'models'} &bull; ${totalSold} units sold</b>
        <span>9,703 BEE models searchable in Sales</span>
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${acSvg}</span>
            <div>
                <h1>AC Products</h1>
                <p>${allProds.length} models &bull; ${totalSold} units sold &bull; 9,703 BEE catalog models searchable in Sales</p>
            </div>
        </div>
        <button type="button" class="mpd-btn mpd-btn-pri" data-act="nav" data-p="products/new">${ic('plus')} Add AC model</button>
    </div>

    <div class="acp-card">
        <div class="acp-toolbar">
            <div class="acp-search">
                ${ic('search')}
                <input id="acp-search-input" type="text" placeholder="Search brand or model" value="${esc(ACP_Q)}" aria-label="Search AC products">
            </div>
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

        <div class="acp-mob-list">
            ${filtered.map(p => {
                const soldCnt = getSoldCount(p);
                const capLabel = String(p.capacity || '—').toLowerCase();
                const starLabel = String(p.star || '—').toLowerCase();
                return `<button type="button" class="acp-mob-card" data-act="nav" data-p="products/${p.id}">
                    <div class="acp-mob-card-b">
                        <div class="acp-mob-card-top">
                            <span class="acp-mob-bm"><b>${esc(p.brand)}</b><span class="acp-mob-sep">|</span><span class="acp-mob-mdl">${esc(p.model)}</span></span>
                            <span class="acp-mob-sold${soldCnt > 0 ? ' ok' : ''}">${soldCnt} sold</span>
                        </div>
                        <span class="acp-mob-specs">${esc(capLabel)} &bull; <span class="acp-mob-star">${starSvg} ${esc(starLabel)}</span> &bull; ${esc(p.invType || 'Inverter')}</span>
                        <span class="acp-mob-gas">${esc(p.condenser || '100% Copper')} &bull; ${esc(p.gas || 'R32')}</span>
                    </div>
                    <span class="acp-mob-chev" aria-hidden="true">${chevRight}</span>
                </button>`;
            }).join('') || `<div class="empty" style="padding:36px 16px">No AC models matching these filters.</div>`}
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
                    ${filtered.map(p => {
                        const soldCnt = getSoldCount(p);
                        const capLabel = String(p.capacity || '—').toLowerCase();
                        const starLabel = String(p.star || '—').toLowerCase();
                        return `<tr data-act="nav" data-p="products/${p.id}">
                            <td data-label="Brand & model">
                                <div>
                                    <b class="acp-pri">${esc(p.brand)}</b>
                                    <span class="acp-sub">${esc(p.model)}</span>
                                </div>
                            </td>
                            <td data-label="Capacity">${esc(capLabel)}</td>
                            <td data-label="Rating"><span class="acp-rating">${starSvg}<span>${esc(starLabel)}</span></span></td>
                            <td data-label="Type">${esc(p.invType || 'Inverter')}</td>
                            <td data-label="Condenser & gas">
                                <div>
                                    <span>${esc(p.condenser || '100% Copper')}</span>
                                    <span class="acp-sub">${esc(p.gas || 'R32')}</span>
                                </div>
                            </td>
                            <td class="num" data-label="Units sold"><span class="acp-stock-pill ${soldCnt > 0 ? 'ok' : 'out'}">${soldCnt}</span></td>
                            <td class="chev-col"><span class="acp-chev" aria-hidden="true">${chevRight}</span></td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="7" class="empty" style="padding:36px 16px">No AC models matching these filters.</td></tr>`}
                </tbody>
            </table>
        </div>
    </div>
</div>`;
}

let PD_TAB = 'all';
let PD_SN_Q = '';

function prodPage(id) {
    const p = S.products.find(x => x.id === id);
    if (!p) return nf('products', 'AC Product');

    const salesForProd = S.sales.filter(s => s.pid === id || (s.brand === p.brand && s.model === p.model));
    const allUnits = (p.units || []).map(u => {
        const matchedSale = salesForProd.find(s => s.sn === u.sn);
        const isSold = u.st === 'Sold' || !!matchedSale;
        return { sn: u.sn, isSold, sale: matchedSale || null };
    });

    allUnits.sort((a, b) => Number(a.isSold) - Number(b.isSold));

    const inStockCount = allUnits.filter(u => !u.isSold).length;
    const soldCount = allUnits.filter(u => u.isSold).length;

    const term = PD_SN_Q.toLowerCase().trim();
    const visibleUnits = allUnits.filter(u => {
        if (PD_TAB === 'in' && u.isSold) return false;
        if (PD_TAB === 'sold' && !u.isSold) return false;
        if (term) {
            const hay = (u.sn + ' ' + (u.sale ? u.sale.custName : '')).toLowerCase();
            if (!hay.includes(term)) return false;
        }
        return true;
    });

    const capLabel = String(p.capacity || '1.5 Ton').toLowerCase();
    const starLabel = String(p.star || '5 Star').toLowerCase();
    const warrantyClean = String(p.warranty || '1 year comprehensive · 10 years compressor').replace(/\s*\+\s*/g, ' · ');

    const slidersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`;
    const barcodeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5v14M7 5v14M11 5v14M15 5v14M19 5v14M22 5v14"/></svg>`;
    const starSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const editSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const copySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;

    const tabs = [
        { id: 'all', label: 'All units', cnt: allUnits.length },
        { id: 'in', label: 'In stock', cnt: inStockCount },
        { id: 'sold', label: 'Sold', cnt: soldCount }
    ];

    return `<div class="pg pd-page">
    <div class="nsf-top">
        <nav class="nsf-bc">
            <button type="button" data-act="nav" data-p="products">AC Products</button>
            <span>/</span>
            <span>Model details</span>
        </nav>
        <div class="pd-hd">
            <div>
                <h1>${esc(p.brand)} ${esc(p.model)}</h1>
                <p class="pd-hd-sub">${esc(capLabel)} &bull; ${esc(starLabel)} &bull; ${esc(p.invType || 'Inverter')}</p>
            </div>
            <div class="pd-hd-acts">
                <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="products/edit/${id}">${editSvg} Edit model</button>
                <button type="button" class="mpd-btn mpd-btn-pri" data-act="pd-record-sale" data-pid="${esc(p.id)}">${ic('plus')} Record sale</button>
            </div>
        </div>
    </div>

    <div class="pd-grid">
        <section class="pd-card">
            <div class="pd-card-hd">
                <div class="pd-card-t">${slidersSvg}<h2>Specifications</h2></div>
            </div>
            <dl class="pd-specs-list">
                <div class="pd-spec-row"><dt>Brand</dt><dd>${esc(p.brand)}</dd></div>
                <div class="pd-spec-row"><dt>Model number</dt><dd>${esc(p.model)}</dd></div>
                <div class="pd-spec-row"><dt>Capacity</dt><dd>${esc(capLabel)}</dd></div>
                <div class="pd-spec-row"><dt>Energy rating</dt><dd><span class="acp-rating">${starSvg}<span>${esc(starLabel)}</span></span></dd></div>
                <div class="pd-spec-row"><dt>Type</dt><dd>${esc(p.invType || 'Inverter')}</dd></div>
                <div class="pd-spec-row"><dt>Condenser</dt><dd>${esc(p.condenser || '100% Copper')}</dd></div>
                <div class="pd-spec-row"><dt>Refrigerant</dt><dd>${esc(p.gas || 'R32')}</dd></div>
            </dl>
            <div class="pd-warranty">
                ${shieldSvg}
                <div>
                    <b>Manufacturer warranty</b>
                    <small>${esc(warrantyClean)}</small>
                </div>
            </div>
        </section>

        <section class="pd-card">
            <div class="pd-card-hd">
                <div class="pd-card-t">${barcodeSvg}<h2>Unit inventory</h2></div>
                <div class="pd-sn-search">
                    ${ic('search')}
                    <input id="pd-sn-search-input" type="text" placeholder="Search serial number" value="${esc(PD_SN_Q)}" aria-label="Search serial number">
                </div>
            </div>
            <div class="pd-tabs" role="tablist">
                ${tabs.map(t => `<button type="button" class="pd-tab${PD_TAB === t.id ? ' on' : ''}" data-act="pd-tab" data-v="${t.id}" role="tab" aria-selected="${PD_TAB === t.id}">
                    <span>${t.label}</span>
                    <span class="ntp-tab-cnt">${t.cnt}</span>
                </button>`).join('')}
            </div>
            <div class="pd-tbl-wrap">
                <table class="pd-tbl">
                    <thead>
                        <tr>
                            <th>Serial number</th>
                            <th>Status</th>
                            <th>Customer</th>
                            <th>Sale date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${visibleUnits.map(u => `<tr>
                            <td data-label="Serial number">
                                <span class="pd-sn-cell">
                                    <b>${esc(u.sn)}</b>
                                    <button type="button" class="pd-copy-btn" data-act="pd-copy-sn" data-sn="${esc(u.sn)}" title="Copy serial number" aria-label="Copy ${esc(u.sn)}">${copySvg}</button>
                                </span>
                            </td>
                            <td data-label="Status">
                                ${u.isSold
                                    ? '<span class="pd-status-pill sold"><i></i>Sold</span>'
                                    : '<span class="pd-status-pill in"><i></i>In stock</span>'}
                            </td>
                            <td data-label="Customer">${u.sale ? `<b>${esc(u.sale.custName)}</b>` : '<span class="mu">—</span>'}</td>
                            <td data-label="Sale date">${u.sale ? esc(fdt(u.sale.date)) : '<span class="mu">—</span>'}</td>
                            <td data-label="Action">
                                ${u.isSold && u.sale
                                    ? `<button type="button" class="pd-act-link" data-act="nav" data-p="sales/${u.sale.id}">View sale ↗</button>`
                                    : `<button type="button" class="pd-act-link" data-act="pd-record-sale" data-pid="${esc(p.id)}" data-sn="${esc(u.sn)}">Record sale ↗</button>`}
                            </td>
                        </tr>`).join('') || `<tr><td colspan="5" class="empty" style="padding:32px 16px">No serial units matching this filter.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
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

function prodFormPage(id) {
    const e = id ? S.products.find(x => x.id === id) : null;
    if (id && !e) return nf('products', 'AC Product');
    DIRTY = false;

    PF_SERIALS = e ? (e.units || []).map(u => u.sn).filter(Boolean) : [];
    PF_BRAND_CUSTOM = false;

    const knownBrands = [...new Set([
        'Daikin', 'LG', 'Voltas', 'Hitachi', 'Blue Star', 'Lloyd', 'Carrier', 'Panasonic', 'Godrej', 'Samsung', 'O General', 'Mitsubishi Electric', 'Whirlpool', 'Haier',
        ...(S.products || []).map(x => x.brand).filter(Boolean)
    ])].sort();
    const curBrand = e ? e.brand : (knownBrands.includes('Daikin') ? 'Daikin' : knownBrands[0]);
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
                            ${knownBrands.map(b => `<option value="${esc(b)}"${b === curBrand ? ' selected' : ''}>${esc(b)}</option>`).join('')}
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

    if (window.API && window.API.isReady) {
        try {
            if (prodId) {
                const updated = await window.API.products.update(prodId, payload);
                const idx = S.products.findIndex(x => x.id === prodId);
                if (idx >= 0) S.products[idx] = updated;
                toast('AC Model updated');
            } else {
                const created = await window.API.products.create(payload);
                S.products.unshift(created);
                toast('AC Model created');
            }
            DIRTY = false;
            go('products');
        } catch (err) {
            toast(err.message || 'Failed to save AC model', 'er');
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
