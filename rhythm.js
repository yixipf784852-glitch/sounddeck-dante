// SoundDeck 09. The HTML audio element always owns playback and volume.
// Read a copy of its samples. Never route playback through an AudioContext.
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => (x = clamp(x), x * x * (3 - 2 * x));
const follow = (x, y, dt, tau) => x + (y - x) * (1 - Math.exp(-dt / tau));
const pulse = (t, a, b, c, d) => ease((t-a)/(b-a)) * ease((d-t)/(d-c));

// A short window of bass-weighted RMS. Ignore DC and combine a little full
// band energy so acoustic and high-register tracks can still drive the rig.
function level(buffer, rate) {
    const gain = 1 - Math.exp(-2 * Math.PI * 160 / rate);
    let low = 0, sum = 0, dc = 0;
    for (const x of buffer) {
        low += (x - low) * gain;
        sum += low * low + .12 * x * x;
        dc += x;
    }
    return Math.sqrt(Math.max(0, sum / buffer.length - (dc / buffer.length) ** 2));
}

function streamMeter(audio) {
    const capture = audio.captureStream || audio.mozCaptureStream;
    if (!capture || !window.AudioContext) return;
    let stream, context, input, analyser;
    function close() {
        input?.disconnect();
        analyser?.disconnect();
        stream?.getTracks().forEach(track => track.stop());
        context?.close().catch(() => {});
    }
    try {
        stream = capture.call(audio);
        if (!stream.getAudioTracks().length) { close(); return; }
        context = new AudioContext();
        if (context.state === 'suspended') context.resume().catch(() => {});
        input = context.createMediaStreamSource(stream);
        analyser = context.createAnalyser();
        analyser.fftSize = context.sampleRate > 32000 ? 2048 : 1024;
        const samples = new Float32Array(analyser.fftSize);
        input.connect(analyser);
        return {
            read() {
                if (context.state !== 'running' || !stream.active) return null;
                analyser.getFloatTimeDomainData(samples);
                return level(samples, context.sampleRate);
            },
            close,
        };
    } catch {
        close();
    }
}

// For browsers without element capture, only decode a bounded *local* file.
// Store one scalar per 25 ms, never a second player or a persistent audio copy.
async function localLevels(url, duration, signal) {
    const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Offline || !url.startsWith('blob:') || !(duration > 0 && duration <= 360)) return;
    const res = await fetch(url, {signal});
    const bytes = Number(res.headers.get('content-length'));
    if (!res.ok || !(bytes > 0 && bytes <= 16 * 1024 * 1024)) return;
    const data = await res.arrayBuffer();
    if (signal.aborted) return;
    const pcm = await new Offline(1, 1, 8000).decodeAudioData(data);
    if (signal.aborted) return;
    const channel = pcm.getChannelData(0), step = Math.round(pcm.sampleRate / 40);
    const values = new Float32Array(Math.ceil(channel.length / step));
    for (let i = 0; i < values.length; i++) {
        values[i] = level(channel.subarray(i * step, i * step + 2 * step), pcm.sampleRate);
        if (i % 800 === 799) {
            await new Promise(resolve => setTimeout(resolve, 0));
            if (signal.aborted) return;
        }
    }
    return values;
}

function sectionStrength(label) {
    if (/预副歌|導歌|导歌|pre[-\s]?chorus|post[-\s]?chorus|サビ前/i.test(label)) return .34;
    if (/副歌|高潮|サビ|chorus|refrain|\b(drop|hook)\b/i.test(label)) return 1;
    return 0;
}

