"use strict";

function notifs() {
    const list = [];
    (S.sales || []).forEach(s => {
        const c = cust(s.cid);
        const cName = c ? c.name : (s.custName || 'Customer');
        const cPhone = c ? c.phone : (s.custPhone || '');
        const todayStr = D(0);
        if (s.srv1Status !== 'Completed' && s.srv1Date) {
            const diff1 = Math.round((new Date(s.srv1Date + 'T00:00:00Z') - new Date(todayStr + 'T00:00:00Z')) / 864e5);
            if (diff1 <= 30) {
                list.push({
                    id: 'N-S1-' + s.id,
                    cat: 'Services',
                    t: '1st AC Service Due: ' + cName,
                    sub: s.brand + ' ' + s.model + ' (S/N: ' + s.sn + ') due ' + fd(s.srv1Date),
                    time: fd(s.srv1Date),
                    rawDate: s.srv1Date,
                    diff: diff1,
                    custName: cName,
                    custPhone: cPhone,
                    brand: s.brand,
                    model: s.model,
                    sn: s.sn,
                    saleId: s.id,
                    type: '1st Service (3-5 Mo)',
                    go: ['sales/' + s.id]
                });
            }
        }
        if (s.srv2Status !== 'Completed' && s.srv2Date) {
            const diff2 = Math.round((new Date(s.srv2Date + 'T00:00:00Z') - new Date(todayStr + 'T00:00:00Z')) / 864e5);
            if (diff2 <= 30) {
                list.push({
                    id: 'N-S2-' + s.id,
                    cat: 'Services',
                    t: '2nd AC Service Due: ' + cName,
                    sub: s.brand + ' ' + s.model + ' (S/N: ' + s.sn + ') due ' + fd(s.srv2Date),
                    time: fd(s.srv2Date),
                    rawDate: s.srv2Date,
                    diff: diff2,
                    custName: cName,
                    custPhone: cPhone,
                    brand: s.brand,
                    model: s.model,
                    sn: s.sn,
                    saleId: s.id,
                    type: '2nd Service (<11 Mo)',
                    go: ['sales/' + s.id]
                });
            }
        }
        if (!s.installDate || s.installDate >= todayStr) {
            const diffIns = s.installDate ? Math.round((new Date(s.installDate + 'T00:00:00Z') - new Date(todayStr + 'T00:00:00Z')) / 864e5) : 0;
            list.push({
                id: 'N-INS-' + s.id,
                cat: 'Sales',
                t: 'Pending Installation: ' + cName,
                sub: s.brand + ' ' + s.model + ' · Scheduled ' + (s.installDate ? fd(s.installDate) : 'Pending'),
                time: s.installDate ? fd(s.installDate) : fd(s.date),
                rawDate: s.installDate || s.date,
                diff: diffIns,
                custName: cName,
                custPhone: cPhone,
                brand: s.brand,
                model: s.model,
                sn: s.sn,
                saleId: s.id,
                type: 'Installation Alert',
                go: ['sales/' + s.id]
            });
        }
    });
    list.sort((a, b) => (a.diff ?? 9999) - (b.diff ?? 9999));
    const catMap = {
        users: 'Users',
        products: 'Products',
        customers: 'Customers',
        sales: 'Sales',
        settings: 'Settings',
        whatsapp: 'WhatsApp',
    };
    (S.feed || []).slice(0, 30).forEach(ev => {
        const title = String(ev.t || '');
        if (/^user signed in:/i.test(title)) return;
        const key = String(ev.k || 'system').toLowerCase();
        const cat = catMap[key] || 'Activity';
        const nid = 'N-EV-' + ev.id;
        if (list.some(x => x.id === nid)) return;
        list.push({
            id: nid,
            isEvent: true,
            cat,
            t: title || 'Activity update',
            sub: ev.time || 'Just now',
            time: ev.time || 'Just now',
            rawDate: D(0),
            diff: 0,
            custName: cat,
            custPhone: '',
            brand: '',
            model: '',
            sn: '',
            saleId: '',
            type: cat,
            go: [ev.p || 'activity']
        });
    });
    return list;
}

const nrd = () => (S.read = S.read || []);
const isRd = id => nrd().includes(id);

let NT = 'All';

