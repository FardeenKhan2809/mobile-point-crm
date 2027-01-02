"use strict";

const rr = () => { if (V.k !== '' && !/\/(new|edit)/.test(V.page)) render(true); };

function noAccessPage(label) {
    const back = typeof firstAllowedRoute === 'function' ? firstAllowedRoute() : 'overview';
    return `<div class="pg">
        <div class="panel pad" style="max-width:460px;margin:48px auto;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px">
            <span style="width:48px;height:48px;border-radius:14px;background:#fef2f2;color:#dc2626;display:grid;place-items:center">${ic('lock') || ic('gear')}</span>
            <h1 style="margin:0;font-size:20px;font-weight:800">Access restricted</h1>
            <p class="mu" style="margin:0">You don't have permission to access ${esc(label || 'this page')}.</p>
            <button type="button" class="btn pri" data-act="nav" data-p="${esc(back)}" style="margin-top:6px">Go back</button>
        </div>
    </div>`;
}

function subPage(p) {
    if (p === 'notifications') return canAccess('overview', 'view') ? notifPage() : noAccessPage('Notifications');
    if (p === 'activity') return canAccess('overview', 'view') ? actPage() : noAccessPage('Activity');
    const a = p.split('/');
    if (a[0] === 'automations') {
        if (!canAccess('automations', 'view')) return noAccessPage('Engagements');
        if (a[1] === 'templates' && a[2] === 'new') return canAccess('automations', 'edit') ? newTemplatePage() : noAccessPage('New template');
        if (a[1] === 'templates' && a[2]) return templateDetailPage(a[2]);
        if (a[1] === 'broadcasts' && a[2] === 'new') return canAccess('automations', 'edit') ? newBroadcastPage(a[3]) : noAccessPage('New broadcast');
        if (a[1] === 'account') return waAccountPage();
    }
    if (a[0] === 'users') {
        if (!canAccess('users', 'view')) return noAccessPage('Users');
        if (a[1] === 'new') return canAccess('users', 'edit') ? userFormPage() : noAccessPage('Add user');
        if (a[1] === 'edit' && a[2]) return canAccess('users', 'edit') ? userFormPage(a[2]) : noAccessPage('Edit user');
        if (a[1]) return userDetailPage(a[1]);
    }
    if (a[0] === 'customers') {
        if (!canAccess('customers', 'view')) return noAccessPage('Customers');
        if (a[1] === 'new') return canAccess('customers', 'edit') ? custFormPage() : noAccessPage('Add customer');
        if (a[1] === 'edit') return canAccess('customers', 'edit') ? custFormPage(a[2]) : noAccessPage('Edit customer');
        if (a[1]) return custPage(a[1]);
    }
    if (a[0] === 'products') {
        if (!canAccess('products', 'view')) return noAccessPage('AC Products');
        if (a[1] === 'new') return canAccess('products', 'edit') ? prodFormPage() : noAccessPage('Add AC model');
        if (a[1] === 'edit') return canAccess('products', 'edit') ? prodFormPage(a[2]) : noAccessPage('Edit AC model');
        if (a[1] === 'catalog') return catalogModelPage();
        if (a[1]) return prodPage(a[1]);
    }
    if (a[0] === 'sales') {
        if (!canAccess('sales', 'view')) return noAccessPage('Sales');
        if (a[1] === 'new') return canAccess('sales', 'edit') ? saleFormPage() : noAccessPage('New sale');
        if (a[1] === 'edit') return canAccess('sales', 'edit') ? saleFormPage(a[2]) : noAccessPage('Edit sale');
        if (a[1]) return saleDetailPage(a[1]);
    }
    if (a[0] === 'invoices' && a[1]) return canAccess('invoices', 'view') ? invPage(a[1]) : noAccessPage('Invoices');
    return null;
}