// Pose weights for the supplied 2496 x 1664 rig. Secondary motions follow
// the impulse in sequence, rather than moving the head and hair in lockstep.
export function createChoreography() {
    let floor = 0, previous = 0, age = Infinity, strength = 0, accent = false;
    let nod = 0, origin = 0, tail = 0, thread = 0;
    let lift = 0, drive = 0, audible = 0, chorus = 0;
    return {
        seek() { floor = previous = 0; age = Infinity; accent = false; },
        step(p, t, dt, rms, section, intro, ending, playing) {
            const x = playing && rms != null ? rms : 0;
            age += dt;
            // Detect attacks relative to the recent music. A sustained note
            // must not keep retriggering, even on a very loud recording.
            if (x > .005 && x > floor * 1.32 && x - previous > Math.max(.003, floor * .19) && age >= .355) {
                // Alternate weight on adjacent hits. Begin at the current neck
                // angle even if the previous recovery has not quite finished.
                accent = age > .8 || !accent;
                strength = (.61 + .39 * clamp((x - floor) / Math.max(.035, floor))) *
                    (accent ? 1 : .72) * (.64 + .16 * chorus);
                origin = nod;
                age = 0;
            }
            previous = x;
            floor = follow(floor, x, dt, x > floor ? .22 : .44);
            audible = follow(audible, playing ? (rms == null ? .65 : ease(floor / .012)) : 0, dt, playing ? .15 : .54);
            drive = follow(drive, playing ? (rms == null ? .32 : clamp(Math.sqrt(floor * 5))) : 0, dt, .45);
            chorus = follow(chorus, playing ? section : 0, dt, .42);
            // A soft landing after ~135 ms, then a longer, lighter way back.
            // This is time-based even when the host misses a render frame.
            if (!Number.isFinite(age)) nod = follow(nod, 0, dt, .106);
            else if (age < .135) nod = origin + (strength - origin) * ease(age / .135);
            else nod = strength * (1 - ease((age - .135) / .30) - .045 * pulse(age,.33,.46,.47,.59));
            tail = follow(tail, nod, dt, .087);
            thread = follow(thread, tail, dt, .12);
            const swell = audible * (.18 + .37 * drive + .45 * chorus);
            const look = pulse(intro, 0, .16, .24, .67);
            const smile = pulse(intro, .16, .70, 1.28, 2.26);
            const finish = pulse(ending, 0, .61, 1.29, 2.48);
            lift = follow(lift, swell, dt, .32);
            p.ParamSmile = clamp(.94 * smile + .44 * chorus * audible + .34 * finish);
            p.ParamNod = Math.min(.86, nod + .23 * look + .54 * finish - .16 * smile - .046 * lift);
            p.ParamPalmGaze = clamp(p.ParamPalmGaze * (1 - .82 * lift) * (1 - smile) + .82 * look + .55 * finish + .15 * nod);
            const lids = (1 - finish) * (1 - .37 * look - .065 * p.ParamSmile - .086 * nod);
            p.ParamEyeROpen *= lids;
            p.ParamEyeLOpen *= lids;
            p.ParamAngleZ += .13 * lift * Math.sin(t * 2.18) + .14 * smile;
            p.ParamBreath += .12 * lift - .23 * tail;
            p.ParamFringe += .14 * lift * Math.sin(t * 3.8) + .80 * (nod - tail);
            p.ParamHairRoot += .19 * lift * Math.sin(t * 2.94) + .32 * tail;
            p.ParamHairEnd += .26 * lift * Math.sin(t * 2.94 - 1.10) + .35 * (thread - tail);
            p.ParamFollow = tail;
            p.ParamWrist += .19 * smile + .17 * tail - .16 * finish;
            p.ParamThread += .48 * lift * Math.sin(t * 3.31 - 1.4) + .72 * (thread - tail);
            for (const key in p) p[key] = Math.max(-1, Math.min(1, p[key]));
            return swell;
        },
    };
}

export function bindMusic(audio, signal) {
    const dance = createChoreography();
    const elapsed = at => (performance.now() - at) * .001;
    let visible = false, waiting = false, meter, job, levels, attempted = false;
    let intro = -Infinity, ending = -Infinity, section = 0, unsubscribe, meterStart;
    const running = () => visible && !waiting && !audio.paused && !audio.ended && !audio.seeking && !signal.aborted;
    function stopReading() {
        meter?.close();
        meter = null;
        job?.abort();
        job = null;
        dance.seek();
    }
    function offline() {
        if (job || levels || attempted || !running()) return;
        const work = job = new AbortController();
        localLevels(audio.currentSrc, audio.duration, work.signal)
            .then(data => { if (!work.signal.aborted) levels = data; })
            .catch(() => {}) // Unsupported codecs still get section and transport cues.
            .finally(() => { if (job === work) { job = null; attempted = true; } });
    }
    function listen() {
        if (!running() || meter || levels || job || audio.readyState < 2) return;
        meter = streamMeter(audio);
        meterStart = performance.now();
        if (!meter) offline();
    }
    const on = (type, fn) => audio.addEventListener(type, fn, {signal});
    on('play', () => {
        intro = performance.now();
        ending = -Infinity;
        waiting = false;
        listen();
    });
    on('playing', () => { waiting = false; listen(); });
    on('waiting', () => { waiting = true; });
    on('pause', () => { intro = -Infinity; stopReading(); });
    on('ended', () => { ending = performance.now(); stopReading(); });
    on('seeking', () => { ending = -Infinity; dance.seek(); });
    on('seeked', () => { waiting = false; listen(); });
    function reset() {
        stopReading();
        intro = ending = -Infinity;
        attempted = waiting = false;
        levels = null;
        section = 0;
    }
    on('emptied', reset);
    on('loadstart', reset);
    on('error', reset);
    const readSection = snap => { section = sectionStrength(snap.activeSegment?.label || ''); };
    signal.addEventListener('abort', () => { reset(); unsubscribe?.(); }, {once:true});
    return {
        show(value) {
            if (visible === value) return;
            visible = value;
            if (visible) {
                const bridge = window.__SOUNDDECK__;
                if (bridge) {
                    readSection(bridge.getState());
                    unsubscribe = bridge.subscribe(readSection);
                }
                listen();
            } else {
                intro = ending = -Infinity;
                unsubscribe?.(); unsubscribe = null;
                stopReading();
            }
        },
        apply(pose, t, dt) {
            const play = running();
            let rms = null;
            if (play && meter) {
                try { rms = meter.read(); } catch { rms = null; }
                if (rms == null && elapsed(meterStart) > .8) {
                    meter.close();
                    meter = null;
                    offline();
                }
            }
            if (play && levels) rms = levels[Math.floor(audio.currentTime * 40)] ?? 0;
            if (audio.muted || !audio.volume) rms = 0;
            return dance.step(pose, t, dt, rms, section, elapsed(intro), elapsed(ending), play);
        },
    };
}