function npPos() {
    const p = $('#np'), b = $('#bl');
    if (!p || !b) return;
    const caret = p.querySelector('.np-caret');
    if (innerWidth <= 640) {
        p.style.top = '58px';
        p.style.left = '8px';
        p.style.right = '8px';
        p.style.width = 'calc(100vw - 16px)';
        p.style.maxWidth = 'calc(100vw - 16px)';
        if (caret) {
            const br = b.getBoundingClientRect();
            const cx = Math.max(24, Math.min(innerWidth - 28, br.left + br.width / 2 - 8));
            caret.style.left = cx + 'px';
            caret.style.right = 'auto';
        }
        return;
    }
    const r = b.getBoundingClientRect(), w = 416;
    const left = Math.max(12, Math.min(r.right - w + 6, innerWidth - w - 12));
    p.style.top = (r.bottom + 10) + 'px';
    p.style.left = left + 'px';
    p.style.width = w + 'px';
    p.style.maxWidth = '416px';
    if (caret) {
        const cx = Math.max(24, Math.min(w - 28, (r.left + r.width / 2) - left - 6));
        caret.style.left = cx + 'px';
        caret.style.right = 'auto';
    }
}

function npClose() {
    const p = $('#np');
    const b = $('#bl');
    if (b) b.classList.remove('np-active');
    if (!p) return;
    p.classList.add('out');
    setTimeout(() => p.remove(), 140);
}

function npCheckDoubleIcon() {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>`;
}

function npAcUnitIcon() {
    return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M5.5 10.5h13M7.5 17c.8.8.8 1.8 0 2.5M12 17c.8.8.8 1.8 0 2.5M16.5 17c.8.8.8 1.8 0 2.5"/></svg>`;
}

function npMiniCalIcon() {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
}

function npRender(p) {
    const allN = notifs();
    const unreadCount = allN.filter(n => !isRd(n.id)).length;
    const filteredN = allN.filter(n => NT === 'All' || n.cat === NT || (NT === 'Unread' && !isRd(n.id)));

    p.innerHTML = `<span class="np-caret" aria-hidden="true"></span>
    <div class="np-v2-hd">
        <div class="np-v2-title">
            <b>Notifications</b>
            ${unreadCount > 0 ? `<span class="np-v2-cnt">${unreadCount}</span>` : ''}
        </div>
        <div class="np-v2-acts">
            <button type="button" class="np-v2-mark" data-act="nall"${unreadCount === 0 ? ' disabled' : ''}>${npCheckDoubleIcon()}<span>Mark all as read</span></button>
            <button type="button" class="np-v2-x" data-act="close-np" aria-label="Close">×</button>
        </div>
    </div>
    <div class="np-v2-tabs" role="tablist">
        ${['All', 'Services', 'Sales'].map(t => `<button type="button" class="np-v2-tab${NT === t ? ' on' : ''}" data-act="ntab" data-v="${t}" role="tab" aria-selected="${NT === t}">${t}</button>`).join('')}
    </div>
    <div class="np-v2-list">
        ${filteredN.map(n => {
            const isInstall = n.cat === 'Sales';
            const rd = isRd(n.id);
            const shortTitle = isInstall
                ? 'Pending installation'
                : (n.type && n.type.startsWith('2nd') ? '2nd AC service due' : '1st AC service due');
            const isUrgentDate = isInstall || (n.diff !== undefined && n.diff <= 0);
            return `<button type="button" class="np-v2-item${rd ? ' read' : ''}" data-act="nread" data-id="${n.id}" data-p="${n.go[0]}">
                <span class="np-v2-ico ${isInstall ? 'amber' : 'indigo'}">${isInstall ? ic('wrench') : npAcUnitIcon()}</span>
                <span class="np-v2-body">
                    <b class="np-v2-it">${esc(shortTitle)}</b>
                    <span class="np-v2-cust">${esc(n.custName)}</span>
                    <span class="np-v2-unit">${esc(n.brand)} ${esc(n.model)}</span>
                </span>
                <span class="np-v2-meta">
                    <span class="np-v2-date${isUrgentDate ? ' wa' : ''}">${npMiniCalIcon()}<span>${esc(n.time)}</span></span>
                </span>
                <span class="np-v2-dot${rd ? ' hide' : ''}" aria-hidden="true"></span>
            </button>`;
        }).join('') || '<div class="empty" style="padding:28px 16px">No notifications</div>'}
    </div>
    <div class="np-v2-ft">
        <button type="button" class="np-v2-all" data-act="nav" data-p="notifications">View all notifications <span aria-hidden="true">→</span></button>
    </div>`;
    npPos();
}

