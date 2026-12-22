// Worldbook late-arrival lyrics auto-sync, instant local layout, and text-only AI alignment.
// Works strictly on already-parsed SoundDeck timelines without re-uploading audio.

const INSTRUMENTAL_SEG_RE =
  /^(?:(?:前奏|间奏|尾奏|尾声|器乐|纯音乐|伴奏|过门|终奏|过渡)|(?:intro|interlude|outro|instrumental|solo|break|bridge\s*inst)\b)/i;
const VOCAL_CUE_RE = /人声|演唱|唱腔|主唱|合唱|和声|女声|男声|开口|咬字|吟唱|vocal|sing|voice|chorus/i;
const LYRIC_HEADING_RE =
  /^(?:[#*\s]*)(?:【|\[)?\s*(?:完整)?(?:原版|日文|中文|原文)?(?:歌词|歌詞|lyrics?)\s*(?:】|\])?\s*[:：]?\s*$/i;
const NON_LYRIC_HEADING_RE =
  /^(?:[#*\s]*)(?:【|\[)?\s*(?:简介|簡介|背景|创作背景|歌曲信息|曲目信息|基本信息|乐评|听感|听觉|角色反应|设定|备注|附注|说明|赏析|风格|about|info|notes?|background|credits?)\s*(?:】|\])?\s*[:：]?\s*$/i;
const META_LINE_RE =
  /^(?:歌名|曲名|歌曲|标题|歌手|演唱|原唱|翻唱|作词|作詞|作曲|编曲|編曲|专辑|專輯|发行|發行|年份|时长|時長|风格|風格|流派|标签|標籤|世界书|条目|BPM|调性|調性|备注|简介|说明|Title|Artist|Vocal|Lyrics?\s*by|Music|Composer|Arranger|Album|BPM|Genre)\s*[:：]/i;
const SECTION_TAG_RE =
  /^(?:【|\[)?\s*(前奏|间奏|尾奏|尾声|导歌|预副歌|預副歌|主歌|副歌|高潮|桥段|橋段|过渡|过门|合唱|尾段|intro|verse|pre[-\s]?chorus|chorus|bridge|outro|interlude|hook|refrain)(?:\s*[0-9一二三四五六七八九十A-Za-z\-]*)?\s*(?:】|\])?\s*[:：]?\s*$/i;
const LRC_TAG_RE = /\[(\d{1,3}):([0-5]\d)(?:[.:](\d{1,3}))?\]/g;
const PLAIN_TIME_RE = /^[\(\[（【]?\s*(\d{1,2}):([0-5]\d)(?:[.:](\d{1,3}))?\s*[\)\]）】]?\s+(.+)$/;

export function hashLyricsText(text) {
  const s = String(text || '').trim();
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36) + '_' + s.length;
}

export function timelineHasAnyLyrics(timeline) {
  if (!timeline || !Array.isArray(timeline.segments) || !timeline.segments.length) return false;
  return timeline.segments.some((s) => String(s?.lyrics || '').trim().length > 0);
}

function normalizeSectionKind(raw) {
  const s = String(raw || '').toLowerCase();
  if (/预副歌|預副歌|导歌|導歌|pre[-\s]?chorus/.test(s)) return 'prechorus';
  if (/副歌|高潮|サビ|chorus|hook|refrain/.test(s)) return 'chorus';
  if (/主歌|verse/.test(s)) return 'verse';
  if (/桥段|橋段|bridge|过渡/.test(s)) return 'bridge';
  if (/尾声|尾奏|尾段|outro/.test(s)) return 'outro';
  if (/前奏|intro/.test(s)) return 'intro';
  if (/间奏|interlude|solo|break/.test(s)) return 'interlude';
  return '';
}

function isPureInstrumentalSegment(seg) {
  const label = String(seg?.label || '').trim();
  const cues = String(seg?.audio_cues || '').trim();
  if (INSTRUMENTAL_SEG_RE.test(label) && !VOCAL_CUE_RE.test(cues)) return true;
  if (/纯器乐|无演唱|无人声|instrumental\s+only/i.test(cues) && !VOCAL_CUE_RE.test(label)) return true;
  return false;
}

/**
 * Extract clean lyrics (LRC timestamped, section-tagged, or stanza blocks) from a SillyTavern Worldbook entry.
 */
export function parseWorldbookLyrics(rawText) {
  const cleanedSrc = String(rawText || '')
    .replace(/\r\n?/g, '\n')
    .replace(/\[\s*System\s+Instruction\s*:[\s\S]*?\]/gi, '')
    .trim();
  const src = cleanedSrc
    .split('\n')
    .filter((l) => !/^\s*(?:Detect\s+song|Play\s+Audio|Cover\s+Image)\s*[:"]/i.test(l))
    .join('\n')
    .trim();
  if (!src) return { hasLyrics: false, kind: 'empty', timed: [], sections: [], stanzas: [], lines: [] };

  const allLines = src.split('\n');

  // 1. Check for timestamped LRC or mm:ss lines first
  const timed = [];
  for (const raw of allLines) {
    const t = raw.trim();
    if (!t) continue;
    LRC_TAG_RE.lastIndex = 0;
    const matches = [...t.matchAll(LRC_TAG_RE)];
    if (matches.length) {
      const content = t.replace(LRC_TAG_RE, '').trim();
      if (!content || META_LINE_RE.test(content)) continue;
      for (const m of matches) {
        const sec = Number(m[1]) * 60 + Number(m[2]) + Number('0.' + (m[3] || '0'));
        if (Number.isFinite(sec)) timed.push({ sec, text: content });
      }
      continue;
    }
    const pm = t.match(PLAIN_TIME_RE);
    if (pm) {
      const sec = Number(pm[1]) * 60 + Number(pm[2]) + Number('0.' + (pm[3] || '0'));
      const content = pm[4].trim();
      if (content && !META_LINE_RE.test(content) && !SECTION_TAG_RE.test(content)) {
        timed.push({ sec, text: content });
      }
    }
  }
  if (timed.length >= 2) {
    timed.sort((a, b) => a.sec - b.sec);
    return {
      hasLyrics: true,
      kind: 'lrc',
      timed,
      sections: [],
      stanzas: [],
      lines: timed.map((x) => x.text),
    };
  }

  // 2. Narrow down to explicit 【歌词】 / Lyrics: block when present
  let startIdx = 0;
  let endIdx = allLines.length;
  const lyricStart = allLines.findIndex((l) => LYRIC_HEADING_RE.test(l.trim()));
  if (lyricStart >= 0) {
    startIdx = lyricStart + 1;
    for (let i = startIdx; i < allLines.length; i++) {
      if (NON_LYRIC_HEADING_RE.test(allLines[i].trim())) {
        endIdx = i;
        break;
      }
    }
  }

  const body = allLines.slice(startIdx, endIdx);
  const sections = [];
  const stanzas = [];
  let curSec = { label: '', kind: '', lines: [] };
  let curStanza = [];
  let inNonLyricBlock = false;

  const flushStanza = () => {
    if (curStanza.length) {
      stanzas.push(curStanza.slice());
      curStanza = [];
    }
  };
  const flushSec = () => {
    if (curSec.lines.length) {
      sections.push({ ...curSec, lines: curSec.lines.slice() });
      curSec = { label: '', kind: '', lines: [] };
    }
  };

  for (const raw of body) {
    const t = raw.trim();
    if (!t) {
      flushStanza();
      continue;
    }
    if (/^[-=_~*#]{3,}$/.test(t)) {
      flushStanza();
      continue;
    }
    if (NON_LYRIC_HEADING_RE.test(t)) {
      flushStanza();
      flushSec();
      inNonLyricBlock = true;
      continue;
    }
    if (LYRIC_HEADING_RE.test(t)) {
      inNonLyricBlock = false;
      continue;
    }
    if (inNonLyricBlock) continue;
    if (META_LINE_RE.test(t)) continue;

    const sm = t.match(SECTION_TAG_RE);
    if (sm) {
      flushStanza();
      flushSec();
      const kind = normalizeSectionKind(sm[1]);
      curSec = { label: sm[1], kind, lines: [] };
      continue;
    }

    // Strip inline leading [mm:ss] if single stray tag exists
    const cleaned = t.replace(LRC_TAG_RE, '').trim();
    if (!cleaned) continue;
    curStanza.push(cleaned);
    curSec.lines.push(cleaned);
  }
  flushStanza();
  flushSec();

  const flatLines = stanzas.flat();
  if (!flatLines.length) {
    return { hasLyrics: false, kind: 'empty', timed: [], sections: [], stanzas: [], lines: [] };
  }

  // Require at least 2 lyric lines or >= 10 non-whitespace chars so brief title-only stubs aren't mistaken for lyrics
  const totalChars = flatLines.join('').replace(/\s+/g, '').length;
  if (flatLines.length < 2 && totalChars < 10) {
    return { hasLyrics: false, kind: 'stub', timed: [], sections: [], stanzas: [], lines: [] };
  }

  const hasLabeledSections = sections.filter((s) => s.kind && s.lines.length > 0).length >= 2;
  return {
    hasLyrics: true,
    kind: hasLabeledSections ? 'section' : 'stanza',
    timed: [],
    sections: hasLabeledSections ? sections : [],
    stanzas,
    lines: flatLines,
  };
}

/**
 * Distribute parsed worldbook lyrics into existing parsed timeline segments without touching timestamps or audio_cues.
 */
export function layoutLyricsIntoSegments(segments, parsed, stripTranslationFn) {
  if (!Array.isArray(segments) || !segments.length || !parsed?.hasLyrics) {
    return { appliedCount: 0, mode: 'none', lyricsByIndex: [] };
  }

  const n = segments.length;
  const buckets = Array.from({ length: n }, () => []);
  let mode = 'weighted';

  if (parsed.kind === 'lrc' && parsed.timed.length) {
    mode = 'lrc';
    for (const item of parsed.timed) {
      let idx = segments.findIndex((s) => item.sec >= (Number(s.start_sec) || 0) && item.sec < (Number(s.end_sec) || 0));
      if (idx < 0) {
        if (item.sec < (Number(segments[0].start_sec) || 0)) idx = 0;
        else idx = n - 1;
      }
      buckets[idx].push(item.text);
    }
  } else {
    let vocalIdxs = [];
    for (let i = 0; i < n; i++) {
      if (!isPureInstrumentalSegment(segments[i])) vocalIdxs.push(i);
    }
    if (!vocalIdxs.length) vocalIdxs = Array.from({ length: n }, (_, i) => i);

    const vCount = vocalIdxs.length;

    // Try section-kind alignment when worldbook carries section labels and counts match closely
    let matchedBySection = false;
    if (parsed.kind === 'section' && parsed.sections.length) {
      const vocalSecs = parsed.sections.filter((s) => !['intro', 'interlude'].includes(s.kind) && s.lines.length);
      if (vocalSecs.length === vCount) {
        mode = 'section';
        for (let k = 0; k < vCount; k++) {
          buckets[vocalIdxs[k]].push(...vocalSecs[k].lines);
        }
        matchedBySection = true;
      } else if (vocalSecs.length > 0 && vocalSecs.length < vCount) {
        // Greedy sequential matching by section kind (verse/chorus/bridge/outro)
        let cursor = 0;
        const temp = Array.from({ length: n }, () => []);
        let hits = 0;
        for (const sec of vocalSecs) {
          let target = -1;
          for (let j = cursor; j < vCount; j++) {
            const segKind = normalizeSectionKind(segments[vocalIdxs[j]]?.label || '');
            if (segKind && segKind === sec.kind) {
              target = j;
              break;
            }
          }
          if (target >= 0) {
            temp[vocalIdxs[target]].push(...sec.lines);
            cursor = target + 1;
            hits++;
          }
        }
        if (hits === vocalSecs.length) {
          mode = 'section';
          for (let i = 0; i < n; i++) buckets[i] = temp[i];
          matchedBySection = true;
        }
      }
    }

    if (!matchedBySection) {
      // Exact stanza-to-vocal-segment 1:1 when counts match
      if (parsed.stanzas.length === vCount && parsed.stanzas.length >= 2) {
        mode = 'stanza';
        for (let k = 0; k < vCount; k++) {
          buckets[vocalIdxs[k]].push(...parsed.stanzas[k]);
        }
      } else {
        // Duration-weighted distribution preserving intact lines (never cuts mid-line)
        mode = 'weighted';
        const lines = parsed.lines;
        const weights = vocalIdxs.map((idx) => {
          const s = segments[idx];
          const dur = Math.max(4, (Number(s.end_sec) || 0) - (Number(s.start_sec) || 0));
          return dur;
        });
        const totalW = weights.reduce((a, b) => a + b, 0) || 1;
        const lineLens = lines.map((l) => Math.max(4, l.replace(/\s+/g, '').length));
        const totalChars = lineLens.reduce((a, b) => a + b, 0) || 1;

        let lineIdx = 0;
        let accW = 0;
        let accC = 0;
        for (let k = 0; k < vCount && lineIdx < lines.length; k++) {
          accW += weights[k];
          const targetFrac = accW / totalW;
          const remainingSegs = vCount - 1 - k;
          const segIdx = vocalIdxs[k];

          if (k === vCount - 1) {
            while (lineIdx < lines.length) {
              buckets[segIdx].push(lines[lineIdx++]);
            }
            break;
          }

          while (lineIdx < lines.length) {
            const remainingLines = lines.length - lineIdx;
            if (buckets[segIdx].length > 0 && remainingLines <= remainingSegs) break;
            const curDiff = Math.abs(accC / totalChars - targetFrac);
            const nextDiff = Math.abs((accC + lineLens[lineIdx]) / totalChars - targetFrac);
            if (buckets[segIdx].length > 0 && nextDiff > curDiff) break;
            accC += lineLens[lineIdx];
            buckets[segIdx].push(lines[lineIdx++]);
          }
        }
      }
    }
  }

  let lyricsByIndex = buckets.map((arr) => arr.join('\n').trim());
  if (typeof stripTranslationFn === 'function') {
    const totalLen = lyricsByIndex.reduce((sum, s) => sum + s.length, 0);
    const hasLong = lyricsByIndex.some((s) => s.length > 120);
    if (totalLen > 900 || hasLong) {
      lyricsByIndex = lyricsByIndex.map((s) => (s && (totalLen > 900 || s.length > 120) ? stripTranslationFn(s) : s));
    }
  }
  const appliedCount = lyricsByIndex.filter(Boolean).length;
  return { appliedCount, mode, lyricsByIndex };
}

/**
 * Build a lightweight text-only prompt (zero audio upload!) so the Secondary API can precisely align
 * worldbook lyrics onto existing timestamped segments.
 */
export function buildTextOnlyLyricAlignPrompt(songTitle, segments, wbText) {
  const segList = segments.map((s, idx) => ({
    index: idx,
    start_sec: Number(s.start_sec) || 0,
    end_sec: Number(s.end_sec) || 0,
    label: String(s.label || `段落${idx + 1}`),
    mood: String(s.mood || ''),
    audio_cues: String(s.audio_cues || '').slice(0, 140),
  }));
  return [
    '你是音乐时间轴歌词排版助手。现在歌曲已经完成音频声学切分，用户刚刚在世界书中补入了歌词资料。',
    '请把下面世界书中的原歌词精准分配排版到已有分段的对应位置上，严格遵守以下规则：',
    '1. 仅输出一个 JSON 对象，不要 Markdown 代码块外的解释文字。',
    '2. 不得增删、合并或修改任何分段的 index、start_sec、end_sec。',
    '3. 纯器乐段落（如前奏/间奏/尾奏且听觉注记无人声）的 lyrics 保持空字符串 ""。',
    '4. 仅使用世界书中给出的真实歌词文本，严禁凭空编造未出现的歌词；若世界书含双语译文，可仅保留原唱主歌词行。',
    '5. 输出格式严格为：{"segments":[{"index":0,"lyrics":""},{"index":1,"lyrics":"第一行\\n第二行"}]}',
    '',
    `曲名：${songTitle || '未知曲目'}`,
    `已有分段（共 ${segList.length} 段）：`,
    JSON.stringify(segList),
    '',
    '世界书歌词资料：',
    '"""',
    String(wbText || '').slice(0, 6000),
    '"""',
  ].join('\n');
}

export function parseTextOnlyLyricAlignResponse(rawText, segCount) {
  const s = String(rawText || '').trim();
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : s;
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('模型未返回有效 JSON 排版结果');
  const parsed = JSON.parse(candidate.slice(start, end + 1));
  const list = Array.isArray(parsed?.segments) ? parsed.segments : Array.isArray(parsed) ? parsed : null;
  if (!list || !list.length) throw new Error('JSON 缺少 segments 数组');
  const out = Array.from({ length: segCount }, () => '');
  let appliedCount = 0;
  for (const row of list) {
    const idx = Number(row?.index);
    if (!Number.isInteger(idx) || idx < 0 || idx >= segCount) continue;
    const text = String(row?.lyrics || '').trim();
    out[idx] = text;
    if (text) appliedCount++;
  }
  if (!appliedCount) throw new Error('排版结果中未包含有效歌词行');
  return { appliedCount, lyricsByIndex: out };
}
