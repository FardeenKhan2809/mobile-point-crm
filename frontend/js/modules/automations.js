"use strict";

function renderWABubble(tpl, customVars, inPhone) {
    if (!customVars) customVars = {};
    const store = S.set.store || 'Mobile Point AC Care';
    const phone = S.set.phone || '+91 98250 00000';
    const addr = S.set.addr || 'Shop 12-14, Alkapuri Arcade, Vadodara';
    const cName = customVars.customer_name || 'Amit Sharma';
    const brand = customVars.brand || 'Daikin';
    const model = customVars.model || 'FTKF35TV16U';
    const sn = customVars.serial_number || 'DK-71001-B';
    const pDate = customVars.purchase_date || fd(D(-90));
    const iDate = customVars.install_date || fd(D(-88));
    const s1Date = customVars.srv1_date || fd(D(30));
    const s2Date = customVars.srv2_date || fd(D(240));
    const dDate = customVars.due_date || fd(D(14));

    let body = (tpl.body || '')
        .replace(/\{\{customer_name\}\}/g, cName)
        .replace(/\{\{name\}\}/g, cName)
        .replace(/\{\{store_name\}\}/g, store)
        .replace(/\{\{store\}\}/g, store)
        .replace(/\{\{shop_phone\}\}/g, phone)
        .replace(/\{\{phone\}\}/g, phone)
        .replace(/\{\{store_address\}\}/g, addr)
        .replace(/\{\{brand\}\}/g, brand)
        .replace(/\{\{model\}\}/g, model)
        .replace(/\{\{serial_number\}\}/g, sn)
        .replace(/\{\{sn\}\}/g, sn)
        .replace(/\{\{purchase_date\}\}/g, pDate)
        .replace(/\{\{install_date\}\}/g, iDate)
        .replace(/\{\{installDate\}\}/g, iDate)
        .replace(/\{\{srv1_date\}\}/g, s1Date)
        .replace(/\{\{srv2_date\}\}/g, s2Date)
        .replace(/\{\{due_date\}\}/g, dDate)
        .replace(/\{\{date\}\}/g, dDate);

    if (Array.isArray(tpl.variableMap) && tpl.variableMap.length) {
        const sampleByKey = {
            'customer.name': cName,
            'customer.phone': phone,
            'sale.brand': brand,
            'sale.model': model,
            'sale.sn': sn,
            'sale.date': pDate,
            'sale.installDate': iDate,
            'sale.srv1Date': s1Date,
            'sale.srv2Date': s2Date,
            'store.name': store,
            'store.phone': phone,
            'store.address': addr,
            'store.branch': store
        };
        body = body.replace(/\{\{(\d+)\}\}/g, (m, idx) => {
            const key = tpl.variableMap[parseInt(idx, 10) - 1];
            return (key && sampleByKey[key]) ? sampleByKey[key] : m;
        });
    }

    let htmlBody = esc(body)
        .replace(/\*(.*?)\*/g, '<b>$1</b>')
        .replace(/\n/g, '<br>');

    const btns = (tpl.buttons || []).map(b => {
        const iconSvg = b.type === 'PHONE_NUMBER'
            ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
            : b.type === 'URL'
            ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
            : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h10a5 5 0 0 1 5 5v2M3 10l6-6M3 10l6 6"/></svg>';
        return `<div class="wa-btn-pill">${iconSvg}<span>${esc(b.text)}</span></div>`;
    }).join('');

    const bubbleInner = `<div class="wa-bubble">
        ${tpl.header ? `<div class="wa-bubble-h">${esc(tpl.header)}</div>` : ''}
        <div>${htmlBody}</div>
        ${tpl.footer ? `<div style="font-size:11px;color:rgba(0,0,0,.5);margin-top:6px">${esc(tpl.footer)}</div>` : ''}
        <div class="wa-bubble-meta">
            <span>10:42 AM</span>
            <svg width="15" height="10" viewBox="0 0 16 11" fill="none"><path d="M11.05 1L5.5 6.55L4.45 5.5" stroke="#53bdeb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 1L9.45 6.55L8.4 5.5" stroke="#53bdeb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 5.5L4.45 9L9.5 3.95" stroke="#53bdeb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
    </div>
    ${btns}`;

    if (inPhone) {
        return `<div class="wa-phone-mockup">
            <div class="wa-phone-h">
                <div style="display:flex;align-items:center;gap:10px">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    <div style="width:34px;height:34px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px">MP</div>
                    <div>
                        <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:4px">
                            ${esc(store)}
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="#10b981"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                        </div>
                        <div style="font-size:11px;opacity:.85">Official Business Account · Online</div>
                    </div>
                </div>
                <div style="display:flex;gap:12px;opacity:.9">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </div>
            </div>
            <div class="wa-chat-wrap" style="border-radius:0;border:none;max-width:100%;min-height:360px">
                <div style="text-align:center;margin-bottom:8px">
                    <span style="background:rgba(0,0,0,.08);padding:3px 10px;border-radius:6px;font-size:10.5px;font-weight:600;color:var(--mu)">TODAY</span>
                </div>
                ${bubbleInner}
            </div>
        </div>`;
    }

    return `<div class="wa-chat-wrap">${bubbleInner}</div>`;
}

