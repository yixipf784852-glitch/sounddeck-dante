// The settings switch belongs to the extension. The player has a shorter lifetime.
import {readingSettings} from './reading.js';
const powerKey = 'sounddeck-dante.enabled';
let session;
let appWasReady = false;

function addSwitch(signal) {
    const container = document.getElementById('extensions_settings') || document.getElementById('extensions_settings2');
    if (!container) throw new Error('Missing SillyTavern extension settings');
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'sounddeck-dante-power';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-label', 'SoundDeck 播放器');
    button.innerHTML = `
        <i class="fa-solid fa-music" aria-hidden="true"></i>
        <strong>SoundDeck</strong>
        <span class="sd-state" aria-hidden="true"></span>
        <span class="sd-track" aria-hidden="true"></span>`;
    const style = document.createElement('style');
    style.textContent = `
        #sounddeck-dante-power {
            display:flex; align-items:center; gap:10px; min-height:46px; width:100%;
            padding:7px 11px; margin:4px 0 8px; box-sizing:border-box; cursor:pointer;
            color:inherit; font:inherit; text-shadow:inherit; touch-action:manipulation;
            border:1px solid var(--SmartThemeBorderColor, #8290a266); border-radius:9px;
            background:var(--SmartThemeBlurTintColor, #1b273b);
        }
        #sounddeck-dante-power:focus-visible {outline:2px solid currentColor;outline-offset:1px}
        #sounddeck-dante-power .sd-state {margin-inline-start:auto;font-size:.85em}
        #sounddeck-dante-power .sd-track {
            display:flex;align-items:center;background:#57616d;box-sizing:border-box;
            flex:0 0 40px;height:23px;padding:3px;border-radius:16px;direction:ltr;
            box-shadow:inset 0 0 0 1px #ffffff40;
        }
        #sounddeck-dante-power .sd-track::after {
            content:"";width:17px;height:17px;background:white;border-radius:50%;
        }
        #sounddeck-dante-power[aria-checked=true] .sd-track {background:#137c79}
        #sounddeck-dante-power[aria-checked=true] .sd-track::after {transform:translateX(17px)}
        @media (max-width:767px) {
            body:has(#rm_extensions_block.openDrawer) #st-music-sounddeck-toggle[data-dante-mini] {
                visibility:hidden!important; pointer-events:none!important;
            }
        }
    `;
    document.head.append(style);
    container.prepend(button);
    signal.addEventListener('abort', () => { button.remove(); style.remove(); }, {once:true});
    const state = button.querySelector('.sd-state');
    return {
        button,
        show(on, loading = false) {
            button.setAttribute('aria-checked', String(on));
            button.setAttribute('aria-busy', String(loading));
            button.title = on ? '关闭播放器，停止播放并隐藏浮窗' : '开启播放器并显示浮窗';
            state.textContent = loading ? '启动中' : on ? '已开启' : '已关闭';
        },
    };
}

function setup(ctx, signal) {
    const control = addSwitch(signal);
    readingSettings(ctx.accountStorage,control.button,signal);
    let player;
    function stop() {
        const current = player;
        player = null;
        current?.abort();
        control.show(false);
    }
    signal.addEventListener('abort', stop, {once:true});

    async function start(saveChoice) {
        if (player || signal.aborted) return;
        const life = player = new AbortController();
        const running = life.signal;
        control.show(true, true);
        try {
            const [{mountDeck}, {createHost}, {attachPortrait}] = await Promise.all([
                import('./deck.js?v=18'), import('./native-host.js'), import('./portrait.js'),
            ]);
            if (running.aborted) return;
            if (window.__SOUNDDECK__ || document.querySelector('#st-music-sounddeck-panel,#st-music-time-sync-copilot-panel')) {
                stop();
                window.toastr?.warning?.('检测到另一份 SoundDeck。请先停用旧版，再打开此开关。');
                return;
            }
            const api = createHost(() => window.SillyTavern.getContext(), running);
            const deck = mountDeck(api, running);
            running.addEventListener('abort', deck.destroy, {once:true});
            deck.toggleBtn.dataset.danteMini = '';
            const css = document.createElement('link');
            css.rel = 'stylesheet';
            css.href = new URL('sleeve.css?v=18', import.meta.url).href;
            running.addEventListener('abort', () => css.remove(), {once:true});
            document.head.append(css);
            attachPortrait(deck, running);
            control.show(true);
            if (saveChoice) ctx.accountStorage.setItem(powerKey, '1');
        } catch (err) {
            if (running.aborted) return;
            stop();
            console.error('[DANTE] Mount failed', err);
            window.toastr?.error?.('SoundDeck 启动失败，请刷新后重试。');
        }
    }

    control.show(false);
    control.button.addEventListener('click', () => {
        if (player) {
            stop();
            ctx.accountStorage.setItem(powerKey, '0');
        } else {
            void start(true);
        }
    }, {signal});
    if (ctx.accountStorage.getItem(powerKey) !== '0') void start(false);
}

export function dispose() {
    const current = session;
    session = null;
    current?.abort();
}

export function activate() {
    if (session) return;
    const ctx = window.SillyTavern?.getContext?.();
    if (!ctx?.eventSource || !ctx.eventTypes?.APP_READY) {
        throw new Error('SoundDeck requires SillyTavern 1.18+');
    }
    if (!ctx.accountStorage) ctx.accountStorage = window.localStorage;
    const life = session = new AbortController();
    const {signal} = life;
    const {eventSource, eventTypes} = ctx;
    let started = false;
    function ready() {
        appWasReady = true;
        if (started || signal.aborted) return;
        started = true;
        setup(ctx, signal);
    }
    signal.addEventListener('abort', () => eventSource.removeListener(eventTypes.APP_READY, ready), {once:true});
    window.addEventListener('pagehide', e => { if (!e.persisted) dispose(); }, {signal});
    eventSource.on(eventTypes.APP_READY, ready);
    if (appWasReady) ready();
}
