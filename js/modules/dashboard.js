"use strict";

let DB_SRV_FILTER = 'all';

const MPD_BRAND_COLORS = ['#4F46E5', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EC4899'];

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
    const gap = items.length > 1 ? 3 : 0;
    let off = 0;

    const segs = items.map((x, idx) => {
        const len = Math.max(0, (x.v / total) * C - gap);
        const pct = Math.round((x.v / total) * 100);
        const s = `<circle class="mpd-donut-seg" data-di="${idx}" cx="100" cy="100" r="${r}" fill="none" stroke="${x.c}" stroke-width="26" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 100 100)" data-ctip-title="${esc(x.l)}" data-ctip-label="Share" data-ctip-val="${x.v} ${x.v === 1 ? 'unit' : 'units'} (${pct}%)" data-ctip-color="${x.c}" data-dval="${x.v}" data-dlbl="${esc(x.l)}"/>`;
        off += (x.v / total) * C;
        return s;
    }).join('');

    return `<div class="mpd-donut-wrap" data-total="${total}">
        <svg class="mpd-donut-svg" viewBox="0 0 200 200" role="img" aria-label="Sales by brand">
            <circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--bg)" stroke-width="26"/>
            ${segs}
            <text class="mpd-dc-main" x="100" y="102" text-anchor="middle">${total} ${total === 1 ? 'unit' : 'units'}</text>
            <text class="mpd-dc-sub" x="100" y="120" text-anchor="middle" style="font-size:11.5px;font-weight:600;fill:var(--mu)"></text>
        </svg>
        <ul class="mpd-donut-leg">
            ${items.map((x, idx) => {
                const pct = Math.round((x.v / total) * 100);
                return `<li data-di="${idx}" data-ctip-title="${esc(x.l)}" data-ctip-label="Share" data-ctip-val="${x.v} ${x.v === 1 ? 'unit' : 'units'} (${pct}%)" data-ctip-color="${x.c}" data-dval="${x.v}" data-dlbl="${esc(x.l)}">
                    <span class="mpd-donut-dot" style="background:${x.c}"></span>
                    <span class="mpd-donut-name">${esc(x.l)}</span>
                    <span class="mpd-donut-val">${x.v} ${x.v === 1 ? 'unit' : 'units'} (${pct}%)</span>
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
            <button type="button" class="mpd-btn mpd-btn-pri mpdr-open-btn" data-act="dash-open-sale" data-id="${esc(s.id)}">Open full sale <span aria-hidden="true">↗</span></button>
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
    const totalSales = S.sales.length;
    const pendingInstall = S.sales.filter(s => !s.installDate || s.installDate > D(0)).length;

    const allPendingServices = [];
    S.sales.forEach(s => {
        const c = cust(s.cid) || {};
        if (s.srv1Status !== 'Completed') {
            allPendingServices.push({ sale: s, cust: c, num: '1', type: '1st Free Service', date: s.srv1Date, diff: mpdDaysDiff(s.srv1Date), status: s.srv1Status });
        }
        if (s.srv2Status !== 'Completed') {
            allPendingServices.push({ sale: s, cust: c, num: '2', type: '2nd Free Service', date: s.srv2Date, diff: mpdDaysDiff(s.srv2Date), status: s.srv2Status });
        }
    });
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

    const latestSales = [...S.sales].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);

    const brandCounts = {};
    S.sales.forEach(s => { brandCounts[s.brand] = (brandCounts[s.brand] || 0) + 1; });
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
    S.sales.forEach(s => {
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

    return `<div class="pg mpd-page">
    <div class="mpd-hd">
        <div class="mpd-hd-title">
            <h1>Dashboard</h1>
            <p class="mpd-hd-date">${esc(todayDate)}</p>
        </div>
        <div class="mpd-hd-acts">
            <button class="mpd-btn mpd-btn-out" data-act="nav" data-p="customers/new">${ic('plus')} Add customer</button>
            <button class="mpd-btn mpd-btn-pri" data-act="nav" data-p="sales/new">${ic('plus')} Record AC sale</button>
        </div>
    </div>

    <div class="mpd-kpis">
        <button class="mpd-kpi" data-act="dash-kpi" data-target="sales" data-filter="All">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">AC units sold</span>
                <b class="mpd-kpi-val">${totalSales}</b>
                <span class="mpd-kpi-sub">${esc(rangeLabel)}</span>
            </div>
            <div class="mpd-kpi-ico indigo">${ic('cart')}</div>
        </button>

        <button class="mpd-kpi" data-act="dash-kpi" data-target="sales" data-filter="Pending Install">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">Pending installation</span>
                <b class="mpd-kpi-val">${pendingInstall}</b>
                <span class="mpd-kpi-sub">Awaiting technician</span>
            </div>
            <div class="mpd-kpi-ico amber">${ic('wrench')}</div>
        </button>

        <button class="mpd-kpi" data-act="dash-kpi" data-target="calendar" data-filter="pending">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">Services due</span>
                <b class="mpd-kpi-val">${due30Total}</b>
                <span class="mpd-kpi-sub">${overdueCount > 0 ? overdueCount + ' overdue · ' : ''}Next 30 days</span>
            </div>
            <div class="mpd-kpi-ico ${overdueCount > 0 ? 'red' : 'indigo'}">${ic('bell')}</div>
        </button>

        <button class="mpd-kpi" data-act="dash-kpi" data-target="calendar" data-filter="completed">
            <div class="mpd-kpi-meta">
                <span class="mpd-kpi-lbl">Free services completed</span>
                <b class="mpd-kpi-val">${srvDone}/${srvTotal}</b>
                <span class="mpd-kpi-sub">Across ${totalSales} ${totalSales === 1 ? 'unit' : 'units'}</span>
            </div>
            <div class="mpd-kpi-ico green">${ic('check')}</div>
        </button>
    </div>

    <div class="mpd-ops">
        <section class="mpd-card">
            <div class="mpd-card-hd">
                <h2>Upcoming services</h2>
                <button class="mpd-link" data-act="dash-kpi" data-target="calendar" data-filter="all">View calendar ↗</button>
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
                                <td class="mpd-act-cell" data-label="Action" onclick="event.stopPropagation()">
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
                ${latestSales.map(s => `<div class="mpd-sale-row" data-act="dash-drawer" data-id="${s.id}" data-type="0">
                    <div class="mpd-ac-ico">${mpdAcIcon()}</div>
                    <div class="mpd-sale-info">
                        <b class="mpd-cell-pri">${esc(s.custName)}</b>
                        <span class="mpd-cell-sub">${esc(s.brand)}</span>
                    </div>
                    <span class="mpd-sale-date">${fd(s.date)}</span>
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
