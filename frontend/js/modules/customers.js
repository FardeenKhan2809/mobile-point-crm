"use strict";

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
