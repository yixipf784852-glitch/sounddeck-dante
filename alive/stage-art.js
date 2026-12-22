// Alive1000 · The silvered glass. The wall stays empty; three anatomical
// close-ups share one clock and are painted only inside the actual glass.
// Preserve the v0.5 preview API: pos is now a reveal phase, never an X position.

export const BG_SLOTS = Object.freeze([
  { id: 'bg_01_whale_surreal', beast: 'whale', era: 'surreal', palette: 'studio', sprite: 'whale_surreal', label: '01 · WHALE / SURREAL' },
  { id: 'bg_02_leviathan_surreal', beast: 'leviathan', era: 'surreal', palette: 'lilac', sprite: 'leviathan_surreal', label: '02 · LEVIATHAN / SURREAL' },
  { id: 'bg_03_chimera_surreal', beast: 'chimera', era: 'surreal', palette: 'black', sprite: 'chimera_surreal', label: '03 · CHIMERA / SURREAL' },
  { id: 'bg_04_whale_impression', beast: 'whale', era: 'impression', palette: 'studio', sprite: 'whale_impression', label: '04 · WHALE / IMPRESSION' },
  { id: 'bg_05_leviathan_constructivism', beast: 'leviathan', era: 'constructivism', palette: 'lilac', sprite: 'leviathan_constructivism', label: '05 · LEVIATHAN / CONSTRUCTIVISM' },
  { id: 'bg_06_chimera_y2k', beast: 'chimera', era: 'y2k', palette: 'black', sprite: 'chimera_y2k', label: '06 · CHIMERA / Y2K' },
]);

