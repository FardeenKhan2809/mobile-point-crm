"use strict";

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