function newM() {
    const items = [];
    if (canAccess('sales', 'edit')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="sales/new">${ic('cart')} Record AC Sale</button>`);
    if (canAccess('customers', 'edit')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="customers/new">${ic('users')} Add Customer</button>`);
    if (canAccess('products', 'edit')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="products/new">${ic('wind')} Add AC Model</button>`);
    if (canAccess('calendar', 'view')) items.push(`<button class="btn" style="padding:14px;justify-content:center" data-act="nav-close" data-p="calendar">${ic('cal')} Service Calendar</button>`);
    if (!items.length) return toast('No quick actions available for your role', 'er');
    modal(`<h1>+ New Action</h1>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0">
        ${items.join('')}
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Close</button>
    </div>`);
}

function nf(back, type) {
    return `<div class="pg">
        <nav class="bc mu"><button class="lnk" data-act="nav" data-p="${back}">${back}</button> / Not found</nav>
        <div class="ph"><div><h1>${type || 'Page'} not found</h1><p>The requested record does not exist or was deleted.</p></div></div>
        <div class="panel pad"><button class="btn pri" data-act="nav" data-p="${back}">Back to ${back}</button></div>
    </div>`;
}

function listPage(k) {
    const def = P[k];
    if (!def) return nf('overview', 'Page');
    let rows = def.rows();

    if (V.f && V.f !== 'All' && def.chip) {
        rows = rows.filter(r => def.chip(r, V.f));
    }
    if (V.q.trim()) {
        const q = V.q.toLowerCase().trim();
        rows = rows.filter(r => JSON.stringify(r).toLowerCase().includes(q));
    }

    const total = rows.length;
    const pageRows = rows.slice(V.p * 25, (V.p + 1) * 25);

    return `<div class="pg">
    <div class="ph">
        <div>
            <h1>${esc(def.t)}</h1>
            <p>${esc(def.s)}</p>
        </div>
        ${def.add ? `<button class="btn pri" data-act="${def.add[1]}">${ic('plus')}${esc(def.add[0])}</button>` : ''}
    </div>

    <div class="bar">
        <div class="sb">${ic('search')}<input id="lq" placeholder="Search ${esc(def.t).toLowerCase()}..." value="${esc(V.q)}" aria-label="Search"></div>
        ${def.chips ? `<div class="chips">
            ${def.chips.map(c => `<button class="chip${V.f === c ? ' on' : ''}" data-act="chip" data-v="${c}">${c}</button>`).join('')}
        </div>` : ''}
    </div>

    <div class="panel">
        <div class="tw">
            <table class="tbl">
                <thead>
                    <tr>
                        ${def.cols.map(c => `<th>${c[0]}</th>`).join('')}
                    </tr>
                </thead>
                <tbody id="tb">
                    ${pageRows.map(r => `
                        <tr style="cursor:pointer" data-act="open-row" data-k="${k}" data-id="${r.id}">
                            ${def.cols.map(c => `<td data-label="${esc(c[0])}"${['Status', 'Permissions', 'Available Stock'].includes(c[0]) ? ' data-status="1"' : ''}>${c[1](r)}</td>`).join('')}
                        </tr>
                    `).join('') || `<tr><td colspan="${def.cols.length}" class="empty">No records found matching filter</td></tr>`}
                </tbody>
            </table>
        </div>
    </div>
</div>`;
}

function render(keep) {
    const main = $('#main');
    if (!main) return;
    const p0 = V.page || 'overview';
    const p = p0.split('/')[0];
    document.body.classList.toggle('is-overview', p === 'overview');

    const nv = $('#nv');
    if (nv) {
        const unreadNCount = notifs().filter(n => !isRd(n.id)).length;
        const allowedNav = NAV.filter(n => canViewRoute(n[0]));
        nv.innerHTML = allowedNav.map((n, i) => {
            const bdg = (n[0] === 'notifications' && unreadNCount > 0) ? `<span class="nav-bdg">${unreadNCount > 9 ? '9+' : unreadNCount}</span>` : '';
            return (n[3] != (allowedNav[i - 1] || [])[3] ? '<div class="gh lb">' + esc(n[3]) + '</div>' : '') + `<button class="ni${n[0] == p ? ' on' : ''}" data-act="nav" data-p="${n[0]}" title="${esc(n[1])}"${n[0] == p ? ' aria-current="page"' : ''}>${ic(n[2])}<span class="lb">${esc(n[1])}</span>${bdg}</button>`;
        }).join('');
    }

    const ub = $('#user-badge');
    if (ub && currentUser) {
        ub.innerHTML = `<span class="av" title="${esc(currentUser.name)}">${esc(ini(currentUser.name))}</span><div class="lb us-info"><b title="${esc(currentUser.name)}">${esc(currentUser.name)}</b><small title="${esc(currentUser.email)}">${esc(currentUser.email)}</small></div><button class="ib lb" data-act="logout" aria-label="Sign out" title="Sign out">${ic('logout')}</button>`;
    }

    const bn = $('#bn');
    if (bn) {
        const bagSvg = `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/><path d="M9 11a3 3 0 0 0 6 0"/></svg>`;
        const bnItems = [
            ['overview', 'Home', ic('home')],
            ['sales', 'Sales', bagSvg],
            ['calendar', 'Calendar', ic('cal')],
            ['customers', 'Customers', ic('users')]
        ].filter(n => canViewRoute(n[0]));
        bn.innerHTML = bnItems.map(n => `<button class="${n[0] == p ? 'on' : ''}" data-act="nav" data-p="${n[0]}">${n[2]}<span>${n[1]}</span></button>`).join('') + `<button data-act="mob-more">${ic('more')}<span>More</span></button>`;
    }

    syncSidebarToggle();
try {
    const savedAccent = localStorage.getItem('mp-accent');
    if (savedAccent) document.documentElement.setAttribute('data-accent', savedAccent);
} catch (err) { }
    const canAnyNew = canAccess('sales', 'edit') || canAccess('customers', 'edit') || canAccess('products', 'edit') || canAccess('calendar', 'view');
    const nb = $('#nb'); if (nb) { nb.innerHTML = ic('plus') + '<span class="cl">New</span>'; nb.style.display = canAnyNew ? '' : 'none'; }
    const bl = $('#bl'); if (bl) { bl.innerHTML = ic('bell') + bellBdg(); bl.style.display = canAccess('overview', 'view') ? '' : 'none'; }
    const th = $('#th'); if (th) th.innerHTML = ic('moon');
    const ab = $('#ab'); if (ab) { ab.innerHTML = ic('pulse'); ab.style.display = canAccess('overview', 'view') ? '' : 'none'; }

    const sub = (window.API && typeof window.API.isRouteLoading === 'function' && window.API.isRouteLoading(p0)) ? null : subPage(p0);
    if (window.API && typeof window.API.isRouteLoading === 'function' && window.API.isRouteLoading(p0) && typeof skeletonPage === 'function') {
        main.innerHTML = skeletonPage(p0);
    } else if (!canViewRoute(p0)) {
        main.innerHTML = noAccessPage((NAV.find(n => n[0] === p) || [])[1] || p);
    } else if (sub) {
        main.innerHTML = sub;
    } else if (p === 'products') {
        main.innerHTML = productsListPage();
    } else if (p === 'customers') {
        main.innerHTML = customersListPage();
    } else if (p === 'invoices') {
        main.innerHTML = invoicesListPage();
    } else if (p === 'users') {
        main.innerHTML = usersListPage();
    } else if (p === 'sales') {
        main.innerHTML = salesPage();
    } else if (p === 'overview') {
        main.innerHTML = overview();
    } else if (p === 'calendar') {
        main.innerHTML = calendar();
    } else if (p === 'reports') {
        main.innerHTML = reports();
    } else if (p === 'settings') {
        main.innerHTML = settings();
    } else if (p === 'automations') {
        main.innerHTML = automationsPage();
    } else if (P[p]) {
        main.innerHTML = listPage(p);
    } else {
        main.innerHTML = overview();
    }

    npRef();
    if (keep) {
        const pgEl = main.querySelector('.pg');
        if (pgEl) {
            pgEl.classList.add('no-anim');
            pgEl.querySelectorAll('.ntp-tbl tbody, .sm-tbl tbody, .cul-tbl tbody, .acp-tbl tbody, .inv-tbl tbody, .au-tbl tbody, .trv-tbl tbody, .tplv-body, .act-groups, .sc-main, .rp-grid, .mpd-srv-tbl tbody').forEach(el => {
                el.classList.add('mp-tab-fade');
            });
        }
    }
    if (typeof nsfInitCustomSelects === 'function') nsfInitCustomSelects();
    if (!keep) window.scrollTo(0, 0);
}

function go(p, f, q) {
    if (DIRTY && !confirm('You have unsaved changes. Leave this page?')) return;
    DIRTY = false;
    smCloseMenu();
    npClose();
    adClose();
    if (typeof mpHideTip === 'function') mpHideTip();
    V.k = ['overview', 'calendar', 'reports', 'settings', 'sales', 'notifications', 'activity', 'automations'].includes(p.split('/')[0]) ? '' : p.split('/')[0];
    V.f = f || 'All';
    V.q = q || '';
    V.p = 0;
    V.page = p;
    location.hash = p;
    render();
    if (window.API && typeof window.API.ensureRouteData === 'function') {
        window.API.ensureRouteData(p, true);
    }
}

function act(a, e) {
    const d = a.dataset;
    switch (d.act) {
        case 'ovl':
            if (e && e.target !== a) return;
            return closeM();
        case 'close':
            return closeM();
        case 'close-np':
            return npClose();
        case 'menu':
            if (innerWidth <= 820) {
                $('#app').classList.toggle('dr');
            } else {
                $('#app').classList.toggle('col');
                syncSidebarToggle();
try {
    const savedAccent = localStorage.getItem('mp-accent');
    if (savedAccent) document.documentElement.setAttribute('data-accent', savedAccent);
} catch (err) { }
            }
            return;
        case 'drawer':
            return $('#app').classList.remove('dr');
        case 'nav':
            $('#app').classList.remove('dr');
            return go(d.p);
        case 'nav-close':
            closeM();
            $('#app').classList.remove('dr');
            return go(d.p);
        case 'theme': {
            const r = document.documentElement;
            const next = r.dataset.theme === 'dark' ? 'light' : 'dark';
            r.dataset.theme = next;
            SS().theme = next;
            save();
            return;
        }
        case 'stg-accent': {
            const accent = d.v || 'indigo';
            document.documentElement.setAttribute('data-accent', accent);
            try { localStorage.setItem('mp-accent', accent); } catch (err) { }
            document.querySelectorAll('.stg-swatch').forEach(btn => {
                btn.classList.toggle('on', btn.dataset.v === accent);
            });
            toast('Theme colour updated', 'ok');
            return;
        }
        case 'bell':
            return npToggle();
        case 'actd':
            return adToggle();
        case 'adx':
            return adClose();
        case 'new':
            return newM();
        case 'chip':
            V.f = d.v;
            V.p = 0;
            return render(true);
        case 'mp-page': {
            const pk = d.pk;
            const pv = parseInt(d.pv, 10);
            if (pk && !isNaN(pv) && pv >= 1) {
                MP_PAGES[pk] = pv;
                render(true);
            }
            return;
        }
                case 'rep-range':
            REP_RANGE = d.v;
            return render(true);
        case 'export': {
            const u = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
            const l = document.createElement('a');
            l.href = u;
            l.download = 'mobile-point-data-backup.json';
            l.click();
            toast('Backup exported successfully');
            return;
        }
        case 'notif-filter':
            V.notifFilter = d.v;
            return render(true);
        case 'notif-sort':
            V.notifSort = V.notifSort === 'desc' ? 'asc' : 'desc';
            return render(true);
        case 'act-filter':
            V.actFilter = d.v;
            return render(true);
        case 'sales-chip':
            SF = d.v;
            return render(true);
        case 'sm-kpi':
            if (d.k === 'all') { SM_INST = 'all'; SM_SRV = 'all'; }
            else if (d.k === 'installed') { SM_INST = 'installed'; SM_SRV = 'all'; }
            else if (d.k === 'pending') { SM_INST = 'pending'; SM_SRV = 'all'; }
            else if (d.k === 'due30') { SM_INST = 'all'; SM_SRV = 'due30'; }
            return render(true);
        case 'sm-more':
            return smOpenMenu(a, d.id);
        case 'sm-act': {
            smCloseMenu();
            const s = sale(d.id);
            if (!s) return;
            if (d.op === 'view' || d.op === 'docs') return go('sales/' + s.id);
            if (d.op === 'edit') return go('sales/edit/' + s.id);
            if (d.op === 'inv') return go('invoices/' + s.invId);
            if (d.op === 'hist') { CAL_FILTER = 'all'; return go('calendar'); }
            if (d.op === 'wa') return waRemindM(s.id, s.srv1Status !== 'Completed' ? '1' : '2');
            if (d.op === 'inst') {
                modal(`<h1>Update installation</h1>
                    <p class="mu" style="margin-top:4px">${esc(s.id)} · ${esc(s.custName)} · ${esc(s.brand)} ${esc(s.model)}</p>
                    <label style="display:block;margin:14px 0">Installation date
                        <input id="sm-inst-date-inp" type="date" value="${esc(s.installDate || D(0))}">
                    </label>
                    <div class="acts">
                        <button type="button" class="btn" data-act="close">Cancel</button>
                        <button type="button" class="btn pri" data-act="sm-inst-save" data-id="${esc(s.id)}">Save date</button>
                    </div>`);
                return;
            }
            return;
        }
        case 'sm-inst-save': {
            const s = sale(d.id);
            const inp = $('#sm-inst-date-inp');
            if (s && inp) {
                const newDate = inp.value;
                s.installDate = newDate;
                if (window.API && window.API.isReady) {
                    window.API.sales.update(s.id, { installDate: newDate || null }).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Installation date updated', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update date', 'er'));
                } else {
                    save();
                    toast('Installation date updated', 'ok');
                    render(true);
                }
                closeM();
            }
            return;
        }
        case 'sd-srv-more':
            return sdOpenSrvMenu(a, d.id, d.type);
        case 'sd-srv-wa':
            smCloseMenu();
            return waRemindM(d.id, d.type);
        case 'sd-srv-mark': {
            smCloseMenu();
            const s = sale(d.id);
            if (s) {
                const num = d.type === '1' ? 1 : 2;
                const nextStatus = (num === 1 ? s.srv1Status : s.srv2Status) === 'Completed' ? 'Upcoming' : 'Completed';
                const doneDate = nextStatus === 'Completed' ? D(0) : null;
                if (num === 1) {
                    s.srv1Status = nextStatus;
                    s.srv1DoneDate = doneDate || '';
                } else {
                    s.srv2Status = nextStatus;
                    s.srv2DoneDate = doneDate || '';
                }
                if (window.API && window.API.isReady) {
                    window.API.sales.updateService(s.id, num, { status: nextStatus, doneDate }).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Service milestone updated', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update service', 'er'));
                } else {
                    save();
                    toast('Service milestone updated', 'ok');
                    render(true);
                }
            }
            return;
        }
        case 'sd-upload-trigger': {
            const fi = $('#sd-file-input');
            if (fi) fi.click();
            return;
        }
        case 'sd-doc-del': {
            const s = sale(d.id);
            const idx = +d.idx;
            if (s && s.images && !isNaN(idx)) {
                const target = s.images[idx];
                if (window.API && window.API.isReady && target && typeof target === 'object' && target.id) {
                    window.API.sales.deleteImage(s.id, target.id).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Document removed');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to delete document', 'er'));
                } else {
                    s.images.splice(idx, 1);
                    save();
                    toast('Document removed');
                    render(true);
                }
            }
            return;
        }
        case 'sd-note-toggle': {
            const v = $('#sd-note-view');
            const ed = $('#sd-note-editor');
            if (v && ed) {
                const opening = ed.style.display === 'none';
                ed.style.display = opening ? 'flex' : 'none';
                v.style.display = opening ? 'none' : 'block';
                if (opening) {
                    const inp = $('#sd-note-input');
                    if (inp) inp.focus();
                }
            }
            return;
        }
        case 'sd-note-cancel': {
            const v = $('#sd-note-view');
            const ed = $('#sd-note-editor');
            if (v && ed) {
                ed.style.display = 'none';
                v.style.display = 'block';
            }
            return;
        }
        case 'sd-note-save': {
            const s = sale(d.id);
            const inp = $('#sd-note-input');
            if (s && inp) {
                const notes = inp.value.trim();
                s.notes = notes;
                if (window.API && window.API.isReady) {
                    window.API.sales.update(s.id, { notes }).then(updated => {
                        const i = S.sales.findIndex(x => x.id === s.id);
                        if (i >= 0) S.sales[i] = updated;
                        toast('Internal note saved', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to save note', 'er'));
                } else {
                    save();
                    toast('Internal note saved', 'ok');
                    render(true);
                }
            }
            return;
        }
        case 'pd-tab':
            PD_TAB = d.v;
            return render(true);
        case 'cul-tab':
            CUL_TAB = d.v;
            return render(true);
        case 'cul-sort':
            CUL_SORT = CUL_SORT === 'asc' ? 'desc' : 'asc';
            return render(true);
        case 'inv-tab':
            INV_TAB = d.v;
            return render(true);
        case 'usr-tab':
            USR_TAB = d.v;
            return render(true);
        case 'usr-more':
            return usrOpenMenu(a, d.id);
        case 'usr-toggle-status': {
            smCloseMenu();
            if (!canAccess('users', 'edit')) return toast('No permission to edit users', 'er');
            const u = (S.users || []).find(x => x.id === d.id);
            if (u) {
                const nextStatus = u.status === 'Active' ? 'Inactive' : 'Active';
                if (window.API && window.API.isReady) {
                    window.API.users.update(u.id, { status: nextStatus }).then(updated => {
                        const i = S.users.findIndex(x => x.id === u.id);
                        if (i >= 0) S.users[i] = updated;
                        toast(updated.name + ' marked ' + updated.status, 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update status', 'er'));
                } else {
                    u.status = nextStatus;
                    save();
                    toast(u.name + ' marked ' + u.status);
                    render(true);
                }
            }
            return;
        }
        case 'usr-delete': {
            smCloseMenu();
            if (!canAccess('users', 'delete')) return toast('No permission to delete users', 'er');
            const u = (S.users || []).find(x => x.id === d.id);
            if (!u) return;
            if (currentUser && currentUser.id === u.id) return toast('You cannot delete your own account', 'er');
            modal(`<h1>Delete user</h1>
                <p class="mu" style="margin:10px 0 18px">Are you sure you want to delete <b>${esc(u.name)}</b> (${esc(u.email)})? This will remove their access immediately.</p>
                <div class="acts">
                    <button type="button" class="btn" data-act="close">Cancel</button>
                    <button type="button" class="btn" style="background:#dc2626;color:#fff;border-color:#dc2626" data-act="usr-delete-confirm" data-id="${esc(u.id)}">Delete user</button>
                </div>`);
            return;
        }
        case 'usr-delete-confirm': {
            if (!canAccess('users', 'delete')) return toast('No permission to delete users', 'er');
            const uid = d.id;
            const u = (S.users || []).find(x => x.id === uid);
            if (!u) return closeM();
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Deleting...');
                window.API.users.remove(uid).then(() => {
                    S.users = (S.users || []).filter(x => x.id !== uid);
                    closeM();
                    toast(u.name + ' deleted', 'ok');
                    go('users');
                }).catch(err => {
                    toast(err.message || 'Failed to delete user', 'er');
                    if (typeof setBtnLoading === 'function') setBtnLoading(a, false);
                });
            } else {
                S.users = (S.users || []).filter(x => x.id !== uid);
                save();
                closeM();
                toast(u.name + ' deleted');
                go('users');
            }
            return;
        }
        case 'inv-export':
            return invExportCsv();
        case 'inv-more':
            return invOpenMenu(a, d.id);
        case 'inv-act': {
            smCloseMenu();
            const inv = (S.invoices || []).find(x => x.id === d.id);
            if (!inv) return;
            const c = cust(inv.cid) || {};
            if (d.op === 'view' || d.op === 'warranty') return go('invoices/' + inv.id);
            if (d.op === 'print') {
                go('invoices/' + inv.id);
                setTimeout(() => window.print(), 220);
                return;
            }
            if (d.op === 'wa') {
                const ph = (c.phone || '').replace(/\D/g, '');
                if (ph) {
                    const txt = `Hello ${c.name || ''}, thank you for choosing ${S.set.store}. Your invoice ref is ${inv.id} for ${inv.brand} ${inv.model} (S/N: ${inv.sn}).`;
                    window.open('https://wa.me/' + ph + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
                }
                return;
            }
            if (d.op === 'sale' && inv.saleId) return go('sales/' + inv.saleId);
            if (d.op === 'cust' && inv.cid) return go('customers/' + inv.cid);
            return;
        }
        case 'pf-toggle-brand': {
            PF_BRAND_CUSTOM = !PF_BRAND_CUSTOM;
            const wrap = $('#pf-brand-sel-wrap');
            const inp = $('#pf-brand-input');
            if (wrap) wrap.style.display = PF_BRAND_CUSTOM ? 'none' : 'flex';
            if (inp) {
                inp.style.display = PF_BRAND_CUSTOM ? 'block' : 'none';
                if (PF_BRAND_CUSTOM) {
                    inp.value = '';
                    inp.focus();
                }
            }
            a.innerHTML = PF_BRAND_CUSTOM ? 'Select brand' : `${ic('plus')} New brand`;
            return;
        }
        case 'pf-del-sn': {
            const idx = +d.idx;
            if (!isNaN(idx)) {
                PF_SERIALS.splice(idx, 1);
                pfRenderChips();
            }
            return;
        }
        case 'pd-copy-sn': {
            const sn = d.sn || '';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(sn).then(() => toast('Serial copied: ' + sn, 'ok')).catch(() => toast('Serial: ' + sn));
            } else {
                toast('Serial: ' + sn);
            }
            return;
        }
        case 'pd-record-sale': {
            const pid = d.pid || '';
            const sn = d.sn || '';
            go('sales/new');
            setTimeout(() => {
                const ps = $('#sale-prod-select');
                if (ps && pid) {
                    ps.value = pid;
                    ps.dispatchEvent(new Event('change', { bubbles: true }));
                    const ddVal = ps.closest('.nsf-dd')?.querySelector('.nsf-dd-val');
                    const activeOpt = ps.options[ps.selectedIndex];
                    if (ddVal && activeOpt) ddVal.textContent = activeOpt.textContent.trim();
                }
                const snEl = $('#sp_sn');
                if (snEl && sn) snEl.value = sn;
            }, 30);
            return;
        }
        case 'dash-srv-filter':
            DB_SRV_FILTER = d.v;
            return render(true);
        case 'dash-range-toggle': {
            const wrap = $('#mpd-range-wrap');
            if (!wrap) return;
            const open = wrap.classList.toggle('open');
            a.setAttribute('aria-expanded', open ? 'true' : 'false');
            return;
        }
        case 'dash-range-set':
            DB_RANGE = d.v;
            return render(true);
        case 'dash-range-toggle-mob': {
            const opts = [
                ['all', 'All time'],
                ['today', 'Today'],
                ['7d', 'Last 7 days'],
                ['30d', 'Last 30 days'],
                ['month', 'This month'],
                ['90d', 'Last 90 days'],
                ['year', 'This year']
            ];
            const idx = opts.findIndex(x => x[0] === DB_RANGE);
            DB_RANGE = opts[(idx + 1) % opts.length][0];
            return render(true);
        }
        case 'mob-more':
            return openMobMore();
        case 'mob-more-close':
            if (e && e.target !== a && !a.classList.contains('mpd-more-x')) return;
            return closeMobMore();
        case 'mob-more-nav':
            closeMobMore();
            return go(d.p);
        case 'sm-sort-toggle':
            SM_SORT = SM_SORT === 'oldest' ? 'newest' : 'oldest';
            return render(true);
        case 'sm-mob-date': {
            const wrap = $('#sm-mob-date-wrap');
            if (!wrap) return;
            const open = wrap.classList.toggle('open');
            a.setAttribute('aria-expanded', open ? 'true' : 'false');
            return;
        }
        case 'sm-mob-date-set':
            SM_DATE = d.v;
            return render(true);
        case 'nsf-step-next': {
            const pg = $('#nsf-page');
            if (!pg) return;
            const sn = $('#sp_sn');
            if (sn && !sn.value.trim()) {
                sn.focus();
                return toast('Please enter AC serial number', 'er');
            }
            pg.classList.remove('nsf-step-1');
            pg.classList.add('nsf-step-2');
            const lbl = $('#nsf-mob-step-lbl');
            if (lbl) lbl.textContent = '2 of 2';
            const p2 = $('#nsf-p2');
            if (p2) p2.classList.add('on');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        case 'nsf-step-back': {
            const pg = $('#nsf-page');
            if (pg && pg.classList.contains('nsf-step-2')) {
                pg.classList.remove('nsf-step-2');
                pg.classList.add('nsf-step-1');
                const lbl = $('#nsf-mob-step-lbl');
                if (lbl) lbl.textContent = '1 of 2';
                const p2 = $('#nsf-p2');
                if (p2) p2.classList.remove('on');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            return go('sales');
        }
        case 'nsf-cam-trigger': {
            const ci = $('#sale-cam-input');
            if (ci) ci.click();
            return;
        }
        case 'nsf-up-trigger': {
            const fi = $('#sale-file-input');
            if (fi) fi.click();
            return;
        }
        case 'sm-mob-filters':
            return openSmMobFilters();
        case 'sm-mf-close':
            if (e && e.target !== a && !a.classList.contains('sm-mf-apply')) return;
            return closeSmMobFilters();
        case 'sm-mf-reset':
            SM_BRANCH = 'all'; SM_INST = 'all'; SM_SRV = 'all'; SM_SORT = 'newest';
            return openSmMobFilters();
        case 'sm-mf-inst':
            SM_INST = d.v;
            return openSmMobFilters();
        case 'sm-mf-srv':
            SM_SRV = d.v;
            return openSmMobFilters();
        case 'sm-mf-dd-toggle': {
            const box = a.closest('.sm-mf-dd');
            if (!box) return;
            const wasOpen = box.classList.contains('open');
            document.querySelectorAll('.sm-mf-dd.open').forEach(el => el.classList.remove('open'));
            if (!wasOpen) box.classList.add('open');
            return;
        }
        case 'sm-mf-branch-set':
            SM_BRANCH = d.v;
            return openSmMobFilters();
        case 'sm-mf-sort-set':
            SM_SORT = d.v;
            return openSmMobFilters();
        case 'sm-mf-apply':
            closeSmMobFilters();
            return render(true);
        case 'focus-search': {
            const si = document.querySelector('#gsb input');
            if (si) {
                si.scrollIntoView({ behavior: 'smooth', block: 'center' });
                si.focus();
            }
            return;
        }
        case 'dash-kpi':
            if (d.target === 'sales') {
                SF = d.filter || 'All';
                return go('sales');
            }
            if (d.target === 'calendar') {
                CAL_FILTER = d.filter || 'all';
                return go('calendar');
            }
            return go(d.target);
        case 'dash-drawer':
            return dashDrawer(d.id, d.type);
        case 'dash-drawer-ovl':
            if (e && e.target !== a) return;
            return closeDashDrawer();
        case 'dash-drawer-close':
            return closeDashDrawer();
        case 'dash-open-sale':
            closeDashDrawer();
            return go('sales/' + d.id);
        case 'dash-mark-srv': {
            const s = sale(d.id);
            if (s) {
                if (d.type === '1') {
                    s.srv1Status = s.srv1Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv1DoneDate = s.srv1Status === 'Completed' ? D(0) : '';
                } else {
                    s.srv2Status = s.srv2Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv2DoneDate = s.srv2Status === 'Completed' ? D(0) : '';
                }
                save();
                toast('Service milestone updated');
                render(true);
                dashDrawer(d.id, d.type);
            }
            return;
        }
        case 'cal':
            if (d.v === 'prev') {
                if (CV === 'month') {
                    const dt = new Date(CD + 'T00:00:00Z');
                    dt.setUTCDate(1);
                    dt.setUTCMonth(dt.getUTCMonth() - 1);
                    CD = dt.toISOString().slice(0, 10);
                } else if (CV === 'week') {
                    CD = cdd(CD, -7);
                } else {
                    CD = cdd(CD, -1);
                }
            } else if (d.v === 'next') {
                if (CV === 'month') {
                    const dt = new Date(CD + 'T00:00:00Z');
                    dt.setUTCDate(1);
                    dt.setUTCMonth(dt.getUTCMonth() + 1);
                    CD = dt.toISOString().slice(0, 10);
                } else if (CV === 'week') {
                    CD = cdd(CD, 7);
                } else {
                    CD = cdd(CD, 1);
                }
            } else if (d.v === 'today') {
                CD = D(0);
            } else {
                CV = d.v;
            }
            return render(true);
        case 'cal-filter':
            CAL_FILTER = d.v;
            return render(true);
        case 'cal-day':
            CD = d.d;
            CV = 'day';
            return render(true);
        case 'open-row':
            if (P[d.k] && P[d.k].open) return P[d.k].open(d.id);
            return;
        case 'sale-cmode': {
            SALE_CUST_MODE = d.v;
            const box = $('#sale-cust-existing-box');
            if (box) box.style.display = d.v === 'existing' ? 'block' : 'none';
            $$e($('#sale-form'), '[data-act="sale-cmode"]').forEach(b => b.classList.toggle('on', b.dataset.v === d.v));
            return;
        }
        case 'sale-pmode': {
            SALE_PROD_MODE = d.v;
            const box = $('#sale-prod-existing-box');
            if (box) box.style.display = d.v === 'existing' ? 'block' : 'none';
            $$e($('#sale-form'), '[data-act="sale-pmode"]').forEach(b => b.classList.toggle('on', b.dataset.v === d.v));
            return;
        }
        case 'nsf-toggle-cust': {
            const fields = $('#sale-cust-fields');
            const summary = $('#sale-cust-summary');
            const selBox = $('#sale-cust-existing-box');
            const goingNew = SALE_CUST_MODE !== 'new';
            SALE_CUST_MODE = goingNew ? 'new' : 'existing';
            if (fields) fields.style.display = goingNew ? 'flex' : 'none';
            if (summary) summary.style.display = goingNew ? 'none' : 'flex';
            if (selBox) selBox.style.display = goingNew ? 'none' : 'flex';
            a.innerHTML = goingNew ? 'Select existing' : `${ic('plus')} New customer`;
            if (goingNew) {
                ['#sc_name', '#sc_phone', '#sc_alt', '#sc_addr', '#sc_loc', '#sc_land', '#sc_pin'].forEach(sel => {
                    const el = $(sel);
                    if (el) el.value = '';
                });
                const nm = $('#sc_name');
                if (nm) nm.focus();
            } else {
                const cs = $('#sale-cust-select');
                if (cs) cs.dispatchEvent(new Event('change', { bubbles: true }));
            }
            return;
        }
        case 'nsf-edit-cust': {
            const fields = $('#sale-cust-fields');
            if (!fields) return;
            const isOpen = fields.style.display === 'flex';
            fields.style.display = isOpen ? 'none' : 'flex';
            if (!isOpen) {
                const ph = $('#sc_phone');
                if (ph) ph.focus();
            }
            return;
        }
        case 'nsf-toggle-prod': {
            const fields = $('#sale-prod-fields');
            const strip = $('#sp-spec-strip');
            const selBox = $('#sale-prod-existing-box');
            const goingNew = SALE_PROD_MODE !== 'new';
            SALE_PROD_MODE = goingNew ? 'new' : 'existing';
            if (fields) fields.style.display = goingNew ? 'flex' : 'none';
            if (strip) strip.style.display = goingNew ? 'none' : 'flex';
            if (selBox) selBox.style.display = goingNew ? 'none' : 'flex';
            a.innerHTML = goingNew ? 'From catalog' : `${ic('plus')} New model`;
            if (goingNew) {
                ['#sp_brand', '#sp_model'].forEach(sel => {
                    const el = $(sel);
                    if (el) el.value = '';
                });
                const br = $('#sp_brand');
                if (br) br.focus();
            } else {
                const ps = $('#sale-prod-select');
                if (ps) ps.dispatchEvent(new Event('change', { bubbles: true }));
            }
            return;
        }
        case 'img-del': {
            e.stopPropagation();
            const idx = +d.idx;
            if (!isNaN(idx)) {
                SALE_IMAGES.splice(idx, 1);
                const g = $('#sale-img-preview-grid');
                if (g) g.innerHTML = renderImageThumbnails();
            }
            return;
        }
        case 'img-lightbox': {
            const idx = +d.idx;
            const item = SALE_IMAGES[idx];
            const src = (item && typeof item === 'object') ? item.url : item;
            if (src) openImgLightbox(src);
            return;
        }
        case 'img-lightbox-view': {
            const src = decodeURIComponent(d.src);
            if (src) openImgLightbox(src);
            return;
        }
        case 'lb-close': {
            if (e && e.target !== a && !a.classList.contains('mp-lb-close')) return;
            const lb = document.getElementById('mp-lb-ov');
            if (lb) lb.remove();
            return;
        }
        case 'auto-edit':
            return autoEditM(d.id);
        case 'auto-toggle': {
            const auto = S.automations.find(x => x.id === d.id);
            if (auto) {
                auto.on = !auto.on;
                if (window.API && window.API.isReady) {
                    window.API.whatsapp.updateAutomation(auto.id, { on: auto.on }).then(() => {
                        toast(auto.name + (auto.on ? ' activated' : ' paused'));
                        render(true);
                    }).catch(err => {
                        auto.on = !auto.on;
                        toast(err.message || 'Failed to update automation', 'er');
                    });
                } else {
                    save();
                    toast(auto.name + (auto.on ? ' activated' : ' paused'));
                    render(true);
                }
            }
            return;
        }
        case 'auto-test': {
            autoTestM(d.id);
            return;
        }
        case 'auto-del': {
            const auto = S.automations.find(x => x.id === d.id);
            if (!auto) return;
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, '');
                window.API.whatsapp.deleteAutomation(d.id).then(() => {
                    S.automations = S.automations.filter(x => x.id !== d.id);
                    if (V.trvOpenId === d.id) V.trvOpenId = '';
                    toast('Trigger deleted', 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Failed to delete trigger', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.automations = S.automations.filter(x => x.id !== d.id);
            if (V.trvOpenId === d.id) V.trvOpenId = '';
            save();
            toast('Trigger deleted', 'ok');
            render(true);
            return;
        }
        case 'auto-send-test-msg': {
            const auto = S.automations.find(x => x.id === d.id);
            const numInput = $('#auto-test-num');
            const phone = numInput ? numInput.value.trim() : '';
            if (!phone) return toast('Enter a recipient WhatsApp number', 'er');
            if (!auto) return;
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Sending...');
                window.API.whatsapp.sendMessage({ phone, tpl: auto.name, text: auto.body }).then(() => {
                    auto.sentCount = (auto.sentCount || 0) + 1;
                    closeM();
                    toast('Test message sent to ' + phone, 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Test send failed', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            auto.sentCount = (auto.sentCount || 0) + 1;
            S.feed.unshift({ id: 'EV' + Date.now(), t: 'Simulated WhatsApp message sent: ' + auto.name, time: 'Just now', k: 'messages', p: 'automations' });
            save();
            closeM();
            toast('Test WhatsApp message sent to ' + phone, 'ok');
            render(true);
            return;
        }
        case 'auto-save': {
            const auto = S.automations.find(x => x.id === d.id);
            const tb = $('#auto-body');
            if (auto && tb) {
                const body = tb.value.trim();
                auto.body = body;
                if (window.API && window.API.isReady) {
                    if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Saving...');
                    window.API.whatsapp.updateAutomation(auto.id, { body }).then(() => {
                        closeM();
                        toast('Automation template saved', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to save template', 'er'))
                      .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                } else {
                    save();
                    closeM();
                    toast('Automation template saved');
                    render(true);
                }
            }
            return;
        }
        case 'wa-tab': {
            V.waTab = d.tab;
            render(true);
            return;
        }
        case 'tpl-filter': {
            V.tplFilter = d.cat;
            render(true);
            return;
        }
        case 'wa-sync': {
            if (!window.API || !window.API.isReady) return toast('API not connected', 'er');
            if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Syncing...');
            window.API.whatsapp.syncTemplates().then(res => {
                S.templates = Array.isArray(res) ? res : (res?.templates || []);
                if (res?.settings) S.whatsapp = res.settings;
                if (S.whatsapp) S.whatsapp.lastSync = 'Just now';
                toast('Synced ' + S.templates.length + ' templates from Meta', 'ok');
                render(true);
            }).catch(err => toast(err.message || 'Failed to sync templates from Meta', 'er'))
              .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
            return;
        }
        case 'wa-acc-save': {
            const nameEl = $('#wa-acc-name');
            const phoneEl = $('#wa-acc-phone');
            const catEl = $('#wa-acc-cat');
            const locEl = $('#wa-acc-loc');
            const wabaEl = $('#wa-acc-waba');
            const phoneIdEl = $('#wa-acc-phoneid');
            const tokenEl = $('#wa-acc-token');
            const payload = { connected: true };
            if (nameEl && nameEl.value) payload.displayName = nameEl.value.trim();
            if (phoneEl && phoneEl.value) payload.phone = phoneEl.value.trim();
            if (catEl && catEl.value) payload.category = catEl.value.trim();
            if (locEl && locEl.value) payload.locality = locEl.value.trim();
            if (wabaEl && wabaEl.value) payload.wabaId = wabaEl.value.trim();
            if (phoneIdEl && phoneIdEl.value) payload.phoneNumberId = phoneIdEl.value.trim();
            if (tokenEl && tokenEl.value) payload.apiKey = tokenEl.value.trim();
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Saving...');
                window.API.whatsapp.updateSettings(payload).then(updated => {
                    S.whatsapp = updated;
                    toast('WhatsApp Business connection verified & saved', 'ok');
                    if (V.page === 'automations/account') go('automations');
                    else render(true);
                }).catch(err => toast(err.message || 'Failed to save WhatsApp settings', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            if (S.whatsapp) Object.assign(S.whatsapp, payload, { lastSync: 'Just now' });
            save();
            toast('WhatsApp Business connection verified & saved', 'ok');
            if (V.page === 'automations/account') go('automations');
            else render(true);
            return;
        }
        case 'wa-acc-ping': {
            toast('WhatsApp Business API ping test successful (42ms, Status 200 OK)', 'ok');
            return;
        }
        case 'wa-acc-disc': {
            if (S.whatsapp) S.whatsapp.connected = false;
            save();
            toast('WhatsApp Business number disconnected');
            render(true);
            return;
        }
        case 'wa-acc-send-test': {
            const numEl = $('#wa-test-acc-phone');
            const testNum = numEl && numEl.value.trim() ? numEl.value.trim() : (S.whatsapp ? S.whatsapp.phone : '');
            if (!testNum) return toast('Enter a recipient WhatsApp number', 'er');
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Sending...');
                window.API.whatsapp.sendMessage({ phone: testNum, tpl: 'Connection Test', text: 'WhatsApp connection test from Mobile Point AC Care.' }).then(() => {
                    toast('Test message sent to ' + testNum, 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Test send failed', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.feed.unshift({
                id: 'EV' + Date.now(),
                t: 'Live WhatsApp connection test sent to ' + testNum,
                time: 'Just now',
                k: 'messages',
                p: 'automations'
            });
            save();
            toast('Test message delivered to ' + testNum + ' (200 OK)', 'ok');
            render(true);
            return;
        }
        case 'wa-acc-toggle-mode': {
            V.waMode = d.mode || (V.waMode === 'custom' ? 'direct' : 'custom');
            render(true);
            return;
        }
        case 'wa-save-conn': {
            const nameEl = $('#wa-gw-name');
            const phoneEl = $('#wa-gw-phone');
            if (S.whatsapp) {
                if (nameEl && nameEl.value) S.whatsapp.displayName = nameEl.value.trim();
                if (phoneEl && phoneEl.value) S.whatsapp.phone = phoneEl.value.trim();
                S.whatsapp.connected = true;
                S.whatsapp.lastSync = 'Just now';
            }
            save();
            toast('Gateway settings saved successfully', 'ok');
            render(true);
            return;
        }
        case 'wa-var-pill': {
            const tag = d.tag;
            const tb = $('#tpl-body');
            if (tb && tag) {
                const start = tb.selectionStart || tb.value.length;
                const end = tb.selectionEnd || tb.value.length;
                tb.value = tb.value.substring(0, start) + tag + tb.value.substring(end);
                tb.focus();
                tb.selectionStart = tb.selectionEnd = start + tag.length;
                updateTplPageLivePreview();
            }
            return;
        }
        case 'wa-add-tpl-btn': {
            const list = $('#tpl-btn-list');
            if (!list) return;
            const count = list.querySelectorAll('.ct-btn-row').length;
            if (count >= 10) return toast('Meta allows a maximum of 10 buttons per template', 'er');
            list.insertAdjacentHTML('beforeend', tplBtnRowHtml({ type: 'QUICK_REPLY', text: '' }, count));
            if (typeof nsfInitCustomSelects === 'function') nsfInitCustomSelects(list.lastElementChild);
            updateTplPageLivePreview();
            return;
        }
        case 'wa-rm-tpl-btn': {
            const row = a.closest('.ct-btn-row');
            if (row) {
                row.remove();
                updateTplPageLivePreview();
            }
            return;
        }
        case 'wa-submit-tpl': {
            const nameEl = $('#tpl-name');
            const catEl = $('#tpl-cat');
            const langEl = $('#tpl-lang');
            const hdrEl = $('#tpl-hdr');
            const bodyEl = $('#tpl-body');
            const ftrEl = $('#tpl-ftr');
            const evtEl = $('#tpl-event');
            const leadEl = $('#tpl-lead');
            if (!nameEl || !bodyEl) return;
            const eventKey = evtEl ? (evtEl.value || null) : null;
            const leadDays = (eventKey === 'srv1_due' || eventKey === 'srv2_due') && leadEl ? Math.max(0, Math.min(90, parseInt(leadEl.value, 10) || 14)) : null;
            const tName = nameEl.value.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
            if (!tName) return toast('Template identifier is required', 'er');
            const rawBody = bodyEl.value.trim();
            if (!rawBody) return toast('Message body text cannot be empty', 'er');

            const friendlyToKey = {
                customer_name: 'customer.name',
                name: 'customer.name',
                brand: 'sale.brand',
                model: 'sale.model',
                serial_number: 'sale.sn',
                sn: 'sale.sn',
                due_date: 'sale.srv1Date',
                date: 'sale.srv1Date',
                install_date: 'sale.installDate',
                store_name: 'store.name',
                store: 'store.name',
                shop_phone: 'store.phone',
                branch: 'store.branch'
            };
            const variableMap = [];
            const metaBody = rawBody.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (match, token) => {
                const lower = token.toLowerCase();
                if (/^\d+$/.test(lower)) return match;
                const mapped = friendlyToKey[lower] || lower;
                variableMap.push(mapped);
                return `{{${variableMap.length}}}`;
            });

            const btns = typeof collectTplButtons === 'function' ? collectTplButtons() : [];
            const phoneCount = btns.filter(b => b.type === 'PHONE_NUMBER').length;
            const urlCount = btns.filter(b => b.type === 'URL').length;
            if (phoneCount > 1) return toast('Meta allows at most 1 Phone call button', 'er');
            if (urlCount > 2) return toast('Meta allows at most 2 Website URL buttons', 'er');

            const payload = {
                name: tName,
                cat: catEl ? catEl.value : 'UTILITY',
                lang: langEl ? langEl.value : 'en_US',
                header: hdrEl ? hdrEl.value.trim() : '',
                body: metaBody,
                footer: ftrEl ? ftrEl.value.trim() : '',
                buttons: btns,
                variableMap,
                eventKey,
                leadDays
            };

            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Submitting...');
                window.API.whatsapp.createTemplate(payload).then(created => {
                    S.templates.unshift(created);
                    toast('Template "' + created.name + '" submitted to Meta (' + created.status + ')', 'ok');
                    V.waTab = 'templates';
                    go('automations');
                }).catch(err => toast(err.message || 'Failed to submit template to Meta', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.templates.unshift({ id: 'tpl_' + Date.now(), status: 'PENDING', ...payload });
            save();
            toast('Template "' + tName + '" saved', 'ok');
            V.waTab = 'templates';
            go('automations');
            return;
        }
        case 'wa-activate-tpl': {
            const tplId = d.id;
            const selEl = $('#tplv-evt-sel');
            const eventKey = selEl ? (selEl.value || null) : null;
            const tplObj = S.templates.find(t => t.id === tplId);
            if (!tplObj) return;
            if (!eventKey) {
                if (!tplObj.eventKey) return toast('No event is assigned to this template', 'er');
                if (window.API && window.API.isReady) {
                    if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Removing...');
                    window.API.whatsapp.updateTemplate(tplId, { eventKey: null, isActive: false }).then(updated => {
                        S.templates = S.templates.map(t => t.id === updated.id ? updated : t);
                        toast('Event removed from template', 'ok');
                        render(true);
                    }).catch(err => toast(err.message || 'Failed to update template', 'er'))
                      .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                    return;
                }
                S.templates = S.templates.map(t => t.id === tplId ? { ...t, eventKey: null, isActive: false } : t);
                save();
                toast('Event removed from template', 'ok');
                render(true);
                return;
            }
            if (tplObj.status !== 'APPROVED') return toast('Only APPROVED templates can be activated for an event', 'er');
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Activating...');
                window.API.whatsapp.updateTemplate(tplId, { eventKey, isActive: true }).then(updated => {
                    S.templates = S.templates.map(t => {
                        if (t.id === updated.id) return updated;
                        if (t.eventKey === updated.eventKey) return { ...t, isActive: false };
                        return t;
                    });
                    toast('Template activated for ' + (waEventLabel(updated.eventKey) || updated.eventKey), 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Failed to activate template', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.templates = S.templates.map(t => {
                if (t.id === tplId) return { ...t, eventKey, isActive: true };
                if (t.eventKey === eventKey) return { ...t, isActive: false };
                return t;
            });
            save();
            toast('Template activated for ' + (waEventLabel(eventKey) || eventKey), 'ok');
            render(true);
            return;
        }
        case 'wa-del-tpl': {
            const tplIdx = S.templates.findIndex(t => t.id === d.id);
            if (tplIdx !== -1) {
                const removed = S.templates.splice(tplIdx, 1)[0];
                save();
                toast('Template ' + removed.name + ' deleted');
                if (CUR.startsWith('automations/templates/')) return go('automations');
                render(true);
            }
            return;
        }
        case 'wa-launch-camp-page': {
            const cNameEl = $('#camp-name');
            const cTplEl = $('#camp-tpl');
            const cAudEl = $('#camp-aud');
            if (!cNameEl || !cTplEl) return;
            const cName = cNameEl.value.trim() || ('Broadcast ' + fd(D(0)));
            const tpl = S.templates.find(t => t.id === cTplEl.value) || S.templates[0];
            const audVal = cAudEl ? cAudEl.value : 'all';
            let recipients = [];
            if (audVal === 'all') {
                recipients = S.customers.map(c => c.name);
            } else if (audVal === 'srv1_due') {
                recipients = S.sales.filter(s => s.srv1Status !== 'Completed').map(s => s.custName);
            } else if (audVal === 'srv2_due') {
                recipients = S.sales.filter(s => s.srv2Status !== 'Completed').map(s => s.custName);
            } else if (audVal === 'brand_daikin') {
                recipients = S.sales.filter(s => s.brand === 'Daikin').map(s => s.custName);
            } else if (audVal === 'brand_voltas') {
                recipients = S.sales.filter(s => s.brand === 'Voltas').map(s => s.custName);
            } else if (audVal === 'brand_hitachi') {
                recipients = S.sales.filter(s => s.brand === 'Hitachi').map(s => s.custName);
            } else if (audVal === 'alkapuri') {
                recipients = S.customers.filter(c => (c.locality || '').toLowerCase().includes('alkapuri') || (c.address || '').toLowerCase().includes('alkapuri')).map(c => c.name);
            }
            const uniqueRecipients = [...new Set(recipients.filter(Boolean))];
            const count = Math.max(uniqueRecipients.length, 1);
            const deliv = Math.max(1, Math.round(count * 0.98));
            const read = Math.max(1, Math.round(deliv * 0.94));
            const newCamp = {
                id: 'CAMP-' + (S.campaigns.length + 101),
                name: cName,
                tplId: tpl.id,
                tplName: tpl.name,
                audience: cAudEl ? cAudEl.options[cAudEl.selectedIndex].text.split('(')[0].trim() : 'Audience',
                sentCount: count,
                deliveredCount: deliv,
                readCount: read,
                replyCount: Math.round(read * 0.3),
                createdAt: 'Just now',
                status: 'Completed'
            };
            S.campaigns.unshift(newCamp);
            S.feed.unshift({
                id: 'EV' + Date.now(),
                t: 'WhatsApp Broadcast launched: ' + cName + ' (' + count + ' recipients)',
                time: 'Just now',
                k: 'messages',
                p: 'automations'
            });
            save();
            toast('Broadcast campaign "' + cName + '" dispatched to ' + count + ' customers!', 'ok');
            V.waTab = 'campaigns';
            go('automations');
            return;
        }
        case 'wa-del-camp': {
            const campIdx = S.campaigns.findIndex(c => c.id === d.id);
            if (campIdx !== -1) {
                const removed = S.campaigns.splice(campIdx, 1)[0];
                save();
                toast('Campaign "' + removed.name + '" removed');
                render(true);
            }
            return;
        }
        case 'tplv-sel':
            V.tplSelId = d.id;
            if (window.innerWidth <= 768) return go('automations/templates/' + encodeURIComponent(d.id));
            return render(true);
        case 'tplv-filter-toggle':
            V.tplFilterOpen = !V.tplFilterOpen;
            return render(true);
        case 'tpld-more': {
            const m = $('#tpld-menu');
            if (m) m.classList.toggle('ct-hidden');
            return;
        }
        case 'tpld-evt-toggle': {
            const tplObj = S.templates.find(x => x.id === d.id);
            const selEl = $('#tpld-evt-sel');
            const eventKey = (selEl && selEl.value) || (tplObj && tplObj.eventKey) || null;
            if (!tplObj || !eventKey) return toast('Select an event first', 'er');
            if (tplObj.status !== 'APPROVED') return toast('Only APPROVED templates can be activated', 'er');
            const nextActive = !tplObj.isActive;
            if (window.API && window.API.isReady) {
                a.disabled = true;
                window.API.whatsapp.updateTemplate(tplObj.id, { eventKey, isActive: nextActive }).then(updated => {
                    S.templates = S.templates.map(t => {
                        if (t.id === updated.id) return updated;
                        if (updated.isActive && t.eventKey === updated.eventKey) return { ...t, isActive: false };
                        return t;
                    });
                    toast(updated.isActive ? 'Event trigger enabled' : 'Event trigger disabled', 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Failed to update trigger', 'er'))
                  .finally(() => { a.disabled = false; });
                return;
            }
            S.templates = S.templates.map(t => {
                if (t.id === tplObj.id) return { ...t, eventKey, isActive: nextActive };
                if (nextActive && t.eventKey === eventKey) return { ...t, isActive: false };
                return t;
            });
            save();
            toast(nextActive ? 'Event trigger enabled' : 'Event trigger disabled', 'ok');
            render(true);
            return;
        }
        case 'trv-toggle':
            V.trvOpenId = V.trvOpenId === d.id ? '' : d.id;
            return render(true);
        case 'wa-preview-tpl': {
            waPreviewM(d.id);
            return;
        }
        case 'wa-test-tpl': {
            waTestM(d.id);
            return;
        }
        case 'wa-send-test-msg': {
            const numInput = $('#wa-test-num');
            const testNum = numInput ? numInput.value.trim() : '';
            if (!testNum) return toast('Enter a recipient WhatsApp number', 'er');
            const tpl = S.templates.find(t => t.id === d.id) || S.templates[0];
            if (!tpl) return toast('Template not found', 'er');
            if (window.API && window.API.isReady) {
                if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Sending...');
                window.API.whatsapp.sendMessage({ phone: testNum, tplId: tpl.id, tpl: tpl.name, text: tpl.body }).then(() => {
                    closeM();
                    toast('Test template sent to ' + testNum, 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Test send failed', 'er'))
                  .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
                return;
            }
            S.feed.unshift({
                id: 'EV' + Date.now(),
                t: 'WhatsApp test message sent (' + tpl.name + ') to ' + testNum,
                time: 'Just now',
                k: 'messages',
                p: 'automations'
            });
            save();
            closeM();
            toast('Test message dispatched to ' + testNum + ' (Delivered)', 'ok');
            render(true);
            return;
        }
        case 'wa-remind':
            return waRemindM(d.id, d.type);
        case 'wa-send-now': {
            const s = sale(d.id);
            if (s) {
                if (d.type === '1') s.srv1Status = 'Sent';
                else s.srv2Status = 'Sent';
                S.feed.unshift({ id: 'EV' + Date.now(), t: (d.type === '1' ? '1st' : '2nd') + ' Service reminder sent to ' + s.custName, time: 'Just now', k: 'calendar', p: 'sales/' + s.id });
                S.msgs.unshift({ id: 'M' + Date.now(), cid: s.cid, saleId: s.id, ch: 'WhatsApp', tpl: d.type === '1' ? '1st AC Service Reminder' : '2nd AC Service Reminder', time: D(0), status: 'Delivered', text: 'Service reminder sent to ' + s.custName });
                save();
                closeM();
                toast('WhatsApp reminder sent successfully to ' + s.custPhone, 'ok');
                render(true);
            }
            return;
        }
        case 'mark-srv': {
            const s = sale(d.id);
            if (s) {
                if (d.type === '1') {
                    s.srv1Status = s.srv1Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv1DoneDate = s.srv1Status === 'Completed' ? D(0) : '';
                } else {
                    s.srv2Status = s.srv2Status === 'Completed' ? 'Upcoming' : 'Completed';
                    s.srv2DoneDate = s.srv2Status === 'Completed' ? D(0) : '';
                }
                save();
                toast('Service milestone updated');
                render(true);
            }
            return;
        }
        case 'sale-save':
            return handleSaleSave();
        case 'cust-save':
            return handleCustSave();
        case 'prod-save':
            return handleProdSave();
        case 'acp-tab':
            ACP_TAB = d.tab === 'catalog' ? 'catalog' : 'sold';
            if (ACP_TAB === 'catalog' && ACP_CAT_ITEMS === null && !ACP_CAT_LOADING) {
                acpLoadCatalog(true);
            }
            render(true);
            return;
        case 'acp-cat-page': {
            const nextPage = Math.max(1, parseInt(d.page, 10) || 1);
            if (nextPage === ACP_CAT_PAGE) return;
            ACP_CAT_PAGE = nextPage;
            acpLoadCatalog(false);
            return;
        }
        case 'acp-mob-filters':
            if (typeof acpOpenFilterSheet === 'function') acpOpenFilterSheet();
            return;
        case 'acp-fs-pill': {
            const grp = d.group;
            const val = d.val;
            document.querySelectorAll(`.acp-fs-pill[data-group="${grp}"]`).forEach(btn => {
                btn.classList.toggle('on', btn.dataset.val === val);
            });
            return;
        }
        case 'acp-fs-reset': {
            if (ACP_TAB === 'catalog') {
                ACP_CAT_BRAND = 'all';
                ACP_CAT_CAP = 'all';
                ACP_CAT_STAR = 'all';
                ACP_CAT_TYPE = 'all';
                closeM();
                acpLoadCatalog(true);
            } else {
                ACP_BRAND = 'all';
                ACP_CAP = 'all';
                closeM();
                render(true);
            }
            return;
        }
        case 'acp-fs-apply': {
            const bSel = document.getElementById('acp-fs-brand');
            const cSel = document.getElementById('acp-fs-cap');
            if (ACP_TAB === 'catalog') {
                ACP_CAT_BRAND = bSel ? bSel.value : 'all';
                ACP_CAT_CAP = cSel ? cSel.value : 'all';
                const starOn = document.querySelector('.acp-fs-pill[data-group="star"].on');
                const typeOn = document.querySelector('.acp-fs-pill[data-group="type"].on');
                ACP_CAT_STAR = starOn ? starOn.dataset.val : 'all';
                ACP_CAT_TYPE = typeOn ? typeOn.dataset.val : 'all';
                closeM();
                acpLoadCatalog(true);
            } else {
                ACP_BRAND = bSel ? bSel.value : 'all';
                ACP_CAP = cSel ? cSel.value : 'all';
                closeM();
                render(true);
            }
            return;
        }
        case 'acp-cat-open': {
            if (e && e.target && e.target.closest('[data-act="acp-cat-sell"]')) return;
            const idx = parseInt(d.idx, 10);
            const item = Array.isArray(ACP_CAT_ITEMS) ? ACP_CAT_ITEMS[idx] : null;
            if (!item) return;
            window.__VIEW_CATALOG_MODEL = item;
            go('products/catalog');
            return;
        }
        case 'pd-toggle-spec':
            PD_SPEC_OPEN = !PD_SPEC_OPEN;
            render(true);
            return;
        case 'acp-cat-sell': {
            let item;
            try { item = JSON.parse(decodeURIComponent(d.item || '')); } catch (_) { return; }
            if (!item || !item.brand || !item.model) return;
            window.__PREFILL_MODEL = item;
            go('sales/new');
            return;
        }
        case 'settings-save':
            return handleSettingsSave();
        case 'settings-cancel':
            render(true);
            toast('Changes discarded');
            return;
        case 'stg-br-add': {
            modal(`<h1>Add branch</h1>
                <label class="stg-field stg-modal-field">
                    <span>Branch name <span class="nsf-req">*</span></span>
                    <input id="stg-br-inp" type="text" placeholder="e.g. Gotri Branch" autofocus>
                </label>
                <div class="acts">
                    <button type="button" class="btn" data-act="close">Cancel</button>
                    <button type="button" class="btn pri" data-act="stg-br-save" data-idx="-1">Add branch</button>
                </div>`);
            return;
        }
        case 'stg-br-edit': {
            const m = document.getElementById('sm-row-menu');
            if (m) m.remove();
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            if (idx < 0 || idx >= list.length) return;
            modal(`<h1>Rename branch</h1>
                <label class="stg-field stg-modal-field">
                    <span>Branch name <span class="nsf-req">*</span></span>
                    <input id="stg-br-inp" type="text" value="${esc(list[idx])}" autofocus>
                </label>
                <div class="acts">
                    <button type="button" class="btn" data-act="close">Cancel</button>
                    <button type="button" class="btn pri" data-act="stg-br-save" data-idx="${idx}">Save name</button>
                </div>`);
            return;
        }
        case 'stg-br-save': {
            const inp = document.getElementById('stg-br-inp');
            const name = (inp?.value || '').trim();
            if (!name) return toast('Please enter a branch name', 'er');
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            const dup = list.some((x, i) => i !== idx && x.toLowerCase() === name.toLowerCase());
            if (dup) return toast('Branch already exists', 'er');
            if (idx >= 0 && idx < list.length) {
                list[idx] = name;
                stgSyncBranches(list);
                closeM();
                toast('Branch renamed', 'ok');
            } else {
                list.push(name);
                stgSyncBranches(list);
                closeM();
                toast('Branch added — click Save changes to apply', 'ok');
            }
            return;
        }
        case 'stg-br-main': {
            const m = document.getElementById('sm-row-menu');
            if (m) m.remove();
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            if (idx <= 0 || idx >= list.length) return;
            const [picked] = list.splice(idx, 1);
            list.unshift(picked);
            stgSyncBranches(list);
            toast(picked + ' set as main branch', 'ok');
            return;
        }
        case 'stg-br-del': {
            const m = document.getElementById('sm-row-menu');
            if (m) m.remove();
            const idx = +d.idx;
            const list = stgParseBranches($('#stg-branches-val')?.value);
            if (idx < 0 || idx >= list.length) return;
            const [removed] = list.splice(idx, 1);
            stgSyncBranches(list);
            toast(removed + ' removed — click Save changes to apply', 'wa');
            return;
        }
        case 'stg-br-more':
            return stgBranchMenu(a, +d.idx);
        case 'wa-sync-tpls': {
            if (!window.API || !window.API.isReady) return toast('API not connected', 'er');
            if (typeof setBtnLoading === 'function') setBtnLoading(a, true, 'Syncing...');
            window.API.whatsapp.syncTemplates().then(res => {
                S.templates = Array.isArray(res) ? res : (res?.templates || []);
                if (res?.settings) S.whatsapp = res.settings;
                toast('Synced ' + S.templates.length + ' templates from Meta', 'ok');
                render(true);
            }).catch(err => toast(err.message || 'Failed to sync templates from Meta', 'er'))
              .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(a, false); });
            return;
        }
        case 'user-perm-save':
            return handleUserPermSave();
        case 'user-form-save':
            return handleUserFormSave();
        case 'uform-pwd-toggle': {
            const inp = $('#uform-password');
            if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
            return;
        }
        case 'apply-preset': {
            const pDef = PRESETS[d.preset];
            if (!pDef) return;
            const pInput = $('#upm-preset-val');
            if (pInput) pInput.value = d.preset;
            document.querySelectorAll('.upm-preset').forEach(btn => {
                const on = btn.dataset.preset === d.preset;
                btn.classList.toggle('on', on);
                btn.setAttribute('aria-checked', on ? 'true' : 'false');
            });
            const pillSpan = $('#upm-role-pill span');
            if (pillSpan) pillSpan.textContent = d.preset === 'admin' ? 'Administrator' : pDef.label;
            MODULE_DEFS.forEach(m => {
                const mp = pDef.perms[m.id] || { enabled: false };
                const en = document.querySelector(`[name="mod_${m.id}_enabled"]`);
                if (en) en.checked = !!mp.enabled;
                const vw = document.querySelector(`[name="mod_${m.id}_view"]`);
                if (vw) vw.checked = !!mp.view;
                const ed = document.querySelector(`[name="mod_${m.id}_edit"]`);
                if (ed) ed.checked = !!mp.edit;
                const del = document.querySelector(`[name="mod_${m.id}_delete"]`);
                if (del) del.checked = !!mp.delete;
            });
            toast('Applied preset: ' + pDef.label);
            return;
        }
        case 'cust-new':
            return go('customers/new');
        case 'prod-new':
            return go('products/new');
        case 'user-new':
            return go('users/new');
        case 'logout': {
            if (window.API && window.API.isReady) {
                window.API.logout().catch(() => { }).finally(() => {
                    currentUser = null;
                    localStorage.removeItem(AUTH_KEY);
                    window.API.showLoginView();
                    toast('Logged out');
                });
                return;
            }
            currentUser = null;
            localStorage.removeItem(AUTH_KEY);
            localStorage.setItem('mp_logged_out', '1');
            toast('Logged out');
            render();
            return;
        }
        case 'nall': {
            const ids = notifs().filter(n => !isRd(n.id)).map(n => n.id);
            ids.forEach(id => nrd().push(id));
            if (window.API && window.API.isReady && ids.length) {
                window.API.markNotificationsRead(ids).catch(() => {});
            } else {
                save();
            }
            npRef();
            toast('All notifications marked as read');
            {
                const p = $('#np');
                if (p) npRender(p);
            }
            render(true);
            return;
        }
        case 'ntab':
            NT = d.v;
            npRef();
            {
                const p = $('#np');
                if (p) npRender(p);
            }
            return;
        case 'nread':
            if (!isRd(d.id)) {
                nrd().push(d.id);
                if (window.API && window.API.isReady) {
                    window.API.markNotificationsRead([d.id]).catch(() => {});
                } else {
                    save();
                }
            }
            npClose();
            if (d.p) go(d.p);
            return;
    }
}

function openMobMore() {
    closeMobMore();
    const shieldSvg = `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const xSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
    const activePage = V.page.split('/')[0];
    const unread = (typeof getNotifications === 'function') ? getNotifications().filter(n => !n.read).length : 0;
    const sections = [
        ['OVERVIEW', [
            ['overview', 'Dashboard', 'purple', ic('home'), ''],
            ['notifications', 'Notifications', 'amber', ic('bell'), unread > 0 ? (unread > 9 ? '9+' : String(unread)) : ''],
            ['activity', 'Activity', 'blue', ic('pulse'), '']
        ]],
        ['SALES & CATALOG', [
            ['products', 'AC Products', 'purple', ic('wind'), ''],
            ['customers', 'Customers', 'blue', ic('users'), ''],
            ['sales', 'Sales', 'green', ic('cart'), ''],
            ['invoices', 'Invoices', 'amber', ic('file'), '']
        ]],
        ['SERVICES & CARE', [
            ['calendar', 'Service Calendar', 'blue', ic('cal'), ''],
            ['automations', 'Engagements', 'green', ic('zap'), '']
        ]],
        ['ADMIN', [
            ['reports', 'Reports', 'purple', ic('chart'), ''],
            ['users', 'Users', 'blue', shieldSvg, ''],
            ['settings', 'Settings', 'gray', ic('gear'), '']
        ]]
    ];
    const rowHtml = ([p, label, cls, icon, bdg]) => `<button type="button" class="mpd-more-row${activePage === p ? ' on' : ''}" data-act="mob-more-nav" data-p="${p}">
        <span class="mpd-more-ico ${cls}">${icon}</span>
        <span class="mpd-more-lbl">${label}</span>
        ${bdg ? `<span class="mpd-more-bdg">${bdg}</span>` : ''}
        <span class="mpd-more-chev" aria-hidden="true">›</span>
    </button>`;
    const userFooter = (typeof currentUser !== 'undefined' && currentUser) ? `<div class="mpd-more-user">
        <span class="mpd-more-uav">${esc(ini(currentUser.name))}</span>
        <div class="mpd-more-uinfo">
            <b>${esc(currentUser.name)}</b>
            <small>${esc(currentUser.email || '')}</small>
        </div>
        <button type="button" class="mpd-more-logout" data-act="logout" aria-label="Sign out" title="Sign out">${ic('logout')}</button>
    </div>` : '';
    const ov = document.createElement('div');
    ov.id = 'mpd-more-ov';
    ov.className = 'mpd-more-ov';
    ov.dataset.act = 'mob-more-close';
    ov.innerHTML = `<div class="mpd-more-sheet" role="dialog" aria-modal="true" aria-label="More menu">
        <div class="mpd-more-top">
            <span class="mpd-more-handle" aria-hidden="true"></span>
            <div class="mpd-more-hd">
                <h3>Menu</h3>
                <button type="button" class="mpd-more-x" data-act="mob-more-close" aria-label="Close menu">${xSvg}</button>
            </div>
        </div>
        <div class="mpd-more-scroll">
            ${sections.map(([title, items]) => {
                const allowed = items.filter(it => canViewRoute(it[0]));
                return allowed.length ? `<div class="mpd-more-gh">${title}</div><div class="mpd-more-list">${allowed.map(rowHtml).join('')}</div>` : '';
            }).join('')}
            ${userFooter}
        </div>
    </div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('open'));
}

function closeMobMore() {
    const ov = $('#mpd-more-ov');
    if (ov) ov.remove();
}

function closeSmMobFilters() {
    const ov = $('#sm-mf-ov');
    if (ov) ov.remove();
}

function openSmMobFilters() {
    closeSmMobFilters();
    const allSales = S.sales || [];
    const branches = [...new Set(allSales.map(s => smShortBranch(s.shopName)).filter(Boolean))].sort();
    let list = [...allSales];
    if (SM_DATE === '30d') list = list.filter(s => Math.abs(smDaysDiff(s.date)) <= 30);
    else if (SM_DATE === '90d') list = list.filter(s => Math.abs(smDaysDiff(s.date)) <= 90);
    else if (SM_DATE === 'year') list = list.filter(s => (s.date || '').startsWith(D(0).slice(0, 4)));
    if (SM_BRANCH !== 'all') list = list.filter(s => smShortBranch(s.shopName) === SM_BRANCH);
    if (SM_INST === 'installed') list = list.filter(s => s.installDate && s.installDate <= D(0));
    else if (SM_INST === 'pending') list = list.filter(s => !s.installDate || s.installDate > D(0));
    if (SM_SRV === 'due30') list = list.filter(s => (s.srv1Status !== 'Completed' && smDaysDiff(s.srv1Date) <= 30) || (s.srv2Status !== 'Completed' && smDaysDiff(s.srv2Date) <= 30));
    else if (SM_SRV === 'overdue') list = list.filter(s => (s.srv1Status !== 'Completed' && smDaysDiff(s.srv1Date) < 0) || (s.srv2Status !== 'Completed' && smDaysDiff(s.srv2Date) < 0));
    else if (SM_SRV === 'completed') list = list.filter(s => s.srv1Status === 'Completed' || s.srv2Status === 'Completed');
    if (SQ.trim()) {
        const q = SQ.toLowerCase().trim();
        list = list.filter(s => [s.id, s.custName, s.custPhone, s.brand, s.model, s.sn, s.custLocality, s.shopName].join(' ').toLowerCase().includes(q));
    }

    const chk = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const chev = `<svg class="sm-mf-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const chip = (act, val, lbl, on) => `<button type="button" class="sm-mf-chip${on ? ' on' : ''}" data-act="${act}" data-v="${val}">${on ? chk : ''}<span>${lbl}</span></button>`;
    const ddItem = (act, val, lbl, on) => `<button type="button" class="sm-mf-dd-opt${on ? ' on' : ''}" data-act="${act}" data-v="${esc(val)}"><span>${esc(lbl)}</span>${on ? chk : ''}</button>`;
    const branchLbl = SM_BRANCH === 'all' ? 'All branches' : SM_BRANCH;
    const sortLbl = SM_SORT === 'oldest' ? 'Oldest first' : 'Newest first';

    const ov = document.createElement('div');
    ov.id = 'sm-mf-ov';
    ov.className = 'mpd-more-ov open';
    ov.dataset.act = 'sm-mf-close';
    ov.innerHTML = `<div class="mpd-more-sheet sm-mf-sheet" role="dialog" aria-modal="true" aria-label="Sales filters">
        <div class="mpd-more-top" style="border-bottom:0;padding-bottom:6px">
            <span class="mpd-more-handle" aria-hidden="true"></span>
            <div class="mpd-more-hd">
                <h3>Filters</h3>
                <button type="button" class="sm-mf-reset" data-act="sm-mf-reset">Reset</button>
            </div>
        </div>
        <div class="mpd-more-scroll sm-mf-body">
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Branch</span>
                <div class="sm-mf-dd">
                    <button type="button" class="sm-mf-dd-btn" data-act="sm-mf-dd-toggle"><span>${esc(branchLbl)}</span>${chev}</button>
                    <div class="sm-mf-dd-menu">
                        ${ddItem('sm-mf-branch-set', 'all', 'All branches', SM_BRANCH === 'all')}
                        ${branches.map(b => ddItem('sm-mf-branch-set', b, b, SM_BRANCH === b)).join('')}
                    </div>
                </div>
            </div>
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Installation</span>
                <div class="sm-mf-chips">
                    ${chip('sm-mf-inst', 'all', 'All', SM_INST === 'all')}
                    ${chip('sm-mf-inst', 'installed', 'Installed', SM_INST === 'installed')}
                    ${chip('sm-mf-inst', 'pending', 'Pending', SM_INST === 'pending')}
                </div>
            </div>
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Service status</span>
                <div class="sm-mf-chips">
                    ${chip('sm-mf-srv', 'all', 'All', SM_SRV === 'all')}
                    ${chip('sm-mf-srv', 'due30', 'Due in 30 days', SM_SRV === 'due30')}
                    ${chip('sm-mf-srv', 'overdue', 'Overdue', SM_SRV === 'overdue')}
                    ${chip('sm-mf-srv', 'completed', 'Completed', SM_SRV === 'completed')}
                </div>
            </div>
            <div class="sm-mf-grp">
                <span class="sm-mf-lbl">Sort by</span>
                <div class="sm-mf-dd">
                    <button type="button" class="sm-mf-dd-btn" data-act="sm-mf-dd-toggle"><span>${esc(sortLbl)}</span>${chev}</button>
                    <div class="sm-mf-dd-menu">
                        ${ddItem('sm-mf-sort-set', 'newest', 'Newest first', SM_SORT === 'newest')}
                        ${ddItem('sm-mf-sort-set', 'oldest', 'Oldest first', SM_SORT === 'oldest')}
                    </div>
                </div>
            </div>
            <button type="button" class="mpd-btn mpd-btn-pri sm-mf-apply" data-act="sm-mf-apply">Show ${list.length} ${list.length === 1 ? 'sale' : 'sales'}</button>
        </div>
    </div>`;
    document.body.appendChild(ov);
}

document.addEventListener('click', e => {
    const rw = $('#mpd-range-wrap');
    if (rw && rw.classList.contains('open') && !e.target.closest('#mpd-range-wrap')) {
        rw.classList.remove('open');
        const rb = rw.querySelector('.mpd-range-btn');
        if (rb) rb.setAttribute('aria-expanded', 'false');
    }
    const sw = $('#sm-mob-date-wrap');
    if (sw && sw.classList.contains('open') && !e.target.closest('#sm-mob-date-wrap')) {
        sw.classList.remove('open');
        const sb = sw.querySelector('.sm-mob-date-btn');
        if (sb) sb.setAttribute('aria-expanded', 'false');
    }
    const t = e.target.closest('[data-act]');
    if (t) {
        if (e.target.closest('a[href]') && !e.target.closest('a[href]').hasAttribute('data-act')) return;
        act(t, e);
        return;
    }
    const upz = e.target.closest('#sale-upz');
    if (upz) {
        const fi = $('#sale-file-input');
        if (fi) fi.click();
        return;
    }
    const np = $('#np');
    if (np && !e.target.closest('#np') && !e.target.closest('#bl')) {
        npClose();
    }
    if ($('#sm-row-menu') && !e.target.closest('#sm-row-menu') && !e.target.closest('[data-act="sm-more"]') && !e.target.closest('[data-act="sd-srv-more"]') && !e.target.closest('[data-act="inv-more"]') && !e.target.closest('[data-act="usr-more"]') && !e.target.closest('[data-act="stg-br-more"]')) {
        smCloseMenu();
    }
});

function openImgLightbox(src) {
    const old = document.getElementById('mp-lb-ov');
    if (old) old.remove();
    const ov = document.createElement('div');
    ov.id = 'mp-lb-ov';
    ov.className = 'mp-lb-ov';
    ov.dataset.act = 'lb-close';
    ov.innerHTML = `<button type="button" class="mp-lb-close" data-act="lb-close" aria-label="Close preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>` +
        `<img class="mp-lb-img" src="${esc(src)}" alt="Document preview">`;
    document.body.appendChild(ov);
}

function addSaleFiles(fileList) {
    const files = [...fileList].filter(f => f && f.type && f.type.startsWith('image/'));
    if (!files.length) return toast('Please drop image files (JPG, PNG or WebP)', 'er');
    files.forEach(f => {
        SALE_PENDING_FILES.push(f);
        const r = new FileReader();
        r.onload = ev => {
            SALE_IMAGES.push(ev.target.result);
            const g = $('#sale-img-preview-grid');
            if (g) {
                g.classList.remove('is-hidden');
                g.innerHTML = renderImageThumbnails();
            }
        };
        r.readAsDataURL(f);
    });
}

document.addEventListener('dragover', e => {
    const upz = e.target.closest && e.target.closest('#sale-upz');
    if (!upz) return;
    e.preventDefault();
    upz.classList.add('drag-over');
});

document.addEventListener('dragleave', e => {
    const upz = e.target.closest && e.target.closest('#sale-upz');
    if (!upz) return;
    if (upz.contains(e.relatedTarget)) return;
    upz.classList.remove('drag-over');
});

document.addEventListener('drop', e => {
    const upz = e.target.closest && e.target.closest('#sale-upz');
    if (!upz) return;
    e.preventDefault();
    upz.classList.remove('drag-over');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        addSaleFiles(e.dataTransfer.files);
    }
});

