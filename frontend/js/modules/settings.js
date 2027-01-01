"use strict";

function stgParseBranches(raw) {
    return String(raw || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
}

function stgRenderBranchRows(branches) {
    const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const moreSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`;
    if (!branches.length) {
        return `<div class="stg-br-empty">No branches added yet. Click <b>+ Add branch</b> to add one.</div>`;
    }
    return branches.map((b, i) => {
        const displayName = i === 0 ? b.replace(/\s*\(main\s*branch\)\s*$/i, '').trim() : b;
        return `
        <div class="stg-br-row" data-br-idx="${i}">
            <div class="stg-br-name">
                <span>${esc(displayName)}</span>
                ${i === 0 ? `<span class="stg-br-main">Main branch</span>` : ''}
            </div>
            <div class="stg-br-acts">
                <button type="button" class="stg-ico-btn" data-act="stg-br-edit" data-idx="${i}" aria-label="Edit ${esc(b)}">${editSvg}</button>
                <button type="button" class="stg-ico-btn" data-act="stg-br-more" data-idx="${i}" aria-label="More options for ${esc(b)}">${moreSvg}</button>
            </div>
        </div>
    `;
    }).join('');
}

function stgSyncBranches(branches) {
    const h = $('#stg-branches-val');
    if (h) h.value = branches.join(', ');
    const list = $('#stg-br-list');
    if (list) list.innerHTML = stgRenderBranchRows(branches);
    const cnt = $('#stg-br-cnt');
    if (cnt) cnt.textContent = String(branches.length);
}

function stgBranchMenu(btn, idx) {
    const existing = document.getElementById('sm-row-menu');
    if (existing) {
        const same = existing.dataset.id === 'br-' + idx;
        existing.remove();
        if (same) return;
    }
    const branches = stgParseBranches($('#stg-branches-val')?.value);
    const name = branches[idx];
    if (!name) return;

    const starSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const trashSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;

    const menu = document.createElement('div');
    menu.id = 'sm-row-menu';
    menu.className = 'sm-menu';
    menu.dataset.id = 'br-' + idx;
    menu.innerHTML = `
        ${idx !== 0 ? `<button type="button" data-act="stg-br-main" data-idx="${idx}">${starSvg} Set as main branch</button>` : ''}
        <button type="button" data-act="stg-br-edit" data-idx="${idx}">${editSvg} Rename branch</button>
        <button type="button" class="danger" data-act="stg-br-del" data-idx="${idx}">${trashSvg} Remove branch</button>
    `;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    const mw = 200;
    const mh = menu.offsetHeight || 110;
    menu.style.left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12)) + 'px';
    menu.style.top = (r.bottom + mh + 12 > innerHeight ? Math.max(12, r.top - mh - 6) : r.bottom + 6) + 'px';
}

function settings() {
    const branches = stgParseBranches(S.set.branches);
    const gearSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`;
    const storeSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>`;
    const pinSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const calSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`;
    const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`;
    const waSvg = `<svg viewBox="0 0 24 24" fill="#22c55e" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;

    return `<div class="pg stg-page">
    <div class="stg-mob-bar">
        <button type="button" class="stg-mob-back" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
        <h1>Settings</h1>
    </div>

    <div class="stg-hd">
        <div class="stg-hd-left">
            <span class="stg-hd-ico">${gearSvg}</span>
            <div>
                <h1>Settings</h1>
                <p>Third-Party AC Seller details, branch stores, and WhatsApp automation lead times.</p>
            </div>
        </div>
        <div class="stg-hd-acts">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="settings-cancel">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="settings-save">${checkSvg} Save changes</button>
        </div>
    </div>

    <form id="settings-form" novalidate onsubmit="return false">
        <input type="hidden" name="branches" id="stg-branches-val" value="${esc(branches.join(', '))}">
        <div class="stg-grid">
            <section class="stg-card">
                <div class="stg-card-hd">
                    <span class="stg-sec-ico">${storeSvg}</span>
                    <h2>Store profile</h2>
                </div>
                <div class="stg-fields">
                    <label class="stg-field">
                        <span>Store name <span class="nsf-req">*</span></span>
                        <input name="store" value="${esc(S.set.store)}" placeholder="Enter store name" required>
                    </label>
                    <label class="stg-field">
                        <span>Store address</span>
                        <textarea name="addr" rows="3" placeholder="Complete store address">${esc(S.set.addr)}</textarea>
                    </label>
                    <label class="stg-field">
                        <span>Phone / Helpline</span>
                        <input name="phone" value="${esc(S.set.phone)}" placeholder="+91 98250 00000">
                    </label>
                    <label class="stg-field">
                        <span>Email</span>
                        <input name="email" type="email" value="${esc(S.set.email)}" placeholder="care@example.in">
                    </label>
                    <label class="stg-field">
                        <span>GSTIN</span>
                        <input name="gstin" value="${esc(S.set.gstin)}" placeholder="24ABCDE1234F1Z5">
                    </label>
                </div>
            </section>

            <div class="stg-right">
                <section class="stg-card stg-br-card">
                    <div class="stg-card-hd stg-card-hd-split">
                        <div class="stg-card-hd-l">
                            <span class="stg-sec-ico">${pinSvg}</span>
                            <h2>Branch locations</h2>
                            <span class="stg-cnt" id="stg-br-cnt">${branches.length}</span>
                        </div>
                        <button type="button" class="stg-add-lnk" data-act="stg-br-add">+ Add branch</button>
                    </div>
                    <div class="stg-br-list" id="stg-br-list">
                        ${stgRenderBranchRows(branches)}
                    </div>
                </section>

                <section class="stg-card stg-rem-card">
                    <div class="stg-card-hd">
                        <span class="stg-sec-ico">${calSvg}</span>
                        <h2>Service reminders</h2>
                    </div>
                    <div class="stg-rem-list">
                        <div class="stg-rem-row">
                            <div>
                                <div class="stg-rem-title">First service target</div>
                                <div class="stg-rem-sub">After purchase</div>
                            </div>
                            <label class="stg-days-box">
                                <input name="srv1Days" type="number" min="1" value="${S.set.srv1Days || 120}">
                                <span>days</span>
                            </label>
                        </div>
                        <div class="stg-rem-row">
                            <div>
                                <div class="stg-rem-title">Second service target</div>
                                <div class="stg-rem-sub">After purchase</div>
                            </div>
                            <label class="stg-days-box">
                                <input name="srv2Days" type="number" min="1" value="${S.set.srv2Days || 330}">
                                <span>days</span>
                            </label>
                        </div>
                        <div class="stg-rem-row">
                            <div class="stg-rem-wa-l">
                                <span class="stg-wa-ico" aria-hidden="true">${waSvg}</span>
                                <div>
                                    <div class="stg-rem-title">WhatsApp reminder</div>
                                    <div class="stg-rem-sub">Before each service due date</div>
                                </div>
                            </div>
                            <label class="stg-days-box">
                                <input name="leadDays" type="number" min="0" value="${S.set.leadDays || 14}">
                                <span>days</span>
                            </label>
                        </div>
                    </div>
                </section>
            </div>
        </div>
        <div class="stg-mob-ft">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="settings-cancel">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="settings-save">${checkSvg} Save changes</button>
        </div>
    </form>
</div>`;
}

function userPermissionsPage(id) {
    const u = S.users.find(x => x.id === id);
    if (!u) return nf('users', 'User');
    const p = u.permissions || {};
    const initials = (u.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const activePreset = u.preset && PRESETS[u.preset] ? u.preset : '';
    const presetBadge = activePreset
        ? (activePreset === 'admin' ? 'Administrator' : PRESETS[activePreset].label)
        : 'Custom role';
    const mobTab = window.UPM_MOB_TAB === 'modules' ? 'modules' : 'roles';

    const modIcons = {
        overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
        products: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="9" rx="2"/><path d="M6 10h12M7 18c0-1 1-1.5 1-2.5M12 19c0-1 1-1.5 1-2.5M17 18c0-1 1-1.5 1-2.5"/></svg>`,
        customers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        sales: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M6 16v-4M12 16V8M18 16v-7"/></svg>`,
        invoices: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`,
        calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
        automations: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>`,
        reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10Z"/></svg>`,
        users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`
    };
    const presetIcons = {
        admin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        manager: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M6 16v-4M12 16V8M18 16v-7"/></svg>`,
        cashier: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        support: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`
    };
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const searchSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`;
    const chevDownSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const chevRightSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const reviewSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`;

    const naDash = `<span class="upm-na" tabindex="0" data-tip="Not applicable" aria-label="Not applicable">—</span>`;

    return `<div class="pg upm-page">
    <div class="upm-mob-bar">
        <button type="button" class="upm-mob-back" data-act="nav" data-p="users" aria-label="Back to user permissions">${backSvg}</button>
        <h1>Manage access</h1>
    </div>

    <div class="upm-mob-user">
        <div class="upm-av">${esc(initials)}</div>
        <div class="upm-mob-uinfo">
            <div class="upm-mob-uname">${esc(u.name)}</div>
            <div class="upm-mob-uemail">${esc(u.email)}</div>
        </div>
    </div>

    <div class="upm-mob-tabs" role="tablist">
        <button type="button" class="upm-mob-tab${mobTab === 'roles' ? ' on' : ''}" data-upm-tab="roles" role="tab" aria-selected="${mobTab === 'roles'}">Role presets</button>
        <button type="button" class="upm-mob-tab${mobTab === 'modules' ? ' on' : ''}" data-upm-tab="modules" role="tab" aria-selected="${mobTab === 'modules'}">Modules (${MODULE_DEFS.length})</button>
    </div>

    <nav class="upm-bc">
        <button type="button" class="upm-bc-lnk" data-act="nav" data-p="users">User permissions</button>
        <span class="upm-bc-sep">/</span>
        <span>Manage access</span>
    </nav>

    <div class="upm-hd">
        <div class="upm-hd-left">
            <div class="upm-av">${esc(initials)}</div>
            <div>
                <div class="upm-title-row">
                    <h1>${esc(u.name)}</h1>
                    <span class="upm-role-pill" id="upm-role-pill">${shieldSvg}<span>${esc(presetBadge)}</span></span>
                </div>
                <p class="upm-email">${esc(u.email)}</p>
            </div>
        </div>
        <div class="upm-hd-acts">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="users">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="user-perm-save">${checkSvg} Save changes</button>
        </div>
    </div>

    <form id="user-perm-form" novalidate onsubmit="return false">
        <input type="hidden" name="user_id" value="${esc(u.id)}">
        <input type="hidden" name="preset" id="upm-preset-val" value="${esc(activePreset)}">

        <section class="upm-card upm-mob-sec-roles${mobTab === 'roles' ? '' : ' upm-mob-hide'}">
            <h2 class="upm-card-title upm-desk-title">Role presets</h2>
            <h2 class="upm-card-title upm-mob-title">Choose a role</h2>
            <div class="upm-presets" role="radiogroup" aria-label="Role presets">
                ${Object.entries(PRESETS).map(([k, def]) => {
                    const isOn = activePreset === k;
                    return `<button type="button" class="upm-preset${isOn ? ' on' : ''}" data-act="apply-preset" data-preset="${esc(k)}" role="radio" aria-checked="${isOn}">
                        <span class="upm-preset-ico" aria-hidden="true">${presetIcons[k] || shieldSvg}</span>
                        <span class="upm-preset-body">
                            <span class="upm-preset-lbl">${esc(def.label)}</span>
                            <span class="upm-preset-desc">${esc(def.desc || '')}</span>
                        </span>
                        <span class="upm-radio" aria-hidden="true"></span>
                    </button>`;
                }).join('')}
            </div>
            <button type="button" class="upm-mob-review" data-upm-tab="modules">
                <span class="upm-mob-review-ico">${reviewSvg}</span>
                <span>Review module permissions</span>
                <span class="upm-mob-review-arr">${chevRightSvg}</span>
            </button>
        </section>

        <section class="upm-card upm-mod-card upm-mob-sec-mods${mobTab === 'modules' ? '' : ' upm-mob-hide'}">
            <div class="upm-mod-hd">
                <h2 class="upm-card-title">Module permissions</h2>
                <div class="upm-search">
                    ${searchSvg}
                    <input type="search" id="upm-search" placeholder="Search modules" autocomplete="off">
                </div>
            </div>

            <div class="upm-tbl-wrap">
                <table class="upm-tbl">
                    <thead>
                        <tr>
                            <th>Module</th>
                            <th class="c">Enabled</th>
                            <th class="c">View</th>
                            <th class="c">Edit</th>
                            <th class="c">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${MODULE_DEFS.map(m => {
                            const mp = p[m.id] || { enabled: false, view: false, edit: false, delete: false };
                            const q = `${m.title} ${m.desc} ${m.id}`.toLowerCase();
                            return `<tr data-mod-search="${esc(q)}">
                                <td class="upm-td-mod">
                                    <div class="upm-mod-cell">
                                        <span class="upm-mod-ico">${modIcons[m.id] || shieldSvg}</span>
                                        <div>
                                            <div class="upm-mod-title">${esc(m.title)}</div>
                                            <div class="upm-mod-desc">${esc(m.desc)}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="c upm-td-en">
                                    <label class="upm-switch" aria-label="Enable ${esc(m.title)}">
                                        <input type="checkbox" name="mod_${m.id}_enabled" ${mp.enabled ? 'checked' : ''}>
                                        <span class="upm-switch-track"></span>
                                    </label>
                                    <button type="button" class="upm-mob-chev" aria-label="Toggle ${esc(m.title)} permissions">${chevDownSvg}</button>
                                </td>
                                <td class="c upm-td-chk">
                                    <label class="upm-chk" aria-label="View ${esc(m.title)}">
                                        <input type="checkbox" name="mod_${m.id}_view" ${mp.view ? 'checked' : ''}>
                                        <span class="upm-chk-box"></span>
                                        <span class="upm-mob-chk-lbl">View</span>
                                    </label>
                                </td>
                                <td class="c upm-td-chk${m.hasEdit ? '' : ' upm-td-na'}">${m.hasEdit
                                    ? `<label class="upm-chk" aria-label="Edit ${esc(m.title)}"><input type="checkbox" name="mod_${m.id}_edit" ${mp.edit ? 'checked' : ''}><span class="upm-chk-box"></span><span class="upm-mob-chk-lbl">Edit</span></label>`
                                    : naDash}</td>
                                <td class="c upm-td-chk${m.hasDelete ? '' : ' upm-td-na'}">${m.hasDelete
                                    ? `<label class="upm-chk" aria-label="Delete ${esc(m.title)}"><input type="checkbox" name="mod_${m.id}_delete" ${mp.delete ? 'checked' : ''}><span class="upm-chk-box"></span><span class="upm-mob-chk-lbl">Delete</span></label>`
                                    : naDash}</td>
                            </tr>`;
                        }).join('')}
                        <tr id="upm-empty-row" style="display:none">
                            <td colspan="5" class="empty">No modules matching your search.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <div class="upm-mob-ft">
            <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="users">Cancel</button>
            <button type="button" class="mpd-btn mpd-btn-pri" data-act="user-perm-save">${checkSvg} Save changes</button>
        </div>
    </form>
</div>`;
}

async function handleSettingsSave() {
    const f = $('#settings-form');
    if (!f) return;
    const fd = new FormData(f);
    const payload = {
        store: (fd.get('store') || 'Mobile Point AC Care').trim(),
        branches: (fd.get('branches') || '').trim(),
        addr: (fd.get('addr') || '').trim(),
        phone: (fd.get('phone') || '').trim(),
        email: (fd.get('email') || '').trim(),
        gstin: (fd.get('gstin') || '').trim(),
        srv1Days: +fd.get('srv1Days') || 120,
        srv2Days: +fd.get('srv2Days') || 330,
        leadDays: +fd.get('leadDays') || 14
    };
    const saveBtn = document.querySelector('[data-act="settings-save"]');
    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, 'Saving...');
        try {
            const updated = await window.API.settings.update(payload);
            Object.assign(S.set, updated);
            toast('Settings saved successfully', 'ok');
            render(true);
        } catch (err) {
            toast(err.message || 'Failed to save settings', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }
    Object.assign(S.set, payload);
    save();
    toast('Settings saved successfully');
    render(true);
}

async function handleUserPermSave() {
    const f = $('#user-perm-form');
    if (!f) return;
    const fd = new FormData(f);
    const uid = fd.get('user_id');
    const u = S.users.find(x => x.id === uid);
    if (!u) return;

    const chosenPreset = (fd.get('preset') || '').trim();
    const permissions = {};
    MODULE_DEFS.forEach(m => {
        permissions[m.id] = {
            enabled: fd.get(`mod_${m.id}_enabled`) !== null,
            view: fd.get(`mod_${m.id}_view`) !== null,
            edit: fd.get(`mod_${m.id}_edit`) !== null,
            delete: fd.get(`mod_${m.id}_delete`) !== null
        };
    });

    const saveBtn = document.querySelector('[data-act="user-perm-save"]');
    if (window.API && window.API.isReady) {
        if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, true, 'Saving...');
        try {
            const payload = { permissions };
            if (chosenPreset && PRESETS[chosenPreset]) payload.preset = chosenPreset;
            const updated = await window.API.users.update(uid, payload);
            const idx = S.users.findIndex(x => x.id === uid);
            if (idx >= 0) S.users[idx] = updated;
            if (currentUser && currentUser.id === uid) currentUser = updated;
            toast('Permissions saved for ' + updated.name, 'ok');
            go('users');
        } catch (err) {
            toast(err.message || 'Failed to save permissions', 'er');
        } finally {
            if (typeof setBtnLoading === 'function') setBtnLoading(saveBtn, false);
        }
        return;
    }

    if (chosenPreset && PRESETS[chosenPreset]) u.preset = chosenPreset;
    u.permissions = permissions;
    save();
    toast('Permissions saved for ' + u.name);
    go('users');
}

function userNewM() {
    const userPlusSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-3.5 3.1-6 7-6s7 2.5 7 6M19 8v6M16 11h6"/></svg>`;
    const mailSvg = `<svg class="um-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    const phoneSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const shieldSvg = `<svg class="um-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;

    modal(`<div class="um-hd">
        <div class="um-hd-left">
            <span class="um-hd-ico">${userPlusSvg}</span>
            <h1>Add staff user</h1>
        </div>
        <button type="button" class="um-x" data-act="close" aria-label="Close">×</button>
    </div>
    <form id="new-user-form" class="um-form" data-act="save-new-user" novalidate>
        <label class="nsf-field"><span>Full name <span class="nsf-req">*</span></span>
            <input name="name" required placeholder="Enter full name">
        </label>
        <label class="nsf-field"><span>Email address <span class="nsf-req">*</span></span>
            <div class="um-ico-input">
                ${mailSvg}
                <input name="email" type="email" required placeholder="name@mobilepoint.in">
            </div>
        </label>
        <label class="nsf-field"><span>Phone <span class="ncf-opt">(optional)</span></span>
            <div class="ncf-phone-group">
                <span class="ncf-phone-pre" style="color:var(--tx)">${phoneSvg}<span style="margin-left:6px">+91</span></span>
                <input name="phone" type="tel" placeholder="Enter 10-digit number">
            </div>
        </label>
        <label class="nsf-field"><span>Role preset <span class="nsf-req">*</span></span>
            <div class="um-ico-input">
                ${shieldSvg}
                <select name="preset" id="um-role-sel">
                    <option value="">Select a role</option>
                    ${Object.entries(PRESETS).map(([k, def]) => `<option value="${k}">${esc(def.label)}</option>`).join('')}
                </select>
            </div>
        </label>
        <p class="um-role-hint" id="um-role-hint">Choose a role to preview module access.</p>
        <div class="um-ft">
            <span class="nsf-req-note"><span class="nsf-req">*</span> Required fields</span>
            <div class="um-ft-acts">
                <button type="button" class="mpd-btn mpd-btn-out" data-act="close">Cancel</button>
                <button type="submit" class="mpd-btn mpd-btn-pri">${userPlusSvg} Create user</button>
            </div>
        </div>
    </form>`);
}

let USR_TAB = 'all';
let USR_Q = '';
let USR_ACCESS = 'all';

function usrOpenMenu(btn, uid) {
    const existing = $('#sm-row-menu');
    if (existing) {
        const same = existing.dataset.id === 'usr-' + uid;
        existing.remove();
        if (same) return;
    }
    const u = (S.users || []).find(x => x.id === uid);
    if (!u) return;
    const isActive = u.status === 'Active';
    const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;

    const menu = document.createElement('div');
    menu.id = 'sm-row-menu';
    menu.className = 'sm-menu';
    menu.dataset.id = 'usr-' + uid;
    menu.innerHTML = `
        <button type="button" data-act="nav" data-p="users/${esc(u.id)}">${editSvg} Edit permissions</button>
        <button type="button" data-act="usr-toggle-status" data-id="${esc(u.id)}">${shieldSvg} ${isActive ? 'Deactivate user' : 'Activate user'}</button>
    `;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    const mw = 200;
    const mh = menu.offsetHeight || 100;
    menu.style.left = Math.max(12, Math.min(r.right - mw, innerWidth - mw - 12)) + 'px';
    menu.style.top = (r.bottom + mh + 12 > innerHeight ? Math.max(12, r.top - mh - 6) : r.bottom + 6) + 'px';
}

function usersListPage() {
    const allUsers = S.users || [];
    const activeCount = allUsers.filter(u => u.status === 'Active').length;
    const inactiveCount = allUsers.length - activeCount;

    const modCount = u => {
        const p = u.permissions || {};
        return MODULE_DEFS.filter(m => p[m.id] && p[m.id].enabled).length;
    };
    const fullCount = allUsers.filter(u => modCount(u) === MODULE_DEFS.length).length;
    const partialCount = allUsers.length - fullCount;

    const term = USR_Q.toLowerCase().trim();
    const rows = allUsers.filter(u => {
        const isActive = u.status === 'Active';
        if (USR_TAB === 'active' && !isActive) return false;
        if (USR_TAB === 'inactive' && isActive) return false;
        const mc = modCount(u);
        if (USR_ACCESS === 'full' && mc !== MODULE_DEFS.length) return false;
        if (USR_ACCESS === 'partial' && (mc === MODULE_DEFS.length || mc === 0)) return false;
        if (USR_ACCESS === 'none' && mc !== 0) return false;
        if (term) {
            const hay = [u.name, u.email, u.phone, u.preset, u.status].join(' ').toLowerCase();
            if (!hay.includes(term)) return false;
        }
        return true;
    });

    const userShieldSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M2 20c0-3.5 3.1-6 7-6 1 0 2 .2 2.9.5"/><path d="M19 13.5c0 2.6-1.9 4.5-3.5 5.2-1.6-.7-3.5-2.6-3.5-5.2v-2.2L15.5 10l3.5 1.3v2.2Z"/></svg>`;
    const userPlusSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-3.5 3.1-6 7-6s7 2.5 7 6M19 8v6M16 11h6"/></svg>`;
    const editSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
    const moreSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;
    const backSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`;
    const slidersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2" fill="var(--bg,#fff)"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2" fill="var(--bg,#fff)"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="10" cy="18" r="2" fill="var(--bg,#fff)"/></svg>`;
    const phoneSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const clockSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    const usersSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
    const layersSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
    const avClasses = ['cul-av-0', 'cul-av-2', 'cul-av-4', 'cul-av-3', 'cul-av-1', 'cul-av-5'];

    const tabs = [
        { id: 'all', label: 'All users', cnt: allUsers.length },
        { id: 'active', label: 'Active', cnt: activeCount },
        { id: 'inactive', label: 'Inactive', cnt: inactiveCount }
    ];

    return `<div class="pg acp-page usr-list-page">
    <div class="usr-mob-bar">
        <button type="button" class="usr-mob-back" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
        <div class="usr-mob-hd-txt">
            <h1>User permissions</h1>
            <p>${allUsers.length} staff &middot; ${fullCount} full access &middot; ${partialCount} partial</p>
        </div>
        <button type="button" class="usr-mob-add" data-act="user-new">+ Add user</button>
    </div>

    <div class="usr-mob-search-row">
        <div class="usr-mob-search">
            ${ic('search')}
            <input id="usr-mob-search-input" type="text" placeholder="Search name, email or phone" value="${esc(USR_Q)}" aria-label="Search users">
        </div>
        <button type="button" class="usr-mob-filter-btn${USR_ACCESS !== 'all' ? ' on' : ''}" data-usr-filter-open="1" aria-label="Filter by access level">${slidersSvg}</button>
    </div>

    <div class="usr-mob-tabs" role="tablist">
        ${tabs.map(t => `<button type="button" class="usr-mob-tab${USR_TAB === t.id ? ' on' : ''}" data-act="usr-tab" data-v="${t.id}" role="tab" aria-selected="${USR_TAB === t.id}">
            <span>${t.label}</span>
            <span class="usr-mob-tab-cnt">${t.cnt}</span>
        </button>`).join('')}
    </div>

    <div class="usr-mob-list">
        ${rows.map((u, idx) => {
            const mc = modCount(u);
            const isFull = mc === MODULE_DEFS.length;
            const isActive = u.status === 'Active';
            const chipCls = isFull ? 'full' : (mc === 0 ? 'none' : 'partial');
            const chipTxt = isFull ? 'Full access' : (mc === 0 ? 'No access' : `${mc}/${MODULE_DEFS.length} modules`);
            return `<div class="usr-mob-card" data-act="nav" data-p="users/${esc(u.id)}">
                <span class="usr-mob-av ${avClasses[idx % avClasses.length]}">${esc(ini(u.name))}</span>
                <div class="usr-mob-cbody">
                    <div class="usr-mob-ctop">
                        <b class="usr-mob-cname">${esc(u.name)}</b>
                        <div class="usr-mob-cright" onclick="event.stopPropagation()">
                            <span class="usr-mob-status ${isActive ? 'act' : 'inact'}">${esc(u.status || 'Active')}</span>
                            <button type="button" class="usr-mob-more" data-act="usr-more" data-id="${esc(u.id)}" aria-label="More actions">${moreSvg}</button>
                        </div>
                    </div>
                    <div class="usr-mob-email">${esc(u.email)}</div>
                    <div class="usr-mob-phone">${phoneSmSvg}<span>${esc(u.phone || '—')}</span></div>
                    <div class="usr-mob-cfoot">
                        <span class="usr-mob-chip ${chipCls}">${isFull ? usersSmSvg : layersSmSvg}<span>${chipTxt}</span></span>
                        <span class="usr-mob-time">${clockSmSvg}<span>${esc(u.lastLogin || 'Never')}</span></span>
                    </div>
                </div>
            </div>`;
        }).join('') || `<div class="usr-mob-empty">No staff members matching these filters.</div>`}
    </div>

    <div class="ntp-hd">
        <div class="ntp-hd-left">
            <span class="ntp-hd-ico">${userShieldSvg}</span>
            <div>
                <h1>User permissions</h1>
                <p>${allUsers.length} staff ${allUsers.length === 1 ? 'member' : 'members'} &bull; ${fullCount} full access &bull; ${partialCount} partial access</p>
            </div>
        </div>
        <button type="button" class="mpd-btn mpd-btn-pri" data-act="user-new">${userPlusSvg} Add user</button>
    </div>

    <div class="acp-card">
        <div class="cul-toolbar">
            <div class="ntp-tabs" role="tablist">
                ${tabs.map(t => `<button type="button" class="ntp-tab${USR_TAB === t.id ? ' on' : ''}" data-act="usr-tab" data-v="${t.id}" role="tab" aria-selected="${USR_TAB === t.id}">
                    <span>${t.label}</span>
                    <span class="ntp-tab-cnt">${t.cnt}</span>
                </button>`).join('')}
            </div>
            <div class="cul-tools-right">
                <div class="cul-search">
                    ${ic('search')}
                    <input id="usr-search-input" type="text" placeholder="Search name, email or phone" value="${esc(USR_Q)}" aria-label="Search users">
                </div>
                <select id="usr-access-sel" class="cul-loc-sel" aria-label="Filter by access level">
                    <option value="all"${USR_ACCESS === 'all' ? ' selected' : ''}>All access levels</option>
                    <option value="full"${USR_ACCESS === 'full' ? ' selected' : ''}>Full access</option>
                    <option value="partial"${USR_ACCESS === 'partial' ? ' selected' : ''}>Partial access</option>
                    <option value="none"${USR_ACCESS === 'none' ? ' selected' : ''}>No access</option>
                </select>
            </div>
        </div>

        <div class="sm-tbl-wrap">
            <table class="sm-tbl">
                <thead>
                    <tr>
                        <th>Staff member</th>
                        <th>Mobile</th>
                        <th>Module access</th>
                        <th>Last login</th>
                        <th>Status</th>
                        <th style="text-align:right;width:128px">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows.map((u, idx) => `<tr data-act="nav" data-p="users/${esc(u.id)}">
                        <td data-label="Staff member">
                            <div class="cul-name-cell">
                                <span class="cul-av ${avClasses[idx % avClasses.length]}">${esc(ini(u.name))}</span>
                                <div>
                                    <b class="acp-pri">${esc(u.name)}</b>
                                    <span class="acp-sub">${esc(u.email)}</span>
                                </div>
                            </div>
                        </td>
                        <td data-label="Mobile" style="white-space:nowrap">${esc(u.phone || '—')}</td>
                        <td data-label="Module access">${userPermSummary(u)}</td>
                        <td data-label="Last login" style="color:var(--mu);white-space:nowrap">${esc(u.lastLogin || 'Never')}</td>
                        <td data-label="Status">${B(u.status)}</td>
                        <td data-label="Actions" style="text-align:right" onclick="event.stopPropagation()">
                            <span style="display:inline-flex;align-items:center;gap:4px">
                                <button type="button" class="pd-act-link" style="display:inline-flex;align-items:center;gap:5px" data-act="nav" data-p="users/${esc(u.id)}">${editSvg} Edit</button>
                                <button type="button" class="sm-more-btn" data-act="usr-more" data-id="${esc(u.id)}" aria-label="More actions">${moreSvg}</button>
                            </span>
                        </td>
                    </tr>`).join('') || `<tr><td colspan="6" class="empty" style="padding:36px 16px">No staff members matching these filters.</td></tr>`}
                </tbody>
            </table>
        </div>
    </div>
</div>`;
}

if (!window._usrMobBound) {
    window._usrMobBound = true;
    document.addEventListener('click', e => {
        const tabBtn = e.target.closest('[data-upm-tab]');
        if (tabBtn) {
            const tab = tabBtn.dataset.upmTab === 'modules' ? 'modules' : 'roles';
            window.UPM_MOB_TAB = tab;
            document.querySelectorAll('.upm-mob-tab').forEach(b => {
                const on = b.dataset.upmTab === tab;
                b.classList.toggle('on', on);
                b.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            const rSec = document.querySelector('.upm-mob-sec-roles');
            const mSec = document.querySelector('.upm-mob-sec-mods');
            if (rSec) rSec.classList.toggle('upm-mob-hide', tab !== 'roles');
            if (mSec) mSec.classList.toggle('upm-mob-hide', tab !== 'modules');
            return;
        }
        const chev = e.target.closest('.upm-mob-chev');
        if (chev) {
            const tr = chev.closest('tr');
            if (tr) tr.classList.toggle('upm-mob-collapsed');
            return;
        }
        const fBtn = e.target.closest('[data-usr-filter-open]');
        if (fBtn) {
            e.stopPropagation();
            const existing = document.getElementById('usr-mob-filter-pop');
            if (existing) { existing.remove(); return; }
            const pop = document.createElement('div');
            pop.id = 'usr-mob-filter-pop';
            pop.className = 'sm-menu usr-mob-filter-pop';
            const opts = [
                { v: 'all', label: 'All access levels' },
                { v: 'full', label: 'Full access' },
                { v: 'partial', label: 'Partial access' },
                { v: 'none', label: 'No access' }
            ];
            pop.innerHTML = opts.map(o => `<button type="button" data-usr-access-pick="${o.v}" class="${USR_ACCESS === o.v ? 'on' : ''}">${esc(o.label)}</button>`).join('');
            document.body.appendChild(pop);
            const r = fBtn.getBoundingClientRect();
            const pw = 190;
            pop.style.left = Math.max(12, Math.min(r.right - pw, innerWidth - pw - 12)) + 'px';
            pop.style.top = (r.bottom + 8) + 'px';
            return;
        }
        const pick = e.target.closest('[data-usr-access-pick]');
        if (pick) {
            USR_ACCESS = pick.dataset.usrAccessPick || 'all';
            const pop = document.getElementById('usr-mob-filter-pop');
            if (pop) pop.remove();
            render(true);
            return;
        }
        const pop = document.getElementById('usr-mob-filter-pop');
        if (pop && !e.target.closest('#usr-mob-filter-pop')) pop.remove();
    });
    document.addEventListener('input', e => {
        if (e.target && e.target.id === 'usr-mob-search-input') {
            USR_Q = e.target.value;
            const pos = e.target.selectionStart;
            render(true);
            const ni = document.getElementById('usr-mob-search-input');
            if (ni) {
                ni.focus();
                try { ni.setSelectionRange(pos, pos); } catch (_) {}
            }
        }
    });
}
