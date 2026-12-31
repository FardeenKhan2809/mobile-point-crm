"use strict";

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
                    return `<div class="sc-pill ${cls}" data-act="nav" data-p="sales/${e.saleId}" onclick="event.stopPropagation()" title="${esc(e.custName)} · ${esc(e.shortType)} · ${esc(e.brand)} ${esc(e.model)}">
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
                    ${agEvs.map(e => {
                        const cls = clsOf(e);
                        const isDone = e.status === 'Completed';
                        return `<tr data-act="nav" data-p="sales/${e.saleId}">
                            <td data-label="Date"><b>${L(e.date, { weekday: 'short', day: 'numeric', month: 'short' })}</b></td>
                            <td data-label="Customer"><b>${esc(e.custName)}</b></td>
                            <td data-label="Visit"><span class="mu">${esc(e.shortType)} &bull; ${esc(e.brand)}</span></td>
                            <td data-label="Status">
                                <span class="sm-srv-badge ${cls === 'ac' ? 'ok' : cls}" style="${cls === 'ac' ? 'background:var(--acs);color:var(--ac)' : ''}"><b>${isDone ? '✓ ' : ''}${esc(statusLabel(e))}</b></span>
                            </td>
                            <td data-label="Action" style="text-align:right" onclick="event.stopPropagation()">
                                ${isDone
                                    ? `<button type="button" class="sc-view-btn" style="height:34px;padding:0 13px;font-size:13px" data-act="nav" data-p="sales/${e.saleId}">View sale ↗</button>`
                                    : `<a class="mpd-wa-btn" href="${waUrl(e)}" target="_blank" rel="noopener">${scWaIcon()} Message</a>`}
                            </td>
                        </tr>`;
                    }).join('') || `<tr><td colspan="5" class="empty" style="padding:32px 16px">No events scheduled in ${esc(monthName)}.</td></tr>`}
                </tbody>
            </table>
        </div>`;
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
                    <div class="scm-feat-acts" onclick="event.stopPropagation()">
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
                    <div class="scm-feat-acts" onclick="event.stopPropagation()">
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
                                <button type="button" class="sc-view-btn" data-act="nav" data-p="sales/${e.saleId}">View sale ↗</button>
                            </div>
                        </div>
                    </div>`;
                }).join('') || '<div class="empty" style="padding:12px 0">All caught up!</div>'}
            </div>
        </aside>
    </div>
</div>`;
}