// Populated at build time by build_v050.py from assets/alive_sprites/
export const AVAILABLE_BG_IDS = Object.freeze(["bg_01_whale_surreal", "bg_02_leviathan_surreal", "bg_03_chimera_surreal", "bg_04_whale_impression", "bg_05_leviathan_constructivism", "bg_06_chimera_y2k"]);
const SPRITES_META = {"beasts":{"whale":{"w":780,"h":254,"wingW":320,"wingH":140},"leviathan":{"w":780,"h":312},"chimera":{"w":760,"h":537}},"frames":{"f_round":{"w":199,"h":206,"poly":[[0.8498,0.5007],[0.8454,0.5546],[0.8323,0.6072],[0.8154,0.6594],[0.7735,0.6976],[0.7275,0.7273],[0.6968,0.7717],[0.6413,0.7819],[0.597,0.8101],[0.5464,0.8268],[0.493,0.8211],[0.4395,0.8268],[0.3889,0.8101],[0.3333,0.8035],[0.2892,0.7717],[0.2478,0.7376],[0.2084,0.7005],[0.1751,0.6572],[0.1584,0.6057],[0.1455,0.5539],[0.1462,0.5007],[0.1505,0.4483],[0.1632,0.3972],[0.1796,0.3465],[0.2125,0.3038],[0.2549,0.2707],[0.2951,0.2376],[0.3378,0.2066],[0.3889,0.1914],[0.4395,0.1747],[0.493,0.1755],[0.5464,0.1747],[0.5986,0.1868],[0.6481,0.2066],[0.6968,0.2297],[0.7382,0.2639],[0.7654,0.3096],[0.8064,0.3465],[0.8275,0.3957],[0.8454,0.4468]]},"f_hex":{"w":180,"h":212,"poly":[[0.8888,0.5003],[0.8676,0.549],[0.8278,0.5893],[0.8025,0.6288],[0.7796,0.6695],[0.753,0.7105],[0.7177,0.7484],[0.6896,0.8071],[0.6377,0.8458],[0.5802,0.901],[0.5055,0.8871],[0.4342,0.8824],[0.3853,0.8144],[0.3365,0.7819],[0.2965,0.7446],[0.2541,0.7138],[0.2268,0.6722],[0.1986,0.6331],[0.162,0.5951],[0.1214,0.552],[0.1277,0.5003],[0.1598,0.4539],[0.1885,0.4129],[0.2134,0.374],[0.2358,0.334],[0.2619,0.2935],[0.2932,0.2523],[0.3239,0.1977],[0.3613,0.1235],[0.429,0.0904],[0.5055,0.0852],[0.5759,0.123],[0.6308,0.1729],[0.6745,0.2187],[0.7079,0.2637],[0.749,0.2935],[0.7796,0.3312],[0.8025,0.3719],[0.8383,0.4085],[0.8896,0.4487]]},"f_square":{"w":219,"h":209,"poly":[[0.7207,0.4927],[0.7223,0.5323],[0.7221,0.574],[0.7233,0.6208],[0.7234,0.6755],[0.7061,0.7261],[0.647,0.7288],[0.5994,0.7314],[0.5581,0.7338],[0.5197,0.7337],[0.4833,0.7319],[0.4468,0.7337],[0.4085,0.7338],[0.3672,0.7314],[0.3196,0.7288],[0.2573,0.7295],[0.2469,0.6727],[0.2432,0.6208],[0.2444,0.574],[0.2442,0.5323],[0.2413,0.4927],[0.2442,0.453],[0.2444,0.4113],[0.2432,0.3645],[0.2432,0.3099],[0.2605,0.2592],[0.3222,0.2604],[0.3672,0.2539],[0.4099,0.256],[0.4468,0.2516],[0.4833,0.2534],[0.5197,0.2516],[0.5567,0.256],[0.5994,0.2539],[0.647,0.2565],[0.7125,0.2525],[0.7197,0.3127],[0.7193,0.3667],[0.7221,0.4113],[0.7223,0.453]]},"f_oval_slim":{"w":151,"h":249,"poly":[[0.8218,0.498],[0.8242,0.5307],[0.8116,0.5625],[0.8086,0.5983],[0.7948,0.6349],[0.7791,0.6769],[0.7449,0.7157],[0.7036,0.7592],[0.6478,0.8035],[0.5732,0.8391],[0.4841,0.8474],[0.395,0.8391],[0.3204,0.8035],[0.2556,0.7699],[0.2116,0.7254],[0.1891,0.6769],[0.1733,0.6349],[0.1595,0.5983],[0.1566,0.5625],[0.1505,0.53],[0.153,0.498],[0.1505,0.4659],[0.1566,0.4335],[0.1654,0.3995],[0.1733,0.3611],[0.1937,0.3219],[0.2233,0.2803],[0.2616,0.2332],[0.3183,0.1886],[0.396,0.1608],[0.4841,0.1486],[0.5732,0.1569],[0.6519,0.1848],[0.7066,0.2332],[0.7566,0.2705],[0.7791,0.3191],[0.8002,0.3587],[0.8086,0.3977],[0.8116,0.4335],[0.8242,0.4653]]},"f_diamond":{"w":196,"h":242,"poly":[[0.8537,0.499],[0.8191,0.5404],[0.7974,0.5782],[0.7648,0.6097],[0.7401,0.6423],[0.713,0.6743],[0.6795,0.7029],[0.6494,0.742],[0.6085,0.778],[0.5596,0.8214],[0.4966,0.8503],[0.4335,0.8214],[0.3846,0.778],[0.346,0.7383],[0.3136,0.7029],[0.2837,0.6714],[0.2571,0.6399],[0.2283,0.6097],[0.2006,0.5769],[0.174,0.5404],[0.1445,0.499],[0.1589,0.4557],[0.1909,0.4186],[0.2238,0.3865],[0.253,0.3557],[0.2837,0.3266],[0.3136,0.2951],[0.346,0.2597],[0.3846,0.22],[0.4335,0.1766],[0.4966,0.1436],[0.5596,0.1766],[0.6069,0.2239],[0.6471,0.2597],[0.6795,0.2951],[0.713,0.3237],[0.7401,0.3557],[0.7648,0.3883],[0.8022,0.4186],[0.8291,0.4564]]},"f_arch":{"w":158,"h":300,"poly":[[0.7846,0.5469],[0.7807,0.5729],[0.7858,0.6011],[0.7814,0.6307],[0.7811,0.6662],[0.7831,0.7122],[0.7816,0.7734],[0.7794,0.8676],[0.6965,0.9156],[0.5804,0.9176],[0.4688,0.9192],[0.3563,0.9207],[0.2411,0.9156],[0.1555,0.8704],[0.156,0.7734],[0.1545,0.7122],[0.1518,0.668],[0.151,0.6321],[0.1518,0.6011],[0.1511,0.5733],[0.153,0.5469],[0.1511,0.5204],[0.1518,0.4927],[0.151,0.4617],[0.1518,0.4257],[0.1545,0.3815],[0.156,0.3203],[0.1794,0.248],[0.261,0.2103],[0.3526,0.1609],[0.4688,0.1038],[0.5859,0.1579],[0.6802,0.2045],[0.7609,0.2453],[0.7816,0.3203],[0.7831,0.3815],[0.7811,0.4275],[0.7814,0.4631],[0.7858,0.4927],[0.7807,0.5209]]},"f_oval_gold":{"w":226,"h":296,"poly":[[0.8688,0.4957],[0.8642,0.5401],[0.859,0.5855],[0.848,0.6322],[0.83,0.6804],[0.8006,0.7274],[0.765,0.7772],[0.714,0.8208],[0.6502,0.8556],[0.5767,0.8794],[0.4971,0.8842],[0.4175,0.8794],[0.3426,0.8588],[0.2781,0.8238],[0.2292,0.7772],[0.1936,0.7274],[0.1606,0.6824],[0.1462,0.6322],[0.131,0.5865],[0.13,0.5401],[0.1298,0.4957],[0.13,0.4513],[0.1394,0.407],[0.1462,0.3592],[0.1678,0.313],[0.1967,0.2664],[0.2318,0.2169],[0.2821,0.1736],[0.3439,0.1359],[0.4168,0.1086],[0.4971,0.1004],[0.5774,0.1086],[0.6516,0.1326],[0.714,0.1706],[0.765,0.2142],[0.8037,0.2616],[0.8264,0.313],[0.844,0.3607],[0.859,0.4059],[0.8642,0.4513]]},"f_oval_baroque":{"w":208,"h":286,"poly":[[0.8236,0.4944],[0.8195,0.5316],[0.8167,0.57],[0.8051,0.6087],[0.7961,0.6527],[0.7822,0.7021],[0.7481,0.7462],[0.7084,0.7966],[0.6482,0.8336],[0.5764,0.8605],[0.4966,0.872],[0.4169,0.8605],[0.3436,0.8369],[0.2871,0.7935],[0.2423,0.749],[0.2145,0.6996],[0.1971,0.6527],[0.1839,0.6103],[0.1766,0.57],[0.1737,0.5316],[0.1745,0.4944],[0.1737,0.4572],[0.1766,0.4188],[0.1839,0.3785],[0.1933,0.3341],[0.2145,0.2892],[0.2423,0.2398],[0.2871,0.1953],[0.3451,0.1552],[0.4162,0.1249],[0.4966,0.1203],[0.5771,0.1249],[0.6482,0.1552],[0.7084,0.1922],[0.7481,0.2427],[0.7754,0.2917],[0.7961,0.3362],[0.8051,0.3801],[0.8167,0.4188],[0.8243,0.4567]]},"f_oval_iron":{"w":238,"h":300,"poly":[[0.9183,0.5234],[0.9134,0.5726],[0.9063,0.6226],[0.8958,0.6747],[0.874,0.7266],[0.8433,0.7787],[0.7981,0.8255],[0.744,0.8699],[0.6777,0.905],[0.6011,0.9227],[0.5214,0.9277],[0.4417,0.9227],[0.3663,0.9021],[0.2988,0.8699],[0.2447,0.8255],[0.205,0.7744],[0.1751,0.723],[0.1539,0.6719],[0.1365,0.6226],[0.1294,0.5726],[0.1245,0.5234],[0.1256,0.4737],[0.1328,0.4233],[0.147,0.3721],[0.1688,0.3202],[0.1995,0.2681],[0.2447,0.2213],[0.2988,0.1769],[0.3663,0.1447],[0.4417,0.1241],[0.5214,0.116],[0.6011,0.1241],[0.6765,0.1447],[0.7422,0.1796],[0.7958,0.2238],[0.8378,0.2724],[0.8708,0.322],[0.8889,0.3749],[0.9063,0.4242],[0.9134,0.4742]]},"f_hex_gear":{"w":200,"h":300,"poly":[[0.8873,0.4676],[0.8793,0.5075],[0.8496,0.543],[0.8217,0.5764],[0.7948,0.6097],[0.7648,0.6432],[0.732,0.6792],[0.6944,0.7202],[0.6378,0.7477],[0.5667,0.7433],[0.5011,0.7379],[0.4382,0.7324],[0.3808,0.7143],[0.3348,0.685],[0.2994,0.6525],[0.2631,0.6261],[0.2395,0.5942],[0.213,0.5654],[0.1873,0.5355],[0.1621,0.5034],[0.1348,0.4676],[0.11,0.4264],[0.1402,0.3895],[0.1659,0.3539],[0.1968,0.3203],[0.2258,0.2842],[0.2587,0.2454],[0.2974,0.2013],[0.3441,0.1457],[0.4454,0.2332],[0.5011,0.2434],[0.5543,0.244],[0.6184,0.2272],[0.6839,0.2287],[0.7184,0.2685],[0.7508,0.3013],[0.7735,0.3358],[0.8011,0.3658],[0.8276,0.397],[0.8532,0.4305]]},"f_diamond_dark":{"w":196,"h":242,"poly":[[0.8537,0.499],[0.8191,0.5404],[0.7974,0.5782],[0.7648,0.6097],[0.7401,0.6423],[0.713,0.6743],[0.6795,0.7029],[0.6494,0.742],[0.6085,0.778],[0.5596,0.8214],[0.4966,0.8503],[0.4335,0.8214],[0.3846,0.778],[0.346,0.7383],[0.3136,0.7029],[0.2837,0.6714],[0.2571,0.6399],[0.2283,0.6097],[0.2006,0.5769],[0.174,0.5404],[0.1445,0.499],[0.1589,0.4557],[0.1909,0.4186],[0.2238,0.3865],[0.253,0.3557],[0.2837,0.3266],[0.3136,0.2951],[0.346,0.2597],[0.3846,0.22],[0.4335,0.1766],[0.4966,0.1436],[0.5596,0.1766],[0.6069,0.2239],[0.6471,0.2597],[0.6795,0.2951],[0.713,0.3237],[0.7401,0.3557],[0.7648,0.3883],[0.8022,0.4186],[0.8291,0.4564]]},"f_round_dark":{"w":199,"h":206,"poly":[[0.8498,0.5007],[0.8454,0.5546],[0.8323,0.6072],[0.8154,0.6594],[0.7735,0.6976],[0.7275,0.7273],[0.6968,0.7717],[0.6413,0.7819],[0.597,0.8101],[0.5464,0.8268],[0.493,0.8211],[0.4395,0.8268],[0.3889,0.8101],[0.3333,0.8035],[0.2892,0.7717],[0.2478,0.7376],[0.2084,0.7005],[0.1751,0.6572],[0.1584,0.6057],[0.1455,0.5539],[0.1462,0.5007],[0.1505,0.4483],[0.1632,0.3972],[0.1796,0.3465],[0.2125,0.3038],[0.2549,0.2707],[0.2951,0.2376],[0.3378,0.2066],[0.3889,0.1914],[0.4395,0.1747],[0.493,0.1755],[0.5464,0.1747],[0.5986,0.1868],[0.6481,0.2066],[0.6968,0.2297],[0.7382,0.2639],[0.7654,0.3096],[0.8064,0.3465],[0.8275,0.3957],[0.8454,0.4468]]},"f_hex_lilac":{"w":180,"h":212,"poly":[[0.8888,0.5003],[0.8676,0.549],[0.8278,0.5893],[0.8025,0.6288],[0.7796,0.6695],[0.753,0.7105],[0.7177,0.7484],[0.6896,0.8071],[0.6377,0.8458],[0.5802,0.901],[0.5055,0.8871],[0.4342,0.8824],[0.3853,0.8144],[0.3365,0.7819],[0.2965,0.7446],[0.2541,0.7138],[0.2268,0.6722],[0.1986,0.6331],[0.162,0.5951],[0.1214,0.552],[0.1277,0.5003],[0.1598,0.4539],[0.1885,0.4129],[0.2134,0.374],[0.2358,0.334],[0.2619,0.2935],[0.2932,0.2523],[0.3239,0.1977],[0.3613,0.1235],[0.429,0.0904],[0.5055,0.0852],[0.5759,0.123],[0.6308,0.1729],[0.6745,0.2187],[0.7079,0.2637],[0.749,0.2935],[0.7796,0.3312],[0.8025,0.3719],[0.8383,0.4085],[0.8896,0.4487]]},"f_diamond_lilac":{"w":196,"h":242,"poly":[[0.8537,0.499],[0.8191,0.5404],[0.7974,0.5782],[0.7648,0.6097],[0.7401,0.6423],[0.713,0.6743],[0.6795,0.7029],[0.6494,0.742],[0.6085,0.778],[0.5596,0.8214],[0.4966,0.8503],[0.4335,0.8214],[0.3846,0.778],[0.346,0.7383],[0.3136,0.7029],[0.2837,0.6714],[0.2571,0.6399],[0.2283,0.6097],[0.2006,0.5769],[0.174,0.5404],[0.1445,0.499],[0.1589,0.4557],[0.1909,0.4186],[0.2238,0.3865],[0.253,0.3557],[0.2837,0.3266],[0.3136,0.2951],[0.346,0.2597],[0.3846,0.22],[0.4335,0.1766],[0.4966,0.1436],[0.5596,0.1766],[0.6069,0.2239],[0.6471,0.2597],[0.6795,0.2951],[0.713,0.3237],[0.7401,0.3557],[0.7648,0.3883],[0.8022,0.4186],[0.8291,0.4564]]}},"props":{"prop_book_studio":{"w":160,"h":100},"prop_papers_pair":{"w":180,"h":119},"prop_lavender":{"w":113,"h":137},"prop_paper_float":{"w":130,"h":65},"prop_quill":{"w":116,"h":89},"prop_apple":{"w":82,"h":85},"prop_paper_lilac":{"w":130,"h":70},"prop_paper_dark":{"w":180,"h":47},"prop_book_dark":{"w":200,"h":86}}};
const AVAILABLE_SET = new Set(AVAILABLE_BG_IDS);
const SLOT_BY_ID = new Map(BG_SLOTS.map((s) => [s.id, s]));

export function resolveBgSlot({ beastMotif, artEra, palette = 'lilac' } = {}) {
  if (beastMotif === 'none') return null;
  if (beastMotif && artEra) {
    const exact = BG_SLOTS.find((s) => s.beast === beastMotif && s.era === artEra);
    if (exact) return exact;
  }
  if (beastMotif === 'whale') return SLOT_BY_ID.get('bg_01_whale_surreal');
  if (beastMotif === 'leviathan') return SLOT_BY_ID.get('bg_02_leviathan_surreal');
  if (beastMotif === 'chimera') return SLOT_BY_ID.get('bg_03_chimera_surreal');
  if (artEra === 'impression') return SLOT_BY_ID.get('bg_04_whale_impression');
  if (artEra === 'constructivism') return SLOT_BY_ID.get('bg_05_leviathan_constructivism');
  if (artEra === 'y2k') return SLOT_BY_ID.get('bg_06_chimera_y2k');
  if (palette === 'studio') return SLOT_BY_ID.get('bg_01_whale_surreal');
  if (palette === 'black') return SLOT_BY_ID.get('bg_03_chimera_surreal');
  return SLOT_BY_ID.get('bg_02_leviathan_surreal');
}