function npToggle() {
    const o = $('#np');
    if (o) {
        if (!o.classList.contains('out')) npClose();
        return;
    }
    const b = $('#bl');
    if (!b) return;
    b.classList.add('np-active');

    const p = document.createElement('div');
    p.id = 'np';
    p.className = 'np np-v2';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-label', 'Notifications');

    document.body.append(p);
    npRender(p);
}

const bellBdg = () => {
    const unread = notifs().filter(n => !isRd(n.id)).length;
    return unread > 0 ? `<i class="bdg">${unread > 9 ? '9+' : unread}</i>` : '';
};

function npRef() {
    const b = $('#bl');
    if (b) b.innerHTML = ic('bell') + bellBdg();
}

function ntpRelLabel(diff) {
    if (diff < 0) return { cls: 'er', text: `${Math.abs(diff)} ${Math.abs(diff) === 1 ? 'day' : 'days'} overdue` };
    if (diff === 0) return { cls: 'wa', text: 'Today' };
    if (diff === 1) return { cls: 'wa', text: 'Tomorrow' };
    return { cls: 'mu', text: `In ${diff} days` };
}

function notifPage() {
    const allN = notifs();
    const unreadCount = allN.filter(n => !isRd(n.id)).length;
    const servCount = allN.filter(n => n.cat === 'Services').length;
    const insCount = allN.filter(n => n.cat === 'Sales').length;

    const curF = V.notifFilter || 'All';
    const curSort = V.notifSort || 'asc';
    const filteredN = allN.filter(n => {
        if (curF === 'Unread') return !isRd(n.id);
        if (curF === 'Services') return n.cat === 'Services';
        if (curF === 'Sales') return n.cat === 'Sales';
        return true;
    }).sort((a, b) => curSort === 'asc'
        ? (a.diff ?? 9999) - (b.diff ?? 9999)
        : (b.diff ?? -9999) - (a.diff ?? -9999)
    );

    const waSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const sortSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/></svg>`;
    const chevSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;

    const tabs = [
        { id: 'All', label: 'All', cnt: allN.length },
        { id: 'Unread', label: 'Unread', cnt: unreadCount },
        { id: 'Services', label: 'Services', cnt: servCount },
        { id: 'Sales', label: 'Installations', cnt: insCount }
    ];

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const snowSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/><path d="m9 4 3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3"/></svg>`;

    return `<div class="pg ntp-page ntp-main-page">
        <div class="ntp-mob-bar">
            <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
            <h1>Notifications</h1>
            <button type="button" class="sd-mob-icon-btn" data-act="nall" aria-label="Mark all as read"${unreadCount === 0 ? ' disabled style="opacity:.45"' : ''}>${npCheckDoubleIcon()}</button>
        </div>

        <div class="ntp-hd">
            <div class="ntp-hd-left">
                <span class="ntp-hd-ico">${ic('bell')}</span>
                <div>
                    <h1>Notifications</h1>
                    <p>Track upcoming installations and free AC services.</p>
                </div>
            </div>
            <button type="button" class="ntp-mark-btn${unreadCount === 0 ? ' caught' : ''}" data-act="nall"${unreadCount === 0 ? ' disabled' : ''}>
                ${npCheckDoubleIcon()}
                <span>${unreadCount === 0 ? 'All caught up' : 'Mark all as read'}</span>
            </button>
        </div>

        <div class="ntp-card">
            <div class="ntp-toolbar">
                <div class="ntp-tabs" role="tablist">
                    ${tabs.map(t => `<button type="button" class="ntp-tab${curF === t.id ? ' on' : ''}" data-act="notif-filter" data-v="${t.id}" role="tab" aria-selected="${curF === t.id}">
                        <span>${t.label}</span>
                        <span class="ntp-tab-cnt">${t.cnt}</span>
                    </button>`).join('')}
                </div>
                <button type="button" class="ntp-sort-btn" data-act="notif-sort" title="Toggle sort order">
                    ${sortSvg}
                    <span>${curSort === 'asc' ? 'Earliest first' : 'Latest first'}</span>
                    ${chevSvg}
                </button>
            </div>

            <div class="ntp-mob-meta">
                <span class="ntp-mob-status">${npCheckDoubleIcon()}<span>${unreadCount === 0 ? 'All read' : unreadCount + ' unread'}</span></span>
                <button type="button" class="ntp-sort-btn" data-act="notif-sort" title="Toggle sort order">
                    ${sortSvg}
                    <span>${curSort === 'asc' ? 'Earliest first' : 'Latest first'}</span>
                    ${chevSvg}
                </button>
            </div>

            <div class="ntp-mob-list">
                ${filteredN.map(n => {
                    const isEv = !!n.isEvent;
                    const isInstall = !isEv && n.cat === 'Sales';
                    const rd = isRd(n.id);
                    const shortTitle = isEv
                        ? n.t
                        : (isInstall
                            ? 'Pending installation'
                            : (n.type && n.type.startsWith('2nd') ? 'Second AC service due' : 'First AC service due'));
                    const rel = isEv ? { cls: '', text: n.time || 'Just now' } : ntpRelLabel(n.diff ?? 0);
                    const cleanPhone = (n.custPhone || '').replace(/\D/g, '');
                    const waUrl = !isEv && cleanPhone
                        ? 'https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent('Hello ' + n.custName + ', message from ' + S.set.store + ' regarding your AC ' + n.type + ' due on ' + n.time)
                        : '';
                    const actLabel = isEv ? 'View' : 'Open sale';
                    return `<div class="ntp-mob-card${rd ? ' read' : ' unread'}" data-act="nav" data-p="${n.go[0]}">
                        <div class="ntp-mob-top">
                            <span class="ntp-mob-ico ${isInstall ? 'amber' : 'indigo'}">${isEv ? ic('bell') : (isInstall ? ic('wrench') : snowSvg)}</span>
                            <div class="ntp-mob-txt">
                                <b>${esc(shortTitle)}</b>
                                ${isEv
                                    ? `<span class="ntp-mob-mod">${esc(n.cat)}</span><span class="ntp-rel">${esc(n.time || 'Just now')}</span>`
                                    : `<span class="ntp-mob-mod">${esc(n.brand)} ${esc(n.model)}</span>
                                       <span class="ntp-mob-cust">${esc(n.custName)}${n.custPhone ? ' &bull; ' + esc(n.custPhone) : ''}</span>
                                       <strong class="ntp-mob-dt">${esc(fdt(n.rawDate))}</strong>
                                       <span class="ntp-rel ${rel.cls}">${esc(rel.text)}</span>`}
                            </div>
                        </div>
                        <div class="ntp-mob-acts">
                            ${waUrl ? `<a class="ntp-mob-wa" href="${waUrl}" target="_blank" rel="noopener">${waSvg}<span>WhatsApp</span></a>` : ''}
                            <button type="button" class="ntp-mob-open" data-act="nav" data-p="${n.go[0]}">${actLabel}${mpArrUpRight}</button>
                        </div>
                    </div>`;
                }).join('') || `<div class="empty" style="padding:36px 16px">All clear — no notifications matching this filter.</div>`}
            </div>

            <div class="ntp-tbl-wrap">
                <table class="ntp-tbl">
                    <thead>
                        <tr>
                            <th>Notification</th>
                            <th>Customer</th>
                            <th>Scheduled date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${mpPaginate(filteredN, 'notifications', 10).items.map(n => {
                            const isEv = !!n.isEvent;
                            const isInstall = !isEv && n.cat === 'Sales';
                            const rd = isRd(n.id);
                            const shortTitle = isEv
                                ? n.t
                                : (isInstall
                                    ? 'Pending installation'
                                    : (n.type && n.type.startsWith('2nd') ? '2nd AC service due' : '1st AC service due'));
                            const rel = isEv ? { cls: '', text: n.time || 'Just now' } : ntpRelLabel(n.diff ?? 0);
                            const cleanPhone = (n.custPhone || '').replace(/\D/g, '');
                            const waUrl = !isEv && cleanPhone
                                ? 'https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent('Hello ' + n.custName + ', message from ' + S.set.store + ' regarding your AC ' + n.type + ' due on ' + n.time)
                                : '';
                            const actLabel = isEv ? 'View' : 'Open sale';
                            return `<tr class="${rd ? 'read' : 'unread'}" data-act="nav" data-p="${n.go[0]}">
                                <td data-label="Notification">
                                    <div class="ntp-main-cell">
                                        <span class="np-v2-ico ${isInstall ? 'amber' : 'indigo'}">${isEv ? ic('bell') : (isInstall ? ic('wrench') : npAcUnitIcon())}</span>
                                        <div class="ntp-cell-txt">
                                            <b class="ntp-pri">${esc(shortTitle)}</b>
                                            <span class="ntp-sub">${isEv ? esc(n.cat) : esc(n.brand + ' ' + n.model)}</span>
                                        </div>
                                    </div>
                                </td>
                                <td data-label="Customer">
                                    <div class="ntp-cell-txt">
                                        <b class="ntp-pri">${esc(n.custName)}</b>
                                        <span class="ntp-sub">${esc(n.custPhone || '—')}</span>
                                    </div>
                                </td>
                                <td data-label="Scheduled date">
                                    <div class="ntp-cell-txt">
                                        <b class="ntp-pri">${isEv ? esc(n.time || 'Just now') : esc(fdt(n.rawDate))}</b>
                                        ${isEv ? '' : `<span class="ntp-rel ${rel.cls}">${esc(rel.text)}</span>`}
                                    </div>
                                </td>
                                <td class="ntp-acts-cell" data-label="Actions">
                                    <div class="ntp-acts">
                                        ${waUrl ? `<a class="ntp-wa-btn" href="${waUrl}" target="_blank" rel="noopener">${waSvg}<span>WhatsApp</span></a>` : ''}
                                        <button type="button" class="ntp-open-btn" data-act="nav" data-p="${n.go[0]}">${actLabel}${mpArrUpRight}</button>
                                    </div>
                                </td>
                            </tr>`;
                        }).join('') || `<tr><td colspan="4" class="empty" style="padding:36px 16px">All clear — no notifications matching this filter.</td></tr>`}
                    </tbody>
                </table>
            </div>
            ${mpPager(mpPaginate(filteredN, 'notifications', 10))}
        </div>
    </div>`;
}