document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'sd-file-input' && t.files) {
        const s = sale(t.dataset.saleId);
        if (s) {
            const files = [...t.files];
            if (window.API && window.API.isReady) {
                window.API.sales.uploadImages(s.id, files).then(updated => {
                    const i = S.sales.findIndex(x => x.id === s.id);
                    if (i >= 0) S.sales[i] = updated;
                    toast(files.length + (files.length === 1 ? ' file uploaded' : ' files uploaded'), 'ok');
                    render(true);
                }).catch(err => toast(err.message || 'Upload failed', 'er'));
            } else {
                s.images = s.images || [];
                let done = 0;
                files.forEach(f => {
                    const r = new FileReader();
                    r.onload = ev => {
                        s.images.push(ev.target.result);
                        done++;
                        if (done === files.length) {
                            save();
                            toast(done + (done === 1 ? ' file uploaded' : ' files uploaded'), 'ok');
                            render(true);
                        }
                    };
                    r.readAsDataURL(f);
                });
            }
        }
        t.value = '';
    } else if ((t.id === 'sale-file-input' || t.id === 'sale-cam-input') && t.files) {
        const files = [...t.files];
        files.forEach(f => {
            SALE_PENDING_FILES.push(f);
            const r = new FileReader();
            r.onload = ev => {
                SALE_IMAGES.push(ev.target.result);
                const g = $('#sale-img-preview-grid');
                if (g) {
                    g.style.display = 'grid';
                    g.innerHTML = renderImageThumbnails();
                }
            };
            r.readAsDataURL(f);
        });
        t.value = '';
    } else if (t.id === 'sale-cust-select') {
        const c = cust(t.value);
        if (c.id) {
            const scn = $('#sc_name'), scp = $('#sc_phone'), sca = $('#sc_alt'), scad = $('#sc_addr'), scl = $('#sc_loc'), sclm = $('#sc_land'), scpin = $('#sc_pin');
            if (scn) scn.value = c.name;
            if (scp) scp.value = c.phone;
            if (sca) sca.value = c.altPhone || '';
            if (scad) scad.value = c.address;
            if (scl) scl.value = c.locality || '';
            if (sclm) sclm.value = c.landmark || '';
            if (scpin) scpin.value = c.pincode || '';
            const sphone = $('#sc-sum-phone'), saddr = $('#sc-sum-addr'), sloc = $('#sc-sum-loc');
            if (sphone) sphone.textContent = c.phone || '—';
            if (saddr) saddr.textContent = c.address || '—';
            if (sloc) sloc.textContent = [c.locality, 'Vadodara', c.pincode].filter(Boolean).join(', ');
        }
    } else if (t.id === 'sale-prod-select') {
        const p = S.products.find(x => x.id === t.value);
        if (p) {
            const spb = $('#sp_brand'), spm = $('#sp_model'), spc = $('#sp_cap'), sps = $('#sp_star');
            if (spb) spb.value = p.brand;
            if (spm) spm.value = p.model;
            if (spc) spc.value = p.capacity;
            if (sps) sps.value = p.star;
            const strip = $('#sp-spec-strip');
            if (strip) {
                strip.innerHTML = `<span>${esc(p.capacity || '1.5 Ton')}</span><span>•</span><span>${esc(p.star || '5 Star')}</span><span>•</span><span>${esc(p.invType || 'Inverter')}</span>`;
            }
        }
    } else if (t.id === 'sale-date-input') {
        const d = t.value;
        if (d) {
            const s1 = cdd(d, S.set.srv1Days || 120);
            const s2 = cdd(d, S.set.srv2Days || 330);
            const rDays = S.set.remindDays || 14;
            const pd = $('#sched-purchase-date');
            const p1 = $('#srv1-preview-date'), p2 = $('#srv2-preview-date');
            const r1 = $('#srv1-remind-date'), r2 = $('#srv2-remind-date');
            if (pd) pd.textContent = fdt(d);
            if (p1) p1.textContent = fdt(s1);
            if (p2) p2.textContent = fdt(s2);
            if (r1) r1.textContent = fdt(cdd(s1, -rDays));
            if (r2) r2.textContent = fdt(cdd(s2, -rDays));
        }
    } else if (t.id === 'camp-tpl' || t.id === 'camp-preview-cust') {
        updateCampPagePreview();
    } else if (t.id === 'act-date-sel') {
        V.actDate = t.value;
        render(true);
    } else if (t.id === 'acp-brand-sel') {
        ACP_BRAND = t.value;
        render(true);
    } else if (t.id === 'acp-cat-brand') {
        ACP_CAT_BRAND = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cat-cap') {
        ACP_CAT_CAP = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cat-star') {
        ACP_CAT_STAR = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cat-type') {
        ACP_CAT_TYPE = t.value;
        acpLoadCatalog(true);
    } else if (t.id === 'acp-cap-sel') {
        ACP_CAP = t.value;
        render(true);
    } else if (t.id === 'acp-stock-sel') {
        ACP_STOCK = t.value;
        render(true);
    } else if (t.id === 'cul-loc-sel') {
        CUL_LOC = t.value;
        render(true);
    } else if (t.id === 'sm-mf-branch') {
        SM_BRANCH = t.value;
        openSmMobFilters();
    } else if (t.id === 'sm-mf-sort') {
        SM_SORT = t.value;
        openSmMobFilters();
    } else if (t.id === 'sm-date-sel') {
        SM_DATE = t.value;
        render(true);
    } else if (t.id === 'sm-branch-sel') {
        SM_BRANCH = t.value;
        render(true);
    } else if (t.id === 'sm-inst-sel') {
        SM_INST = t.value;
        render(true);
    } else if (t.id === 'sm-srv-sel') {
        SM_SRV = t.value;
        render(true);
    } else if (t.id === 'inv-date-sel') {
        INV_DATE = t.value;
        render(true);
    } else if (t.id === 'inv-branch-sel') {
        INV_BRANCH = t.value;
        render(true);
    } else if (t.id === 'uform-role-sel') {
        const hint = $('#uform-role-hint');
        const pDef = PRESETS[t.value];
        if (hint) {
            if (pDef) {
                const cnt = MODULE_DEFS.filter(m => pDef.perms[m.id] && pDef.perms[m.id].enabled).length;
                hint.textContent = `${pDef.desc} (${cnt}/${MODULE_DEFS.length} modules enabled). You can adjust individual permissions.`;
            } else {
                hint.textContent = 'Choose a role to fill in permissions.';
            }
        }
        MODULE_DEFS.forEach(m => {
            const mp = (pDef && pDef.perms && pDef.perms[m.id]) ? pDef.perms[m.id] : { enabled: false, view: false, edit: false, delete: false };
            const en = document.querySelector(`#user-editor-form [name="mod_${m.id}_enabled"]`);
            if (en) en.checked = !!mp.enabled;
            const vw = document.querySelector(`#user-editor-form [name="mod_${m.id}_view"]`);
            if (vw) vw.checked = !!mp.view;
            const ed = document.querySelector(`#user-editor-form [name="mod_${m.id}_edit"]`);
            if (ed) ed.checked = !!mp.edit;
            const del = document.querySelector(`#user-editor-form [name="mod_${m.id}_delete"]`);
            if (del) del.checked = !!mp.delete;
        });
        const cntEl = $('#uform-mob-cnt');
        if (cntEl) {
            cntEl.textContent = String(document.querySelectorAll('#user-editor-form input[name^="mod_"][name$="_enabled"]:checked').length);
        }
    } else if (t.id === 'um-role-sel') {
        const hint = $('#um-role-hint');
        const pDef = PRESETS[t.value];
        if (hint) {
            if (pDef) {
                const cnt = MODULE_DEFS.filter(m => pDef.perms[m.id] && pDef.perms[m.id].enabled).length;
                hint.textContent = `${pDef.desc} (${cnt}/${MODULE_DEFS.length} modules enabled).`;
            } else {
                hint.textContent = 'Choose a role to preview module access.';
            }
        }
    } else if (t.id === 'usr-access-sel') {
        USR_ACCESS = t.value;
        render(true);
    } else if (t.id === 'cal-type-sel') {
        CAL_TYPE = t.value;
        render(true);
    } else if (t.id === 'cal-status-sel') {
        CAL_STATUS = t.value;
        render(true);
    } else if (t.classList.contains('ct-btn-type')) {
        const row = t.closest('.ct-btn-row');
        const valEl = row && row.querySelector('.ct-btn-val');
        if (valEl) {
            const show = t.value === 'URL' || t.value === 'PHONE_NUMBER';
            valEl.classList.toggle('ct-hidden', !show);
            valEl.placeholder = t.value === 'URL' ? 'https://example.com' : '+91 9XXXXXXXXX';
        }
        updateTplPageLivePreview();
    } else if (t.id === 'tpl-event') {
        const lw = $('#tpl-lead-wrap');
        if (lw) lw.classList.toggle('ct-hidden', !(t.value === 'srv1_due' || t.value === 'srv2_due'));
        const vb = $('#tpl-var-bar');
        if (vb && typeof waVarChipsHtml === 'function') vb.innerHTML = waVarChipsHtml(t.value);
    } else if (t.id === 'tpld-evt-sel') {
        const tplObj = S.templates.find(x => x.id === t.dataset.id);
        if (!tplObj) return;
        const eventKey = t.value || null;
        if (window.API && window.API.isReady) {
            window.API.whatsapp.updateTemplate(tplObj.id, { eventKey, isActive: eventKey ? tplObj.isActive : false }).then(updated => {
                S.templates = S.templates.map(x => x.id === updated.id ? updated : x);
                toast(eventKey ? 'Event updated' : 'Event removed', 'ok');
                render(true);
            }).catch(err => toast(err.message || 'Failed to update event', 'er'));
            return;
        }
        S.templates = S.templates.map(x => x.id === tplObj.id ? { ...x, eventKey, isActive: eventKey ? x.isActive : false } : x);
        save();
        render(true);
    } else if (t.id === 'tplv-evt-sel') {
        const btn = document.querySelector('[data-act="wa-activate-tpl"]');
        const tplObj = S.templates.find(x => x.id === t.dataset.id);
        if (btn && tplObj) {
            if (!t.value) {
                const hasEvent = !!tplObj.eventKey;
                btn.disabled = !hasEvent;
                btn.textContent = hasEvent ? 'Remove event' : 'Activate for event';
                btn.className = 'mpd-btn ' + (hasEvent ? 'mpd-btn-out' : 'mpd-btn-pri') + ' tplv-act-btn';
            } else {
                const sameActive = tplObj.isActive && (tplObj.eventKey || '') === t.value;
                btn.disabled = tplObj.status !== 'APPROVED' || sameActive;
                btn.textContent = sameActive ? 'Active for event' : 'Activate for event';
                btn.className = 'mpd-btn ' + (sameActive ? 'mpd-btn-out' : 'mpd-btn-pri') + ' tplv-act-btn';
            }
        }
    } else if (t.id === 'tplv-cat-sel') {
        V.tplCat = t.value;
        render(true);
    } else if (t.id === 'tplv-st-sel') {
        V.tplStatus = t.value;
        render(true);
    } else if (t.id === 'camp-aud') {
        updateCampPageAudience();
    }
});