function resolveBeastSpriteKey(beast, era) {
  if (beast === 'whale') return era === 'impression' ? 'whale_impression' : 'whale_surreal';
  if (beast === 'leviathan') return era === 'constructivism' ? 'leviathan_constructivism' : 'leviathan_surreal';
  if (beast === 'chimera') return era === 'y2k' ? 'chimera_y2k' : 'chimera_surreal';
  return 'leviathan_surreal';
}

const PALETTE_HEX = Object.freeze({
  studio: '#e9eae6',
  lilac: '#696bce',
  black: '#20202a',
});

// Independent floating vintage mirror & prop layouts per palette.
// Strictly flanks the 42% central Eye-of-the-Storm (x: 0.31..0.69) and clears top (0..0.14) & bottom (0.78..1.0) UI.
const PALETTE_SCENES = Object.freeze({
  studio: {
    glassFill: '#f5f2e9',
    glassHighlight: 'rgba(255,255,255,0.42)',
    frameShadow: 'rgba(84,74,58,0.16)',
    mirrors: [
      { id: 'st_m1', sprite: 'f_square',    x: 0.132, y: 0.315, scale: 0.56, rot: -0.09, bobY: 8,  bobX: 3.5, freq: 0.72, rotAmp: 0.032, phase: 0.2, depth: 0.85 },
      { id: 'st_m2', sprite: 'f_hex',       x: 0.248, y: 0.495, scale: 0.64, rot:  0.07, bobY: 11, bobX: 4.5, freq: 0.61, rotAmp: 0.038, phase: 1.7, depth: 1.15 },
      { id: 'st_m3', sprite: 'f_round',     x: 0.112, y: 0.635, scale: 0.58, rot: -0.11, bobY: 7,  bobX: 3.0, freq: 0.84, rotAmp: 0.028, phase: 3.1, depth: 0.95 },
      { id: 'st_m4', sprite: 'f_diamond',   x: 0.856, y: 0.335, scale: 0.64, rot:  0.08, bobY: 10, bobX: 4.0, freq: 0.66, rotAmp: 0.036, phase: 0.9, depth: 1.10 },
      { id: 'st_m5', sprite: 'f_oval_slim', x: 0.752, y: 0.515, scale: 0.66, rot: -0.06, bobY: 9,  bobX: 3.5, freq: 0.76, rotAmp: 0.030, phase: 2.5, depth: 0.90 },
      { id: 'st_m6', sprite: 'f_round',     x: 0.882, y: 0.645, scale: 0.48, rot:  0.12, bobY: 8,  bobX: 4.0, freq: 0.88, rotAmp: 0.040, phase: 4.4, depth: 0.75 },
    ],
    props: [
      { sprite: 'prop_lavender',    x: 0.242, y: 0.245, scale: 0.68, rot: -0.18, bobY: 6, bobX: 3, freq: 0.9,  rotAmp: 0.06, phase: 0.6, depth: 0.8, layer: 'back' },
      { sprite: 'prop_paper_float', x: 0.745, y: 0.240, scale: 0.72, rot:  0.10, bobY: 9, bobX: 6, freq: 0.82, rotAmp: 0.07, phase: 2.1, depth: 1.0, layer: 'back' },
      { sprite: 'prop_book_studio', x: 0.232, y: 0.722, scale: 0.72, rot: -0.08, bobY: 6, bobX: 3, freq: 0.64, rotAmp: 0.04, phase: 1.3, depth: 1.1, layer: 'front' },
      { sprite: 'prop_quill',       x: 0.928, y: 0.480, scale: 0.74, rot:  0.14, bobY: 8, bobX: 4, freq: 0.95, rotAmp: 0.08, phase: 3.7, depth: 1.2, layer: 'front' },
      { sprite: 'prop_papers_pair', x: 0.768, y: 0.728, scale: 0.66, rot:  0.06, bobY: 7, bobX: 4, freq: 0.74, rotAmp: 0.05, phase: 5.0, depth: 0.9, layer: 'front' },
    ],
  },
  lilac: {
    glassFill: '#c7c5df',
    glassHighlight: 'rgba(246,245,255,0.28)',
    frameShadow: 'rgba(30,26,96,0.28)',
    mirrors: [
      { id: 'li_m1', sprite: 'f_arch',          x: 0.114, y: 0.410, scale: 0.66, rot: -0.06, bobY: 9,  bobX: 3.5, freq: 0.64, rotAmp: 0.028, phase: 0.5, depth: 0.95 },
      { id: 'li_m2', sprite: 'f_diamond_lilac', x: 0.252, y: 0.555, scale: 0.58, rot:  0.08, bobY: 11, bobX: 4.5, freq: 0.72, rotAmp: 0.036, phase: 2.0, depth: 1.15 },
      { id: 'li_m3', sprite: 'f_hex_lilac',     x: 0.140, y: 0.675, scale: 0.48, rot: -0.10, bobY: 7,  bobX: 3.0, freq: 0.85, rotAmp: 0.034, phase: 3.8, depth: 0.80 },
      { id: 'li_m4', sprite: 'f_oval_gold',     x: 0.866, y: 0.370, scale: 0.62, rot:  0.06, bobY: 10, bobX: 4.0, freq: 0.60, rotAmp: 0.030, phase: 1.2, depth: 1.05 },
      { id: 'li_m5', sprite: 'f_oval_baroque',  x: 0.748, y: 0.545, scale: 0.58, rot: -0.07, bobY: 8,  bobX: 3.5, freq: 0.78, rotAmp: 0.032, phase: 2.9, depth: 0.90 },
      { id: 'li_m6', sprite: 'f_arch',          x: 0.892, y: 0.655, scale: 0.44, rot:  0.09, bobY: 8,  bobX: 3.5, freq: 0.88, rotAmp: 0.036, phase: 4.7, depth: 0.75 },
    ],
    props: [
      { sprite: 'prop_shell',       x: 0.746, y: 0.268, scale: 0.68, rot: -0.14, bobY: 8, bobX: 4, freq: 0.75, rotAmp: 0.06, phase: 1.8, depth: 1.05, layer: 'front' },
      { sprite: 'prop_apple',       x: 0.262, y: 0.725, scale: 0.66, rot:  0.12, bobY: 6, bobX: 3, freq: 0.86, rotAmp: 0.06, phase: 3.4, depth: 1.15, layer: 'front' },
      { sprite: 'prop_lavender',    x: 0.046, y: 0.630, scale: 0.68, rot: -0.24, bobY: 6, bobX: 2, freq: 0.80, rotAmp: 0.07, phase: 4.9, depth: 0.85, layer: 'front' },
      { sprite: 'prop_paper_lilac', x: 0.936, y: 0.236, scale: 0.72, rot:  0.14, bobY: 9, bobX: 5, freq: 0.90, rotAmp: 0.08, phase: 5.5, depth: 1.00, layer: 'front' },
    ],
  },
  black: {
    glassFill: '#2f3242',
    glassHighlight: 'rgba(232,230,244,0.20)',
    frameShadow: 'rgba(6,5,16,0.52)',
    mirrors: [
      { id: 'bk_m1', sprite: 'f_oval_iron',    x: 0.118, y: 0.365, scale: 0.62, rot: -0.07, bobY: 9,  bobX: 3.5, freq: 0.68, rotAmp: 0.032, phase: 0.3, depth: 0.95 },
      { id: 'bk_m2', sprite: 'f_diamond_dark', x: 0.252, y: 0.535, scale: 0.60, rot:  0.08, bobY: 11, bobX: 4.5, freq: 0.62, rotAmp: 0.038, phase: 1.9, depth: 1.15 },
      { id: 'bk_m3', sprite: 'f_round_dark',   x: 0.134, y: 0.668, scale: 0.52, rot: -0.10, bobY: 7,  bobX: 3.0, freq: 0.84, rotAmp: 0.030, phase: 3.5, depth: 0.82 },
      { id: 'bk_m4', sprite: 'f_hex_gear',     x: 0.862, y: 0.425, scale: 0.76, rot:  0.05, bobY: 10, bobX: 4.0, freq: 0.58, rotAmp: 0.028, phase: 1.1, depth: 1.12 },
      { id: 'bk_m5', sprite: 'f_oval_iron',    x: 0.744, y: 0.555, scale: 0.52, rot: -0.08, bobY: 8,  bobX: 3.5, freq: 0.76, rotAmp: 0.034, phase: 2.8, depth: 0.88 },
      { id: 'bk_m6', sprite: 'f_diamond_dark', x: 0.888, y: 0.682, scale: 0.44, rot:  0.10, bobY: 7,  bobX: 3.5, freq: 0.90, rotAmp: 0.040, phase: 4.6, depth: 0.76 },
    ],
    props: [
      { sprite: 'prop_gear',         x: 0.242, y: 0.255, scale: 0.70, rot: 0,     bobY: 5, bobX: 2, freq: 0.65, rotAmp: 0,    spin:  0.42, phase: 0.2, depth: 0.85, layer: 'back' },
      { sprite: 'prop_gear',         x: 0.742, y: 0.275, scale: 0.52, rot: 0.4,   bobY: 6, bobX: 2, freq: 0.75, rotAmp: 0,    spin: -0.58, phase: 2.0, depth: 0.75, layer: 'back' },
      { sprite: 'prop_book_dark',    x: 0.246, y: 0.735, scale: 0.74, rot: -0.06, bobY: 6, bobX: 3, freq: 0.64, rotAmp: 0.04, phase: 2.7, depth: 1.10, layer: 'front' },
      { sprite: 'prop_feather_chim', x: 0.788, y: 0.732, scale: 0.74, rot: -0.16, bobY: 9, bobX: 5, freq: 0.88, rotAmp: 0.08, phase: 4.1, depth: 1.15, layer: 'front' },
      { sprite: 'prop_paper_dark',   x: 0.908, y: 0.232, scale: 0.68, rot:  0.10, bobY: 8, bobX: 4, freq: 0.80, rotAmp: 0.06, phase: 5.2, depth: 0.92, layer: 'front' },
    ],
  },
});

