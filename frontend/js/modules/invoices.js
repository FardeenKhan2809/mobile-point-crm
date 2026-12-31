"use strict";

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
                        <div class="inv-mob-r2-acts" onclick="event.stopPropagation()">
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
                    ${rows.map(inv => {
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
                            <td data-label="Actions" onclick="event.stopPropagation()">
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
                ${inv.saleId ? `<button type="button" class="invd-view-btn" data-act="nav" data-p="sales/${inv.saleId}">View sale <span aria-hidden="true">↗</span></button>` : ''}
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