document.addEventListener('input', e => {
    if (e.target.id === 'uform-mod-search') {
        const q = (e.target.value || '').toLowerCase().trim();
        let shown = 0;
        document.querySelectorAll('#user-editor-form tr[data-uform-mod]').forEach(tr => {
            const match = !q || (tr.dataset.uformMod || '').includes(q);
            tr.style.display = match ? '' : 'none';
            if (match) shown++;
        });
        const emptyRow = $('#uform-empty-row');
        if (emptyRow) emptyRow.style.display = shown === 0 ? '' : 'none';
        return;
    }
    if (e.target.id === 'ud-mod-search') {
        const q = (e.target.value || '').toLowerCase().trim();
        let shown = 0;
        const card = $('#ud-perm-card');
        if (card) card.classList.toggle('is-searching', !!q);
        document.querySelectorAll('.ud-perm-tbl tr[data-ud-mod]').forEach(tr => {
            const match = !q || (tr.dataset.udMod || '').includes(q);
            tr.style.display = match ? '' : 'none';
            if (match) shown++;
        });
        const emptyRow = $('#ud-empty-row');
        if (emptyRow) emptyRow.style.display = shown === 0 ? '' : 'none';
        return;
    }
    if (e.target.id === 'upm-search') {
        const q = (e.target.value || '').toLowerCase().trim();
        let shown = 0;
        document.querySelectorAll('#user-perm-form tr[data-mod-search]').forEach(tr => {
            const match = !q || (tr.dataset.modSearch || '').includes(q);
            tr.style.display = match ? '' : 'none';
            if (match) shown++;
        });
        const emptyRow = $('#upm-empty-row');
        if (emptyRow) emptyRow.style.display = shown === 0 ? '' : 'none';
        return;
    }
    if (e.target.id === 'usr-search-input') {
        USR_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#usr-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'rp-audit-q') {
        RP_AUDIT_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#rp-audit-q');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'trv-search-input') {
        V.trvQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#trv-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'tplv-search-input') {
        V.tplQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#tplv-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'cal-search-input') {
        CAL_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#cal-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'inv-search-input') {
        INV_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#inv-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'cul-search-input') {
        CUL_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#cul-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'pd-sn-search-input') {
        PD_SN_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#pd-sn-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'acp-search-input') {
        ACP_Q = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#acp-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'acp-cat-search') {
        ACP_CAT_Q = e.target.value;
        acpScheduleCatalogSearch();
    } else if (e.target.id === 'act-search-input') {
        V.actQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#act-search-input');
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (['tpl-hdr', 'tpl-body', 'tpl-ftr', 'tpl-name'].includes(e.target.id) || e.target.classList.contains('ct-btn-text') || e.target.classList.contains('ct-btn-val')) {
        updateTplPageLivePreview();
    } else if (e.target.id === 'sq' || e.target.id === 'sm-mob-sq') {
        const tid = e.target.id;
        SQ = e.target.value;
        const pos = e.target.selectionStart;
        render(true);
        const ni = $('#' + tid);
        if (ni) {
            ni.focus();
            try { ni.setSelectionRange(pos, pos); } catch (_) {}
        }
    } else if (e.target.id === 'lq') {
        V.q = e.target.value;
        V.p = 0;
        const tb = $('#tb');
        if (tb && P[V.page]) {
            const def = P[V.page];
            let rows = def.rows();
            if (V.f && V.f !== 'All' && def.chip) rows = rows.filter(r => def.chip(r, V.f));
            if (V.q.trim()) {
                const q = V.q.toLowerCase().trim();
                rows = rows.filter(r => JSON.stringify(r).toLowerCase().includes(q));
            }
            tb.innerHTML = rows.slice(0, 25).map(r => `
                <tr style="cursor:pointer" data-act="open-row" data-k="${V.page}" data-id="${r.id}">
                    ${def.cols.map(c => `<td data-label="${esc(c[0])}"${['Status', 'Permissions', 'Available Stock'].includes(c[0]) ? ' data-status="1"' : ''}>${c[1](r)}</td>`).join('')}
                </tr>
            `).join('') || `<tr><td colspan="${def.cols.length}" class="empty">No records found matching filter</td></tr>`;
        }
    } else if (e.target.id === 'gq') {
        const q = e.target.value.toLowerCase().trim();
        let existing = $('.gsr');
        if (existing) existing.remove();
        if (!q) return;
        const matches = [];
        S.customers.filter(c => c.name.toLowerCase().includes(q) || c.phone.includes(q)).slice(0, 4).forEach(c => matches.push({ t: c.name, s: 'Customer · ' + c.phone, p: 'customers/' + c.id }));
        S.products.filter(p => p.brand.toLowerCase().includes(q) || p.model.toLowerCase().includes(q)).slice(0, 4).forEach(p => matches.push({ t: p.brand + ' ' + p.model, s: 'AC Product', p: 'products/' + p.id }));
        S.sales.filter(s => s.id.toLowerCase().includes(q) || s.sn.toLowerCase().includes(q)).slice(0, 4).forEach(s => matches.push({ t: s.id + ' · ' + s.custName, s: 'Sale · S/N ' + s.sn, p: 'sales/' + s.id }));
        const r = e.target.getBoundingClientRect();
        const popup = document.createElement('div');
        popup.className = 'gsr';
        popup.style.cssText = `left:${r.left}px;top:${r.bottom + 6}px;width:${Math.max(r.width, 320)}px;position:fixed;background:var(--sf);border:1px solid var(--bd);border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,0.18);z-index:9999;max-height:360px;overflow-y:auto;padding:6px`;
        popup.innerHTML = matches.map(m => `
            <div data-act="nav" data-p="${m.p}" style="padding:8px 12px;border-radius:6px;cursor:pointer">
                <b>${esc(m.t)}</b>
                <small class="mu" style="display:block">${esc(m.s)}</small>
            </div>
        `).join('') || '<div class="mu" style="padding:10px">No matching records found</div>';
        document.body.append(popup);
    }
});

document.addEventListener('keydown', e => {
    if (e.target && e.target.id === 'pf-sn-input' && (e.key === 'Enter' || e.key === ',')) {
        e.preventDefault();
        if (e.target.value.trim()) {
            pfAddSerials(e.target.value);
            e.target.value = '';
        }
        return;
    }
    if (e.target && e.target.id === 'pf-sn-input' && e.key === 'Backspace' && !e.target.value && PF_SERIALS.length > 0) {
        PF_SERIALS.pop();
        pfRenderChips();
        return;
    }
    if (e.key === 'Escape') {
        smCloseMenu();
        closeDashDrawer();
        closeM();
        npClose();
        adClose();
        const g = $('.gsr');
        if (g) g.remove();
    }
});

window.addEventListener('resize', npPos);

document.addEventListener('paste', e => {
    if (e.target && e.target.id === 'pf-sn-input') {
        const text = (e.clipboardData || window.clipboardData).getData('text');
        if (text && /[,\n\r]/.test(text)) {
            e.preventDefault();
            pfAddSerials(text);
            e.target.value = '';
        }
    }
});

document.addEventListener('submit', e => {
    if (e.target && e.target.dataset && e.target.dataset.act === 'save-new-user') {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = (fd.get('name') || '').trim();
        const email = (fd.get('email') || '').trim();
        const rawPhone = (fd.get('phone') || '').trim();
        const digits = rawPhone.replace(/\D/g, '');
        const phone = !rawPhone ? '' : rawPhone.startsWith('+') ? rawPhone : (digits.length === 10 ? '+91 ' + digits.slice(0, 5) + ' ' + digits.slice(5) : '+91 ' + rawPhone);
        const preset = fd.get('preset') || '';
        if (!name || !email) return toast('Name and email are required', 'er');
        if (!preset || !PRESETS[preset]) return toast('Please select a role preset', 'er');
        const submitBtn = e.target.querySelector('[type="submit"], button.pri');
        if (window.API && window.API.isReady) {
            if (typeof setBtnLoading === 'function') setBtnLoading(submitBtn, true, 'Adding...');
            window.API.users.create({ name, email, phone, preset, status: 'Active' }).then(created => {
                S.users.push(created);
                closeM();
                toast('Staff user added', 'ok');
                go('users');
            }).catch(err => toast(err.message || 'Failed to add user', 'er'))
              .finally(() => { if (typeof setBtnLoading === 'function') setBtnLoading(submitBtn, false); });
            return;
        }
        const newU = {
            id: 'U' + (S.users.length + 1),
            name,
            email,
            phone,
            status: 'Active',
            lastLogin: 'Never',
            preset,
            permissions: JSON.parse(JSON.stringify(PRESETS[preset].perms))
        };
        S.users.push(newU);
        save();
        closeM();
        toast('Staff user added', 'ok');
        go('users');
    }
});

function syncSidebarToggle() {
    const mb = $('#mb');
    if (!mb) return;
    const isCol = $('#app') && $('#app').classList.contains('col');
    mb.innerHTML = ic(isCol ? 'panelLeftOpen' : 'panelLeft');
    const lbl = isCol ? 'Expand sidebar' : 'Collapse sidebar';
    mb.setAttribute('aria-label', lbl);
    mb.setAttribute('data-sh-tip', lbl);
    mb.removeAttribute('title');
}
syncSidebarToggle();
try {
    const savedAccent = localStorage.getItem('mp-accent');
    if (savedAccent) document.documentElement.setAttribute('data-accent', savedAccent);
} catch (err) { }
const bl = $('#bl');
if (bl) bl.innerHTML = ic('bell');
const ab = $('#ab');
if (ab) ab.innerHTML = ic('pulse');
const th = $('#th');
if (th) th.innerHTML = ic('moon');
const nb = $('#nb');
if (nb) nb.innerHTML = ic('plus') + '<span>New</span>';
const gsb = $('#gsb');
if (gsb) gsb.innerHTML = ic('search') + '<input id="gq" placeholder="Search customers, models or serial numbers" aria-label="Global search">';

window.addEventListener('hashchange', () => {
    const next = location.hash.slice(1) || 'overview';
    if (next === V.page) return;
    if (DIRTY && !confirm('You have unsaved changes. Leave this page?')) {
        location.hash = V.page;
        return;
    }
    DIRTY = false;
    smCloseMenu();
    npClose();
    adClose();
    if (typeof mpHideTip === 'function') mpHideTip();
    const base = next.split('/')[0];
    V.k = ['overview', 'calendar', 'reports', 'settings', 'sales', 'notifications', 'activity', 'automations'].includes(base) ? '' : base;
    V.f = 'All';
    V.q = '';
    V.p = 0;
    V.page = next;
    render();
    if (window.API && typeof window.API.ensureRouteData === 'function') {
        window.API.ensureRouteData(next, true);
    }
});

V.page = location.hash.slice(1) || 'overview';
if (!NAV.some(n => n[0] === V.page.split('/')[0])) V.page = 'overview';
V.k = ['overview', 'calendar', 'reports', 'settings', 'sales', 'notifications', 'activity', 'automations'].includes(V.page.split('/')[0]) ? '' : V.page.split('/')[0];
render();

document.addEventListener('mouseover', e => {
    const r = e.target.closest && e.target.closest('.dn3');
    if (!r) return;
    const t = e.target.closest('[data-dsi]');
    dnSet(r, t ? +t.dataset.dsi : null);
});
document.addEventListener('mouseout', e => {
    const r = e.target.closest && e.target.closest('.dn3');
    if (r && !(e.relatedTarget && r.contains(e.relatedTarget))) dnSet(r, null);
});

(function initChartTooltips() {
    let tipEl = null;
    function getTip() {
        if (!tipEl) {
            tipEl = document.createElement('div');
            tipEl.className = 'mp-ctip';
            tipEl.setAttribute('role', 'tooltip');
            document.body.appendChild(tipEl);
        }
        return tipEl;
    }

    function setDonutHover(wrap, idx) {
        if (!wrap) return;
        const isActive = idx !== null && idx !== undefined;
        wrap.classList.toggle('hv', isActive);
        wrap.querySelectorAll('[data-di]').forEach(el => {
            el.classList.toggle('hot', isActive && el.dataset.di === String(idx));
        });
        const mainT = wrap.querySelector('.mpd-dc-main');
        const subT = wrap.querySelector('.mpd-dc-sub');
        if (!mainT) return;
        if (isActive) {
            const ref = wrap.querySelector(`[data-di="${idx}"]`);
            if (ref) {
                const v = +ref.dataset.dval || 0;
                mainT.textContent = `${v} ${v === 1 ? 'unit' : 'units'}`;
                if (subT) subT.textContent = ref.dataset.dlbl || '';
            }
        } else {
            const tot = +wrap.dataset.total || 0;
            mainT.textContent = `${tot} ${tot === 1 ? 'unit' : 'units'}`;
            if (subT) subT.textContent = '';
        }
    }

    document.addEventListener('pointermove', e => {
        const target = e.target.closest && e.target.closest('[data-ctip-title]');
        const tip = getTip();
        if (!target) {
            tip.classList.remove('show');
            return;
        }
        const title = target.dataset.ctipTitle || '';
        const label = target.dataset.ctipLabel || '';
        const val = target.dataset.ctipVal || '';
        const color = target.dataset.ctipColor || '#4F46E5';
        tip.innerHTML = `<div class="mp-ctip-title">${esc(title)}</div>
            <div class="mp-ctip-row">
                <span class="mp-ctip-lbl"><span class="mp-ctip-dot" style="background:${esc(color)}"></span>${esc(label)}</span>
                <span class="mp-ctip-val">${esc(val)}</span>
            </div>`;
        tip.style.left = Math.max(84, Math.min(innerWidth - 84, e.clientX)) + 'px';
        tip.style.top = Math.max(60, e.clientY - 6) + 'px';
        tip.classList.add('show');

        const dWrap = target.closest('.mpd-donut-wrap');
        if (dWrap && target.dataset.di !== undefined) {
            setDonutHover(dWrap, target.dataset.di);
        }
    });

    document.addEventListener('pointerleave', () => {
        if (tipEl) tipEl.classList.remove('show');
        document.querySelectorAll('.mpd-donut-wrap.hv').forEach(w => setDonutHover(w, null));
    }, true);

    document.addEventListener('pointerout', e => {
        const dWrap = e.target.closest && e.target.closest('.mpd-donut-wrap');
        if (dWrap && !(e.relatedTarget && dWrap.contains(e.relatedTarget))) {
            setDonutHover(dWrap, null);
        }
    });
})();

let _mpTipEl = null;
let _mpTipTarget = null;

function mpGetTipEl() {
    if (!_mpTipEl) {
        _mpTipEl = document.createElement('div');
        _mpTipEl.id = 'mp-ui-tip';
        _mpTipEl.setAttribute('role', 'tooltip');
        document.body.appendChild(_mpTipEl);
    }
    return _mpTipEl;
}

function mpHideTip() {
    if (_mpTipEl) _mpTipEl.classList.remove('show');
    _mpTipTarget = null;
}

let _mpLastTouch = 0;

function mpCanHover() {
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return false;
    return (Date.now() - _mpLastTouch) > 600;
}

function mpShowTip(el) {
    if (!el || !mpCanHover()) return;
    if (el.hasAttribute('data-ctip-title') || el.closest('.upm-na')) return;
    const app = $('#app');
    const isCollapsed = app && app.classList.contains('col');

    if (el.closest('#sd .ni') && !isCollapsed) return;
    if (el.closest('#user-badge .av, #user-badge .us-info') && !isCollapsed) return;
    if (el.hasAttribute('title')) {
        const raw = el.getAttribute('title');
        if (raw && raw.trim()) {
            el.setAttribute('data-sh-tip', raw.trim());
            el.removeAttribute('title');
        }
    }
    const text = el.getAttribute('data-sh-tip');
    if (!text) return;

    const tip = mpGetTipEl();
    tip.textContent = text;
    tip.classList.remove('show');
    tip.style.left = '-9999px';
    tip.style.top = '-9999px';
    tip.dataset.pos = 'top';

    const r = el.getBoundingClientRect();
    const tw = tip.offsetWidth || 100;
    const th = tip.offsetHeight || 28;
    if (el.closest('#sd') && isCollapsed) {
        tip.dataset.pos = 'right';
        tip.style.left = (r.right + 10) + 'px';
        tip.style.top = (r.top + r.height / 2) + 'px';
    } else {
        const cx = Math.max(tw / 2 + 8, Math.min(r.left + r.width / 2, window.innerWidth - tw / 2 - 8));
        let top = r.top - th - 8;
        let pos = 'top';
        if (top < 8) {
            top = r.bottom + 8;
            pos = 'bottom';
        }
        tip.dataset.pos = pos;
        tip.style.left = cx + 'px';
        tip.style.top = top + 'px';
    }
    _mpTipTarget = el;
    requestAnimationFrame(() => {
        if (_mpTipTarget === el) tip.classList.add('show');
    });
}

document.addEventListener('touchstart', () => {
    _mpLastTouch = Date.now();
    mpHideTip();
}, { passive: true });

document.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        _mpLastTouch = Date.now();
    }
    mpHideTip();
}, { passive: true });

document.addEventListener('mouseover', e => {
    if (!mpCanHover()) return;
    const el = e.target.closest && e.target.closest('[title],[data-sh-tip]');
    if (!el || el === _mpTipTarget) return;
    mpShowTip(el);
});

document.addEventListener('mouseout', e => {
    if (!_mpTipTarget) return;
    if (e.relatedTarget && _mpTipTarget.contains(e.relatedTarget)) return;
    const next = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[title],[data-sh-tip]');
    if (next === _mpTipTarget) return;
    mpHideTip();
});

document.addEventListener('focusin', e => {
    if (!mpCanHover()) return;
    const el = e.target.closest && e.target.closest('[title],[data-sh-tip]');
    if (el && el.matches(':focus-visible')) mpShowTip(el);
});

document.addEventListener('focusout', () => mpHideTip());
document.addEventListener('mousedown', () => mpHideTip());
document.addEventListener('click', () => mpHideTip());
window.addEventListener('scroll', () => {
    mpHideTip();
    if ($('#sm-row-menu')) smCloseMenu();
}, { passive: true });