let cachedGrainUrl = '';
function getPaperGrainUrl() {
  if (cachedGrainUrl) return cachedGrainUrl;
  try {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(128, 128);
    const d = img.data;
    let seed = 0x5f3759df;
    const rnd = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let y = 0; y < 128; y++) {
      const rowFiber = (rnd() - 0.5) * 14;
      for (let x = 0; x < 128; x++) {
        const idx = (y * 128 + x) * 4;
        const n = (rnd() - 0.5) * 56 + rowFiber * 0.45;
        const v = Math.max(0, Math.min(255, Math.round(128 + n)));
        d[idx] = v;
        d[idx + 1] = v;
        d[idx + 2] = Math.max(0, Math.min(255, v - 3));
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    ctx.strokeStyle = 'rgba(72,66,56,0.28)';
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 18; i++) {
      const x = rnd() * 128;
      const y = rnd() * 128;
      const len = 5 + rnd() * 14;
      const ang = (rnd() - 0.5) * 0.9;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    cachedGrainUrl = c.toDataURL('image/png');
  } catch {
    cachedGrainUrl = '';
  }
  return cachedGrainUrl;
}

function makeRng(seedNum) {
  let h = (seedNum >>> 0) || 1;
  return () => {
    h = (Math.imul(1664525, h) + 1013904223) >>> 0;
    return h / 4294967296;
  };
}

export function mountAtmosphere(wrap, onCommitPalette) {
  // Layer 2: Stage metadata and glass presets.
  const bgStage = document.createElement('div');
  bgStage.className = 'al-bg-stage';
  bgStage.setAttribute('aria-hidden', 'true');
  bgStage.innerHTML = '<div class="al-bg-slot" data-slot="a"></div><div class="al-bg-slot" data-slot="b"></div>';

  // Layer 2+3: 10fps mirrors, glass and hand-drawn details.
  const sketchCvs = document.createElement('canvas');
  sketchCvs.className = 'al-sketch-cvs';
  sketchCvs.setAttribute('aria-hidden', 'true');

  // Layer 4: Pre-baked stepped Paper Grain + Hue-Tinted Optical Vignette
  const grainEl = document.createElement('div');
  grainEl.className = 'al-paper-grain';
  grainEl.setAttribute('aria-hidden', 'true');
  const grainUrl = getPaperGrainUrl();
  if (grainUrl) grainEl.style.backgroundImage = `url("${grainUrl}")`;

  const vigEl = document.createElement('div');
  vigEl.className = 'al-vignette';
  vigEl.setAttribute('aria-hidden', 'true');

  // Layer 6: <=3% Beat Impact Accent Layer
  const accentCvs = document.createElement('canvas');
  accentCvs.className = 'al-accent-cvs';
  accentCvs.setAttribute('aria-hidden', 'true');

  // Layer 7: Two-Tier Hand-Drawn Transition Overlay (Deckled Diagonal Wipe & 3-Stroke Ink Overpaint)
  const transEl = document.createElement('div');
  transEl.className = 'al-transition';
  transEl.setAttribute('aria-hidden', 'true');
  transEl.innerHTML =
    '<div class="al-wipe-curtain"></div>' +
    '<div class="al-ink-strokes"><i data-s="0"></i><i data-s="1"></i><i data-s="2"></i></div>';

  const canvasHost = wrap.querySelector('.al-canvas');
  if (canvasHost) {
    wrap.insertBefore(bgStage, canvasHost);
    wrap.insertBefore(sketchCvs, canvasHost);
    wrap.insertBefore(grainEl, canvasHost);
    wrap.insertBefore(vigEl, canvasHost);
    canvasHost.after(accentCvs, transEl);
  } else {
    wrap.prepend(bgStage, sketchCvs, grainEl, vigEl);
    wrap.append(accentCvs, transEl);
  }

  const sCtx = sketchCvs.getContext('2d');
  const aCtx = accentCvs.getContext('2d');

  // Sprite cache & loader
  const spriteImgs = new Map(); // name -> HTMLImageElement (loaded)
  const spriteLoading = new Map();
  const failed = new Set();
  let stillFrame = null, stillRequest = 0;
  const hasSpritePack = Boolean(SPRITES_META && SPRITES_META.frames);

  function requestSprite(name) {
    if (!name || !hasSpritePack) return null;
    if (spriteImgs.has(name)) return spriteImgs.get(name);
    if (spriteLoading.has(name) || failed.has(name)) return null;
    const img = new Image();
    spriteLoading.set(name,img);
    img.decoding = 'async';
    img.onload = () => {
      spriteLoading.delete(name);
      if (disposed) return;
      spriteImgs.set(name, img);
      lastSketchAt = -999;
      // The host correctly stops its RAF in reduced motion, including on cold load.
      if(stillFrame && !stillRequest)stillRequest=requestAnimationFrame(()=>{
        stillRequest=0;
        if(!disposed && stillFrame && !document.hidden && wrap.getClientRects().length)renderStageCanvas(stillFrame);
      });
    };
    img.onerror = () => {
      failed.add(name);
      spriteLoading.delete(name);
    };
    img.src = new URL(`sprites/${name}.webp`, import.meta.url).href;
    return null;
  }

  function warmPaletteSprites(pal, beast, era) {
    if (!hasSpritePack) return;
    if(beast!=='none')requestSprite(resolveBeastSpriteKey(beast, era));
    if (beast === 'whale') requestSprite('whale_wing_surreal');
    const sc = PALETTE_SCENES[pal] || PALETTE_SCENES.lilac;
    for (const m of sc.mirrors) requestSprite(m.sprite);
    for (const p of sc.props) requestSprite(p.sprite);
  }

  // Warm all 3 base scenes quietly so switching palettes has zero pop-in
  if (hasSpritePack) {
    for (const p of ['studio', 'lilac', 'black']) {
      warmPaletteSprites(p, p === 'studio' ? 'whale' : p === 'black' ? 'chimera' : 'leviathan', 'surreal');
    }
    requestSprite('whale_impression');
    requestSprite('leviathan_constructivism');
    requestSprite('chimera_y2k');
  }

  let currentSlotId = '';
  let currentPalette = 'lilac';
  let currentEra = 'surreal';
  let currentBeast = 'leviathan';
  let previewLock = null;
  let currentBlur = 0;
  let lastTransKind = 'cut';
  let transCount = 0;
  let transMidTimer = 0, pendingScene = '';
  let transEndTimer = 0;
  let disposed = false;

  // 10fps discrete hand-drawn step clock (100ms -> authentic拍二/拍三 animation feel!)
  let lastSketchAt = -999;
  let lastFrameNow = 0;
  let sketchFrameIdx = 0;
  let animClock = 0; // seconds, advances smoothly with energy
  let paradePos = 0.18; // [0..1) reflection cycle
  let lastAccentAt = -999;
  let wCss = 0;
  let hCss = 0;
  let dpr = 1;

  let pxSmooth = 0;
  let pySmooth = 0;
  const rngInit = makeRng(20261000);
  const dust = Array.from({ length: 16 }, () => ({
    x: rngInit(),
    y: rngInit(),
    r: 0.9 + rngInit() * 1.8,
    spd: 0.007 + rngInit() * 0.015,
    phase: rngInit() * Math.PI * 2,
    shape: rngInit() > 0.65 ? 'fleck' : 'dot',
  }));
  const waveHist = new Float32Array(44);
  let wavePtr = 0;

  let burst = null;
  let lastHitStamp = '';
  let lastAccentAreaRatio = 0;

  function resizeCanvases() {
    const r = wrap.getBoundingClientRect();
    const nw = Math.max(240, Math.round(r.width || 960));
    const nh = Math.max(240, Math.round(r.height || 710));
    const nd = Math.min(window.devicePixelRatio || 1, 1.5);
    if (nw !== wCss || nh !== hCss || nd !== dpr) {
      wCss = nw;
      hCss = nh;
      dpr = nd;
      lastSketchAt = -999;
      for (const cvs of [sketchCvs, accentCvs]) {
        cvs.width = Math.round(wCss * dpr);
        cvs.height = Math.round(hCss * dpr);
      }
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      aCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function syncStageMeta(slot) {
    const beastKey = resolveBeastSpriteKey(currentBeast, currentEra);
    const loaded = hasSpritePack && (spriteImgs.has(beastKey) || AVAILABLE_SET.has(slot?.id || ''));
    bgStage.dataset.slotId = slot ? slot.id : 'none';
    bgStage.dataset.placeholder = hasSpritePack ? 'no' : (slot && !loaded ? 'yes' : 'no');
  }

  function cancelTransition() {
    clearTimeout(transMidTimer);
    clearTimeout(transEndTimer);
    transEl.removeAttribute('data-run');
    pendingScene = '';
  }

  function commitScene(palette, slot, beast, era) {
    currentPalette = palette;
    currentSlotId = slot?.id || 'none';
    currentEra = era;
    currentBeast = beast;
    pendingScene = '';
    warmPaletteSprites(palette, beast, era);
    syncStageMeta(slot);
    lastSketchAt = -999;
    if (onCommitPalette) onCommitPalette(palette);
  }

  function triggerTransition(nextPalette, nextSlot, beast, era, kind, moving) {
    const key = [nextPalette, nextSlot?.id, beast, era].join(':');
    if (moving && pendingScene === key) return;
    cancelTransition();
    pendingScene = key;
    const safeKind = !moving || kind === 'cut' ? 'cut' : kind === 'ink_overpaint' ? 'ink_overpaint' : 'deckled_wipe';
    lastTransKind = safeKind;
    transCount++;
    const commit = () => {
      if (!disposed && pendingScene === key) commitScene(nextPalette, nextSlot, beast, era);
    };
    if (safeKind === 'cut') {
      commit();
      return;
    }

    const fillHex = PALETTE_HEX[nextPalette] || PALETTE_HEX.lilac;
    transEl.style.setProperty('--tr-fill', fillHex);
    transEl.style.setProperty('--tr-edge', nextPalette === 'black' ? '#ff6747' : nextPalette === 'studio' ? '#292631' : '#e9eae6');
    void transEl.offsetWidth;
    transEl.dataset.run = safeKind;

    const midMs = safeKind === 'ink_overpaint' ? 220 : 200;
    const endMs = safeKind === 'ink_overpaint' ? 520 : 460;
    transMidTimer = setTimeout(commit, midMs);
    transEndTimer = setTimeout(() => {
      if (!disposed) transEl.removeAttribute('data-run');
    }, endMs);
  }

  function clipEyeOfTheStorm(ctx) {
    ctx.beginPath();
    ctx.rect(0, 0, wCss, hCss);
    ctx.ellipse(wCss * 0.5, hCss * 0.455, wCss * 0.225, hCss * 0.275, -0.055, 0, Math.PI * 2);
    ctx.clip('evenodd');
  }

  function drawWobblyLine(ctx, x1, y1, x2, y2, rng, jitter = 0.8, segs = 6) {
    ctx.beginPath();
    ctx.moveTo(x1 + (rng() - 0.5) * jitter, y1 + (rng() - 0.5) * jitter);
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const mx = x1 + (x2 - x1) * t + (rng() - 0.5) * jitter;
      const my = y1 + (y2 - y1) * t + (rng() - 0.5) * jitter;
      ctx.lineTo(mx, my);
    }
    ctx.stroke();
  }

  // Each glass is a fixed view into a different part of the animal. Coordinates
  // below are in the original sprite space; both editions share the same anatomy.
  // Radial sampling rounds off the two square corners of this arch. The
  // measured opening of the 158 x 300 sprite extends 1 px under its bevel.
  const archGlass = { poly: [[.147,.258],[.47,.096],[.79,.258],[.79,.921],[.147,.921]] };
  const apertures = {
    whale:     ['mist', 'head', 'mist', 'tail', 'wing', 'mist'],
    leviathan: ['fin',  'mist', 'mist', 'head', 'mist', 'finlet'],
    chimera:   ['head', 'mist', 'claw', 'wing', 'mist', 'mist'],
  };
  const profiles = {
    // eye, centre of portrait, cervical pivot and field width, in source pixels
    whale:     { eye:[610,78],  centre:[660,76],  joint:[453,90],  span:342 },
    leviathan: { eye:[674,182], centre:[678,166], joint:[575,176], span:262 },
    chimera:   { eye:[697,255], centre:[664,253], joint:[562,337], span:287 },
  };
  const inkCuts = {
    // Both feather fans rotate independently around the scapula.
    primary: new Path2D('M0 0 H385 L429 248 Q479 286 534 311 L542 320 Q506 337 423 316 L236 278 L0 233 Z'),
    secondary: new Path2D('M390 0 H565 L571 230 L547 311 Q501 306 450 259 L405 151 Z'),
    // The cut follows the external silhouette and the two brass hinge caps.
    upper: new Path2D('M568 415 L606 409 L660 447 L653 469 L585 435 Z'),
    lower: new Path2D('M617 445 Q632 431 647 447 L675 490 L653 495 L621 461 Z'),
    talon: new Path2D('M628 488 L648 481 Q657 471 668 477 L707 472 L723 524 H624 Z'),
    blade: new Path2D('M436 282 L518 233 L568 196 L593 204 L550 265 L502 318 H430 Z'),
    finlet: new Path2D('M265 271 L382 178 L427 179 L382 242 L306 301 L248 288 Z'),
  };
  const smooth = (lo,hi,n) => {
    const v = Math.min(1, Math.max(0, (n-lo)/(hi-lo)));
    return v*v*(3-2*v);
  };
  const tau = 2*Math.PI;
  // The same score drives the wind, the eye and the delayed limb response.
  // Nothing here displaces the animal across the wall or outside the glass.
  const idlePose={action:'idle',crest:0,follow:0,brace:0,sink:0,lift:0,gaze:0,catchLight:0};
  let pose=idlePose;
  let lyricPresence=0;
  function poseAt(cue,windAngle,windStrength) {
    if(!cue)return idlePose;
    const {action,crest,follow,power,progress}=cue;
    const dip=action==='dive', ready=action==='gather', strong=action==='surge';
    const push=smooth(0,1,progress)*power;
    const brace=ready?push:0, sink=dip?push:0;
    const rad=windAngle*Math.PI/180;
    const force=windStrength*power;
    const lift=(strong?.52:ready?.32:.12)*force*(1-.46*Math.sin(rad));
    const gaze=Math.cos(rad)*force*(.36+.64*crest);
    const catchLight=dip?0:Math.min(1,.72*crest+.38*follow+.32*brace+(strong?.35:0)*power);
    return {action,crest,follow,brace,sink,lift,gaze,catchLight};
  }
  function hinge(ctx,x,y,angle){
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.translate(-x,-y);
  }
  function plate(ctx,img,path) {
    ctx.save();
    ctx.clip(path);
    ctx.drawImage(img,0,0);
    ctx.restore();
  }
  function bead(ctx,x,y,r,color) {
    ctx.fillStyle=color;
    ctx.beginPath(); ctx.arc(x,y,r,0,tau); ctx.fill();
  }
  function watch(ctx,kind,t,energy,era){
    const [x,y]=profiles[kind].eye;
    const isBlue=era==='y2k', whale=kind==='whale';
    const r=whale?4.7:11.7;
    const line=isBlue?'#bfc4d7':'#2a2221';
    const turn=t%12.7;
    // Two unequal holds. Upper and lower lids meet at the pupil, then separate.
    const blink=(at)=>smooth(at-.16,at,turn)*(1-smooth(at+.10,at+.37,turn));
    const opening=Math.min(1,(1-blink(2.35)-blink(9.9))*
      (.76+.18*Math.sin(t*.89)+.05*energy-.31*pose.brace+.4*pose.crest)*(1-.93*pose.sink));
    const look=smooth(1.1,1.48,turn)-smooth(4.5,5.0,turn)-.66*smooth(6.3,6.72,turn)+.66*smooth(9.6,10.1,turn);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(kind==='leviathan' ? .19 : 0);
    bead(ctx,0,0,r,whale?'#99a9a4':isBlue?'#262939':'#ba966c');
    ctx.beginPath();
    ctx.moveTo(-r,0);
    ctx.bezierCurveTo(-r*.55,-r*opening*1.25,r*.55,-r*opening*1.25,r,0);
    ctx.bezierCurveTo(r*.54,r*opening,-r*.54,r*opening,-r,0);
    ctx.closePath();
    ctx.strokeStyle=line; ctx.lineWidth=whale?1:1.45;ctx.stroke();ctx.clip();
    if(!whale)bead(ctx,0,0,r,isBlue?'#a7d9e1':'#ebc687');
    const iris=r*(look*.29+pose.gaze*(kind==='leviathan'?.34:.18));
    bead(ctx,iris,0,r*(whale ? .85 : .55),'#201e28');
    bead(ctx,iris-r*.24,-r*.28,r*.15,'#fffbe7');
    ctx.restore();
  }

  function reflectAnatomy(ctx,kind,part,img,t,energy,era,w,h,flip) {
    // This camera stays attached to the mirror. No world X offset or pan.
    ctx.save();
    ctx.translate(w*.5,h*.5);
    const breath=Math.sin(1.17*t+.28*Math.sin(.49*t));
    const power=.79+energy*.21;
    const {crest,follow,brace,sink,lift}=pose;
    function focus(x,y,width){
      const scale=w/width;
      ctx.scale(flip?-scale:scale,scale);
      ctx.translate(-x,-y);
    }
    if(part==='head'){
      const {centre,joint,span}=profiles[kind];
      focus(...centre,span);
      const nod=.072*breath+.041*Math.sin(t*.53+.6);
      // A whale rises, a serpent tracks the wind, the ram bows then snaps back.
      const gesture=kind==='whale'?-.138*crest-.08*follow-.07*lift:
        kind==='leviathan'?-.16*crest+.10*follow-.06*lift:
        .18*crest-.24*follow-.09*lift;
      hinge(ctx,...joint,nod*power+.10*brace+.17*sink+gesture);
      ctx.drawImage(img,0,0);
      watch(ctx,kind,t,energy,era);
    }else if(part==='tail'){
      // A fluke drives down, pitches, and coasts on the return.
      focus(125,61,257);
      const kick=Math.sin(t*1.37-.19);
      hinge(ctx,234,75,(.29*kick-.068*Math.sin(t*2.74))*power-.16+.36*follow-.14*crest-.12*brace);
      ctx.translate(160,60);ctx.scale(1,.89+.15*Math.cos(t*1.37));ctx.translate(-160,-60);
      ctx.drawImage(img,0,0);
    }else if(part==='wing'&&kind==='whale'){
      const wing=requestSprite('whale_wing_surreal');
      if(wing){
        focus(164,78,306);
        hinge(ctx,23,117,.25*Math.sin(t*1.15+.62)-.13-.27*follow-.10*lift+.16*sink);
        ctx.drawImage(wing,0,0);
      }
    }else if(part==='wing'){
      focus(295,192,387);
      const stroke=(a)=>.31*Math.sin(a)+.066*Math.sin(2*a);
      const beat=t*1.26+.25*breath;
      ctx.save();
      hinge(ctx,515,316,power*stroke(beat+.49)*.82+.29*follow+.13*lift-.13*brace);
      plate(ctx,img,inkCuts.secondary);ctx.restore();
      hinge(ctx,504,316,power*stroke(beat)*.82+.35*crest-.16*follow+.11*lift-.19*brace-.14*sink);
      plate(ctx,img,inkCuts.primary);
    }else if(part==='claw'){
      focus(651,467,190);
      const curl=(off)=>smooth(-.55,.9,Math.sin(t*1.52-off));
      // Parent transforms accumulate from shoulder to elbow to wrist.
      hinge(ctx,587,424,.24*curl(0)-.11-.15*crest+.08*brace);
      plate(ctx,img,inkCuts.upper);
      hinge(ctx,632,450,.65*curl(.37)-.27+.34*follow);
      plate(ctx,img,inkCuts.lower);
      hinge(ctx,661,484,-.81*curl(.65)+.19-.54*follow);
      plate(ctx,img,inkCuts.talon);
    }else{
      // A school of rays opens in a fan. Keep the bases above the rim.
      const near=part==='fin';
      focus(near?502:333,near?258:226,near?181:176);
      for(let j=2;j>=0;j--){
        ctx.save();
        const a=t*1.54-j*.51+(near?.4:2.2);
        ctx.globalAlpha*=1-j*.29;
        const fan=.29+.27*(near?crest:follow)+.16*lift-.13*brace-.11*sink;
        hinge(ctx,near?573:403,near?200:182,
          .03+(j-1)*fan+.14*pose.gaze+power*(.24*Math.sin(a)+.052*Math.sin(a*2)));
        plate(ctx,img,near?inkCuts.blade:inkCuts.finlet);
        ctx.restore();
      }
    }
    ctx.restore();
  }
  // Only invoked inside the glass polygon. Empty panes keep a little
  // reflected light. A slow rolling veil uncovers one detail at a time.
  function reflectGlass(ctx,m,beast,era,palette,t,energy,quiet,moving,w,h) {
    const parts=Object.hasOwn(apertures,beast) && apertures[beast];
    const index=Number(m.id.slice(-1))-1, part=parts ? parts[index] : 'mist';
    const ink=palette==='black', warm=palette==='studio';
    const cycle=moving?paradePos:.22;
    const phase=tau*cycle;
    const current=moving?t:0;
    const veil=part==='head' ? smooth(-.85,.32, Math.cos(phase-1.65)) :
      part==='mist'?0 : smooth(-.24,.74,Math.cos(phase*(index===3||index===0?1:2)+[-.96,0,-2.9,-.86,.76,1.48][index]));
    const expose=part==='head'?pose.catchLight:part==='mist'?0:pose.catchLight*.75+.25*pose.follow;
    const alpha=(veil+(1-veil)*expose)*(1-.97*pose.sink)*(quiet ? .84 : .96);
    const light=ctx.createLinearGradient(0,h*.07,w*.42,h);
    light.addColorStop(0,warm?'#fff9e8':ink?'#4b4f67':'#ddddee');
    light.addColorStop(.56,warm?'#dfe5d8':ink?'#323346':'#b9bad9');
    light.addColorStop(1,warm?'#b1c7c5':ink?'#191929':'#797ca4');
    ctx.fillStyle=light;ctx.fillRect(0,0,w,h);
    if(alpha>.008){
      const img=requestSprite(resolveBeastSpriteKey(beast,era)) || requestSprite(resolveBeastSpriteKey(beast,'surreal'));
      if(img) {
        ctx.save();
        ctx.globalAlpha=alpha;
        reflectAnatomy(ctx,beast,part,img,current,energy,era,w,h,m.x>.5);
        ctx.restore();
      }
    }
    // Behind the silvering: sparse motes and a narrow glint. Nothing
    // outside the glass gets an animal imprint, even during a cut.
    ctx.save();
    const time=current*.65+m.phase;
    const radius=Math.max(w,h)*.52;
    const haze=ctx.createRadialGradient(w*.51,h*.46,radius*.13,w*.5,h*.49,radius);
    haze.addColorStop(0,'rgba(36,31,55,0)');
    haze.addColorStop(.76,'rgba(40,39,68,.12)');
    haze.addColorStop(1,'rgba(31,28,53,.38)');
    ctx.fillStyle=haze;ctx.fillRect(0,0,w,h);
    const edge=.51+.33*Math.sin(time*.9)+.045*pose.gaze;
    const glint=ctx.createLinearGradient(0,0,w,h*.58);
    glint.addColorStop(0,'rgba(251,250,234,0)');
    glint.addColorStop(edge-.10,'rgba(251,250,234,0)');
    glint.addColorStop(edge,ink?`rgba(213,223,248,${.09+.22*pose.crest})`:`rgba(255,255,245,${.23+.18*pose.crest})`);
    glint.addColorStop(edge+.034,'rgba(251,250,234,.02)');
    glint.addColorStop(1,'rgba(251,250,234,0)');
    ctx.fillStyle=glint;ctx.fillRect(0,0,w,h);
    for(let j=0;j<5;j++){
      const y=1-((time*.086+j*.213)%1);
      const x=.5+(part==='head'?(j%2?1:-1)*.25:.24*Math.sin(j*11.3+m.phase))+.048*Math.cos(time+j);
      const size=w*(j===1 ? .014 : .006);
      ctx.globalAlpha=(ink ? .50 : .78)*Math.sin(y*Math.PI);
      if(!ink&&j===1){
        ctx.beginPath();ctx.arc(x*w,y*h,size,0,tau);ctx.strokeStyle='#fffff6';ctx.lineWidth=w*.006;ctx.stroke();
      }else bead(ctx,x*w,y*h,size,'#fffbe0');
    }
    ctx.restore();
  }


  // Draw era-matched subtle glass texture inside a clipped mirror opening
  function drawMirrorGlassOverlay(ctx, mw, mh, palette, era, rng) {
    const isLight = palette === 'studio';
    // Subtle antique mirror diagonal glass sheen
    ctx.save();
    ctx.strokeStyle = isLight ? 'rgba(255,255,255,0.55)' : 'rgba(246,245,255,0.14)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(mw * 0.16, mh * 0.34);
    ctx.lineTo(mw * 0.38, mh * 0.14);
    ctx.moveTo(mw * 0.22, mh * 0.40);
    ctx.lineTo(mw * 0.34, mh * 0.28);
    ctx.stroke();

    if (era === 'constructivism') {
      // Crisp geometric drafting ticks inside glass (respecting lilac anti-teal!)
      ctx.strokeStyle = isLight ? 'rgba(42,38,54,0.22)' : 'rgba(240,238,255,0.22)';
      ctx.lineWidth = 0.9;
      drawWobblyLine(ctx, mw * 0.14, mh * 0.80, mw * 0.86, mh * 0.22, rng, 0.3, 3);
      // Tiny <=1% orange corner triangle
      ctx.fillStyle = 'rgba(255,103,71,0.55)';
      ctx.beginPath();
      ctx.moveTo(mw * 0.74, mh * 0.76);
      ctx.lineTo(mw * 0.82, mh * 0.76);
      ctx.lineTo(mw * 0.82, mh * 0.68);
      ctx.closePath();
      ctx.fill();
    } else if (era === 'y2k') {
      // De-neonized Y2K registration crosshair + micro scan hairlines inside mirror glass
      ctx.strokeStyle = palette === 'black' ? 'rgba(230,228,220,0.24)' : 'rgba(42,38,54,0.20)';
      ctx.lineWidth = 0.85;
      const cx = mw * 0.76;
      const cy = mh * 0.26;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.moveTo(cx - 7, cy); ctx.lineTo(cx + 7, cy);
      ctx.moveTo(cx, cy - 7); ctx.lineTo(cx, cy + 7);
      ctx.stroke();
      if (palette !== 'lilac') {
        ctx.strokeStyle = 'rgba(88,216,201,0.26)';
        ctx.beginPath();
        ctx.moveTo(mw * 0.18, mh * 0.74);
        ctx.lineTo(mw * 0.46, mh * 0.74);
        ctx.stroke();
      }
    } else if (era === 'impression') {
      // Soft translucent watercolor warmth wash in glass corner
      const g = ctx.createRadialGradient(mw * 0.28, mh * 0.26, 2, mw * 0.28, mh * 0.26, mw * 0.65);
      g.addColorStop(0, isLight ? 'rgba(182,198,204,0.16)' : 'rgba(246,244,255,0.10)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, mw, mh);
    }
    ctx.restore();
  }

  function drawFloatingProps(ctx, props, layerName, t, moving, unit, windPushX) {
    for (const p of props) {
      if (p.layer !== layerName) continue;
      const img = requestSprite(p.sprite);
      if (!img) continue;
      const dx = moving ? Math.cos(t * p.freq * 0.72 + p.phase * 1.3) * p.bobX * unit : 0;
      const dy = moving ? Math.sin(t * p.freq + p.phase) * p.bobY * unit : 0;
      const rot = p.spin
        ? (p.rot + (moving ? t * p.spin : 0))
        : (p.rot + (moving ? Math.sin(t * p.freq * 0.64 + p.phase) * p.rotAmp : 0));
      const x = p.x * wCss + dx + pxSmooth * -11 * p.depth + windPushX * p.depth * 0.4;
      const y = p.y * hCss + dy + pySmooth * -7 * p.depth;
      const pw = img.naturalWidth * p.scale * unit;
      const ph = img.naturalHeight * p.scale * unit;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      // The two bronze gears sit directly under the vertical lyric columns.
      ctx.globalAlpha = p.sprite==='prop_gear' ? .86-.61*lyricPresence :
        layerName === 'back' ? 0.86 : 0.94;
      ctx.drawImage(img, -pw * 0.5, -ph * 0.5, pw, ph);
      ctx.restore();
    }
  }

  function renderStageCanvas(stateInfo) {
    const { palette, era, beast, energy, windAngle, windStrength, quietMode, playing, moving } = stateInfo;
    sCtx.clearRect(0, 0, wCss, hCss);
    const rng = makeRng((sketchFrameIdx + 1) * 7919 + (palette.charCodeAt(0) << 5) + era.charCodeAt(0));
    const isLight = palette === 'studio';
    const inkBase = isLight ? 'rgba(38, 35, 52,' : palette === 'lilac' ? 'rgba(246, 245, 255,' : 'rgba(232, 230, 244,';
    const sceneCfg = PALETTE_SCENES[palette] || PALETTE_SCENES.lilac;
    const unit = Math.min(wCss / 960, hCss / 710);
    const windRad = (windAngle * Math.PI) / 180;
    const windPushX = moving ? Math.cos(windRad) * windStrength * 7 * unit : 0;

    // ------------------------------------------------------------------
    // No full-wall animal pass. Keep the central field clear at all times.
    // PASS 2: Back-layer floating props (tentacles behind frames, rotating gears, distant pages)
    // ------------------------------------------------------------------
    if (hasSpritePack) {
      drawFloatingProps(sCtx, sceneCfg.props, 'back', animClock, moving, unit, windPushX);
    }

    // ------------------------------------------------------------------
    // PASS 3 (2A + 1A): Independent Floating Vintage Mirror Portals!
    // Each mirror floats & tilts at 10fps on its own rhythm; inside its exact traced
    // glass opening, a single articulated detail emerges through the silvering.
    // ------------------------------------------------------------------
    if (hasSpritePack) {
      const frameMeta = SPRITES_META.frames || {};
      for (const m of sceneCfg.mirrors) {
        const frameImg = requestSprite(m.sprite);
        const fm = m.sprite === 'f_arch' ? archGlass : frameMeta[m.sprite];
        if (!frameImg || !fm) continue;

        const dx = moving ? Math.cos(animClock * m.freq * 0.71 + m.phase * 1.3) * m.bobX * unit : 0;
        const dy = moving ? Math.sin(animClock * m.freq + m.phase) * m.bobY * unit : 0;
        const rot = m.rot + (moving ? Math.sin(animClock * m.freq * 0.58 + m.phase * 0.9) * m.rotAmp : 0);
        const mx = m.x * wCss + dx + pxSmooth * -14 * m.depth + windPushX * m.depth * 0.6;
        const my = m.y * hCss + dy + pySmooth * -9 * m.depth;
        const mw = frameImg.naturalWidth * m.scale * unit;
        const mh = frameImg.naturalHeight * m.scale * unit;

        // 3a. Crisp flat archival offset shadow (paper cutout depth, zero blur cost)
        sCtx.save();
        sCtx.translate(mx + 4 * unit, my + 6 * unit);
        sCtx.rotate(rot);
        sCtx.globalAlpha = 0.22;
        if (fm.poly && fm.poly.length >= 3) {
          sCtx.fillStyle = sceneCfg.frameShadow;
          sCtx.beginPath();
          for (let i = 0; i < fm.poly.length; i++) {
            const px = (fm.poly[i][0] - 0.5) * mw * 1.08;
            const py = (fm.poly[i][1] - 0.5) * mh * 1.08;
            if (i === 0) sCtx.moveTo(px, py);
            else sCtx.lineTo(px, py);
          }
          sCtx.closePath();
          sCtx.fill();
        }
        sCtx.restore();

        // 3b. Everything inside the mirror is local to this exact polygon.
        if (fm.poly && fm.poly.length >= 3) {
          sCtx.save();
          sCtx.translate(mx, my);
          sCtx.rotate(rot);
          sCtx.translate(-mw * 0.5, -mh * 0.5);

          sCtx.beginPath();
          for (let i = 0; i < fm.poly.length; i++) {
            const px = fm.poly[i][0] * mw;
            const py = fm.poly[i][1] * mh;
            if (i === 0) sCtx.moveTo(px, py);
            else sCtx.lineTo(px, py);
          }
          sCtx.closePath();
          sCtx.clip();

          // Mirror glass base tint
          sCtx.fillStyle = sceneCfg.glassFill;
          sCtx.fillRect(0, 0, mw, mh);

          reflectGlass(sCtx,m,beast,era,palette,animClock,energy,quietMode,moving,mw,mh);

          // Subtle antique glass sheen & era drafting details inside window
          drawMirrorGlassOverlay(sCtx, mw, mh, palette, era, rng);
          sCtx.restore();
        }

        // 3c. Carved antique mirror rim right over the clipped portal
        sCtx.save();
        sCtx.translate(mx, my);
        sCtx.rotate(rot);
        sCtx.drawImage(frameImg, -mw * 0.5, -mh * 0.5, mw, mh);
        sCtx.restore();
      }

      // PASS 4: Foreground floating props (books, apples, lavender, feathers, manuscript sheets)
      drawFloatingProps(sCtx, sceneCfg.props, 'front', animClock, moving, unit, windPushX);
    }

    // ------------------------------------------------------------------
    // PASS 5: Perimeter 10fps Hand-Drawn Auxiliary Layer (strictly outside 42% Eye-of-the-Storm!)
    // ------------------------------------------------------------------
    sCtx.save();
    clipEyeOfTheStorm(sCtx);

    const lineAlpha = quietMode ? 0.22 : 0.14;
    sCtx.strokeStyle = `${inkBase}${lineAlpha})`;
    sCtx.lineWidth = 1;

    if (era === 'constructivism') {
      drawWobblyLine(sCtx, 20, hCss * 0.20, wCss * 0.20, hCss * 0.08, rng, 0.45, 5);
      drawWobblyLine(sCtx, wCss - 22, hCss * 0.72, wCss * 0.80, hCss * 0.82, rng, 0.45, 5);
      for (let k = 0; k < 10; k++) {
        const y = hCss * 0.24 + k * 26;
        const len = k % 4 === 0 ? 11 : 5;
        drawWobblyLine(sCtx, 12, y, 12 + len, y, rng, 0.3, 2);
        drawWobblyLine(sCtx, wCss - 12 - len, y, wCss - 12, y, rng, 0.3, 2);
      }
    } else if (era === 'y2k') {
      const marks = [
        [28, hCss * 0.22],
        [wCss - 30, hCss * 0.24],
        [30, hCss * 0.72],
        [wCss - 30, hCss * 0.72],
      ];
      for (const [mx, my] of marks) {
        sCtx.beginPath();
        sCtx.arc(mx, my, 5, 0, Math.PI * 2);
        sCtx.stroke();
        drawWobblyLine(sCtx, mx - 8, my, mx + 8, my, rng, 0.25, 2);
        drawWobblyLine(sCtx, mx, my - 8, mx, my + 8, rng, 0.25, 2);
      }
    } else if (era === 'impression') {
      sCtx.beginPath();
      sCtx.arc(wCss * 0.10, hCss * 0.24, 42, -0.4, 1.3);
      sCtx.stroke();
      sCtx.beginPath();
      sCtx.arc(wCss * 0.90, hCss * 0.66, 46, 2.3, 4.1);
      sCtx.stroke();
    } else {
      for (const [cx, cy] of [[26, hCss * 0.74], [wCss - 28, hCss * 0.24]]) {
        drawWobblyLine(sCtx, cx - 5, cy, cx + 5, cy, rng, 0.4, 2);
        drawWobblyLine(sCtx, cx, cy - 5, cx, cy + 5, rng, 0.4, 2);
      }
    }

    // Single-Line Hand-Drawn Audio Waveform Thread (elevated poetic focus in quiet / instrumental sections!)
    const threadY = hCss * 0.778;
    const threadAlpha = quietMode ? 0.30 : 0.15;
    sCtx.strokeStyle = `${inkBase}${threadAlpha})`;
    sCtx.lineWidth = quietMode ? 1.2 : 0.9;
    sCtx.beginPath();
    const nPts = waveHist.length;
    const xStart = 26;
    const xEnd = wCss - 26;
    for (let i = 0; i < nPts; i++) {
      const idx = (wavePtr + i) % nPts;
      const u = i / (nPts - 1);
      const x = xStart + (xEnd - xStart) * u;
      const env = Math.sin(u * Math.PI);
      const val = waveHist[idx];
      const amp = (quietMode ? 12 : 8) * (0.25 + val * 0.95) * env;
      const wave = Math.sin(u * 14 + sketchFrameIdx * 0.42) * amp + (rng() - 0.5) * (moving ? 1.0 : 0);
      const y = threadY + wave;
      if (i === 0) sCtx.moveTo(x, y);
      else sCtx.lineTo(x, y);
    }
    sCtx.stroke();

    // Parallax Micro-Dust & Paper Flecks
    const wx = Math.cos(windRad);
    const wy = Math.sin(windRad);
    const driftStep = moving ? (playing ? 0.10 : 0.04) * (0.45 + windStrength) : 0;
    sCtx.fillStyle = `${inkBase}${isLight ? 0.22 : 0.28})`;
    for (const p of dust) {
      if (driftStep > 0) {
        p.x = (p.x + wx * p.spd * driftStep * 8 + 1) % 1;
        p.y = (p.y + wy * p.spd * driftStep * 8 + 1) % 1;
      }
      const dx = p.x * wCss + pxSmooth * 14 * (p.r / 2.5);
      const dy = p.y * hCss + pySmooth * 10 * (p.r / 2.5);
      if (p.shape === 'fleck') {
        sCtx.save();
        sCtx.translate(dx, dy);
        sCtx.rotate(p.phase + sketchFrameIdx * 0.08);
        sCtx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
        sCtx.restore();
      } else {
        sCtx.beginPath();
        sCtx.arc(dx, dy, p.r * 0.7, 0, Math.PI * 2);
        sCtx.fill();
      }
    }

    sCtx.restore();
  }

  function renderAccentLayer(now, moving) {
    if (!burst) {
      if (lastAccentAreaRatio > 0) {
        aCtx.clearRect(0, 0, wCss, hCss);
        lastAccentAreaRatio = 0;
      }
      return;
    }
    if (!moving) {
      aCtx.clearRect(0, 0, wCss, hCss);
      burst = null;
      lastAccentAreaRatio = 0;
      return;
    }
    if (now - lastAccentAt < 95) return;
    lastAccentAt = now;

    const age = now - burst.startMs;
    if (age >= burst.durationMs) {
      aCtx.clearRect(0, 0, wCss, hCss);
      burst = null;
      lastAccentAreaRatio = 0;
      return;
    }

    const u = Math.min(1, age / burst.durationMs);
    const stepAlpha = u < 0.28 ? 0.92 : u < 0.62 ? 0.68 : 0.32;
    const rng = makeRng(burst.seed + Math.floor(u * 4) * 313);
    aCtx.clearRect(0, 0, wCss, hCss);
    aCtx.save();
    clipEyeOfTheStorm(aCtx);

    const allowTeal = burst.palette !== 'lilac' && (burst.colorMode === 'teal' || burst.colorMode === 'dual');
    const allowOrange = burst.colorMode === 'orange' || burst.colorMode === 'dual' || !allowTeal;

    const maxPxArea = wCss * hCss * 0.024;
    let usedArea = 0;

    if (allowOrange && usedArea < maxPxArea) {
      const side = rng() > 0.5 ? 1 : -1;
      const sx = side > 0 ? wCss * (0.78 + rng() * 0.14) : wCss * (0.06 + rng() * 0.14);
      const sy = hCss * (0.24 + rng() * 0.42);
      const len = 46 + rng() * 34;
      const thick = 3.2 + rng() * 2.2;
      usedArea += len * thick;
      aCtx.globalAlpha = stepAlpha;
      aCtx.strokeStyle = '#ff6747';
      aCtx.lineWidth = thick;
      aCtx.lineCap = 'round';
      drawWobblyLine(aCtx, sx - len * 0.5, sy + 12, sx + len * 0.5, sy - 14, rng, 1.4, 4);
    }

    if (allowTeal && usedArea < maxPxArea) {
      const tx = wCss * (0.10 + rng() * 0.12);
      const ty = hCss * (0.28 + rng() * 0.36);
      const len = 34 + rng() * 22;
      const thick = 2.4;
      usedArea += len * thick;
      aCtx.globalAlpha = stepAlpha * 0.88;
      aCtx.strokeStyle = '#58d8c9';
      aCtx.lineWidth = thick;
      drawWobblyLine(aCtx, tx, ty, tx + len, ty - 6, rng, 0.9, 3);
      aCtx.lineWidth = 1.4;
      drawWobblyLine(aCtx, tx - 6, ty - 14, tx + 6, ty - 14, rng, 0.4, 2);
      drawWobblyLine(aCtx, tx, ty - 20, tx, ty - 8, rng, 0.4, 2);
      usedArea += 48;
    }

    for (let i = 0; i < 4 && usedArea < maxPxArea; i++) {
      const leftSide = i % 2 === 0;
      const dx = leftSide ? wCss * (0.05 + rng() * 0.18) : wCss * (0.77 + rng() * 0.18);
      const dy = hCss * (0.20 + rng() * 0.52);
      const sz = 2.6 + rng() * 2.4;
      usedArea += sz * sz * 2;
      aCtx.fillStyle = allowTeal && i === 1 ? '#58d8c9' : '#ff6747';
      aCtx.globalAlpha = stepAlpha * 0.85;
      aCtx.beginPath();
      aCtx.moveTo(dx, dy - sz);
      aCtx.lineTo(dx + sz * 0.8, dy);
      aCtx.lineTo(dx, dy + sz);
      aCtx.lineTo(dx - sz * 0.8, dy);
      aCtx.closePath();
      aCtx.fill();
    }

    lastAccentAreaRatio = Number((usedArea / (wCss * hCss)).toFixed(5));
    aCtx.restore();
  }

  return {
    update(opts) {
      if (disposed) return;
      resizeCanvases();
      const {
        now = performance.now(),
        palette = 'lilac',
        beastMotif,
        mirror = null,
        artEra = 'surreal',
        bgBlurLevel = 0,
        impactAccent = 'none',
        transition = 'deckled_wipe',
        energy = 0.35,
        windAngle = -20,
        windStrength = 0.3,
        quietMode = false,
        singing = false,
        playing = false,
        moving = true,
        pointerX = 0,
        pointerY = 0,
        hitStamp = '',
      } = opts;

      const effPalette = previewLock?.palette || palette;
      const effBeast = previewLock?.beast || beastMotif;
      const slot = resolveBgSlot({ beastMotif: effBeast, artEra: previewLock?.era || artEra, palette: effPalette });
      const effEra = slot?.era || previewLock?.era || artEra || 'surreal';
      const nextSlotId = slot ? slot.id : 'none';
      const nextBeast = effBeast || slot?.beast || 'none';
      const sceneChanged = effPalette !== currentPalette || nextSlotId !== currentSlotId ||
        nextBeast !== currentBeast || effEra !== currentEra;
      if (!currentSlotId || (previewLock && sceneChanged)) {
        cancelTransition();
        commitScene(effPalette,slot,nextBeast,effEra);
      } else if (sceneChanged) {
        const kind = transition==='cut'||effPalette===currentPalette ? 'cut' :
          transition==='ink_overpaint'||effPalette==='black' ? 'ink_overpaint' : 'deckled_wipe';
        triggerTransition(effPalette,slot,nextBeast,effEra,kind,moving);
      } else if (pendingScene || !moving) {
        cancelTransition();
      }

      const blurBucket = quietMode ? Math.max(1, Math.round(bgBlurLevel || 1)) : Math.min(2, Math.max(0, Math.round(bgBlurLevel || 0)));
      if (blurBucket !== currentBlur) {
        currentBlur = blurBucket;
        bgStage.dataset.blur = String(blurBucket);
      }
      bgStage.dataset.quiet = quietMode ? 'yes' : 'no';
      wrap.dataset.era = currentEra;
      wrap.dataset.beast = currentBeast;

      const targetPx = moving ? Math.max(-1, Math.min(1, pointerX)) : 0;
      const targetPy = moving ? Math.max(-1, Math.min(1, pointerY)) : 0;
      pxSmooth += (targetPx - pxSmooth) * 0.14;
      pySmooth += (targetPy - pySmooth) * 0.14;
      vigEl.style.opacity = (0.76 + Math.min(1, Math.max(0, energy)) * 0.22).toFixed(3);

      // Mirror breathing and reveal envelope. No animal travels across the stage.
      const stepDt = lastFrameNow ? Math.max(0, Math.min(0.08, (now - lastFrameNow) / 1000)) : 0;
      lastFrameNow = now;
      lyricPresence += (Number(singing)-lyricPresence)*
        (!moving||!stepDt?1:1-Math.exp(-stepDt/(singing?.105:.48)));
      if (moving && stepDt > 0) {
        animClock += stepDt * (playing ? 1.0 + energy * 0.35 : 0.65);
        const speed = playing ? (0.059 + energy * 0.017) : 0.045;
        paradePos = (paradePos + stepDt * speed) % 1;
      }

      const live=playing&&moving&&!previewLock&&!pendingScene;
      pose=live&&currentBeast!=='none'?poseAt(mirror,windAngle,windStrength):idlePose;
      if (!hitStamp) lastHitStamp='';
      if (live && impactAccent && impactAccent !== 'none' && hitStamp && hitStamp !== lastHitStamp) {
        lastHitStamp = hitStamp;
        burst = {
          startMs: now,
          durationMs: 370,
          colorMode: impactAccent,
          palette: currentPalette,
          era: currentEra,
          seed: Math.floor(now) & 0xffff,
        };
        lastAccentAt = -999;
      }

      if ((moving && (stillFrame || now - lastSketchAt >= 100)) ||
          (!moving && (!stillFrame || lastSketchAt < 0 || stillFrame.quietMode !== quietMode || stillFrame.singing!==singing))) {
        lastSketchAt = now;
        sketchFrameIdx++;
        waveHist[wavePtr] = Math.min(1, Math.max(0, energy));
        wavePtr = (wavePtr + 1) % waveHist.length;
        const frame = {
          palette: currentPalette,
          era: currentEra,
          beast: currentBeast,
          singing,
          energy,
          windAngle,
          windStrength,
          quietMode,
          playing,
          moving,
        };
        stillFrame = moving ? null : frame;
        renderStageCanvas(frame);
      }

      renderAccentLayer(now, moving);
    },
    triggerImpact(colorMode = 'orange', palette = currentPalette, era = currentEra) {
      burst = {
        startMs: performance.now(),
        durationMs: 370,
        colorMode,
        palette,
        era,
        seed: (Date.now() & 0xffff) ^ 0x5a3c,
      };
      lastAccentAt = -999;
    },
    // Debug/QA helper: let automated visual tests preview palette / beast / era / pos cleanly
    setPreview(opts) {
      cancelTransition();
      previewLock = opts ? { ...opts } : null;
      if (Number.isFinite(opts?.pos)) paradePos = ((opts.pos % 1) + 1) % 1;
      lastSketchAt = -999;
    },
    inspect() {
      const sc = PALETTE_SCENES[currentPalette] || PALETTE_SCENES.lilac;
      return {
        slotId: currentSlotId,
        palette: currentPalette,
        era: currentEra,
        beast: currentBeast,
        blurLevel: currentBlur,
        placeholder: bgStage.dataset.placeholder === 'yes',
        availableBgIds: [...AVAILABLE_BG_IDS],
        paradeMode: hasSpritePack ? 'portal-fit-1a-2a' : 'placeholder',
        paradePos: Number(paradePos.toFixed(3)),
        reflectionMode: hasSpritePack ? 'glass-only' : 'none',
        mirrorPose:{...pose},
        reflectionParts: Object.hasOwn(apertures,currentBeast) ? [...apertures[currentBeast]] : [],
        mirrorCount: sc.mirrors.length,
        loadedSpriteCount: spriteImgs.size,
        lastTransition: lastTransKind,
        transitionCount: transCount,
        sketchFrames: sketchFrameIdx,
        lastAccentAreaRatio,
        hasPaperGrainUrl: Boolean(grainUrl),
      };
    },
    dispose() {
      disposed = true;
      cancelTransition();
      cancelAnimationFrame(stillRequest);
      stillFrame=null;
      for(const image of spriteLoading.values())image.onload=image.onerror=null;
      spriteLoading.clear();
      spriteImgs.clear();
      failed.clear();
      bgStage.remove();
      sketchCvs.remove();
      grainEl.remove();
      vigEl.remove();
      accentCvs.remove();
      transEl.remove();
    },
  };
}