const WA_EVENTS = {
    '': {
        label: 'None (Seasonal / Offer / Broadcast)',
        short: '',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    customer_created: {
        label: 'New customer added',
        short: 'New customer',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    sale_created: {
        label: 'AC purchased',
        short: 'AC purchased',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{brand}}', 'AC brand'],
            ['{{model}}', 'Model'],
            ['{{serial_number}}', 'Serial number'],
            ['{{install_date}}', 'Install date'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    srv1_due: {
        label: '1st service reminder',
        short: '1st service',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{brand}}', 'AC brand'],
            ['{{model}}', 'Model'],
            ['{{serial_number}}', 'Serial number'],
            ['{{due_date}}', 'Due date'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    },
    srv2_due: {
        label: '2nd service reminder',
        short: '2nd service',
        vars: [
            ['{{customer_name}}', 'Customer name'],
            ['{{brand}}', 'AC brand'],
            ['{{model}}', 'Model'],
            ['{{serial_number}}', 'Serial number'],
            ['{{due_date}}', 'Due date'],
            ['{{store_name}}', 'Store name'],
            ['{{shop_phone}}', 'Store phone']
        ]
    }
};

function waVarChipsHtml(eventKey) {
    const def = WA_EVENTS[eventKey] || WA_EVENTS[''];
    return def.vars.map(([tag, lbl]) => `<button type="button" class="ct-var-chip" data-act="wa-var-pill" data-tag="${tag}">${mpPlusIco}${lbl}</button>`).join('');
}

function waEventLabel(eventKey) {
    return (WA_EVENTS[eventKey] && WA_EVENTS[eventKey].short) || '';
}

function tplBtnRowHtml(btn, idx) {
    const type = btn.type || 'QUICK_REPLY';
    const text = btn.text || '';
    const val = btn.value || '';
    const isUrl = type === 'URL';
    const isPhone = type === 'PHONE_NUMBER';
    return `<div class="ct-btn-row" data-idx="${idx}">
        <select class="ct-btn-type" aria-label="Button type">
            <option value="QUICK_REPLY"${type === 'QUICK_REPLY' ? ' selected' : ''}>Quick reply</option>
            <option value="PHONE_NUMBER"${type === 'PHONE_NUMBER' ? ' selected' : ''}>Phone call</option>
            <option value="URL"${type === 'URL' ? ' selected' : ''}>Website URL</option>
        </select>
        <input class="ct-btn-text" placeholder="Button label" value="${esc(text)}" maxlength="25">
        <input class="ct-btn-val${(isUrl || isPhone) ? '' : ' ct-hidden'}" placeholder="${isUrl ? 'https://example.com' : '+91 9XXXXXXXXX'}" value="${esc(val)}">
        <button type="button" class="au-del-btn ct-btn-rm" data-act="wa-rm-tpl-btn" title="Remove button" aria-label="Remove button">${ic('trash')}</button>
    </div>`;
}

function collectTplButtons() {
    const rows = [...document.querySelectorAll('#tpl-btn-list .ct-btn-row')];
    const out = [];
    rows.forEach(row => {
        const type = row.querySelector('.ct-btn-type')?.value || 'QUICK_REPLY';
        const text = (row.querySelector('.ct-btn-text')?.value || '').trim();
        const val = (row.querySelector('.ct-btn-val')?.value || '').trim();
        if (!text) return;
        const item = { type, text };
        if (type === 'PHONE_NUMBER') item.phone_number = val || S.set.phone || '';
        if (type === 'URL') item.url = val || 'https://mobilepoint.in';
        out.push(item);
    });
    return out;
}

function newTemplatePage() {
    const dummy = {
        header: 'Special AC Care Alert',
        body: 'Hello {{customer_name}}, gentle reminder from {{store_name}}: Ensure your {{brand}} AC (S/N: {{serial_number}}) is ready for optimal cooling. Call {{shop_phone}} to book your OEM technician visit!',
        footer: 'Mobile Point AC Care • Authorized Sales & Support',
        buttons: [
            { type: 'QUICK_REPLY', text: 'Confirm Service' },
            { type: 'PHONE_NUMBER', text: 'Call Support' }
        ]
    };

    const fileSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`;
    const msgSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
    const layersSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>`;
    const replySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17 4 12l5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>`;
    const phoneSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const eyeSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const waIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;

    return `<div class="pg nsf-page">
        <div class="nsf-top">
            <button type="button" class="nb-back" data-act="nav" data-p="automations">${ic('arrowLeft')} Back to templates</button>
            <div class="ct-hd">
                <h1>Create template</h1>
                <div class="ct-hd-acts">
                    <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="automations">Cancel</button>
                    <button type="button" class="mpd-btn mpd-btn-pri" data-act="wa-submit-tpl">${ic('check')} Save template</button>
                </div>
            </div>
        </div>

        <div class="ct-grid">
            <div class="ct-left">
                <section class="nsf-card">
                    <div class="nb-sec-t">${fileSvg}<h2>Template details</h2></div>
                    <label class="nsf-field"><span>Template name</span>
                        <input id="tpl-name" placeholder="e.g. ac_service_reminder" value="ac_service_special_offer">
                    </label>
                    <div class="nsf-row2">
                        <label class="nsf-field"><span>Category</span>
                            <select id="tpl-cat">
                                <option value="UTILITY" selected>Utility (Service &amp; Care)</option>
                                <option value="MARKETING">Marketing (Promotions)</option>
                                <option value="AUTHENTICATION">Authentication (OTP)</option>
                            </select>
                        </label>
                        <label class="nsf-field"><span>Language</span>
                            <select id="tpl-lang">
                                <option value="en_US" selected>English (en_US)</option>
                                <option value="hi_IN">Hindi (hi_IN)</option>
                                <option value="gu_IN">Gujarati (gu_IN)</option>
                            </select>
                        </label>
                    </div>
                    <div class="nsf-row2">
                        <label class="nsf-field"><span>Event</span>
                            <select id="tpl-event">
                                ${Object.entries(WA_EVENTS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}
                            </select>
                        </label>
                        <label class="nsf-field ct-hidden" id="tpl-lead-wrap"><span>Days before due date</span>
                            <input id="tpl-lead" type="number" min="0" max="90" value="14" placeholder="e.g. 14">
                        </label>
                    </div>
                </section>

                <section class="nsf-card">
                    <div class="nb-sec-t">${msgSvg}<h2>Message content</h2></div>
                    <label class="nsf-field"><span>Header <span class="ncf-opt">(optional)</span></span>
                        <input id="tpl-hdr" placeholder="e.g. AC Maintenance Alert" value="Special AC Care Alert">
                    </label>
                    <div class="nsf-field">
                        <div class="ct-body-hd">
                            <span>Body</span>
                        </div>
                        <textarea id="tpl-body" rows="4">Hello {{customer_name}}, gentle reminder from {{store_name}}: Ensure your {{brand}} AC (S/N: {{serial_number}}) is ready for optimal cooling. Call {{shop_phone}} to book your OEM technician visit!</textarea>
                        <div class="ct-var-bar" id="tpl-var-bar">
                            ${waVarChipsHtml('')}
                        </div>
                    </div>
                    <label class="nsf-field"><span>Footer <span class="ncf-opt">(optional)</span></span>
                        <input id="tpl-ftr" placeholder="e.g. Mobile Point AC Care" value="Mobile Point AC Care • Authorized Sales &amp; Support">
                    </label>
                </section>

                <section class="nsf-card">
                    <div class="nsf-card-hd">
                        <div class="nb-sec-t">${layersSvg}<h2>Action buttons</h2></div>
                        <button type="button" class="mpd-btn mpd-btn-out ct-add-btn" data-act="wa-add-tpl-btn">${mpPlusIco} Add button</button>
                    </div>
                    <div class="ct-btn-list" id="tpl-btn-list">
                        ${tplBtnRowHtml({ type: 'QUICK_REPLY', text: 'Confirm Service' }, 0)}
                        ${tplBtnRowHtml({ type: 'PHONE_NUMBER', text: 'Call Support', value: S.set.phone || '' }, 1)}
                    </div>
                    <p class="ct-sample-note">Up to 10 buttons total (max 1 phone call, max 2 website URLs).</p>
                </section>
            </div>

            <div class="ct-right">
                <section class="nsf-card">
                    <div class="nsf-card-hd">
                        <div class="nb-sec-t">${waIcon}<h2>WhatsApp preview</h2></div>
                        <span class="nb-live-pill"><i></i>Live</span>
                    </div>
                    <div class="nb-wa-frame" id="tpl-live-phone-preview">
                        ${renderWABubble(dummy, {}, true)}
                    </div>
                    <div class="nb-preview-as">
                        <span class="nb-preview-as-lbl">${eyeSvg}<span>Preview as</span></span>
                        <select id="tpl-preview-cust" aria-label="Preview customer">
                            ${(S.customers || []).map(cx => `<option value="${cx.id}">${esc(cx.name)}</option>`).join('')}
                        </select>
                    </div>
                    <p class="ct-sample-note">Sample customer details appear in the preview.</p>
                </section>
            </div>
        </div>
    </div>`;
}

function newBroadcastPage(preselectedTplId) {
    const tpls = (S.templates || []).filter(t => t.status === 'APPROVED');
    const selectedTplId = preselectedTplId || (tpls[0] ? tpls[0].id : '');
    const currentTpl = tpls.find(t => t.id === selectedTplId) || tpls[0] || { header: 'AC Service Alert', body: 'Service reminder' };
    const previewCust = S.customers[0] || { name: 'Amit Sharma' };

    const megaSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`;
    const clockSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    const checkCircle = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z"/></svg>`;
    const eyeSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;

    return `<div class="pg nsf-page">
        <div class="nsf-top">
            <button type="button" class="nb-back" data-act="nav" data-p="automations">${ic('arrowLeft')} Back to campaigns</button>
            <div class="nsf-title-row">
                <h1>New broadcast</h1>
            </div>
        </div>

        <div class="nb-grid">
            <section class="nsf-card">
                <div class="nb-sec-t">${megaSvg}<h2>Campaign details</h2></div>

                <label class="nsf-field"><span>Campaign name</span>
                    <input id="camp-name" placeholder="e.g. Summer Free Service Drive 2026" value="AC Service Drive ${fd(D(0))}">
                </label>

                <label class="nsf-field"><span>Message template</span>
                    <select id="camp-tpl">
                        ${tpls.map(t => `<option value="${t.id}" ${t.id === selectedTplId ? 'selected' : ''}>${esc(t.name)} (${esc(t.cat)})</option>`).join('')}
                    </select>
                </label>

                <div class="nb-div"></div>

                <div class="nb-sec-t">${ic('users')}<h2>Audience</h2></div>

                <select id="camp-aud" aria-label="Target audience">
                    <option value="all">All registered customers (${S.customers.length})</option>
                    <option value="srv1_due">1st AC Service Due (Next 30 Days)</option>
                    <option value="srv2_due">2nd AC Service Due (Next 30 Days)</option>
                    <option value="brand_daikin">Daikin AC Owners</option>
                    <option value="brand_voltas">Voltas AC Owners</option>
                    <option value="brand_hitachi">Hitachi AC Owners</option>
                    <option value="alkapuri">Alkapuri Locality Customers</option>
                </select>

                <div class="nb-elig-row" id="camp-matched-info">
                    <span class="nb-elig-left">${checkCircle}<span><b>${S.customers.length}</b> eligible recipients</span></span>
                    <button type="button" class="pd-act-link" data-act="nav" data-p="customers">View recipients</button>
                </div>

                <div class="nb-div"></div>

                <div class="nb-sec-t">${clockSvg}<h2>Delivery settings</h2></div>

                <div class="nsf-row2">
                    <label class="nsf-field"><span>Timing</span>
                        <select id="camp-sched">
                            <option value="now" selected>Send immediately</option>
                            <option value="sched">Schedule tomorrow 10:00 AM</option>
                        </select>
                    </label>
                    <label class="nsf-field"><span>Dispatch rate</span>
                        <select id="camp-throttle">
                            <option value="safe" selected>Standard (30 messages/min)</option>
                            <option value="fast">High speed (100 messages/min)</option>
                        </select>
                    </label>
                </div>

                <div class="nb-acts">
                    <button type="button" class="mpd-btn mpd-btn-out" data-act="nav" data-p="automations">Cancel</button>
                    <button type="button" class="mpd-btn mpd-btn-pri" data-act="wa-launch-camp-page">${ic('send')} Launch broadcast</button>
                </div>
            </section>

            <section class="nsf-card">
                <div class="nsf-card-hd">
                    <h2 style="font-size:18px;font-weight:700;margin:0">WhatsApp preview</h2>
                    <span class="nb-live-pill"><i></i>Live</span>
                </div>
                <div class="nb-wa-frame" id="camp-live-preview">
                    ${renderWABubble(currentTpl, { name: previewCust.name }, true)}
                </div>
                <div class="nb-preview-as">
                    <span class="nb-preview-as-lbl">${eyeSvg}<span>Preview as</span></span>
                    <select id="camp-preview-cust" aria-label="Preview customer">
                        ${(S.customers || []).map(cx => `<option value="${cx.id}">${esc(cx.name)}</option>`).join('')}
                    </select>
                </div>
            </section>
        </div>
    </div>`;
}

function renderWhatsAppAccountSetup(isSubPage) {
    const wa = S.whatsapp || {
        connected: true,
        phone: '+91 98250 12345',
        displayName: S.set.store,
        category: 'Air Conditioner Sales & Services',
        locality: 'Alkapuri, Vadodara',
        qualityRating: 'HIGH',
        dailyLimit: '10,000 / day (Tier 2)',
        lastSync: 'Just now'
    };
    const isCustom = V.waMode === 'custom';

    const statusBanner = wa.connected ? `<div class="panel pad" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
            <div style="width:38px;height:38px;border-radius:10px;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;flex:none">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <b>${esc(wa.displayName || S.set.store)}</b>
                    <span class="b ok">${ic('check')} Connected</span>
                    <span class="mu" style="font-size:12.5px">${esc(wa.phone)}</span>
                </div>
            </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
            <button class="btn sm" data-act="wa-acc-ping">${ic('refresh')} Ping Test</button>
            <button class="btn sm" data-act="wa-acc-disc" style="color:var(--er)">Disconnect</button>
        </div>
    </div>` : `<div class="panel pad" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
            <div style="width:38px;height:38px;border-radius:10px;background:var(--sf);color:var(--er);display:flex;align-items:center;justify-content:center;flex:none;border:1px solid var(--bd)">
                ${ic('zap')}
            </div>
            <div>
                <b>WhatsApp Gateway Disconnected</b>
                <div class="mu" style="font-size:12px">Enter store details below to activate WhatsApp messaging.</div>
            </div>
        </div>
    </div>`;

    const mainBody = `<div class="g g2">
        <div class="panel pad">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
                <div style="width:32px;height:32px;border-radius:8px;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;flex:none">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <div>
                    <b>Business Profile &amp; Number</b>
                </div>
            </div>

            <div class="fg">
                <label>Business Name
                    <input id="wa-acc-name" value="${esc(wa.displayName || S.set.store)}" placeholder="e.g. Mobile Point AC Care">
                </label>
                <label>WhatsApp Number
                    <input id="wa-acc-phone" value="${esc(wa.phone)}" placeholder="e.g. +91 98250 12345">
                </label>
                <label>Category
                    <select id="wa-acc-cat" class="shadcn-select">
                        <option value="Air Conditioner Sales &amp; Services" ${(!wa.category || wa.category === 'Air Conditioner Sales & Services') ? 'selected' : ''}>Air Conditioner Sales &amp; Services</option>
                        <option value="Consumer Electronics &amp; Appliances" ${wa.category === 'Consumer Electronics & Appliances' ? 'selected' : ''}>Consumer Electronics &amp; Appliances</option>
                        <option value="HVAC Technical Contracting" ${wa.category === 'HVAC Technical Contracting' ? 'selected' : ''}>HVAC Technical Contracting</option>
                        <option value="Multi-brand AC Showroom &amp; Spares" ${wa.category === 'Multi-brand AC Showroom & Spares' ? 'selected' : ''}>Multi-brand AC Showroom &amp; Spares</option>
                    </select>
                </label>
                <label>Locality / City
                    <input id="wa-acc-loc" value="${esc(wa.locality || 'Alkapuri, Vadodara')}" placeholder="e.g. Alkapuri, Vadodara">
                </label>

                <div>
                    <span class="mu" style="font-size:12px;font-weight:600;display:block;margin-bottom:8px">Connection Mode</span>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:8px">
                        <div class="wa-opt-card ${!isCustom ? 'selected' : ''}" data-act="wa-acc-toggle-mode" data-mode="direct">
                            <span class="wa-opt-radio"></span>
                            <div>
                                <b style="font-size:13px;display:block">Cloud Gateway</b>
                                <span class="mu" style="font-size:11px">Direct instant connection</span>
                            </div>
                        </div>
                        <div class="wa-opt-card ${isCustom ? 'selected' : ''}" data-act="wa-acc-toggle-mode" data-mode="custom">
                            <span class="wa-opt-radio"></span>
                            <div>
                                <b style="font-size:13px;display:block">Custom Meta API</b>
                                <span class="mu" style="font-size:11px">Own WABA &amp; API credentials</span>
                            </div>
                        </div>
                    </div>
                </div>

                ${isCustom ? `<div class="panel pad" style="background:var(--bg);margin-top:6px">
                    <label>WABA ID
                        <input id="wa-acc-waba" value="${esc(wa.wabaId || 'WABA-919825012345')}" placeholder="WABA-XXXXXXXXXXXX">
                    </label>
                    <label style="margin-top:8px">Phone Number ID
                        <input id="wa-acc-phoneid" value="${esc(wa.phoneId || '104829104928192')}" placeholder="Phone Number ID">
                    </label>
                    <label style="margin-top:8px">Access Token
                        <input id="wa-acc-token" type="password" value="${esc(wa.apiKey || 'wa_cloud_sec_9942a7b8e10d48f6820c7e2b144fae93')}" placeholder="Bearer Token">
                    </label>
                </div>` : ''}
            </div>

            <div class="acts" style="margin-top:18px">
                <button class="btn pri" data-act="wa-acc-save">${ic('check')} Save &amp; Connect</button>
                <button class="btn" data-act="wa-acc-ping">${ic('refresh')} Ping Test</button>
            </div>
        </div>

        <div class="panel pad" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px">
            <div>
                <b>Gateway Telemetry</b>
                <div class="panel pad" style="background:var(--sf);margin:12px 0 16px">
                    <div class="wa-status-row">
                        <span class="mu">Status</span>
                        <b style="color:#10b981;display:inline-flex;align-items:center;gap:6px">
                            <span class="wa-pulse"></span> Active
                        </b>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">Quality</span>
                        <b style="color:#10b981">${esc(wa.qualityRating || 'HIGH')}</b>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">Daily Limit</span>
                        <b>${esc(wa.dailyLimit || '10,000 / day')}</b>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">WABA ID</span>
                        <span class="tag-pill" style="font-family:monospace;font-size:11px">${esc(wa.wabaId || 'WABA-919825012345')}</span>
                    </div>
                    <div class="wa-status-row">
                        <span class="mu">Last Sync</span>
                        <b>${esc(wa.lastSync || 'Just now')}</b>
                    </div>
                </div>

                <b>Test Message</b>
                <div class="mu" style="font-size:12px;margin-bottom:8px">Send test ping to verify handset delivery</div>
                <div class="fg" style="margin-bottom:12px">
                    <label>Recipient Phone
                        <div style="display:flex;gap:8px">
                            <input id="wa-test-acc-phone" value="${esc(wa.phone || '+91 98250 12345')}" placeholder="+91 9XXXXXXXXX">
                            <button class="btn pri sm" data-act="wa-acc-send-test" style="flex:none">${ic('send')} Test</button>
                        </div>
                    </label>
                </div>
            </div>

            <div style="border-top:1px solid var(--bd);padding-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
                <span class="mu" style="font-size:11.5px">Cloud SLA: 99.9% Uptime</span>
                <button class="btn sm" data-act="wa-acc-disc" style="color:var(--er)">Disconnect</button>
            </div>
        </div>
    </div>`;

    if (isSubPage) {
        return `<div class="pg">
            <div class="ph">
                <div>
                    <button class="btn sm" data-act="nav" data-p="automations" style="margin-bottom:8px">${ic('arrowLeft')} Back</button>
                    <h1>WhatsApp Setup</h1>
                </div>
            </div>
            ${statusBanner}
            ${mainBody}
        </div>`;
    }

    return `<div>
        ${statusBanner}
        ${mainBody}
    </div>`;
}

function waAccountPage() {
    return renderWhatsAppAccountSetup(true);
}

function updateTplPageLivePreview() {
    const prevWrap = $('#tpl-live-phone-preview');
    if (!prevWrap) return;
    const hdr = ($('#tpl-hdr') ? $('#tpl-hdr').value : '').trim();
    const body = ($('#tpl-body') ? $('#tpl-body').value : '').trim();
    const ftr = ($('#tpl-ftr') ? $('#tpl-ftr').value : '').trim();
    const btns = collectTplButtons();

    const dummy = {
        header: hdr,
        body: body || 'Hello {{customer_name}}, this is a preview template.',
        footer: ftr,
        buttons: btns
    };
    prevWrap.innerHTML = renderWABubble(dummy, {}, true);
}

function updateCampPageAudience() {
    const sel = $('#camp-aud');
    const info = $('#camp-matched-info');
    if (!sel || !info) return;
    const v = sel.value;

    let matched = [];
    if (v === 'all') {
        matched = S.customers.map(c => c.name);
    } else if (v === 'srv1_due') {
        const sales = S.sales.filter(s => s.srv1Status !== 'Completed');
        matched = sales.map(s => s.custName);
    } else if (v === 'srv2_due') {
        const sales = S.sales.filter(s => s.srv2Status !== 'Completed');
        matched = sales.map(s => s.custName);
    } else if (v === 'brand_daikin') {
        matched = S.sales.filter(s => s.brand === 'Daikin').map(s => s.custName);
    } else if (v === 'brand_voltas') {
        matched = S.sales.filter(s => s.brand === 'Voltas').map(s => s.custName);
    } else if (v === 'brand_hitachi') {
        matched = S.sales.filter(s => s.brand === 'Hitachi').map(s => s.custName);
    } else if (v === 'alkapuri') {
        matched = S.customers.filter(c => (c.locality || '').toLowerCase().includes('alkapuri') || (c.address || '').toLowerCase().includes('alkapuri')).map(c => c.name);
    }

    const count = [...new Set(matched.filter(Boolean))].length;
    info.innerHTML = `<div><b>${count}</b> recipients selected</div>
    <span class="b ${count > 0 ? 'ok' : 'wa'}">${count > 0 ? 'Eligible' : 'None matched'}</span>`;
}

function updateCampPagePreview() {
    const sel = $('#camp-tpl');
    const prevWrap = $('#camp-live-preview');
    if (!sel || !prevWrap) return;
    const tpl = (S.templates || []).find(t => t.id === sel.value);
    const pcSel = $('#camp-preview-cust');
    const pc = pcSel ? cust(pcSel.value) : (S.customers || [])[0];
    if (tpl) {
        prevWrap.innerHTML = renderWABubble(tpl, pc ? { name: pc.name } : {}, true);
    }
}

function automationsPage() {
    if (!V.waTab) V.waTab = 'campaigns';
    if (!V.tplFilter) V.tplFilter = 'All';

    const totalCamps = (S.campaigns || []).length;
    const totalMsgsSent = (S.campaigns || []).reduce((acc, c) => acc + (c.sentCount || 0), 0);
    const totalDelivered = (S.campaigns || []).reduce((acc, c) => acc + (c.deliveredCount || 0), 0);
    const totalRead = (S.campaigns || []).reduce((acc, c) => acc + (c.readCount || 0), 0);
    const delPct = totalMsgsSent ? Math.round((totalDelivered / totalMsgsSent) * 100) : 0;
    const readPct = totalDelivered ? Math.round((totalRead / totalDelivered) * 100) : 0;

    const wa = S.whatsapp || { connected: true, phone: '+91 98250 12345', wabaId: 'WABA-919825012345', qualityRating: 'HIGH', dailyLimit: '10,000 / day (Tier 2)', lastSync: 'Just now' };

    const tabsBar = `<div class="au-tabs" role="tablist">
        <button type="button" class="au-tab${V.waTab === 'campaigns' ? ' on' : ''}" data-act="wa-tab" data-tab="campaigns" role="tab">${ic('send')} <span>Campaigns</span> <span class="au-tab-cnt">${totalCamps}</span></button>
        <button type="button" class="au-tab${V.waTab === 'templates' ? ' on' : ''}" data-act="wa-tab" data-tab="templates" role="tab">${ic('file')} <span>Templates</span> <span class="au-tab-cnt">${(S.templates || []).length}</span></button>
        <button type="button" class="au-tab${V.waTab === 'workflows' ? ' on' : ''}" data-act="wa-tab" data-tab="workflows" role="tab">${ic('zap')} <span>Triggers</span> <span class="au-tab-cnt">${(S.automations || []).length}</span></button>
    </div>`;

    let content = '';

    if (V.waTab === 'campaigns') {
        const kpis = `<div class="au-kpis">
            <div class="au-kpi">
                <span class="au-kpi-lbl">Total Broadcasts</span>
                <b class="au-kpi-val">${totalCamps}</b>
                <span class="au-kpi-pill">All time</span>
            </div>
            <div class="au-kpi">
                <span class="au-kpi-lbl">Messages Sent</span>
                <b class="au-kpi-val">${totalMsgsSent.toLocaleString('en-IN')}</b>
                <span class="au-kpi-pill ok">${totalDelivered} delivered</span>
            </div>
            <div class="au-kpi">
                <span class="au-kpi-lbl">Delivery Rate</span>
                <b class="au-kpi-val">${delPct}%</b>
                <span class="au-kpi-pill ok">Standard SLA</span>
            </div>
            <div class="au-kpi">
                <span class="au-kpi-lbl">Read Rate</span>
                <b class="au-kpi-val">${readPct}%</b>
                <span class="au-kpi-pill info">Read verified</span>
            </div>
        </div>`;

        const campsList = (S.campaigns || []).map(c => {
            const tpl = (S.templates || []).find(t => t.id === c.tplId || t.name === c.tplName) || { name: c.tplName || 'Template' };
            const pct = c.sentCount ? Math.round((c.deliveredCount / c.sentCount) * 100) : 0;
            const rPct = c.deliveredCount ? Math.round((c.readCount / c.deliveredCount) * 100) : 0;
            return `<tr>
                <td data-label="Campaign">
                    <b style="display:block;font-size:14.5px;color:var(--tx)">${esc(c.name)}</b>
                    <small class="mu" style="display:block;white-space:normal">${esc(c.createdAt)}</small>
                </td>
                <td data-label="Template"><span class="au-code-pill">${esc(tpl.name)}</span></td>
                <td data-label="Segment"><span class="au-seg-pill">${esc(c.audience || 'Target Segment')}</span></td>
                <td data-label="Dispatched"><b>${c.sentCount || 0}</b></td>
                <td data-label="Delivered"><span class="au-deliv">${c.deliveredCount || 0}<small>(${pct}%)</small></span></td>
                <td data-label="Read"><span class="au-read">${c.readCount || 0}<small>(${rPct}%)</small></span></td>
                <td data-label="Status"><span class="au-status-pill">${esc(c.status || 'Completed')}</span></td>
                <td data-label="Actions">
                    <div class="au-acts">
                        <button type="button" class="au-prev-btn" data-act="wa-preview-tpl" data-id="${tpl.id || ''}" title="Preview">${ic('send')} Preview</button>
                        <button type="button" class="au-del-btn" data-act="wa-del-camp" data-id="${c.id}" title="Delete" aria-label="Delete campaign">${ic('trash')}</button>
                    </div>
                </td>
            </tr>`;
        }).join('');

        content = `${kpis}
        <div class="au-card">
            <div class="au-card-hd">
                <h2>Broadcast History</h2>
                <button type="button" class="mpd-btn mpd-btn-pri" style="height:36px;padding:0 14px;font-size:13.5px" data-act="nav" data-p="automations/broadcasts/new">${ic('send')} New Broadcast</button>
            </div>
            <div class="au-tbl-wrap">
                <table class="au-tbl">
                    <thead>
                        <tr>
                            <th>Campaign</th>
                            <th>Template</th>
                            <th>Segment</th>
                            <th>Dispatched</th>
                            <th>Delivered</th>
                            <th>Read</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>${campsList || '<tr><td colspan="8" style="text-align:center;padding:28px" class="mu">No campaigns launched yet.</td></tr>'}</tbody>
                </table>
            </div>
        </div>`;
    } else if (V.waTab === 'templates') {
        const filterCat = V.tplCat || 'all';
        const filterSt = V.tplStatus || 'all';
        const term = (V.tplQ || '').toLowerCase().trim();

        const filteredTpls = (S.templates || []).filter(t => {
            if (filterCat !== 'all' && t.cat !== filterCat) return false;
            if (filterSt !== 'all' && t.status !== filterSt) return false;
            if (term && !((t.name || '') + ' ' + (t.body || '') + ' ' + (t.header || '')).toLowerCase().includes(term)) return false;
            return true;
        });

        const selectedTpl = filteredTpls.find(t => t.id === V.tplSelId) || filteredTpls[0] || (S.templates || [])[0];
        if (selectedTpl) V.tplSelId = selectedTpl.id;

        const niceTitle = niceTplTitle;

        const chevR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
        const chkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z"/></svg>`;
        const clkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
        const filterSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`;

        content = `<div class="tplv-grid">
            <section class="au-card tplv-list-card">
                <div class="au-card-hd tplv-list-hd">
                    <h2>Message templates</h2>
                    <div class="tplv-hd-acts">
                        <button type="button" class="mpd-btn mpd-btn-out tplv-sync-btn" data-act="wa-sync-tpls">${ic('pulse')} Sync Meta</button>
                        ${canAccess('automations', 'edit') ? `<button type="button" class="mpd-btn mpd-btn-pri tplv-new-btn" data-act="nav" data-p="automations/templates/new">${ic('plus')} New template</button>` : ''}
                    </div>
                </div>
                <div class="tplv-toolbar${V.tplFilterOpen ? ' filters-open' : ''}">
                    <div class="acp-search tplv-search">
                        ${ic('search')}
                        <input id="tplv-search-input" type="text" placeholder="Search templates" value="${esc(V.tplQ || '')}" aria-label="Search templates">
                    </div>
                    <button type="button" class="tplv-filter-btn${(filterCat !== 'all' || filterSt !== 'all') ? ' active' : ''}" data-act="tplv-filter-toggle" aria-label="Filters">${filterSvg}</button>
                    <div class="tplv-filters">
                        <select id="tplv-cat-sel" class="sc-sel" aria-label="Filter category">
                            <option value="all"${filterCat === 'all' ? ' selected' : ''}>All categories</option>
                            <option value="UTILITY"${filterCat === 'UTILITY' ? ' selected' : ''}>Utility</option>
                            <option value="MARKETING"${filterCat === 'MARKETING' ? ' selected' : ''}>Marketing</option>
                        </select>
                        <select id="tplv-st-sel" class="sc-sel" aria-label="Filter status">
                            <option value="all"${filterSt === 'all' ? ' selected' : ''}>All statuses</option>
                            <option value="APPROVED"${filterSt === 'APPROVED' ? ' selected' : ''}>Approved</option>
                            <option value="PENDING"${filterSt === 'PENDING' ? ' selected' : ''}>Pending</option>
                        </select>
                    </div>
                </div>
                <table class="tplv-tbl">
                    <thead>
                        <tr>
                            <th>Template</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th class="tplv-col-chev"></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredTpls.map(t => {
                            const isSel = selectedTpl && selectedTpl.id === t.id;
                            const isApp = t.status === 'APPROVED';
                            const catLbl = t.cat === 'MARKETING' ? 'Marketing' : t.cat === 'AUTHENTICATION' ? 'Auth' : 'Utility';
                            return `<tr class="${isSel ? 'active' : ''}" data-act="tplv-sel" data-id="${esc(t.id)}">
                                <td class="tplv-td-main">
                                    <div class="tplv-name">
                                        <b>${esc(niceTitle(t.name))}</b>
                                        <small>${esc(t.name)}</small>
                                        ${t.eventKey ? `<div class="tplv-badges"><span class="tplv-evt-pill">${esc(waEventLabel(t.eventKey))}</span>${t.isActive ? `<span class="tplv-act-pill">Active</span>` : ''}</div>` : ''}
                                    </div>
                                </td>
                                <td class="tplv-td-cat">${esc(catLbl)}</td>
                                <td class="tplv-td-st">
                                    <span class="tplv-st ${isApp ? 'ok' : 'wa'}">${isApp ? chkSvg : clkSvg}${isApp ? 'Approved' : 'Pending'}</span>
                                </td>
                                <td class="tplv-td-chev">${chevR}</td>
                            </tr>`;
                        }).join('') || `<tr><td colspan="4" class="empty tplv-empty">No templates found.</td></tr>`}
                    </tbody>
                </table>
            </section>

            <section class="au-card tplv-prev-card">
                <div class="au-card-hd">
                    <h2>WhatsApp preview</h2>
                    <span class="mu" style="font-size:13px;font-weight:500">${selectedTpl && selectedTpl.lang === 'hi_IN' ? 'Hindi (IN)' : selectedTpl && selectedTpl.lang === 'gu_IN' ? 'Gujarati (IN)' : 'English (US)'}</span>
                </div>
                <div class="tplv-wall">
                    ${selectedTpl ? renderWABubble(selectedTpl) : '<div class="empty">Select a template to preview</div>'}
                </div>
                ${selectedTpl ? `<div class="tplv-evt-bar">
                    <select id="tplv-evt-sel" class="sc-sel tplv-evt-sel" data-id="${esc(selectedTpl.id)}" aria-label="Assign event">
                        ${Object.entries(WA_EVENTS).map(([k, v]) => {
                            const takenBy = k ? (S.templates || []).find(o => o.id !== selectedTpl.id && o.eventKey === k && o.isActive) : null;
                            const lbl = k ? (v.short + (takenBy ? ' (Active)' : '')) : 'No event (Seasonal / Offer)';
                            return `<option value="${k}"${(selectedTpl.eventKey || '') === k ? ' selected' : ''}${takenBy ? ' disabled' : ''}>${esc(lbl)}</option>`;
                        }).join('')}
                    </select>
                    <button type="button" class="mpd-btn ${selectedTpl.isActive ? 'mpd-btn-out' : 'mpd-btn-pri'} tplv-act-btn" data-act="wa-activate-tpl" data-id="${esc(selectedTpl.id)}" ${(selectedTpl.status !== 'APPROVED' || selectedTpl.isActive) ? 'disabled' : ''}>${selectedTpl.isActive ? 'Active for event' : 'Activate for event'}</button>
                </div>
                <div class="tplv-prev-ft">
                    <button type="button" class="au-del-btn" data-act="wa-del-tpl" data-id="${esc(selectedTpl.id)}" title="Delete template" aria-label="Delete template">${ic('trash')}</button>
                    <div class="tplv-prev-ft-r">
                        <button type="button" class="mpd-btn mpd-btn-out" style="height:36px;padding:0 14px;font-size:13.5px" data-act="wa-test-tpl" data-id="${esc(selectedTpl.id)}">${ic('send')} Send test</button>
                        <button type="button" class="mpd-btn mpd-btn-pri" style="height:36px;padding:0 15px;font-size:13.5px" data-act="nav" data-p="automations/broadcasts/new/${esc(selectedTpl.id)}">${ic('send')} Broadcast</button>
                    </div>
                </div>` : ''}
            </section>
        </div>`;
    } else if (V.waTab === 'workflows') {
        const allAutos = S.automations || [];
        const activeCnt = allAutos.filter(a => a.on).length;
        const term = (V.trvQ || '').toLowerCase().trim();
        if (V.trvOpenId === undefined) {
            V.trvOpenId = allAutos[2] ? allAutos[2].id : (allAutos[0] ? allAutos[0].id : '');
        }
        const expandedId = V.trvOpenId;

        const filteredAutos = allAutos.filter(a => {
            if (!term) return true;
            return ((a.name || '') + ' ' + (a.trig || '') + ' ' + (a.body || '')).toLowerCase().includes(term);
        });

        const chevR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
        const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
        const waMini = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>`;
        const highlightVars = txt => esc(txt).replace(/(\{\{[^}]+\}\})/g, '<span class="trv-var-tok">$1</span>');

        content = `<section class="au-card">
            <div class="au-card-hd">
                <div class="trv-hd-left">
                    <h2>Message triggers</h2>
                    <span class="trv-active-pill"><i></i>${activeCnt} active</span>
                </div>
                <div class="acp-search" style="height:38px;width:260px">
                    ${ic('search')}
                    <input id="trv-search-input" type="text" placeholder="Search triggers" value="${esc(V.trvQ || '')}" aria-label="Search triggers">
                </div>
            </div>
            <table class="trv-tbl">
                <thead>
                    <tr>
                        <th style="width:36px"></th>
                        <th>Trigger &amp; template</th>
                        <th>Event</th>
                        <th>Send time</th>
                        <th>Enabled</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredAutos.map(a => {
                        const kw = a.id === 'W1' ? 'welcome' : a.id === 'W2' ? 'purchase' : a.id === 'W3' ? 'reminder_1' : a.id === 'W4' ? 'reminder_2' : 'offer';
                        const matchedTpl = (S.templates || []).find(t => (a.tplId && t.id === a.tplId) || (a.tplName && t.name === a.tplName) || t.name.toLowerCase().includes(kw)) || null;
                        const tplLabel = matchedTpl ? matchedTpl.name : 'No verified template attached';
                        const isOpen = expandedId === a.id;
                        return `<tr class="trv-row${isOpen ? ' open' : ''}" data-act="trv-toggle" data-id="${esc(a.id)}">
                            <td style="width:36px;padding-right:0"><span class="trv-chev">${chevR}</span></td>
                            <td>
                                <div class="trv-name">
                                    <b>${esc(a.name)}</b>
                                    <small>${esc(tplLabel)}</small>
                                </div>
                            </td>
                            <td>${esc(a.trig)}</td>
                            <td>${a.lead ? a.lead + ' days before' : 'Immediately'}</td>
                            <td>
                                <button type="button" class="trv-sw" role="switch" aria-checked="${a.on}" aria-label="Toggle ${esc(a.name)}" data-act="auto-toggle" data-id="${esc(a.id)}"></button>
                            </td>
                            <td>
                                <div class="trv-acts">
                                    <button type="button" class="trv-act-btn" data-act="auto-test" data-id="${esc(a.id)}">${ic('send')} Test</button>
                                    <button type="button" class="trv-act-btn" data-act="auto-edit" data-id="${esc(a.id)}">${editSvg} Edit</button>
                                    ${canAccess('automations', 'delete') ? `<button type="button" class="au-del-btn" data-act="auto-del" data-id="${esc(a.id)}" title="Delete trigger" aria-label="Delete trigger">${ic('trash')}</button>` : ''}
                                </div>
                            </td>
                        </tr>
                        ${isOpen ? `<tr class="trv-prev-row">
                            <td colspan="6">
                                <div class="trv-prev-box">
                                    <div class="trv-prev-hd">${waMini}<span>Message preview</span></div>
                                    <p class="trv-prev-body">${highlightVars(a.body || '')}</p>
                                </div>
                            </td>
                        </tr>` : ''}`;
                    }).join('') || `<tr><td colspan="6" class="empty" style="padding:28px">No triggers matching this search.</td></tr>`}
                </tbody>
            </table>
        </section>`;
    } else if (V.waTab === 'gateway') {
        content = renderWhatsAppAccountSetup(false);
    }

    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;

    return `<div class="pg au-page">
        <div class="au-mob-bar">
            <div class="au-mob-bar-l">
                <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="overview" aria-label="Back">${backSvg}</button>
                <h1>Automations</h1>
            </div>
            ${V.waTab === 'templates' && canAccess('automations', 'edit')
                ? `<button type="button" class="mpd-btn mpd-btn-pri au-mob-new" data-act="nav" data-p="automations/templates/new">${mpPlusIco} New template</button>`
                : `<button type="button" class="mpd-btn mpd-btn-out au-mob-sync" data-act="wa-sync" title="Sync">${ic('refresh')} Sync</button>`}
        </div>
        <div class="au-mob-live">
            <span class="au-live-pill"><i></i><b>WhatsApp Cloud</b> <span>${esc(wa.phone)}</span></span>
            ${V.waTab === 'templates' ? `<button type="button" class="au-mob-refresh" data-act="wa-sync-tpls" title="Sync Meta" aria-label="Sync Meta">${ic('refresh')}</button>` : ''}
        </div>

        <div class="au-hd">
            <div class="au-hd-left">
                <h1>Automations</h1>
                <span class="au-live-pill"><i></i><b>WhatsApp Cloud</b> <span>${esc(wa.phone)}</span></span>
            </div>
            <div class="au-hd-acts">
                <button type="button" class="mpd-btn mpd-btn-out" style="height:38px;padding:0 14px;font-size:13.5px" data-act="wa-sync" title="Sync">${ic('refresh')} Sync</button>
                <button type="button" class="mpd-btn mpd-btn-out" style="height:38px;padding:0 14px;font-size:13.5px" data-act="nav" data-p="automations/templates/new">${ic('plus')} Template</button>
                <button type="button" class="mpd-btn mpd-btn-pri" style="height:38px;padding:0 15px;font-size:13.5px" data-act="nav" data-p="automations/broadcasts/new">${ic('send')} New Campaign</button>
            </div>
        </div>
        ${tabsBar}
        ${content}
    </div>`;
}

function niceTplTitle(n) {
    return String(n || '')
        .replace(/^ac_/, '')
        .replace(/_/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
}

function templateDetailPage(tplId) {
    const t = (S.templates || []).find(x => x.id === tplId);
    if (!t) {
        return `<div class="pg tpld-page">
            <div class="tpld-hd">
                <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="automations" aria-label="Back">${ic('arrowLeft')}</button>
                <h1>Template</h1>
            </div>
            <div class="au-card"><div class="empty tpld-empty">Template not found.</div></div>
        </div>`;
    }

    const isApp = t.status === 'APPROVED';
    const langLbl = t.lang === 'hi_IN' ? 'Hindi (IN)' : t.lang === 'gu_IN' ? 'Gujarati (IN)' : 'English (US)';
    const chkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z"/></svg>`;
    const clkSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    const backSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
    const moreSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;
    const bcastSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`;
    const canToggle = isApp && !!t.eventKey;

    return `<div class="pg tpld-page">
        <div class="tpld-hd">
            <div class="tpld-hd-l">
                <button type="button" class="sd-mob-icon-btn" data-act="nav" data-p="automations" aria-label="Back">${backSvg}</button>
                <h1>${esc(niceTplTitle(t.name))}</h1>
            </div>
            <div class="tpld-more-wrap">
                <button type="button" class="sd-mob-icon-btn" data-act="tpld-more" aria-label="More options">${moreSvg}</button>
                <div class="tpld-menu ct-hidden" id="tpld-menu">
                    ${canAccess('automations', 'delete') ? `<button type="button" class="tpld-menu-item danger" data-act="wa-del-tpl" data-id="${esc(t.id)}">${ic('trash')} Delete template</button>` : ''}
                </div>
            </div>
        </div>

        <div class="tpld-meta">
            <span class="tplv-st ${isApp ? 'ok' : 'wa'}">${isApp ? chkSvg : clkSvg}${isApp ? 'Approved' : 'Pending'}</span>
            <span class="tpld-sep">|</span>
            <span class="tpld-slug">${esc(t.name)}</span>
        </div>

        <section class="au-card tpld-card">
            <div class="tpld-card-hd">
                <h2>WhatsApp preview</h2>
                <span class="tpld-lang">${esc(langLbl)}</span>
            </div>
            <div class="tplv-wall tpld-wall">
                ${renderWABubble(t)}
            </div>
        </section>

        <section class="au-card tpld-card tpld-evt-card">
            <div class="tpld-card-hd">
                <h2>Event trigger</h2>
                <button type="button" class="trv-sw tpld-sw" role="switch" aria-checked="${t.isActive ? 'true' : 'false'}" aria-label="Toggle event trigger" data-act="tpld-evt-toggle" data-id="${esc(t.id)}"${canToggle ? '' : ' disabled'}></button>
            </div>
            <div class="tpld-evt-body">
                <select id="tpld-evt-sel" class="sc-sel tpld-evt-sel" data-id="${esc(t.id)}" aria-label="Select an event">
                    <option value=""${!t.eventKey ? ' selected' : ''}>Select an event</option>
                    ${Object.entries(WA_EVENTS).filter(([k]) => !!k).map(([k, v]) => {
                        const takenBy = (S.templates || []).find(o => o.id !== t.id && o.eventKey === k && o.isActive);
                        const lbl = v.short + (takenBy ? ' (Active)' : '');
                        return `<option value="${k}"${t.eventKey === k ? ' selected' : ''}${takenBy ? ' disabled' : ''}>${esc(lbl)}</option>`;
                    }).join('')}
                </select>
            </div>
        </section>

        <div class="tpld-foot">
            <button type="button" class="mpd-btn mpd-btn-out tpld-foot-btn" data-act="wa-test-tpl" data-id="${esc(t.id)}">${ic('send')} Send test</button>
            <button type="button" class="mpd-btn mpd-btn-pri tpld-foot-btn" data-act="nav" data-p="automations/broadcasts/new/${esc(t.id)}">${bcastSvg} Broadcast</button>
        </div>
    </div>`;
}

function waPreviewM(tplId) {
    const tpl = (S.templates || []).find(t => t.id === tplId || t.name === tplId) || (S.templates || [])[0];
    if (!tpl) return;
    modal(`<h1>WhatsApp Chat Preview: ${esc(tpl.name)}</h1>
    <div style="margin:16px 0;display:flex;justify-content:center">
        ${renderWABubble(tpl)}
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Close</button>
        <button class="btn" data-act="wa-test-tpl" data-id="${tpl.id}">${ic('phone')} Test Send to Phone</button>
        <button class="btn pri" data-act="nav" data-p="automations/broadcasts/new/${tpl.id}">${ic('send')} Use in Broadcast</button>
    </div>`);
}

function waTestM(tplId) {
    const tpl = (S.templates || []).find(t => t.id === tplId) || (S.templates || [])[0];
    if (!tpl) return;
    const defaultPhone = (S.whatsapp && S.whatsapp.phone) || '';
    modal(`<h1>Send WhatsApp Test Message</h1>
    <p class="mu">Enter the WhatsApp number to send this template to via Meta Cloud API.</p>
    <div class="fg">
        <label>Recipient WhatsApp Mobile Number
            <input id="wa-test-num" value="${esc(defaultPhone)}" placeholder="+91 9XXXXXXXXX">
        </label>
    </div>
    <div>${renderWABubble(tpl)}</div>
    <div class="acts">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn pri" data-act="wa-send-test-msg" data-id="${tpl.id}">${ic('send')} Send Test Message</button>
    </div>`);
}

function autoTestM(autoId) {
    const auto = (S.automations || []).find(x => x.id === autoId);
    if (!auto) return;
    const defaultPhone = (S.whatsapp && S.whatsapp.phone) || '';
    modal(`<h1>Send Trigger Test Message</h1>
    <p class="mu">Enter the WhatsApp number to send a test for <b>${esc(auto.name)}</b>.</p>
    <div class="fg">
        <label>Recipient WhatsApp Mobile Number
            <input id="auto-test-num" value="${esc(defaultPhone)}" placeholder="+91 9XXXXXXXXX">
        </label>
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn pri" data-act="auto-send-test-msg" data-id="${esc(auto.id)}">${ic('send')} Send Test Message</button>
    </div>`);
}

function autoEditM(id) {
    const a = S.automations.find(x => x.id === id);
    if (!a) return;
    modal(`<h1>WhatsApp Automation: ${esc(a.name)}</h1>
    <div class="fg" style="margin-top:12px">
        <label>Trigger Condition
            <input value="${esc(a.trig)}" readonly style="background:var(--bg)">
        </label>
        <label>Channel
            <input value="WhatsApp Cloud API (Official Integration)" readonly style="background:var(--bg)">
        </label>
        <label>Message Template Body (Supports {{name}}, {{brand}}, {{model}}, {{date}}, {{store}}, {{phone}})
            <textarea id="auto-body" rows="4">${esc(a.body)}</textarea>
        </label>
        <div class="panel pad" style="background:#dcfce7;border:1px solid #86efac;color:#166534">
            <b>WhatsApp Message Bubble Preview:</b>
            <div style="margin-top:6px;font-size:13px;line-height:1.4" id="auto-preview-bubble">${esc(a.body.replace(/\{\{name\}\}/g, 'Amit Sharma').replace(/\{\{store\}\}/g, S.set.store).replace(/\{\{phone\}\}/g, S.set.phone).replace(/\{\{brand\}\}/g, 'Daikin').replace(/\{\{model\}\}/g, 'FTKF35TV16U').replace(/\{\{sn\}\}/g, 'DK-71001').replace(/\{\{date\}\}/g, fd(D(14))).replace(/\{\{installDate\}\}/g, fd(D(1))))}</div>
        </div>
    </div>
    <div class="acts" style="margin-top:16px">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn" data-act="auto-test" data-id="${a.id}">${ic('send')} Send Test Message</button>
        <button class="btn pri" data-act="auto-save" data-id="${a.id}">Save Template</button>
    </div>`);
}

function waRemindM(saleId, type) {
    const s = sale(saleId);
    if (!s) return;
    const c = cust(s.cid);
    const dateStr = fd(type === '1' ? s.srv1Date : s.srv2Date);
    const tplName = type === '1' ? '1st AC Service Reminder (3 to 5 Months)' : '2nd AC Service Reminder (Before 11 Months)';
    const autoDef = S.automations.find(a => a.id === (type === '1' ? 'W3' : 'W4'));
    let text = (autoDef ? autoDef.body : 'Hi {{name}}, your AC service is due on {{date}}.')
        .replace(/\{\{name\}\}/g, s.custName)
        .replace(/\{\{store\}\}/g, S.set.store)
        .replace(/\{\{phone\}\}/g, S.set.phone)
        .replace(/\{\{brand\}\}/g, s.brand)
        .replace(/\{\{model\}\}/g, s.model)
        .replace(/\{\{sn\}\}/g, s.sn)
        .replace(/\{\{date\}\}/g, dateStr);

    modal(`<h1>Trigger WhatsApp ${type === '1' ? '1st' : '2nd'} Service Reminder</h1>
    <p class="mu">Customer: <b>${esc(s.custName)}</b> · WhatsApp: <b>${esc(s.custPhone)}</b></p>
    <div class="panel pad" style="background:#dcfce7;border:1px solid #86efac;color:#166534;margin:14px 0">
        <div style="display:flex;align-items:center;gap:6px;font-weight:600;margin-bottom:6px">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Message Preview (Template: ${esc(tplName)})
        </div>
        <div style="font-size:13px;line-height:1.5">${esc(text)}</div>
    </div>
    <div class="acts">
        <button class="btn" data-act="close">Cancel</button>
        <button class="btn pri" data-act="wa-send-now" data-id="${s.id}" data-type="${type}">Send WhatsApp Reminder Now</button>
    </div>`);
}
