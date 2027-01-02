"use strict";

(function () {
    const API_BASE = '/api';
    let csrfToken = '';
    let apiReady = false;

    async function request(path, options = {}) {
        const opts = Object.assign({
            method: 'GET',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
            },
        }, options);

        if (opts.body && !(opts.body instanceof FormData)) {
            opts.headers['Content-Type'] = 'application/json';
            if (typeof opts.body !== 'string') {
                opts.body = JSON.stringify(opts.body);
            }
        }

        if (csrfToken && !['GET', 'HEAD'].includes(opts.method.toUpperCase())) {
            opts.headers['X-CSRF-TOKEN'] = csrfToken;
        }

        const res = await fetch(API_BASE + path, opts);
        let data = null;
        try {
            data = await res.json();
        } catch (e) { }

        if (data && data.csrfToken) {
            csrfToken = data.csrfToken;
        }

        if (!res.ok) {
            const err = new Error((data && data.message) || `Request failed (${res.status})`);
            err.status = res.status;
            err.data = data;
            throw err;
        }
        return data;
    }

    const API = {
        get isReady() { return apiReady; },
        get isBooting() { return booting; },
        isRouteLoading,
        getCsrf: () => request('/csrf-token'),
        login: (email, password, remember = true) =>
            request('/auth/login', { method: 'POST', body: { email, password, remember } }),
        logout: () => request('/auth/logout', { method: 'POST' }),
        me: () => request('/auth/me'),
        bootstrap: () => request('/bootstrap'),

        customers: {
            list: (q = '') => request('/customers' + (q ? `?q=${encodeURIComponent(q)}` : '')),
            create: (payload) => request('/customers', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/customers/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            remove: (id) => request(`/customers/${encodeURIComponent(id)}`, { method: 'DELETE' }),
        },

        catalog: {
            brands: () => request('/catalog/brands'),
            models: (params = {}) => {
                const qs = new URLSearchParams();
                Object.entries(params).forEach(([k, v]) => {
                    if (v !== undefined && v !== null && String(v).trim() !== '') {
                        qs.set(k, String(v).trim());
                    }
                });
                return request('/catalog/models' + (qs.toString() ? `?${qs.toString()}` : ''));
            },
            create: (payload) => request('/catalog/models', { method: 'POST', body: payload }),
        },

        reports: {
            modelPerformance: () => request('/reports/model-performance'),
        },

        products: {
            list: () => request('/products'),
            create: (payload) => request('/products', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/products/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            remove: (id) => request(`/products/${encodeURIComponent(id)}`, { method: 'DELETE' }),
            addUnit: (id, sn, st = 'In stock') =>
                request(`/products/${encodeURIComponent(id)}/units`, { method: 'POST', body: { sn, st } }),
            deleteUnit: (id, sn) =>
                request(`/products/${encodeURIComponent(id)}/units/${encodeURIComponent(sn)}`, { method: 'DELETE' }),
        },

        sales: {
            list: () => request('/sales'),
            create: (payload) => request('/sales', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/sales/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            updateService: (id, num, payload) =>
                request(`/sales/${encodeURIComponent(id)}/service/${num}`, { method: 'PATCH', body: payload }),
            sendFeedbackPrompt: (id, num) =>
                request(`/sales/${encodeURIComponent(id)}/service/${num}/feedback`, { method: 'POST' }),
            recordFeedback: (id, num, payload) =>
                request(`/sales/${encodeURIComponent(id)}/service/${num}/review`, { method: 'POST', body: payload }),
            uploadImages: (id, files) => {
                const fd = new FormData();
                Array.from(files).forEach(f => fd.append('images[]', f));
                return request(`/sales/${encodeURIComponent(id)}/images`, { method: 'POST', body: fd });
            },
            deleteImage: (id, imageId) =>
                request(`/sales/${encodeURIComponent(id)}/images/${imageId}`, { method: 'DELETE' }),
            remove: (id) => request(`/sales/${encodeURIComponent(id)}`, { method: 'DELETE' }),
        },

        invoices: {
            list: () => request('/invoices'),
            update: (id, payload) => request(`/invoices/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
        },

        whatsapp: {
            settings: () => request('/whatsapp/settings'),
            updateSettings: (payload) => request('/whatsapp/settings', { method: 'PUT', body: payload }),
            automations: () => request('/whatsapp/automations'),
            updateAutomation: (id, payload) =>
                request(`/whatsapp/automations/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            deleteAutomation: (id) =>
                request(`/whatsapp/automations/${encodeURIComponent(id)}`, { method: 'DELETE' }),
            templates: () => request('/whatsapp/templates'),
            syncTemplates: () => request('/whatsapp/templates/sync', { method: 'POST' }),
            createTemplate: (payload) => request('/whatsapp/templates', { method: 'POST', body: payload }),
            updateTemplate: (id, payload) =>
                request(`/whatsapp/templates/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            deleteTemplate: (id) => request(`/whatsapp/templates/${encodeURIComponent(id)}`, { method: 'DELETE' }),
            campaigns: () => request('/whatsapp/campaigns'),
            createCampaign: (payload) => request('/whatsapp/campaigns', { method: 'POST', body: payload }),
            messages: () => request('/whatsapp/messages'),
            sendMessage: (payload) => request('/whatsapp/messages', { method: 'POST', body: payload }),
        },

        users: {
            list: () => request('/users'),
            create: (payload) => request('/users', { method: 'POST', body: payload }),
            update: (id, payload) => request(`/users/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
            remove: (id) => request(`/users/${encodeURIComponent(id)}`, { method: 'DELETE' }),
        },

        settings: {
            get: () => request('/settings'),
            update: (payload) => request('/settings', { method: 'PUT', body: payload }),
        },
        markNotificationsRead: (keys) =>
            request('/notifications/read', { method: 'POST', body: { keys } }),
        addFeed: (t, k = 'system', p = '') =>
            request('/feed', { method: 'POST', body: { t, k, p } }),

        showLoginView,
        showOfflineView,
        hideLoginView,
        hydrateState,
        loadModule,
        ensureRouteData,
        dashboard: {
            summary: () => request('/dashboard/summary'),
        },
        boot,
    };

    const loadedModules = new Set();
    const inFlightModules = new Map();
    let booting = true;

    function isRouteLoading(page) {
        if (booting) return true;
        const key = String(page || 'overview').split('/')[0];
        const mods = ROUTE_MODULES[key] || [];
        return mods.some(m => canViewModule(m) && !loadedModules.has(m));
    }

    function canViewModule(mod) {
        if (typeof currentUser === 'undefined' || !currentUser) return false;
        if (currentUser.status && currentUser.status !== 'Active') return false;
        if (currentUser.preset === 'admin') return true;
        const p = currentUser.permissions && currentUser.permissions[mod];
        return !!(p && p.enabled && p.view);
    }

    function ensureStateArrays() {
        if (typeof S === 'undefined') return;
        const arrKeys = ['customers', 'products', 'sales', 'invoices', 'automations', 'templates', 'campaigns', 'msgs', 'feed', 'read', 'users'];
        arrKeys.forEach(k => { if (!Array.isArray(S[k])) S[k] = []; });
        if (!S.whatsapp || typeof S.whatsapp !== 'object') S.whatsapp = {};
    }

    function loadModule(mod, force = false) {
        if (!apiReady || !canViewModule(mod)) return Promise.resolve(false);
        if (!force && loadedModules.has(mod)) return Promise.resolve(true);
        if (!force && inFlightModules.has(mod)) return inFlightModules.get(mod);

        let task;
        switch (mod) {
            case 'customers':
                task = API.customers.list().then(rows => { if (typeof S !== 'undefined') S.customers = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'products':
                task = API.products.list().then(rows => { if (typeof S !== 'undefined') S.products = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'sales':
                task = API.sales.list().then(rows => { if (typeof S !== 'undefined') S.sales = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'invoices':
                task = API.invoices.list().then(rows => { if (typeof S !== 'undefined') S.invoices = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'users':
                task = API.users.list().then(rows => { if (typeof S !== 'undefined') S.users = Array.isArray(rows) ? rows : (rows?.data || []); });
                break;
            case 'automations':
                task = Promise.allSettled([
                    API.whatsapp.settings(),
                    API.whatsapp.automations(),
                    API.whatsapp.templates(),
                    API.whatsapp.campaigns(),
                    API.whatsapp.messages(),
                ]).then(([waSet, autos, tpls, camps, msgs]) => {
                    if (typeof S === 'undefined') return;
                    if (waSet.status === 'fulfilled' && waSet.value) S.whatsapp = waSet.value;
                    if (autos.status === 'fulfilled' && Array.isArray(autos.value)) S.automations = autos.value;
                    if (tpls.status === 'fulfilled' && Array.isArray(tpls.value)) S.templates = tpls.value;
                    if (camps.status === 'fulfilled' && Array.isArray(camps.value)) S.campaigns = camps.value;
                    if (msgs.status === 'fulfilled' && Array.isArray(msgs.value)) S.msgs = msgs.value;
                });
                break;
            default:
                return Promise.resolve(false);
        }

        const p = task
            .then(() => {
                loadedModules.add(mod);
                return true;
            })
            .catch(() => false)
            .finally(() => {
                inFlightModules.delete(mod);
            });

        inFlightModules.set(mod, p);
        return p;
    }

    const ROUTE_MODULES = {
        overview: ['sales', 'customers', 'products', 'invoices'],
        calendar: ['sales', 'customers'],
        reports: ['sales', 'customers', 'products'],
        customers: ['customers', 'sales'],
        products: ['products', 'sales'],
        sales: ['sales', 'customers', 'products', 'invoices'],
        invoices: ['invoices', 'sales', 'customers'],
        automations: ['automations', 'customers', 'sales'],
        users: ['users'],
        notifications: ['sales', 'customers'],
    };

    function ensureRouteData(page, rerenderOnUpdate = true) {
        const key = String(page || 'overview').split('/')[0];
        const mods = ROUTE_MODULES[key] || [];
        const pending = mods.filter(m => canViewModule(m) && !loadedModules.has(m));
        if (!pending.length) return Promise.resolve(false);

        return Promise.allSettled(pending.map(m => loadModule(m))).then(() => {
            if (rerenderOnUpdate && typeof render === 'function') render(true);
            return true;
        });
    }

    function applyState(payload) {
        if (!payload) return;
        if (payload.csrfToken) csrfToken = payload.csrfToken;
        if (payload.user && typeof currentUser !== 'undefined') {
            currentUser = payload.user;
        }
        if (payload.state && typeof S !== 'undefined') {
            Object.assign(S, payload.state);
        }
        ensureStateArrays();
        if (payload.state && payload.state.set && payload.state.set.theme) {
            document.documentElement.setAttribute('data-theme', payload.state.set.theme);
        }
        apiReady = true;
    }

    function showLoginView(errMsg = '') {
        const lv = document.getElementById('login-view');
        const app = document.getElementById('app');
        const bn = document.getElementById('bn');
        if (app) app.style.display = 'none';
        if (bn) bn.style.display = 'none';
        if (!lv) return;

        lv.className = 'mp-login-ov';
        lv.removeAttribute('style');
        const eyeOpenSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
        const eyeOffSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19M1 1l22 22"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/></svg>';
        lv.innerHTML = `
            <div class="mp-login-card">
                <div class="mp-login-brand">
                    <img src="assets/store.webp" alt="Mobile Point" width="40" height="40" class="mp-login-logo">
                    <div>
                        <div class="mp-login-title">Mobile Point AC Care</div>
                        <div class="mp-login-sub">Sign in to manage sales &amp; services</div>
                    </div>
                </div>
                <div id="login-err" class="mp-login-err${errMsg ? '' : ' is-hidden'}">${errMsg ? esc(errMsg) : ''}</div>
                <form id="mp-login-form" class="mp-login-form">
                    <label class="mp-login-field">
                        <span>Email Address</span>
                        <input type="email" name="email" required autocomplete="email" placeholder="Enter your email address" class="mp-login-input">
                    </label>
                    <label class="mp-login-field">
                        <span>Password</span>
                        <div class="mp-pwd-wrap">
                            <input type="password" name="password" id="mp-login-pwd" required autocomplete="current-password" placeholder="Enter your password" class="mp-login-input mp-login-pwd-input">
                            <button type="button" id="mp-login-pwd-toggle" class="mp-pwd-eye" aria-label="Toggle password visibility">${eyeOpenSvg}</button>
                        </div>
                    </label>
                    <button type="submit" id="mp-login-btn" class="btn pri mp-login-btn">
                        Sign In
                    </button>
                </form>
            </div>
        `;

        const pwdInput = document.getElementById('mp-login-pwd');
        const pwdToggle = document.getElementById('mp-login-pwd-toggle');
        if (pwdInput && pwdToggle) {
            pwdToggle.addEventListener('click', () => {
                const showing = pwdInput.type === 'text';
                pwdInput.type = showing ? 'password' : 'text';
                pwdToggle.innerHTML = showing ? eyeOpenSvg : eyeOffSvg;
            });
        }

        const form = document.getElementById('mp-login-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('mp-login-btn');
            const errEl = document.getElementById('login-err');
            if (typeof setBtnLoading === 'function') setBtnLoading(btn, true, 'Signing in...');
            else { btn.disabled = true; btn.textContent = 'Signing in...'; }
            if (errEl) errEl.classList.add('is-hidden');

            try {
                const email = form.email.value.trim();
                const password = form.password.value;
                await API.login(email, password, true);
                await hydrateState();
                hideLoginView();
                if (typeof render === 'function') render();
                if (typeof toast === 'function') toast('Welcome back, ' + (currentUser?.name || 'User'), 'ok');
            } catch (err) {
                if (errEl) {
                    errEl.textContent = err.message || 'Sign in failed';
                    errEl.classList.remove('is-hidden');
                }
            } finally {
                if (typeof setBtnLoading === 'function') setBtnLoading(btn, false);
                else { btn.disabled = false; btn.textContent = 'Sign In'; }
            }
        });
    }

    function hideLoginView() {
        const lv = document.getElementById('login-view');
        const app = document.getElementById('app');
        const bn = document.getElementById('bn');
        if (lv) lv.style.display = 'none';
        if (app) app.style.display = '';
        if (bn) bn.style.display = '';
    }

    function showOfflineView(message = '') {
        const lv = document.getElementById('login-view');
        const app = document.getElementById('app');
        const bn = document.getElementById('bn');
        if (app) app.style.display = 'none';
        if (bn) bn.style.display = 'none';
        if (!lv) return;

        const desc = message || "We're unable to reach Mobile Point AC Care right now. Please make sure the application is open from its hosted URL and try again in a moment.";
        lv.style.cssText = 'display:flex;position:fixed;inset:0;z-index:9999;align-items:center;justify-content:center;padding:24px;background:var(--bg,#f4f6f9);';
        lv.innerHTML = `
            <div style="width:100%;max-width:420px;background:var(--card,#fff);border:1px solid var(--bd,#e5e7eb);border-radius:16px;padding:32px 28px;text-align:center;box-shadow:0 20px 45px rgba(15,23,42,.08)">
                <div style="width:52px;height:52px;border-radius:14px;background:#fef2f2;color:#dc2626;display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 9v4"/><path d="M12 17h.01"/>
                        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/>
                    </svg>
                </div>
                <div style="font-size:19px;font-weight:700;color:var(--tx,#0f172a);margin-bottom:8px">Unable to connect</div>
                <p style="font-size:13.5px;line-height:1.55;color:var(--mu,#64748b);margin:0 0 22px">${desc}</p>
                <button type="button" id="mp-retry-btn" class="btn pri" style="height:40px;padding:0 22px;justify-content:center;font-weight:600">
                    Try again
                </button>
            </div>
        `;
        const retryBtn = document.getElementById('mp-retry-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                retryBtn.disabled = true;
                retryBtn.textContent = 'Reconnecting...';
                boot();
            });
        }
    }

    async function hydrateState() {
        loadedModules.clear();
        inFlightModules.clear();
        const bootData = await API.bootstrap();
        applyState(bootData);

        const activePage = (typeof location !== 'undefined' && location.hash)
            ? location.hash.replace(/^#/, '')
            : 'overview';
        await ensureRouteData(activePage, false);

        // Background-load remaining permitted modules so subsequent tab switches feel instant
        setTimeout(() => {
            ['customers', 'products', 'sales', 'invoices', 'automations', 'users'].forEach(m => {
                if (canViewModule(m) && !loadedModules.has(m)) loadModule(m);
            });
        }, 0);

        return bootData;
    }

    async function boot() {
        booting = true;
        if (!/^https?:$/i.test(window.location.protocol)) {
            booting = false;
            showOfflineView("Please open Mobile Point AC Care from its application URL to sign in and view live records.");
            return;
        }
        if (typeof render === 'function') render();
        try {
            await hydrateState();
            booting = false;
            hideLoginView();
            if (typeof render === 'function') render();
        } catch (err) {
            booting = false;
            if (err && err.status === 401) {
                showLoginView();
            } else {
                showOfflineView("We couldn't load your workspace right now. Please check your connection and try again in a moment.");
            }
        }
    }

    window.API = API;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        setTimeout(boot, 0);
    }
})();
