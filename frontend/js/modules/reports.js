"use strict";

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
