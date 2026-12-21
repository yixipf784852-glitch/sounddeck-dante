// SillyTavern 1.19.0 context, without iframe or script globals.
export function createHost(context,signal) {
    const ctx=context();
    for(const key of ['setExtensionPrompt','loadWorldInfo']) {
        if(typeof ctx[key]!=='function') throw Error('Missing context.'+key);
    }
    function worldNames(c) {
        if(typeof c.getWorldInfoNames==='function') return c.getWorldInfoNames();
        return Array.from(document.querySelectorAll('#world_info option')).map(o=>o.textContent.trim()).filter(Boolean);
    }
    const event=ctx.eventSource, id='music_time_sync_copilot_prompt';
    const IN_CHAT=1,SYSTEM=0;
    let own;
    function clear() {
        const prompts=context().extensionPrompts;
        if(own && own===prompts?.[id]) delete prompts[id];
        own=null;
    }
    signal.addEventListener('abort',clear,{once:true});
    return {
        tavern_events:ctx.eventTypes,
        eventOn(name,fn){
            if(signal.aborted)return;
            event.on(name,fn);
            signal.addEventListener('abort',()=>event.removeListener(name,fn),{once:true});
        },
        injectPrompts([entry]){
            if(signal.aborted)return;
            if(entry.id!==id || entry.position!=='in_chat' || entry.role!=='system')throw Error('Unsupported prompt');
            const c=context();
            c.setExtensionPrompt(id,entry.content,IN_CHAT,entry.depth,entry.should_scan,SYSTEM);
            own=c.extensionPrompts[id];
        },
        uninjectPrompts(ids){if(ids.includes(id))clear()},
        getWorldbookNames(){return worldNames(context())},
        async getWorldbook(name){
            const c=context();
            if(!worldNames(c).includes(name))return [];
            const info=await c.loadWorldInfo(name);
            if(signal.aborted)return [];
            return Object.values(info?.entries||{}).filter(Boolean).map(entry=>({
                uid:entry.uid, name:entry.comment||'', comment:entry.comment||'',content:entry.content||'',
                strategy:{keys:Array.isArray(entry.key)?entry.key:[]},
            }));
        },
        // The player's own HTTP request remains the primary model source.
        getModelList(...args){return window.TavernHelper?.getModelList?.(...args)},
    };
}