function feed() {
    return S.feed || [];
}

const adHTML = () => {
    const list = feed();
    const pulseSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`;
    const chevSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const order = ['Today', 'Yesterday', 'Earlier'];
    const grouped = { Today: [], Yesterday: [], Earlier: [] };
    list.forEach(f => {
        const g = typeof actGroupOf === 'function' ? actGroupOf(f.time) : 'Earlier';
        (grouped[g] || grouped.Earlier).push(f);
    });

    const bodyHtml = order.filter(g => grouped[g].length).map(g => `
        <div class="ad-grp">
            <div class="ad-grp-t">${g}</div>
            <div class="ad-tl">
                ${grouped[g].map(f => {
                    const ev = typeof actParseEvent === 'function' ? actParseEvent(f) : { title: f.t, sub: '', person: '', iconCls: 'indigo', iconSvg: pulseSvg };
                    const detail = [ev.person, ev.sub].filter(Boolean).join(' · ') || '';
                    const isYesterday = g === 'Yesterday';
                    const timeTxt = isYesterday ? '' : (f.time || '');
                    const icoCls = (ev.title || '').toLowerCase().includes('installation') ? 'teal' : (ev.iconCls || 'indigo');
                    return `<button type="button" class="ad-item" data-act="nav" data-p="${esc(f.p || 'activity')}">
                        <span class="ad-item-ico ${icoCls}">${ev.iconSvg || pulseSvg}</span>
                        <span class="ad-item-body">
                            <span class="ad-item-title">${esc(ev.title || f.t)}</span>
                            ${detail ? `<span class="ad-item-sub">${esc(detail)}</span>` : ''}
                            ${timeTxt ? `<span class="ad-item-time">${esc(timeTxt)}</span>` : ''}
                        </span>
                        <span class="ad-chev" aria-hidden="true">${chevSvg}</span>
                    </button>`;
                }).join('')}
            </div>
        </div>
    `).join('');

    return `<div class="ad-h">
        <div class="ad-h-left">
            <span class="ad-h-ico">${pulseSvg}</span>
            <div>
                <b>Recent activity</b>
                <small>${list.length} ${list.length === 1 ? 'event' : 'events'} recorded</small>
            </div>
        </div>
        <button type="button" class="ad-x" data-act="adx" aria-label="Close activity" title="Close">×</button>
    </div>
    <div class="ad-l">
        ${bodyHtml || '<div class="ad-empty">No recent activity yet.</div>'}
    </div>
    <div class="ad-f">
        <button type="button" class="ad-view-all" data-act="nav" data-p="activity">View all activity <span aria-hidden="true">→</span></button>
    </div>`;
};

function adClose() {
    const ab = $('#ab');
    if (ab) ab.classList.remove('ad-active');
    const a = $('#ad');
    if (a) {
        a.classList.remove('open');
        const b = $('#adb');
        b && b.classList.remove('open');
    }
}

function adToggle() {
    let a = $('#ad');
    if (!a) {
        a = document.createElement('aside');
        a.id = 'ad';
        a.className = 'ad';
        a.setAttribute('aria-label', 'Activity');
        const b = document.createElement('div');
        b.id = 'adb';
        b.className = 'adb';
        b.dataset.act = 'adx';
        document.body.append(b, a);
    }
    if (a.classList.contains('open')) {
        adClose();
        return;
    }
    const n = $('#np');
    if (n) npClose();
    const ab = $('#ab');
    if (ab) ab.classList.add('ad-active');
    a.innerHTML = adHTML();
    void a.offsetWidth;
    a.classList.add('open');
    const b = $('#adb');
    if (b) b.classList.add('open');
}

function actGroupOf(timeStr) {
    const t = String(timeStr || '').toLowerCase();
    if (t.includes('just now') || t.includes('min') || t.includes('hour') || t.includes('today')) return 'Today';
    if (t.includes('yesterday')) return 'Yesterday';
    return 'Earlier';
}

function actParseEvent(f) {
    const raw = String(f.t || '');
    const k = f.k || 'system';
    const bagSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
    const waSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
    const calSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/></svg>`;
    const loginSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`;

    let title = raw;
    let sub = '';
    let person = '';
    let iconCls = 'indigo';
    let iconSvg = bagSvg;
    let cta = '';
    let signInUser = '';

    if (/^user signed in:\s*(.+)$/i.test(raw)) {
        const m = raw.match(/^user signed in:\s*(.+)$/i);
        signInUser = m[1].trim();
        title = signInUser;
        sub = 'Signed in';
        person = '';
        iconCls = 'blue';
        iconSvg = loginSvg;
        cta = '';
    } else if (/^user signed out:\s*(.+)$/i.test(raw)) {
        const m = raw.match(/^user signed out:\s*(.+)$/i);
        title = m[1].trim();
        sub = 'Signed out';
        person = '';
        iconCls = 'blue';
        iconSvg = loginSvg;
        cta = '';
    } else if (/^sale recorded:\s*(.+?)\s+for\s+(.+)$/i.test(raw)) {
        const m = raw.match(/^sale recorded:\s*(.+?)\s+for\s+(.+)$/i);
        title = 'Sale recorded';
        sub = m[1].trim();
        person = m[2].trim();
        iconCls = 'indigo';
        iconSvg = bagSvg;
        cta = 'View sale';
    } else if (/whatsapp welcome sent to\s+(.+)/i.test(raw)) {
        const m = raw.match(/whatsapp welcome sent to\s+(.+)/i);
        title = 'Welcome message sent';
        sub = '';
        person = m[1].trim();
        iconCls = 'green';
        iconSvg = waSvg;
        cta = 'View message';
    } else if (/service reminder scheduled for\s+(.+)/i.test(raw)) {
        const m = raw.match(/service reminder scheduled for\s+(.+)/i);
        title = 'Service reminder scheduled';
        sub = raw.toLowerCase().includes('2nd') ? 'Second AC service' : 'First AC service';
        person = m[1].trim();
        iconCls = 'amber';
        iconSvg = calSvg;
        cta = 'View service';
    } else if (/^(.+?)\s+installed for\s+(.+)$/i.test(raw)) {
        const m = raw.match(/^(.+?)\s+installed for\s+(.+)$/i);
        title = 'Installation completed';
        sub = m[1].trim();
        person = m[2].trim();
        iconCls = 'teal';
        iconSvg = ic('wrench');
        cta = 'View sale';
    } else if (k === 'messages' || k === 'whatsapp') {
        title = 'WhatsApp sent';
        sub = raw;
        iconCls = 'green';
        iconSvg = waSvg;
        cta = 'View message';
    } else if (k === 'calendar') {
        title = 'Service update';
        sub = raw;
        iconCls = 'amber';
        iconSvg = calSvg;
        cta = 'View service';
    } else if (k === 'customers') {
        title = 'Customer added';
        sub = raw.replace(/^new customer added:\s*/i, '');
        person = sub;
        iconCls = 'indigo';
        iconSvg = ic('users');
        cta = 'View profile';
    } else if (k === 'sales' || f.p) {
        cta = 'View sale';
    } else {
        iconCls = 'blue';
        iconSvg = ic('pulse');
        cta = '';
    }

    return {
        group: actGroupOf(f.time),
        title,
        sub,
        person,
        iconCls,
        iconSvg,
        cta,
        signInUser
    };
}

function actPage() {
    const list = feed();
    const curF = V.actFilter || 'All';
    const curDate = V.actDate || 'all';
    const curQ = (V.actQ || '').toLowerCase().trim();

    const salesCount = list.filter(f => f.k === 'sales').length;
    const msgCount = list.filter(f => f.k === 'messages' || f.k === 'whatsapp').length;
    const calCount = list.filter(f => f.k === 'calendar').length;

    const filtered = list.filter(f => {
        if (curF === 'sales' && f.k !== 'sales') return false;
        if (curF === 'messages' && f.k !== 'messages' && f.k !== 'whatsapp') return false;
        if (curF === 'calendar' && f.k !== 'calendar') return false;
        if (curDate !== 'all' && actGroupOf(f.time) !== curDate) return false;
        if (curQ && !((f.t || '') + ' ' + (f.time || '') + ' ' + (f.k || '')).toLowerCase().includes(curQ)) return false;
        return true;
    });

    const groups = ['Today', 'Yesterday', 'Earlier'];
    const grouped = {};
    groups.forEach(g => grouped[g] = []);
    filtered.forEach(f => {
        const parsed = actParseEvent(f);
        const bucket = grouped[parsed.group];
        if (parsed.signInUser) {
            const existing = bucket.find(x => x.parsed.signInUser === parsed.signInUser);
            if (existing) {
                existing.count = (existing.count || 1) + 1;
                existing.parsed.sub = `${existing.count} sign-ins`;
                return;
            }
        }
        bucket.push({ f, parsed, count: 1 });
    });

    const tabs = [
        { id: 'All', label: 'All events', shortLabel: 'All', cnt: list.length },
        { id: 'sales', label: 'Sales', shortLabel: 'Sales', cnt: salesCount },
        { id: 'messages', label: 'WhatsApp', shortLabel: 'WhatsApp', cnt: msgCount },
        { id: 'calendar', label: 'Services', shortLabel: 'Services', cnt: calCount }
    ];

    const avPalette = ['av-indigo', 'av-indigo', 'av-amber', 'av-violet', 'av-teal'];
    let rowIdx = 0;
    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg ntp-page act-page">
        <div class="act-mob-hd">
            <div class="act-mob-top">
                <div class="act-mob-top-l">
                    <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
                    <h1>Activity</h1>
                </div>
                <div class="act-date-wrap act-mob-date">
                    <span class="act-date-ico">${ic('cal')}</span>
                    <select id="act-date-sel-mob" aria-label="Filter by date" onchange="V.actDate=this.value;render(true)">
                        <option value="all"${curDate === 'all' ? ' selected' : ''}>All dates</option>
                        <option value="Today"${curDate === 'Today' ? ' selected' : ''}>Today</option>
                        <option value="Yesterday"${curDate === 'Yesterday' ? ' selected' : ''}>Yesterday</option>
                        <option value="Earlier"${curDate === 'Earlier' ? ' selected' : ''}>Earlier</option>
                    </select>
                </div>
            </div>
            <div class="act-search act-mob-search">
                ${ic('search')}
                <input id="act-search-mob" type="text" placeholder="Search activity" value="${esc(V.actQ || '')}" aria-label="Search activity" oninput="V.actQ=this.value;const pos=this.selectionStart;render(true);const n=document.getElementById('act-search-mob');if(n){n.focus();n.setSelectionRange(pos,pos);}">
            </div>
        </div>

        <div class="ntp-hd">
            <div class="ntp-hd-left">
                <span class="ntp-hd-ico">${ic('pulse')}</span>
                <div>
                    <h1>Activity</h1>
                    <p>Track sales, installations, service reminders and WhatsApp messages.</p>
                </div>
            </div>
            <div class="act-date-wrap">
                <span class="act-date-ico">${ic('cal')}</span>
                <select id="act-date-sel" aria-label="Filter by date">
                    <option value="all"${curDate === 'all' ? ' selected' : ''}>All dates</option>
                    <option value="Today"${curDate === 'Today' ? ' selected' : ''}>Today</option>
                    <option value="Yesterday"${curDate === 'Yesterday' ? ' selected' : ''}>Yesterday</option>
                    <option value="Earlier"${curDate === 'Earlier' ? ' selected' : ''}>Earlier</option>
                </select>
            </div>
        </div>

        <div class="ntp-card">
            <div class="ntp-toolbar act-toolbar">
                <div class="ntp-tabs" role="tablist">
                    ${tabs.map(t => `<button type="button" class="ntp-tab${curF === t.id ? ' on' : ''}" data-act="act-filter" data-v="${t.id}" role="tab" aria-selected="${curF === t.id}">
                        <span>${t.label}</span>
                        <span class="ntp-tab-cnt">${t.cnt}</span>
                    </button>`).join('')}
                </div>
                <div class="act-search">
                    ${ic('search')}
                    <input id="act-search-input" type="text" placeholder="Search activity" value="${esc(V.actQ || '')}" aria-label="Search activity">
                </div>
            </div>

            <div class="act-list">
                ${groups.filter(g => grouped[g].length > 0).map(g => `
                    <div class="act-group-hd">${g}</div>
                    <div class="act-group-box">
                    ${grouped[g].map(({ f, parsed }) => {
                        const avCls = avPalette[rowIdx++ % avPalette.length];
                        const hasLink = Boolean(parsed.cta && f.p);
                        const mobSub = [parsed.person, parsed.sub].filter(Boolean).join(' · ');
                        return `<div class="act-row${hasLink ? '' : ' no-link'}"${hasLink ? ` data-act="nav" data-p="${f.p}"` : ''}>
                            <div class="act-ev-cell">
                                <span class="act-ico ${parsed.iconCls}">${parsed.iconSvg}</span>
                                <div class="ntp-cell-txt">
                                    <b class="ntp-pri">${esc(parsed.title)}</b>
                                    ${parsed.sub ? `<span class="ntp-sub act-sub-desk">${esc(parsed.sub)}</span>` : ''}
                                    ${mobSub ? `<span class="ntp-sub act-sub-mob">${esc(mobSub)}</span>` : ''}
                                </div>
                            </div>
                            <div class="act-person-cell">
                                ${parsed.person ? `<span class="act-av ${avCls}">${esc(ini(parsed.person))}</span><span class="act-person-name">${esc(parsed.person)}</span>` : ''}
                            </div>
                            <div class="act-time-cell">${esc(f.time)}</div>
                            <div class="act-cta-cell">
                                ${hasLink ? `<span class="act-cta">${esc(parsed.cta)}${mpArrUpRight}</span><span class="act-mob-chev" aria-hidden="true">›</span>` : ''}
                            </div>
                        </div>`;
                    }).join('')}
                    </div>
                `).join('') || '<div class="empty" style="padding:36px 16px">No activity records matching this filter.</div>'}
            </div>
        </div>
    </div>`;
}

const PAL = ['#0284c7', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#64748b', '#f97316'];
const rcol = i => PAL[i % PAL.length];

const cmpN = v => {
    const a = Math.abs(v);
    const f = (x, s) => +x.toFixed(1) + s;
    return a >= 1e7 ? f(v / 1e7, 'Cr') : a >= 1e5 ? f(v / 1e5, 'L') : a >= 1e3 ? f(v / 1e3, 'k') : String(+v.toFixed(1));
};
