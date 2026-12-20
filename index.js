import { mountDeck } from './deck.js';
import { createHost } from './native-host.js';
import { attachPortrait } from './portrait.js';

let session;
export function dispose(){
    const current=session;
    session=null;
    current?.abort();
}
export function activate(){
    if(session) return;
    const ctx=window.SillyTavern?.getContext?.();
    if(!ctx?.eventSource || !ctx?.eventTypes?.APP_READY) throw Error('SoundDeck requires SillyTavern 1.19');
    const life=session=new AbortController();
    const signal=life.signal;
    const start=()=>{
        if(signal.aborted) return;
        if(window.__SOUNDDECK__ || document.querySelector('#st-music-sounddeck-panel,#st-music-time-sync-copilot-panel')){
            console.warn('[DANTE] Existing SoundDeck left untouched. Disable it and refresh to use this extension.');
            window.toastr?.warning?.('检测到另一份 SoundDeck。请停用旧脚本后刷新，DANTE 暂未启动。');
            return;
        }
        try {
            const api=createHost(()=>window.SillyTavern.getContext(),signal);
            const deck=mountDeck(api,signal);
            signal.addEventListener('abort',deck.destroy,{once:true});
            const css=document.createElement('link');
            css.rel='stylesheet';
            css.href=new URL('sleeve.css',import.meta.url).href;
            signal.addEventListener('abort',()=>css.remove(),{once:true});
            document.head.append(css);
            attachPortrait(deck,signal);
        } catch(err) {
            dispose();
            console.error('[DANTE] Mount failed',err);
            throw err;
        }
    };
    const {eventSource,eventTypes}=ctx;
    let started=false;
    const ready=()=>{if(!started){started=true;start()}};
    signal.addEventListener('abort',()=>eventSource.removeListener(eventTypes.APP_READY,ready),{once:true});
    window.addEventListener('pagehide',e=>{if(!e.persisted)dispose()},{signal});
    eventSource.on(eventTypes.APP_READY,ready);
}
