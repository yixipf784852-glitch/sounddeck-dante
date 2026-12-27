import {emphasisIndex,letters,typeStyles} from '../alive/director.js?v=9';

const words=new Intl.Segmenter('ja',{granularity:'word'});
const quiet=/低语|回声|回忆|呢喃|空灵|余韵|囁|静寂|whisper|echo|nostalgi/iu;
const high=/激昂|爆发|呐喊|疾走|激し|高揚|intense|fierce/iu;

// A strike is an editorial correction, never a consequence of a loud beat or exit.
function withdrawn(text){
  const turn=text.match(/^(?:不是|并非|並非)(.+?)[，,、\s]*(?:而是|却是|卻是).+/u)
    ||text.match(/^(.+?)(?:じゃなくて|ではなく).+/u)
    ||text.match(/^not\s+(.+?)[,\s]+but\s+.+/iu)
    ||text.match(/^(.+?)[，,、。！!—]\s*(?:我收回这句话|我收回這句話|取り消す|I take that back)/iu);
  const phrase=turn?.[1].trim();
  return emphasisIndex(text,phrase)>=0?phrase:'';
}

function keyword(text,anchor){
  const offset=Number.isInteger(anchor)?letters(text).slice(0,anchor).join('').length:-1;
  let best='',size=0;
  for(const {segment,index,isWordLike} of words.segment(text)){
    if(!isWordLike||emphasisIndex(text,segment)<0)continue;
    if(index<=offset&&offset<index+segment.length)return segment;
    const n=letters(segment).length;
    if(n>size&&n<=10){best=segment;size=n}
  }
  return best;
}

// This decision is per line. It needs no adjacent text, playback clock or song identity.
export function typeset(seg,line,index=0){
  const {text,delivery,typeset:style}=line;
  const emph=emphasisIndex(text,line.emph)>=0?line.emph:'';
  if(typeStyles.includes(style)){
    if(style==='rewrite'&&(line.emph===undefined||emph))return {style,emph:emph||text};
    if(style==='accent'&&emph)return {style,emph};
    if(style!=='accent'&&style!=='rewrite')return {style,emph:''};
  }
  const correction=withdrawn(text);
  if(correction)return {style:'rewrite',emph:correction};
  if(emph)return {style:'accent',emph};
  const length=letters(text).length,energy=seg.energy??.45,mood=seg.mood||'';
  const hit=delivery==='impact'||line.hitAt!==undefined;
  const force=energy>.72||high.test(mood);
  if(!hit&&(delivery==='whisper'||delivery==='sustain'||quiet.test(mood)||energy<.21))
    return {style:'echo',emph:''};
  if(length<=8&&(index===0||hit&&force))return {style:'title',emph:''};
  if(hit||delivery==='staccato'&&force){
    const focus=keyword(text,line.anchorCharIndex);
    if(focus)return {style:'accent',emph:focus};
  }
  return {style:'plain',emph:''};
}
