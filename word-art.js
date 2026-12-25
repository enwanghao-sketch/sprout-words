/* 自动生成：node tools/build-ipad-web.js（源：miniprogram/utils/） */
(function () {
  var __defs = {};
  var __cache = {};
  function __def(id, fn) { __defs[id] = fn; }
  function require(id) {
    if (__cache[id]) return __cache[id].exports;
    if (!__defs[id]) throw new Error("module not found: " + id);
    var m = { exports: {} };
    __cache[id] = m;
    __defs[id](m, m.exports, require);
    return m.exports;
  }
__def("word_icons_extra", function (module, exports, require) {
// utils/word_icons_extra.js
/* 高辨识度具象图标扩展库（viewBox 100×100，粗深棕描边 #3B2618，零渐变）
   背景：word_svg_factory.js 原有 190 个模板名里有大量 case 穿透——
   狮子/老虎共用一张、熊/猪/猴/牛/羊/狐/狼共用一张、车/公交/火车/自行车/船共用一张、
   八种衣服共用一张、八种科学器材全是放大镜。实际只画了约 60 张不同的图。
   本表在 renderCartoonIllustration 的 switch 之前命中，直接覆盖那些穿透 key，
   并补齐小学高频但原来没有的具象词（农夫/警察/厨房/卧室/长颈鹿/汉堡……）。

   每个 key 就是一个「结构指纹」：同一 key = 同一张图 = 同一 visualKey，
   闯关出题时靠它做四宫格互斥。 */

const S = '#3B2618';   // 描边墨
const M = '#FFFDF7';   // 米白
const C = '#E76F51';   // 朱砂
const B = '#457B9D';   // 石青
const G = '#E9C46A';   // 赤金
const T = '#2A9D8F';   // 石绿
const D = '#264635';   // 深绿
const W = '#8C5A3C';   // 棕
const P = '#FAD2C3';   // 肤色
const Y = '#E2E8F0';   // 灰白
const K = '#F4EFE2';   // 浅纸

/* 统一人物半身底：肩 + 头 + 五官。特征物由各模板叠加。 */
function bust(cloth, skin) {
  const sk = skin || P;
  return `<path d="M20 92 C20 69 80 69 80 92 Z" fill="${cloth}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="50" cy="50" r="19" fill="${sk}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="43.5" cy="49" r="2.6" fill="${S}"/><circle cx="56.5" cy="49" r="2.6" fill="${S}"/>` +
    `<circle cx="40" cy="55" r="3" fill="#FF758F" opacity="0.55"/>` +
    `<circle cx="60" cy="55" r="3" fill="#FF758F" opacity="0.55"/>` +
    `<path d="M45 58 Q50 62.5 55 58" fill="none" stroke="${S}" stroke-width="2.3" stroke-linecap="round"/>`;
}

/* 统一云朵底（天气类共用形状，但后续装饰完全不同） */
function cloudShape(fill, cy) {
  const y = cy || 52;
  return `<circle cx="40" cy="${y}" r="16" fill="${fill}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="60" cy="${y - 6}" r="19" fill="${fill}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="72" cy="${y + 6}" r="13" fill="${fill}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="36" y="${y}" width="38" height="18" fill="${fill}"/>` +
    `<path d="M27 ${y + 4} L76 ${y + 4}" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`;
}

const EXTRA_ICONS = {
  // ======================= 人物：年龄 / 职业特征 =======================
  grandpa_portrait:
    bust('#D4A373') +
    `<path d="M31 40 Q50 26 69 40" fill="${Y}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="43.5" cy="49" r="6.4" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="56.5" cy="49" r="6.4" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<line x1="49.9" y1="49" x2="50.1" y2="49" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M43 60 Q50 65 57 60" fill="none" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M84 56 L84 94" stroke="${W}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M77 56 Q84 45 91 56" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M84 78 L84 94" stroke="${S}" stroke-width="1.6" opacity="0.35"/>`,

  grandma_portrait:
    bust('#9D8189') +
    `<circle cx="50" cy="22" r="9" fill="${Y}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M31 42 Q50 27 69 42" fill="${Y}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="43.5" cy="49" r="5.6" fill="none" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="56.5" cy="49" r="5.6" fill="none" stroke="${S}" stroke-width="2.2"/>` +
    `<line x1="49.1" y1="49" x2="50.9" y2="49" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M45 60 Q50 65 55 60" fill="none" stroke="${C}" stroke-width="2.6" stroke-linecap="round"/>`,

  dad_portrait:
    bust('#2A9D8F') +
    `<path d="M31 42 C29 25 71 25 69 42 C64 33 56 31 50 34 C44 31 36 33 31 42 Z" fill="#3D2616" stroke="${S}" stroke-width="2.6"/>` +
    `<polygon points="46,69 54,69 50,75" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<polygon points="48,74 52,74 53,86 47,86" fill="${C}" stroke="${S}" stroke-width="1.8"/>`,

  mom_portrait:
    bust('#E76F51') +
    `<path d="M27 52 C23 32 34 20 50 20 C66 20 77 32 73 52 C74 62 72 68 68 70 L64 40 C60 33 40 33 36 40 L32 70 C28 68 26 62 27 52 Z" fill="#5C3A21" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="30" cy="58" r="3.2" fill="${G}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="70" cy="58" r="3.2" fill="${G}" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M45 58 Q50 63 55 58" fill="none" stroke="${C}" stroke-width="2.4" stroke-linecap="round"/>`,

  sister_portrait:
    bust('#FF8FA3') +
    `<path d="M32 40 Q50 24 68 40 L68 26 Q50 18 32 26 Z" fill="#5C3A21" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="30" cy="34" r="5" fill="#FF8FA3" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="70" cy="34" r="5" fill="#FF8FA3" stroke="${S}" stroke-width="2"/>`,

  brother_portrait:
    bust('#457B9D') +
    `<path d="M32 40 C31 26 69 26 68 40 C63 33 37 33 32 40 Z" fill="#3D2616" stroke="${S}" stroke-width="2.6"/>`,

  baby_portrait:
    bust('#FFF3D6', '#FFE5D9') +
    `<path d="M46 32 Q52 24 54 33" fill="none" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<circle cx="50" cy="60" r="6.4" fill="${G}" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="50" cy="60" r="2" fill="${S}"/>`,

  teacher_portrait:
    bust('#264635') +
    `<rect x="24" y="20" width="52" height="30" rx="4" fill="${D}" stroke="${S}" stroke-width="2.8"/>` +
    `<text x="50" y="41" font-family="Georgia,serif" font-size="15" font-weight="900" fill="${M}" text-anchor="middle">ABC</text>` +
    `<line x1="76" y1="46" x2="90" y2="66" stroke="${G}" stroke-width="4" stroke-linecap="round"/>`,

  doctor_portrait:
    bust('#FFFDF7') +
    `<rect x="44" y="70" width="12" height="30" rx="2" fill="${C}"/>` +
    `<rect x="35" y="79" width="30" height="12" rx="2" fill="${C}"/>` +
    `<path d="M36 34 Q50 24 64 34" fill="none" stroke="${B}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="36" cy="34" r="3" fill="${B}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="64" cy="34" r="3" fill="${B}" stroke="${S}" stroke-width="1.6"/>`,

  farmer:
    bust('#4E8C6A') +
    `<ellipse cx="50" cy="32" rx="30" ry="7" fill="${G}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M36 32 Q36 14 50 14 Q64 14 64 32 Z" fill="${G}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M18 84 Q24 70 30 84" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round"/>` +
    `<line x1="24" y1="86" x2="24" y2="70" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="24" cy="70" r="2.6" fill="${G}" stroke="${S}" stroke-width="1.4"/>` +
    `<circle cx="28" cy="75" r="2.6" fill="${G}" stroke="${S}" stroke-width="1.4"/>`,

  police:
    bust('#2C3E50') +
    `<ellipse cx="50" cy="30" rx="26" ry="6" fill="#1B2631" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M32 30 Q32 13 50 13 Q68 13 68 30 Z" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<polygon points="50,17 52.6,23 59,23.6 54.2,28 55.6,34.4 50,31 44.4,34.4 45.8,28 41,23.6 47.4,23" fill="${G}" stroke="${S}" stroke-width="1.2"/>` +
    `<rect x="40" y="72" width="20" height="10" rx="2" fill="${G}" stroke="${S}" stroke-width="2"/>`,

  nurse:
    bust('#FFFDF7') +
    `<path d="M34 30 Q50 18 66 30 Z" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="47" y="21" width="6" height="16" fill="${C}"/>` +
    `<rect x="42" y="26" width="16" height="6" fill="${C}"/>` +
    `<circle cx="50" cy="78" r="9" fill="none" stroke="${C}" stroke-width="3"/>`,

  driver:
    bust('#457B9D') +
    `<circle cx="74" cy="76" r="14" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="74" cy="76" r="5.4" fill="${B}" stroke="${S}" stroke-width="2.4"/>` +
    `<line x1="74" y1="62" x2="74" y2="71" stroke="${S}" stroke-width="2.6"/>` +
    `<line x1="61" y1="83" x2="69" y2="79" stroke="${S}" stroke-width="2.6"/>` +
    `<line x1="87" y1="83" x2="79" y2="79" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M36 30 Q50 22 64 30" fill="none" stroke="${B}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="36" cy="30" r="3" fill="${B}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="64" cy="30" r="3" fill="${B}" stroke="${S}" stroke-width="1.6"/>`,

  chef:
    bust('#FFFDF7') +
    `<path d="M32 30 Q30 12 42 14 Q46 6 54 12 Q64 8 66 20 Q70 30 66 32 L34 32 Z" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M36 72 L64 72 L60 92 L40 92 Z" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<line x1="70" y1="64" x2="86" y2="44" stroke="${W}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<ellipse cx="87" cy="42" rx="6" ry="4" fill="${Y}" stroke="${S}" stroke-width="2.2" transform="rotate(-40 87 42)"/>`,

  singer:
    bust('#8338EC') +
    `<g transform="rotate(22 76 70)">` +
    `<rect x="72.5" y="66" width="7" height="26" rx="3.5" fill="${S}"/>` +
    `<circle cx="76" cy="62" r="9.5" fill="${Y}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M70 60 L82 60 M70 65 L82 65" stroke="${S}" stroke-width="1.6" opacity="0.35"/>` +
    `</g>` +
    `<path d="M20 42 L20 28 L30 31 L30 45 Z" fill="${C}" stroke="${S}" stroke-width="2"/>` +
    `<line x1="30" y1="31" x2="30" y2="54" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="26.5" cy="54" r="3.6" fill="${C}" stroke="${S}" stroke-width="1.8"/>`,

  artist:
    bust('#E9C46A') +
    `<path d="M62 30 C78 26 92 40 88 56 C85 68 74 72 66 68 C60 65 62 58 66 56 C70 54 68 48 62 48 Z" fill="${K}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="74" cy="40" r="4.4" fill="${C}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="85" cy="50" r="4.4" fill="${B}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="80" cy="62" r="4.4" fill="${T}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="70" cy="58" r="3.4" fill="${K}" stroke="${S}" stroke-width="1.6"/>` +
    `<line x1="30" y1="72" x2="46" y2="88" stroke="${W}" stroke-width="3" stroke-linecap="round"/>` +
    `<polygon points="28,70 33,66 36,74 31,78" fill="${C}" stroke="${S}" stroke-width="1.8"/>`,

  scientist:
    bust('#FFFDF7') +
    `<path d="M36 34 Q50 26 64 34" fill="none" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="43.5" cy="49" r="7.6" fill="#BFE8F5" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="56.5" cy="49" r="7.6" fill="#BFE8F5" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M42 72 L46 86 L62 86 L66 72 Z" fill="#BFE8F5" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M44 79 L64 79" stroke="${T}" stroke-width="2.4"/>` +
    `<rect x="47" y="66" width="6" height="8" fill="${M}" stroke="${S}" stroke-width="2"/>`,

  pilot:
    bust('#2C3E50') +
    `<path d="M30 40 Q50 16 70 40 Z" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="32" cy="44" r="7" fill="#1B2631" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="68" cy="44" r="7" fill="#1B2631" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M46 26 Q50 22 54 26 L54 30 L46 30 Z" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M38 74 L62 74 L58 82 L42 82 Z" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M40 78 L50 74 L50 82 Z" fill="${M}" stroke="${S}" stroke-width="1.4"/>`,

  worker:
    bust('#F4A261') +
    `<path d="M30 40 Q30 20 50 20 Q70 20 70 40 Z" fill="${G}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="26" y="38" width="48" height="6" rx="3" fill="${G}" stroke="${S}" stroke-width="2.2"/>` +
    `<line x1="50" y1="20" x2="50" y2="38" stroke="${S}" stroke-width="2"/>` +
    `<path d="M72 70 L84 58 L88 62 L76 74 Z" fill="${Y}" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="85" cy="60" r="6" fill="none" stroke="${S}" stroke-width="3"/>`,

  player:
    bust('#E76F51') +
    `<text x="50" y="86" font-family="Georgia,serif" font-size="16" font-weight="900" fill="${M}" text-anchor="middle">10</text>` +
    `<circle cx="78" cy="76" r="12" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M78 64 L78 88 M66 76 L90 76" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="78" cy="76" r="3.4" fill="${S}"/>`,

  cook_hat:
    `<ellipse cx="50" cy="88" rx="26" ry="5" fill="#D8CCB8" opacity="0.7"/>` +
    `<path d="M30 82 L70 82 L70 58 L30 58 Z" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M30 58 Q22 46 32 38 Q34 26 46 28 Q52 18 60 28 Q72 26 74 38 Q82 46 70 58 Z" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<line x1="40" y1="66" x2="40" y2="82" stroke="${S}" stroke-width="2" opacity="0.4"/>` +
    `<line x1="60" y1="66" x2="60" y2="82" stroke="${S}" stroke-width="2" opacity="0.4"/>`,

  // ======================= 场所 / 生活场景 =======================
  house:
    `<ellipse cx="50" cy="92" rx="34" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<rect x="66" y="24" width="10" height="18" fill="${C}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M71 20 Q78 24 74 30" fill="none" stroke="${Y}" stroke-width="2.4" opacity="0.9"/>` +
    `<polygon points="50,16 14,50 86,50" fill="${C}" stroke="${S}" stroke-width="3.4" stroke-linejoin="round"/>` +
    `<rect x="24" y="50" width="52" height="40" fill="${M}" stroke="${S}" stroke-width="3.4"/>` +
    `<rect x="44" y="66" width="14" height="24" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="55" cy="78" r="1.8" fill="${G}"/>` +
    `<rect x="29" y="58" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="60" y="58" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2.4"/>` +
    `<line x1="34.5" y1="58" x2="34.5" y2="69" stroke="${S}" stroke-width="1.6"/>` +
    `<line x1="29" y1="63.5" x2="40" y2="63.5" stroke="${S}" stroke-width="1.6"/>` +
    `<line x1="65.5" y1="58" x2="65.5" y2="69" stroke="${S}" stroke-width="1.6"/>` +
    `<line x1="60" y1="63.5" x2="71" y2="63.5" stroke="${S}" stroke-width="1.6"/>`,

  school_building:
    `<ellipse cx="50" cy="92" rx="34" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<polygon points="50,14 16,40 84,40" fill="${B}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="22" y="40" width="56" height="46" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="50" cy="30" r="5" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="44" y="64" width="12" height="22" fill="${C}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="27" y="48" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="62" y="48" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="27" y="66" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="62" y="66" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>`,

  kitchen:
    `<ellipse cx="50" cy="92" rx="30" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<ellipse cx="46" cy="62" rx="28" ry="15" fill="#4A4E57" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="46" cy="59" rx="23" ry="11" fill="#5C616B" stroke="${S}" stroke-width="2.2"/>` +
    `<ellipse cx="46" cy="59" rx="15" ry="8" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="46" cy="59" r="5.4" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="72" y="56" width="20" height="7" rx="3.5" fill="#4A4E57" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M36 34 Q40 28 36 22 M50 34 Q54 28 50 22" fill="none" stroke="${Y}" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>`,

  bedroom:
    `<ellipse cx="50" cy="92" rx="32" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<path d="M76 20 A10 10 0 1 0 82 34 A8 8 0 1 1 76 20 Z" fill="${G}" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="20" y="44" width="8" height="44" rx="3" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="20" y="60" width="60" height="18" rx="4" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="26" y="50" width="20" height="12" rx="5" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="20" y="74" width="60" height="10" rx="3" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="74" y="66" width="8" height="22" rx="3" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M46 62 L76 62 L76 70 L46 70 Z" fill="${C}" stroke="${S}" stroke-width="2"/>`,

  bathroom:
    `<ellipse cx="50" cy="92" rx="30" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<circle cx="30" cy="30" r="7" fill="none" stroke="${B}" stroke-width="2.4"/>` +
    `<circle cx="44" cy="22" r="5" fill="none" stroke="${B}" stroke-width="2.2"/>` +
    `<circle cx="38" cy="38" r="4" fill="none" stroke="${B}" stroke-width="2"/>` +
    `<path d="M16 56 L84 56 L78 84 Q78 88 74 88 L26 88 Q22 88 22 84 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 62 L80 62" stroke="${B}" stroke-width="3"/>` +
    `<rect x="20" y="84" width="6" height="6" rx="2" fill="${Y}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="74" y="84" width="6" height="6" rx="2" fill="${Y}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M70 50 Q74 42 78 50" fill="none" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>`,

  living_room:
    `<ellipse cx="50" cy="92" rx="32" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<rect x="22" y="50" width="56" height="26" rx="6" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="16" y="60" width="12" height="22" rx="5" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="72" y="60" width="12" height="22" rx="5" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="28" y="56" width="20" height="12" rx="4" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="52" y="56" width="20" height="12" rx="4" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="36" y="20" width="28" height="20" rx="3" fill="#3A3F47" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M42 26 L52 32 L42 38 Z" fill="${M}"/>`,

  zoo:
    `<ellipse cx="50" cy="92" rx="34" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<rect x="18" y="62" width="64" height="6" rx="3" fill="${W}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="22" y="48" width="5" height="36" rx="2" fill="${W}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="40" y="48" width="5" height="36" rx="2" fill="${W}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="58" y="48" width="5" height="36" rx="2" fill="${W}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="76" y="48" width="5" height="36" rx="2" fill="${W}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M52 62 L54 34 L60 26" fill="none" stroke="${G}" stroke-width="8" stroke-linecap="round"/>` +
    `<ellipse cx="66" cy="24" rx="8" ry="6" fill="${G}" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="64" cy="22" r="1.6" fill="${S}"/>` +
    `<circle cx="56" cy="44" r="2" fill="${W}"/><circle cx="54" cy="54" r="2" fill="${W}"/>` +
    `<path d="M60 18 L60 14 M70 18 L71 14" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,

  library:
    `<rect x="16" y="20" width="68" height="68" rx="4" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<line x1="16" y1="42" x2="84" y2="42" stroke="${S}" stroke-width="3"/>` +
    `<line x1="16" y1="66" x2="84" y2="66" stroke="${S}" stroke-width="3"/>` +
    `<rect x="22" y="26" width="7" height="16" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="31" y="24" width="7" height="18" fill="${B}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="40" y="28" width="7" height="14" fill="${T}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="49" y="25" width="7" height="17" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="24" y="48" width="7" height="18" fill="${T}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="33" y="50" width="7" height="16" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="42" y="46" width="7" height="20" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="24" y="72" width="7" height="12" fill="${B}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="33" y="70" width="7" height="14" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="42" y="74" width="7" height="10" fill="${T}" stroke="${S}" stroke-width="1.8"/>`,

  hospital:
    `<ellipse cx="50" cy="92" rx="32" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<rect x="24" y="26" width="52" height="62" rx="4" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="44" y="40" width="12" height="32" fill="${C}"/>` +
    `<rect x="34" y="50" width="32" height="12" fill="${C}"/>` +
    `<rect x="44" y="72" width="12" height="16" fill="${B}" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="30" y="32" width="10" height="10" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="60" y="32" width="10" height="10" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="30" y="80" width="10" height="8" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="60" y="80" width="10" height="8" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>`,

  cinema:
    `<rect x="14" y="22" width="72" height="44" rx="4" fill="${D}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="22" y="30" width="56" height="28" rx="2" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M40 36 L60 44 L40 52 Z" fill="${C}"/>` +
    `<path d="M38 66 L38 88 L62 88 L62 66" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<rect x="30" y="58" width="20" height="22" rx="2" fill="${C}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M30 64 L50 64" stroke="${M}" stroke-width="3"/>` +
    `<circle cx="36" cy="58" r="3" fill="${G}" stroke="${S}" stroke-width="1.4"/>` +
    `<circle cx="44" cy="56" r="3" fill="${M}" stroke="${S}" stroke-width="1.4"/>`,

  museum:
    `<polygon points="50,16 84,38 16,38" fill="${B}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="16" y="38" width="68" height="6" fill="${B}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="22" y="44" width="9" height="38" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="39" y="44" width="9" height="38" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="56" y="44" width="9" height="38" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="70" y="44" width="9" height="38" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="14" y="82" width="72" height="7" rx="2" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="28" r="4" fill="${G}" stroke="${S}" stroke-width="1.8"/>`,

  bank:
    `<polygon points="50,18 82,40 18,40" fill="${T}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="18" y="40" width="64" height="5" fill="${T}" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="24" y="45" width="8" height="34" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="40" y="45" width="8" height="34" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="56" y="45" width="8" height="34" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="70" y="45" width="8" height="34" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="16" y="79" width="68" height="7" rx="2" fill="${T}" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="50" cy="30" r="6" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<text x="50" y="34" font-family="Georgia,serif" font-size="8" font-weight="900" fill="${S}" text-anchor="middle">$</text>`,

  hotel:
    `<ellipse cx="50" cy="92" rx="30" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<rect x="26" y="20" width="48" height="68" rx="4" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="32" y="26" width="12" height="11" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="50" y="26" width="12" height="11" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="32" y="44" width="12" height="11" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="50" y="44" width="12" height="11" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="40" y="64" width="20" height="24" fill="${B}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="36" y="12" width="28" height="10" rx="3" fill="${C}" stroke="${S}" stroke-width="2.2"/>` +
    `<text x="50" y="20" font-family="Georgia,serif" font-size="7" font-weight="900" fill="${M}" text-anchor="middle">HOTEL</text>`,

  farm:
    `<ellipse cx="50" cy="92" rx="34" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<path d="M22 50 L50 26 L78 50 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="24" y="50" width="52" height="38" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M40 88 L40 62 L60 62 L60 88 Z" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M40 62 L60 88 M60 62 L40 88" stroke="${M}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="46" r="5" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="30" y="56" width="8" height="8" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="62" y="56" width="8" height="8" fill="${G}" stroke="${S}" stroke-width="1.8"/>`,

  playground:
    `<ellipse cx="50" cy="92" rx="32" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<path d="M22 24 L58 24 L58 40 L22 40 Z" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M26 40 L26 86 M54 40 L54 86" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M58 40 L82 86" stroke="${T}" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M58 40 L82 86" stroke="${S}" stroke-width="3" fill="none"/>` +
    `<path d="M30 24 L30 10 M50 24 L50 10" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>` +
    `<path d="M30 10 L50 10" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="40" cy="10" r="3" fill="${C}" stroke="${S}" stroke-width="1.4"/>`,

  shop:
    `<ellipse cx="50" cy="92" rx="32" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<rect x="20" y="40" width="60" height="48" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M16 40 L20 22 L80 22 L84 40 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M32 22 L32 40 M48 22 L48 40 M64 22 L64 40" stroke="${M}" stroke-width="6"/>` +
    `<rect x="40" y="58" width="20" height="30" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="56" cy="74" r="1.8" fill="${G}"/>` +
    `<rect x="26" y="58" width="10" height="12" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="64" y="58" width="10" height="12" fill="#BFE8F5" stroke="${S}" stroke-width="1.8"/>`,

  market:
    `<rect x="18" y="44" width="64" height="6" rx="2" fill="${W}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M18 44 L26 26 L74 26 L82 44 Z" fill="${T}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M26 44 L26 84 M74 44 L74 84" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="38" cy="60" r="7" fill="${C}" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="54" cy="58" r="7" fill="${G}" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="64" cy="66" r="6" fill="${T}" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="30" y="70" width="44" height="5" rx="2" fill="${W}" stroke="${S}" stroke-width="2"/>`,

  // ======================= 动物：拆开原穿透组 =======================
  cat:
    `<path d="M27 45 L24 21 L44 34 Z" fill="#F4A261" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M73 45 L76 21 L56 34 Z" fill="#F4A261" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M31 38 L30 27 L40 34 Z" fill="#FFC9D4"/>` +
    `<path d="M69 38 L70 27 L60 34 Z" fill="#FFC9D4"/>` +
    `<circle cx="50" cy="56" r="26" fill="#F4A261" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="41" cy="52" r="3.2" fill="${S}"/><circle cx="59" cy="52" r="3.2" fill="${S}"/>` +
    `<polygon points="50,58 46.5,62.5 53.5,62.5" fill="${C}" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M44 66 Q50 71 56 66" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M25 57 L12 53 M25 62 L12 64 M75 57 L88 53 M75 62 L88 64" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,

  dog:
    `<ellipse cx="27" cy="53" rx="9" ry="18" fill="#8C5A3C" stroke="${S}" stroke-width="3" transform="rotate(14 27 53)"/>` +
    `<ellipse cx="73" cy="53" rx="9" ry="18" fill="#8C5A3C" stroke="${S}" stroke-width="3" transform="rotate(-14 73 53)"/>` +
    `<circle cx="50" cy="54" r="26" fill="#D9A441" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="41" cy="50" r="3.2" fill="${S}"/><circle cx="59" cy="50" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="62" rx="7" ry="5" fill="${S}"/>` +
    `<path d="M50 67 L50 72 M50 72 Q45 76 42 72 M50 72 Q55 76 58 72" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<circle cx="34" cy="60" r="4" fill="#FF758F" opacity="0.45"/>` +
    `<circle cx="66" cy="60" r="4" fill="#FF758F" opacity="0.45"/>`,

  bird:
    `<circle cx="50" cy="52" r="24" fill="#E9C46A" stroke="${S}" stroke-width="3.2"/>` +
    `<polygon points="73,48 92,53 73,58" fill="${C}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<circle cx="63" cy="46" r="3.4" fill="${S}"/>` +
    `<circle cx="64" cy="45" r="1.2" fill="${M}"/>` +
    `<path d="M34 50 Q23 42 17 48 Q26 55 35 58 Z" fill="#D9A441" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M28 64 L13 72 L30 74 Z" fill="#D9A441" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<path d="M38 74 L38 84 M50 74 L50 84" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`,

  duck:
    `<ellipse cx="50" cy="66" rx="27" ry="19" fill="#F2C14E" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="64" cy="38" r="15" fill="#F2C14E" stroke="${S}" stroke-width="3"/>` +
    `<path d="M77 34 Q94 34 94 41 Q94 48 77 48 Z" fill="${C}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<circle cx="68" cy="34" r="3" fill="${S}"/>` +
    `<path d="M30 62 Q19 55 15 63 Q24 70 33 68 Z" fill="#D9A441" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<path d="M36 84 L36 90 M50 86 L50 92 M64 84 L64 90" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`,

  lion:
    `<circle cx="50" cy="52" r="33" fill="#B5762E" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 19 L58 28 L68 22 L70 34 L82 36 L76 46 L86 55 L76 62 L80 74 L68 74 L63 84 L53 76 L47 84 L37 74 L25 74 L29 62 L19 55 L29 46 L23 36 L35 34 L37 22 L47 28 Z" fill="#D9A441" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<circle cx="50" cy="52" r="20" fill="#F2C14E" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="43" cy="48" r="3.2" fill="${S}"/><circle cx="57" cy="48" r="3.2" fill="${S}"/>` +
    `<polygon points="50,54 46.5,58.5 53.5,58.5" fill="${S}"/>` +
    `<path d="M50 58 L50 63 M50 63 Q45 67 42 63 M50 63 Q55 67 58 63" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>`,

  horse:
    `<path d="M34 36 Q28 18 40 21 Q46 27 44 36" fill="#8C5A3C" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M66 36 Q72 18 60 21 Q54 27 56 36" fill="#8C5A3C" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M32 48 Q32 31 50 31 Q68 31 68 48 L68 74 Q68 88 50 88 Q32 88 32 74 Z" fill="#A9714B" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M37 40 Q50 33 63 40" fill="none" stroke="#6B4A2F" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="41" cy="52" r="3.2" fill="${S}"/><circle cx="59" cy="52" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="70" rx="8" ry="6" fill="#6B4A2F"/>` +
    `<circle cx="47" cy="70" r="1.8" fill="${S}"/><circle cx="53" cy="70" r="1.8" fill="${S}"/>` +
    `<path d="M42 80 Q50 84 58 80" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>`,

  deer:
    `<path d="M42 30 Q36 20 30 14 M38 24 Q32 24 28 22 M42 30 Q40 16 40 8" fill="none" stroke="#8C5A3C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M58 30 Q64 20 70 14 M62 24 Q68 24 72 22 M58 30 Q60 16 60 8" fill="none" stroke="#8C5A3C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M34 46 Q34 33 50 33 Q66 33 66 46 L62 76 Q60 86 50 86 Q40 86 38 76 Z" fill="#C89B6A" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<circle cx="42" cy="50" r="3.2" fill="${S}"/><circle cx="58" cy="50" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="68" rx="7" ry="5" fill="#3B2618"/>` +
    `<circle cx="37" cy="60" r="2.6" fill="${M}" opacity="0.85"/>` +
    `<circle cx="63" cy="60" r="2.6" fill="${M}" opacity="0.85"/>` +
    `<circle cx="44" cy="76" r="2.4" fill="${M}" opacity="0.7"/>` +
    `<circle cx="56" cy="76" r="2.4" fill="${M}" opacity="0.7"/>`,

  fish:
    `<ellipse cx="46" cy="54" rx="30" ry="20" fill="#F4A261" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M76 54 L94 38 L94 70 Z" fill="${C}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M38 36 L45 22 L54 36" fill="${C}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<circle cx="30" cy="50" r="4.4" fill="${M}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="30" cy="50" r="2" fill="${S}"/>` +
    `<path d="M40 62 Q48 67 56 62" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M50 44 Q58 48 64 44" fill="none" stroke="#E8873C" stroke-width="2.4" stroke-linecap="round"/>`,

  frog:
    `<ellipse cx="50" cy="62" rx="28" ry="22" fill="#52B788" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="34" cy="40" r="12" fill="#52B788" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="66" cy="40" r="12" fill="#52B788" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="34" cy="38" r="5.4" fill="${M}"/><circle cx="34" cy="38" r="2.8" fill="${S}"/>` +
    `<circle cx="66" cy="38" r="5.4" fill="${M}"/><circle cx="66" cy="38" r="2.8" fill="${S}"/>` +
    `<path d="M38 66 Q50 76 62 66" fill="none" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>` +
    `<circle cx="30" cy="60" r="4" fill="#FF758F" opacity="0.45"/>` +
    `<circle cx="70" cy="60" r="4" fill="#FF758F" opacity="0.45"/>` +
    `<path d="M24 76 L14 88 M76 76 L86 88" stroke="#52B788" stroke-width="6" stroke-linecap="round"/>`,

  turtle:
    `<ellipse cx="50" cy="56" rx="30" ry="24" fill="${T}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 32 L50 80 M24 56 L76 56 M33 39 L67 73 M67 39 L33 73" stroke="#1F7A6E" stroke-width="2.4" opacity="0.65"/>` +
    `<circle cx="82" cy="52" r="11" fill="#8CC63F" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="86" cy="49" r="2.6" fill="${S}"/>` +
    `<path d="M28 74 L20 86 M41 78 L39 88 M59 78 L61 88 M72 74 L80 86" stroke="#8CC63F" stroke-width="6" stroke-linecap="round"/>`,

  panda:
    `<circle cx="29" cy="31" r="11" fill="${S}"/>` +
    `<circle cx="71" cy="31" r="11" fill="${S}"/>` +
    `<circle cx="50" cy="54" r="28" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="39" cy="50" rx="8" ry="10" fill="${S}" transform="rotate(-15 39 50)"/>` +
    `<ellipse cx="61" cy="50" rx="8" ry="10" fill="${S}" transform="rotate(15 61 50)"/>` +
    `<circle cx="39" cy="50" r="3.6" fill="${M}"/><circle cx="61" cy="50" r="3.6" fill="${M}"/>` +
    `<circle cx="39" cy="50" r="1.8" fill="${S}"/><circle cx="61" cy="50" r="1.8" fill="${S}"/>` +
    `<ellipse cx="50" cy="63" rx="5" ry="3.6" fill="${S}"/>` +
    `<path d="M50 67 Q46 71 44 69 M50 67 Q54 71 56 69" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,

  rabbit:
    `<ellipse cx="39" cy="27" rx="8" ry="20" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="61" cy="27" rx="8" ry="20" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="39" cy="29" rx="4" ry="14" fill="#FFC9D4"/>` +
    `<ellipse cx="61" cy="29" rx="4" ry="14" fill="#FFC9D4"/>` +
    `<circle cx="50" cy="64" r="24" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="41" cy="60" r="3.2" fill="${C}"/><circle cx="59" cy="60" r="3.2" fill="${C}"/>` +
    `<ellipse cx="50" cy="68" rx="4.4" ry="3.2" fill="#FF8FA3" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M46 74 L50 76 L54 74" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M28 62 L14 58 M28 67 L14 69 M72 62 L86 58 M72 67 L86 69" stroke="${S}" stroke-width="1.8" stroke-linecap="round"/>`,

  elephant:
    `<circle cx="34" cy="38" r="15" fill="#8E99A6" stroke="${S}" stroke-width="2.8"/>` +
    `<ellipse cx="56" cy="48" rx="26" ry="23" fill="#9AA5B1" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M46 66 Q39 80 44 90" fill="none" stroke="#9AA5B1" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M46 66 Q39 80 44 90" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="64" cy="42" r="3.4" fill="${S}"/>` +
    `<path d="M70 58 Q76 62 82 58" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M62 68 L62 82 M70 68 L70 82" stroke="#8E99A6" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M58 84 L66 84 M66 84 L74 84" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,

  tiger:
    `<circle cx="50" cy="56" r="26" fill="#F4A261" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M26 36 L30 18 L44 30 Z" fill="#F4A261" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M74 36 L70 18 L56 30 Z" fill="#F4A261" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M50 32 L50 42 M40 34 L37 43 M60 34 L63 43" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M25 50 L34 54 M25 62 L34 60 M75 50 L66 54 M75 62 L66 60" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<circle cx="42" cy="52" r="3.2" fill="${S}"/><circle cx="58" cy="52" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="66" rx="10" ry="7" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<polygon points="46,63 54,63 50,68" fill="${S}"/>`,

  bear:
    `<circle cx="32" cy="34" r="10" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="68" cy="34" r="10" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="32" cy="34" r="5" fill="${G}"/><circle cx="68" cy="34" r="5" fill="${G}"/>` +
    `<circle cx="50" cy="58" r="26" fill="${W}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="66" rx="13" ry="10" fill="#C89B6A" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="41" cy="52" r="3.2" fill="${S}"/><circle cx="59" cy="52" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="62" rx="5" ry="3.6" fill="${S}"/>` +
    `<path d="M50 66 L50 70 M50 70 Q45 74 42 71 M50 70 Q55 74 58 71" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>`,

  pig:
    `<path d="M28 34 L24 18 L40 28 Z" fill="#FFB4C0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M72 34 L76 18 L60 28 Z" fill="#FFB4C0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="50" cy="56" r="26" fill="#FFB4C0" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="41" cy="50" r="3.2" fill="${S}"/><circle cx="59" cy="50" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="64" rx="12" ry="9" fill="#FF97A8" stroke="${S}" stroke-width="2.6"/>` +
    `<ellipse cx="45" cy="64" rx="2.2" ry="3" fill="${S}"/><ellipse cx="55" cy="64" rx="2.2" ry="3" fill="${S}"/>` +
    `<circle cx="34" cy="60" r="4" fill="#FF758F" opacity="0.5"/><circle cx="66" cy="60" r="4" fill="#FF758F" opacity="0.5"/>`,

  monkey:
    `<circle cx="28" cy="46" r="11" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="72" cy="46" r="11" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="28" cy="46" r="6" fill="${P}"/><circle cx="72" cy="46" r="6" fill="${P}"/>` +
    `<circle cx="50" cy="54" r="24" fill="${W}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 34 C64 34 70 46 66 56 C62 66 38 66 34 56 C30 46 36 34 50 34 Z" fill="${P}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="42" cy="50" r="3.2" fill="${S}"/><circle cx="58" cy="50" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="60" rx="4" ry="3" fill="${S}"/>` +
    `<path d="M42 66 Q50 72 58 66" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,

  cow:
    `<path d="M30 32 Q26 18 38 24 M70 32 Q74 18 62 24" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="50" cy="56" r="26" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M32 40 Q40 34 44 44 Q38 52 30 48 Z" fill="#3A3F47"/>` +
    `<path d="M58 38 Q66 34 68 44 Q62 50 56 46 Z" fill="#3A3F47"/>` +
    `<path d="M40 62 Q46 58 50 66 Q44 72 38 68 Z" fill="#3A3F47"/>` +
    `<ellipse cx="50" cy="66" rx="12" ry="9" fill="#FFC9D4" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="45" cy="66" r="2" fill="${S}"/><circle cx="55" cy="66" r="2" fill="${S}"/>` +
    `<circle cx="41" cy="50" r="3" fill="${S}"/><circle cx="59" cy="50" r="3" fill="${S}"/>`,

  sheep:
    `<circle cx="34" cy="40" r="12" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="50" cy="30" r="13" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="66" cy="40" r="12" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="30" cy="56" r="11" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="70" cy="56" r="11" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<ellipse cx="50" cy="58" rx="16" ry="14" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<ellipse cx="50" cy="62" rx="11" ry="12" fill="#4A4E57" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="45" cy="58" r="2.8" fill="${M}"/><circle cx="55" cy="58" r="2.8" fill="${M}"/>` +
    `<ellipse cx="50" cy="68" rx="4" ry="3" fill="${M}"/>`,

  fox:
    `<path d="M26 34 L28 14 L46 30 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M74 34 L72 14 L54 30 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M28 46 Q50 26 72 46 L60 76 Q50 84 40 76 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M36 54 Q50 46 64 54 L58 74 Q50 80 42 74 Z" fill="${M}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="41" cy="52" r="3" fill="${S}"/><circle cx="59" cy="52" r="3" fill="${S}"/>` +
    `<ellipse cx="50" cy="72" rx="4.4" ry="3.4" fill="${S}"/>`,

  wolf:
    `<path d="M28 34 L30 16 L46 30 Z" fill="#7D8794" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M72 34 L70 16 L54 30 Z" fill="#7D8794" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="50" cy="54" r="24" fill="#7D8794" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="66" rx="12" ry="9" fill="${Y}" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="41" cy="50" r="3.2" fill="${S}"/><circle cx="59" cy="50" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="62" rx="4.6" ry="3.4" fill="${S}"/>` +
    `<path d="M50 66 L50 70 M44 72 L50 70 L56 72" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>`,

  whale:
    `<path d="M22 58 Q22 34 50 34 Q78 34 78 58 Q78 76 50 76 Q22 76 22 58 Z" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M78 54 Q90 44 92 56 Q90 68 78 62 Z" fill="${B}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M50 34 Q50 18 40 14 M50 34 Q54 20 64 18" fill="none" stroke="#7EC8E3" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="36" cy="54" r="3.2" fill="${S}"/>` +
    `<path d="M32 64 Q40 70 48 64" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M26 72 L18 82 M34 74 L30 84" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,

  shark:
    `<path d="M16 56 Q34 40 62 44 L84 34 L78 58 Q78 74 52 76 Q28 76 16 56 Z" fill="#8FA3B0" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 44 L54 26 L64 44 Z" fill="#8FA3B0" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M18 56 Q30 66 46 68 Q34 74 22 68 Z" fill="${M}"/>` +
    `<circle cx="32" cy="54" r="3" fill="${S}"/>` +
    `<path d="M22 62 L26 58 L30 62 L34 58 L38 62" fill="none" stroke="${M}" stroke-width="2.4" stroke-linejoin="round"/>`,

  dolphin:
    `<path d="M20 66 Q28 38 58 40 Q80 42 84 54 Q74 72 46 74 Q28 74 20 66 Z" fill="#5AA9D6" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 40 L52 26 L62 40 Z" fill="#5AA9D6" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M20 66 Q14 56 20 50 Q26 58 26 64 Z" fill="#5AA9D6" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<circle cx="34" cy="54" r="3" fill="${S}"/>` +
    `<path d="M28 62 Q36 68 44 62" fill="none" stroke="${M}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M30 66 L26 76" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,

  bee:
    `<ellipse cx="38" cy="34" rx="14" ry="9" fill="#CFE8F5" stroke="${S}" stroke-width="2.4" transform="rotate(-25 38 34)"/>` +
    `<ellipse cx="62" cy="34" rx="14" ry="9" fill="#CFE8F5" stroke="${S}" stroke-width="2.4" transform="rotate(25 62 34)"/>` +
    `<ellipse cx="50" cy="58" rx="24" ry="18" fill="${G}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M36 46 L34 70 M50 42 L50 74 M64 46 L66 70" stroke="${S}" stroke-width="5"/>` +
    `<circle cx="50" cy="34" r="9" fill="${G}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="46" cy="32" r="2.4" fill="${S}"/><circle cx="54" cy="32" r="2.4" fill="${S}"/>` +
    `<path d="M44 26 Q40 18 34 16 M56 26 Q60 18 66 16" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<circle cx="34" cy="16" r="2.4" fill="${S}"/><circle cx="66" cy="16" r="2.4" fill="${S}"/>` +
    `<path d="M50 74 L48 84 L54 84 Z" fill="${S}"/>`,

  butterfly:
    `<path d="M48 52 Q26 26 18 42 Q14 58 44 60 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M52 52 Q74 26 82 42 Q86 58 56 60 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M46 60 Q26 70 30 82 Q38 90 48 70 Z" fill="${G}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M54 60 Q74 70 70 82 Q62 90 52 70 Z" fill="${G}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="50" cy="60" rx="5" ry="20" fill="${S}"/>` +
    `<circle cx="50" cy="38" r="5.5" fill="${S}"/>` +
    `<path d="M47 34 Q40 22 34 20 M53 34 Q60 22 66 20" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<circle cx="32" cy="40" r="4" fill="${M}" opacity="0.8"/><circle cx="68" cy="40" r="4" fill="${M}" opacity="0.8"/>`,

  bug:
    `<ellipse cx="50" cy="58" rx="22" ry="26" fill="${T}" stroke="${S}" stroke-width="3.2"/>` +
    `<line x1="50" y1="32" x2="50" y2="84" stroke="${S}" stroke-width="3"/>` +
    `<path d="M50 42 L32 34 M50 42 L68 34 M50 58 L30 56 M50 58 L70 56 M50 72 L34 80 M50 72 L66 80" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>` +
    `<circle cx="50" cy="28" r="8" fill="#3A3F47" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M44 22 Q38 12 30 12 M56 22 Q62 12 70 12" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="30" cy="12" r="2.4" fill="${S}"/><circle cx="70" cy="12" r="2.4" fill="${S}"/>` +
    `<circle cx="46" cy="27" r="1.8" fill="${M}"/><circle cx="54" cy="27" r="1.8" fill="${M}"/>`,

  giraffe:
    `<path d="M50 88 L50 52 Q50 34 40 26" fill="none" stroke="${G}" stroke-width="14" stroke-linecap="round"/>` +
    `<path d="M50 88 L50 52 Q50 34 40 26" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="36" cy="24" rx="12" ry="9" fill="${G}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M28 18 L26 8 M42 18 L44 8" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="26" cy="8" r="2.6" fill="${G}" stroke="${S}" stroke-width="1.4"/>` +
    `<circle cx="44" cy="8" r="2.6" fill="${G}" stroke="${S}" stroke-width="1.4"/>` +
    `<circle cx="31" cy="22" r="2.4" fill="${S}"/>` +
    `<circle cx="54" cy="60" r="3" fill="${W}"/><circle cx="46" cy="70" r="3" fill="${W}"/><circle cx="55" cy="80" r="3" fill="${W}"/>` +
    `<ellipse cx="36" cy="28" rx="4" ry="3" fill="${W}" opacity="0.6"/>`,

  zebra:
    `<ellipse cx="44" cy="52" rx="20" ry="26" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M30 34 L38 40 M26 46 L38 50 M26 58 L38 60 M28 70 L38 68" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M60 34 L52 40 M64 46 L52 50 M64 58 L52 60 M62 70 L52 68" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M30 28 Q26 14 34 18 M58 28 Q62 14 54 18" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="44" cy="44" rx="9" ry="7" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="41" cy="43" r="2.2" fill="${S}"/><circle cx="47" cy="43" r="2.2" fill="${S}"/>` +
    `<ellipse cx="44" cy="52" rx="3.6" ry="3" fill="${S}"/>`,

  kangaroo:
    `<path d="M62 82 Q88 78 86 56 Q82 42 74 50 Q78 66 60 68 Z" fill="#C89B6A" stroke="${S}" stroke-width="3"/>` +
    `<path d="M34 44 Q30 24 44 22 Q58 22 56 40 L58 62 Q56 80 42 80 Q30 78 32 60 Z" fill="#C89B6A" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="44" cy="30" rx="13" ry="10" fill="#C89B6A" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M34 24 L30 14 L40 20 Z" fill="#C89B6A" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M54 24 L58 14 L48 20 Z" fill="#C89B6A" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<circle cx="40" cy="29" r="2.4" fill="${S}"/><circle cx="48" cy="29" r="2.4" fill="${S}"/>` +
    `<ellipse cx="44" cy="35" rx="4" ry="3" fill="${S}"/>` +
    `<ellipse cx="42" cy="66" rx="10" ry="9" fill="#E0B98A" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="42" cy="64" r="4" fill="#C89B6A" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M34 80 L26 88 L42 86 M50 80 L58 88 L44 86" fill="#C89B6A" stroke="${S}" stroke-width="2.6"/>`,

  penguin:
    `<ellipse cx="50" cy="56" rx="24" ry="30" fill="#2C3E50" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="62" rx="15" ry="21" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="42" cy="44" r="3.4" fill="${M}"/><circle cx="42" cy="44" r="1.8" fill="${S}"/>` +
    `<circle cx="58" cy="44" r="3.4" fill="${M}"/><circle cx="58" cy="44" r="1.8" fill="${S}"/>` +
    `<polygon points="50,50 44,56 56,56" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M30 84 L30 92 M38 86 L38 92 M62 86 L62 92 M70 84 L70 92" stroke="${G}" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M26 52 Q18 58 22 66" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M74 52 Q82 58 78 66" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,

  owl:
    `<path d="M28 30 L32 16 L44 26 Z" fill="${W}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M72 30 L68 16 L56 26 Z" fill="${W}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<ellipse cx="50" cy="56" rx="25" ry="28" fill="${W}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="64" rx="16" ry="17" fill="#E0C9A6" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="40" cy="48" r="10" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="60" cy="48" r="10" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="40" cy="48" r="4.6" fill="${S}"/><circle cx="60" cy="48" r="4.6" fill="${S}"/>` +
    `<polygon points="50,56 45,64 55,64" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M40 74 Q46 78 50 74 Q54 78 60 74" fill="none" stroke="${S}" stroke-width="2.2"/>`,

  mouse:
    `<circle cx="28" cy="38" r="13" fill="#B0B7C3" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="72" cy="38" r="13" fill="#B0B7C3" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="28" cy="38" r="7" fill="#FFC9D4"/><circle cx="72" cy="38" r="7" fill="#FFC9D4"/>` +
    `<ellipse cx="50" cy="58" rx="24" ry="22" fill="#B0B7C3" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="41" cy="54" r="3.2" fill="${S}"/><circle cx="59" cy="54" r="3.2" fill="${S}"/>` +
    `<ellipse cx="50" cy="64" rx="5" ry="3.8" fill="#FF97A8" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M50 68 L50 72 M50 72 Q44 76 40 72 M50 72 Q56 76 60 72" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M74 66 Q86 70 84 84 Q82 90 76 88" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,

  squirrel:
    `<path d="M68 76 Q92 72 88 46 Q84 24 70 30 Q82 44 76 58 Q72 68 62 70 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="46" cy="62" rx="18" ry="22" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="46" cy="36" r="15" fill="${C}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M36 24 L34 14 L44 20 Z" fill="${C}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M56 24 L58 14 L48 20 Z" fill="${C}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<circle cx="40" cy="34" r="2.6" fill="${S}"/><circle cx="52" cy="34" r="2.6" fill="${S}"/>` +
    `<ellipse cx="46" cy="42" rx="4" ry="3.2" fill="${S}"/>` +
    `<ellipse cx="42" cy="56" rx="10" ry="12" fill="${M}" stroke="${S}" stroke-width="1.8"/>` +
    `<ellipse cx="44" cy="70" rx="7" ry="6" fill="${W}" stroke="${S}" stroke-width="2"/>`,

  goat:
    `<path d="M36 28 Q30 12 40 14 Q44 22 42 30" fill="${Y}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M64 28 Q70 12 60 14 Q56 22 58 30" fill="${Y}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<ellipse cx="50" cy="50" rx="19" ry="22" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M34 36 Q50 24 66 36" fill="none" stroke="${Y}" stroke-width="3"/>` +
    `<circle cx="43" cy="48" r="3" fill="${S}"/><circle cx="57" cy="48" r="3" fill="${S}"/>` +
    `<ellipse cx="50" cy="58" rx="9" ry="8" fill="#FFC9D4" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="47" cy="58" r="1.8" fill="${S}"/><circle cx="53" cy="58" r="1.8" fill="${S}"/>` +
    `<path d="M44 68 L44 76 M50 68 L50 78 M56 68 L56 76" stroke="${Y}" stroke-width="2.6" stroke-linecap="round"/>`,

  camel:
    `<path d="M18 78 Q18 58 30 54 Q36 44 44 54 Q50 44 58 54 Q70 56 70 76 Z" fill="#D9A441" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M70 66 Q84 62 84 44 Q84 32 74 34" fill="none" stroke="#D9A441" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M70 66 Q84 62 84 44 Q84 32 74 34" fill="none" stroke="${S}" stroke-width="2.6"/>` +
    `<ellipse cx="72" cy="32" rx="11" ry="8" fill="#D9A441" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="70" cy="30" r="2.2" fill="${S}"/>` +
    `<path d="M78 26 L80 18" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M26 78 L26 88 M36 78 L36 88 M56 78 L56 88 M66 78 L66 88" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="40" cy="62" r="2.6" fill="${W}"/><circle cx="52" cy="58" r="2.6" fill="${W}"/>`,

  snake:
    `<path d="M26 84 Q18 72 34 66 Q54 60 52 46 Q50 34 66 30 Q80 27 82 38" fill="none" stroke="${T}" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M26 84 Q18 72 34 66 Q54 60 52 46 Q50 34 66 30 Q80 27 82 38" fill="none" stroke="${S}" stroke-width="2.4"/>` +
    `<ellipse cx="82" cy="38" rx="9" ry="7" fill="${T}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="84" cy="36" r="2" fill="${S}"/>` +
    `<path d="M90 40 L96 42 M90 42 L96 46" stroke="${C}" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="34" cy="72" r="3" fill="${G}"/><circle cx="50" cy="52" r="3" fill="${G}"/><circle cx="66" cy="32" r="3" fill="${G}"/>`,

  spider:
    `<path d="M38 44 L20 34 M36 54 L14 54 M38 64 L20 74 M40 72 L28 84" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>` +
    `<path d="M62 44 L80 34 M64 54 L86 54 M62 64 L80 74 M60 72 L72 84" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>` +
    `<circle cx="50" cy="58" r="20" fill="#3A3F47" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="42" r="11" fill="#3A3F47" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="45" cy="40" r="2.6" fill="${M}"/><circle cx="55" cy="40" r="2.6" fill="${M}"/>` +
    `<path d="M44 50 L56 50" stroke="${C}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="50" cy="62" r="5" fill="${C}"/>`,

  ant:
    `<ellipse cx="34" cy="62" rx="13" ry="11" fill="#8C5A3C" stroke="${S}" stroke-width="2.8"/>` +
    `<ellipse cx="50" cy="58" rx="9" ry="8" fill="#8C5A3C" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="62" cy="50" r="10" fill="#8C5A3C" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M58 42 Q54 30 48 26 M66 42 Q70 30 76 26" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<circle cx="48" cy="26" r="2.2" fill="${S}"/><circle cx="76" cy="26" r="2.2" fill="${S}"/>` +
    `<circle cx="64" cy="48" r="1.8" fill="${M}"/>` +
    `<path d="M28 56 L20 46 M28 66 L18 72 M46 50 L40 40 M46 66 L38 74" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,

  eagle:
    `<path d="M50 44 Q30 24 12 30 Q22 46 40 54 Z" fill="${W}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M50 44 Q70 24 88 30 Q78 46 60 54 Z" fill="${W}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="50" cy="52" rx="16" ry="20" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="34" r="11" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="46" cy="33" r="2.4" fill="${S}"/><circle cx="54" cy="33" r="2.4" fill="${S}"/>` +
    `<polygon points="50,38 44,44 56,44" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M40 70 L38 82 M60 70 L62 82" stroke="${G}" stroke-width="3.4" stroke-linecap="round"/>`,

  // ======================= 交通工具：拆开原穿透组 =======================
  car:
    `<ellipse cx="50" cy="86" rx="34" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<path d="M16 68 L22 50 Q24 44 32 44 L68 44 Q76 44 78 50 L84 68 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M28 50 L34 40 L66 40 L72 50 Z" fill="#BFE8F5" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<line x1="50" y1="40" x2="50" y2="50" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="14" y="62" width="72" height="10" rx="4" fill="${C}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="32" cy="74" r="9" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="68" cy="74" r="9" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="32" cy="74" r="3.4" fill="${Y}"/><circle cx="68" cy="74" r="3.4" fill="${Y}"/>` +
    `<circle cx="82" cy="58" r="3" fill="${G}" stroke="${S}" stroke-width="1.6"/>`,

  bus:
    `<rect x="14" y="26" width="72" height="50" rx="8" fill="${G}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="20" y="32" width="24" height="16" rx="3" fill="#BFE8F5" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="50" y="32" width="24" height="16" rx="3" fill="#BFE8F5" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="20" y="56" width="54" height="8" rx="2" fill="${M}" opacity="0.6"/>` +
    `<rect x="76" y="52" width="8" height="20" rx="2" fill="${B}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="32" cy="78" r="9" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="68" cy="78" r="9" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="32" cy="78" r="3.2" fill="${Y}"/><circle cx="68" cy="78" r="3.2" fill="${Y}"/>`,

  train:
    `<rect x="20" y="24" width="46" height="46" rx="8" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M66 70 L84 70 Q88 70 88 64 L88 44 Q88 38 82 40 L66 52 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<rect x="26" y="30" width="16" height="14" rx="2" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<rect x="46" y="30" width="14" height="14" rx="2" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<rect x="72" y="48" width="10" height="10" rx="2" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<rect x="32" y="12" width="10" height="12" fill="#3A3F47" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M37 12 Q34 2 26 2" fill="none" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="34" cy="76" r="8" fill="#2C3E50" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="60" cy="76" r="8" fill="#2C3E50" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M14 88 L90 88" stroke="${S}" stroke-width="3"/>` +
    `<path d="M22 88 L22 94 M78 88 L78 94" stroke="${S}" stroke-width="2.4"/>`,

  bike:
    `<circle cx="28" cy="66" r="17" fill="none" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="72" cy="66" r="17" fill="none" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="28" cy="66" r="3" fill="${S}"/><circle cx="72" cy="66" r="3" fill="${S}"/>` +
    `<path d="M28 66 L44 44 L64 44 L72 66" fill="none" stroke="${C}" stroke-width="3.6" stroke-linejoin="round"/>` +
    `<path d="M44 44 L50 66 L28 66" fill="none" stroke="${C}" stroke-width="3.4" stroke-linejoin="round"/>` +
    `<path d="M64 44 L58 32 L68 32" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M44 44 L40 34 L48 34" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="36" y="30" width="14" height="5" rx="2.5" fill="#2C3E50" stroke="${S}" stroke-width="2"/>`,

  ship:
    `<path d="M14 66 L86 66 L78 84 Q76 88 70 88 L30 88 Q24 88 22 84 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 66 L50 16" stroke="${W}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M50 22 L78 46 L50 46 Z" fill="${M}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M46 26 L24 48 L46 48 Z" fill="${G}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<circle cx="30" cy="74" r="3.4" fill="#BFE8F5" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="42" cy="74" r="3.4" fill="#BFE8F5" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="54" cy="74" r="3.4" fill="#BFE8F5" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M10 92 Q24 86 38 92 T66 92 T94 92" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`,

  truck:
    `<rect x="12" y="34" width="46" height="34" rx="4" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="18" y="40" width="34" height="22" rx="2" fill="${Y}" opacity="0.5"/>` +
    `<path d="M58 44 L76 44 Q84 44 84 52 L84 68 L58 68 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M64 48 L76 48 L80 56 L64 56 Z" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="30" cy="72" r="9" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="70" cy="72" r="9" fill="#2C3E50" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="30" cy="72" r="3.2" fill="${Y}"/><circle cx="70" cy="72" r="3.2" fill="${Y}"/>`,

  boat:
    `<path d="M16 60 Q50 82 84 60 L78 74 Q76 78 70 78 L30 78 Q24 78 22 74 Z" fill="${W}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 58 L50 24" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M54 28 L74 52 L54 52 Z" fill="${G}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M46 32 L28 52 L46 52 Z" fill="${M}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M74 40 L86 66" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="88" cy="68" rx="5" ry="3.4" fill="${W}" stroke="${S}" stroke-width="2" transform="rotate(35 88 68)"/>` +
    `<path d="M12 86 Q28 80 44 86 T76 86 T104 86" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`,

  taxi:
    `<path d="M18 66 L24 50 Q26 44 34 44 L66 44 Q74 44 76 50 L82 66 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M30 50 L36 42 L64 42 L70 50 Z" fill="#BFE8F5" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<rect x="16" y="60" width="68" height="10" rx="4" fill="${G}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="38" y="28" width="24" height="12" rx="3" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<text x="50" y="37" font-family="Arial,sans-serif" font-size="7" font-weight="900" fill="${S}" text-anchor="middle">TAXI</text>` +
    `<circle cx="34" cy="72" r="8.5" fill="#2C3E50" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="66" cy="72" r="8.5" fill="#2C3E50" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M22 56 L30 56 M70 56 L78 56" stroke="${C}" stroke-width="3"/>`,

  subway:
    `<path d="M18 88 L18 54 Q18 34 50 34 Q82 34 82 54 L82 88" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M24 84 L24 54 Q24 40 50 40 Q76 40 76 54 L76 84 Z" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M30 46 L70 46 L64 60 L36 60 Z" fill="#BFE8F5" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="34" cy="70" r="4.4" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="66" cy="70" r="4.4" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="44" y="64" width="12" height="20" rx="2" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M10 92 L90 92" stroke="${S}" stroke-width="3.4"/>`,

  helicopter:
    `<ellipse cx="50" cy="20" rx="38" ry="4" fill="${Y}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="47" y="20" width="6" height="10" fill="${S}"/>` +
    `<path d="M26 46 Q26 32 44 32 L60 32 Q76 32 78 46 Q78 62 60 62 L40 62 Q26 60 26 46 Z" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M56 38 Q66 38 68 46 Q68 54 58 54 Q52 52 52 46 Q52 40 56 38 Z" fill="#BFE8F5" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M78 48 L92 44" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M92 36 L92 52" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M34 62 L34 76 M64 62 L64 76" stroke="${S}" stroke-width="3"/>` +
    `<path d="M24 78 L44 78 M54 78 L74 78" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>`,

  // ======================= 衣服：拆开原八合一 =======================
  shirt:
    `<path d="M36 24 L50 30 L64 24 L76 34 L70 46 L66 44 L66 82 L34 82 L34 44 L30 46 L24 34 Z" fill="${B}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M36 24 L50 34 L64 24" fill="none" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M50 34 L50 82" stroke="${S}" stroke-width="1.8" opacity="0.4"/>` +
    `<circle cx="50" cy="46" r="2" fill="${M}"/><circle cx="50" cy="58" r="2" fill="${M}"/><circle cx="50" cy="70" r="2" fill="${M}"/>`,

  dress:
    `<path d="M38 22 L50 28 L62 22 L70 34 L62 42 L78 82 Q78 86 72 86 L28 86 Q22 86 22 82 L38 42 L30 34 Z" fill="#FF8FA3" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M38 42 L62 42" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="56" r="2.6" fill="${M}" opacity="0.85"/>` +
    `<circle cx="38" cy="68" r="2.6" fill="${M}" opacity="0.85"/>` +
    `<circle cx="62" cy="68" r="2.6" fill="${M}" opacity="0.85"/>` +
    `<circle cx="50" cy="78" r="2.6" fill="${M}" opacity="0.85"/>`,

  pants:
    `<path d="M32 20 L68 20 L66 50 L62 84 L50 84 L50 52 L50 84 L38 84 L34 50 Z" fill="${B}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="32" y="20" width="36" height="8" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M50 20 L50 52" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="42" cy="26" r="1.8" fill="${G}"/><circle cx="58" cy="26" r="1.8" fill="${G}"/>`,

  scarf:
    `<path d="M22 30 Q36 20 50 30 Q64 40 78 30" fill="none" stroke="${C}" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M22 30 Q36 20 50 30 Q64 40 78 30" fill="none" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M62 38 L62 74 Q62 80 56 80 L52 80 Q46 80 46 74 L46 44" fill="${C}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M48 74 L48 86 M52 74 L52 86 M56 74 L56 86" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M26 26 L34 34 M34 22 L42 32" stroke="${G}" stroke-width="2.4" stroke-linecap="round"/>`,

  glove:
    `<path d="M36 44 L36 26 Q36 20 42 20 Q48 20 48 26 L48 40 L52 40 L52 20 Q52 14 58 14 Q64 14 64 20 L64 40 L68 40 L68 24 Q68 18 73 18 Q78 18 78 24 L78 62 Q78 86 58 86 Q38 86 36 66 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M36 58 L78 58" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M40 64 L40 80 M50 64 L50 82 M60 64 L60 82 M70 64 L70 80" stroke="${S}" stroke-width="1.8" opacity="0.5"/>`,

  hat:
    `<path d="M28 56 Q28 26 50 26 Q72 26 72 56 Z" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 58 Q50 50 80 58 Q80 66 50 66 Q20 66 20 58 Z" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="28" r="4" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M36 46 L64 46" stroke="${M}" stroke-width="3"/>` +
    `<path d="M50 26 L50 56" stroke="${S}" stroke-width="1.8" opacity="0.35"/>`,

  shoe:
    `<path d="M16 66 Q16 54 28 52 L44 50 Q50 62 62 66 L82 70 Q88 72 88 78 L88 82 Q88 86 82 86 L24 86 Q16 86 16 78 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M16 78 L88 78" stroke="${S}" stroke-width="3"/>` +
    `<path d="M32 56 L44 60 M36 62 L46 66" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M60 70 Q70 68 78 72" fill="none" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M22 82 L82 82" stroke="${M}" stroke-width="2.4" opacity="0.6"/>`,

  sock:
    `<path d="M36 16 L62 16 L62 58 Q62 78 46 82 Q30 84 26 70 Q24 58 38 54 Z" fill="${M}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M36 24 L62 24" stroke="${C}" stroke-width="4"/>` +
    `<path d="M36 34 L62 34" stroke="${C}" stroke-width="4"/>` +
    `<path d="M36 44 L62 44" stroke="${C}" stroke-width="4"/>` +
    `<path d="M34 62 Q46 58 56 64" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/>`,

  sweater:
    `<path d="M36 22 L50 28 L64 22 L78 32 L72 48 L66 44 L66 82 L34 82 L34 44 L28 48 L22 32 Z" fill="${T}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M36 22 L50 32 L64 22" fill="none" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M36 54 L64 54 M36 66 L64 66" stroke="${S}" stroke-width="2" opacity="0.45"/>` +
    `<path d="M42 54 L42 66 M50 54 L50 66 M58 54 L58 66" stroke="${S}" stroke-width="1.6" opacity="0.35"/>` +
    `<path d="M34 82 L66 82" stroke="${S}" stroke-width="3.4"/>`,

  jeans:
    `<path d="M32 20 L68 20 L66 50 L62 84 L50 84 L50 52 L50 84 L38 84 L34 50 Z" fill="#3F6FA8" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="32" y="20" width="36" height="8" fill="#3F6FA8" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M36 30 Q42 34 44 30" fill="none" stroke="${G}" stroke-width="2.2"/>` +
    `<path d="M56 30 Q58 34 64 30" fill="none" stroke="${G}" stroke-width="2.2"/>` +
    `<path d="M50 20 L50 52" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="42" cy="26" r="1.8" fill="${G}"/><circle cx="58" cy="26" r="1.8" fill="${G}"/>`,

  sandal:
    `<path d="M18 68 Q18 60 26 60 L46 60 Q56 60 62 68 L82 68 Q88 68 88 74 L88 78 Q88 82 82 82 L24 82 Q18 82 18 76 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M24 60 Q36 44 48 60" fill="none" stroke="${C}" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M30 60 Q40 50 50 60" fill="none" stroke="${C}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M18 74 L88 74" stroke="${S}" stroke-width="2.4"/>`,

  raincoat:
    `<path d="M36 26 L50 32 L64 26 L80 40 L72 52 L66 48 L66 84 L34 84 L34 48 L28 52 L20 40 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M36 26 Q50 12 64 26" fill="${G}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M50 32 L50 84" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="50" cy="44" r="2" fill="${S}"/><circle cx="50" cy="58" r="2" fill="${S}"/><circle cx="50" cy="72" r="2" fill="${S}"/>` +
    `<path d="M78 30 L76 38 M86 40 L82 46" stroke="${B}" stroke-width="2.6" stroke-linecap="round"/>`,

  // ======================= 家居：拆开原五合一 =======================
  bed:
    `<ellipse cx="50" cy="90" rx="32" ry="4" fill="#D8CCB8" opacity="0.6"/>` +
    `<rect x="18" y="40" width="8" height="46" rx="3" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="18" y="56" width="64" height="20" rx="4" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="24" y="46" width="22" height="12" rx="5" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="18" y="72" width="64" height="10" rx="3" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="76" y="62" width="8" height="24" rx="3" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M48 58 L78 58 L78 66 L48 66 Z" fill="${C}" stroke="${S}" stroke-width="2"/>`,

  sofa:
    `<rect x="20" y="44" width="60" height="26" rx="6" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="14" y="56" width="12" height="24" rx="5" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="74" y="56" width="12" height="24" rx="5" fill="${B}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="26" y="50" width="22" height="14" rx="4" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="52" y="50" width="22" height="14" rx="4" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M26 80 L26 88 M74 80 L74 88" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`,

  chair:
    `<rect x="32" y="16" width="36" height="34" rx="5" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="32" y="46" width="36" height="10" rx="4" fill="${C}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M36 56 L36 84 M64 56 L64 84" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M36 70 L64 70" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M40 24 L40 42 M50 24 L50 42 M60 24 L60 42" stroke="${M}" stroke-width="2.4" opacity="0.55"/>`,

  desk:
    `<rect x="14" y="42" width="72" height="8" rx="3" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="18" y="50" width="28" height="22" rx="3" fill="${G}" stroke="${S}" stroke-width="2.6"/>` +
    `<line x1="18" y1="58" x2="46" y2="58" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="32" cy="65" r="2" fill="${S}"/>` +
    `<path d="M20 72 L20 88 M76 50 L76 88" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<rect x="54" y="26" width="16" height="16" rx="2" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M58 30 L66 30 M58 34 L66 34 M58 38 L62 38" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M70 20 L70 42" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`,

  rug:
    `<ellipse cx="50" cy="58" rx="38" ry="24" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="58" rx="28" ry="16" fill="${G}" stroke="${S}" stroke-width="2.4"/>` +
    `<ellipse cx="50" cy="58" rx="16" ry="8" fill="${C}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M12 54 L12 62 M16 50 L16 66 M84 50 L84 66 M88 54 L88 62" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,

  door:
    `<rect x="24" y="14" width="52" height="76" rx="3" fill="${M}" stroke="${S}" stroke-width="3.4"/>` +
    `<rect x="30" y="20" width="40" height="30" rx="2" fill="${B}" opacity="0.55" stroke="${S}" stroke-width="2"/>` +
    `<rect x="30" y="56" width="40" height="28" rx="2" fill="${B}" opacity="0.35" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="64" cy="52" r="3.4" fill="${G}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="18" y="88" width="64" height="4" rx="2" fill="${W}"/>`,

  window:
    `<rect x="20" y="18" width="60" height="64" rx="3" fill="#BFE8F5" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M50 18 L50 82 M20 50 L80 50" stroke="${S}" stroke-width="3"/>` +
    `<path d="M20 18 L34 18 L20 34 Z" fill="${M}" opacity="0.7"/>` +
    `<path d="M80 82 L66 82 L80 66 Z" fill="${M}" opacity="0.5"/>` +
    `<rect x="14" y="82" width="72" height="6" rx="2" fill="${W}" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M26 12 Q34 6 42 12" fill="none" stroke="${C}" stroke-width="2.4"/>`,

  lamp:
    `<path d="M32 20 L68 20 L80 46 L20 46 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M26 46 L74 46" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M50 46 L50 78" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M32 84 Q32 78 50 78 Q68 78 68 84 Z" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M30 56 L38 62 M62 56 L54 62" stroke="${G}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>`,

  plate:
    `<circle cx="50" cy="58" r="32" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="50" cy="58" r="23" fill="none" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="50" cy="58" r="14" fill="none" stroke="${S}" stroke-width="1.8" opacity="0.55"/>` +
    `<path d="M28 34 Q34 28 42 32" fill="none" stroke="${M}" stroke-width="3" opacity="0.8"/>`,

  spoon:
    `<ellipse cx="50" cy="30" rx="15" ry="18" fill="${Y}" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="50" cy="30" rx="9" ry="11" fill="${M}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M50 48 L50 84" stroke="${S}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M50 48 L50 84" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>`,

  fork:
    `<path d="M38 20 L38 42 Q38 50 46 50 L54 50 Q62 50 62 42 L62 20" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M38 20 L38 42 Q38 50 46 50 L54 50 Q62 50 62 42 L62 20" fill="none" stroke="${Y}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M44 20 L44 40 M50 20 L50 40 M56 20 L56 40" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M50 50 L50 84" stroke="${S}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M50 50 L50 84" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>`,

  knife:
    `<path d="M40 16 L52 16 Q56 40 52 52 L40 52 Z" fill="${Y}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M44 20 L48 46" stroke="${M}" stroke-width="2.4" opacity="0.7"/>` +
    `<rect x="40" y="52" width="12" height="32" rx="3" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="46" cy="60" r="1.6" fill="${S}"/><circle cx="46" cy="68" r="1.6" fill="${S}"/><circle cx="46" cy="76" r="1.6" fill="${S}"/>`,

  bowl:
    `<path d="M14 50 L86 50 Q86 84 50 84 Q14 84 14 50 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="50" rx="36" ry="7" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="50" cy="50" rx="27" ry="4.6" fill="${T}" opacity="0.55"/>` +
    `<path d="M30 60 Q36 68 44 62" fill="none" stroke="${S}" stroke-width="2" opacity="0.45"/>` +
    `<path d="M30 34 Q36 28 32 22 M50 32 Q56 26 52 20 M70 34 Q76 28 72 22" fill="none" stroke="${Y}" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>`,

  table:
    `<rect x="12" y="42" width="76" height="8" rx="3" fill="${W}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 50 L20 86 M80 50 L80 86" stroke="${S}" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M20 70 L80 70" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="36" r="8" fill="${C}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M50 28 Q54 22 58 26" fill="none" stroke="${T}" stroke-width="2.2"/>`,

  towel:
    `<rect x="16" y="28" width="68" height="6" rx="3" fill="${Y}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M26 34 L26 82 Q26 88 32 88 L68 88 Q74 88 74 82 L74 34" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M26 46 L74 46 M26 58 L74 58 M26 70 L74 70" stroke="${B}" stroke-width="3.4"/>` +
    `<path d="M34 88 L34 94 M44 88 L44 94 M56 88 L56 94 M66 88 L66 94" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,

  soap:
    `<rect x="22" y="46" width="56" height="32" rx="12" fill="#FFD9E4" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="32" y="54" width="36" height="16" rx="8" fill="none" stroke="${S}" stroke-width="1.8" opacity="0.5"/>` +
    `<circle cx="34" cy="30" r="7" fill="none" stroke="${B}" stroke-width="2.4"/>` +
    `<circle cx="50" cy="22" r="5" fill="none" stroke="${B}" stroke-width="2.2"/>` +
    `<circle cx="66" cy="30" r="6" fill="none" stroke="${B}" stroke-width="2.2"/>`,

  comb:
    `<rect x="18" y="30" width="64" height="14" rx="6" fill="${C}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M24 44 L24 74 M32 44 L32 74 M40 44 L40 74 M48 44 L48 74 M56 44 L56 74 M64 44 L64 74 M72 44 L72 74" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M26 36 L74 36" stroke="${M}" stroke-width="2.2" opacity="0.6"/>`,

  mirror:
    `<ellipse cx="50" cy="42" rx="26" ry="30" fill="#CFE8F5" stroke="${S}" stroke-width="3.4"/>` +
    `<ellipse cx="50" cy="42" rx="19" ry="23" fill="#E8F6FB" stroke="${S}" stroke-width="2"/>` +
    `<path d="M38 26 Q44 20 52 22" fill="none" stroke="${M}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M50 72 L50 86" stroke="${S}" stroke-width="4"/>` +
    `<path d="M32 88 Q32 84 50 84 Q68 84 68 88 Z" fill="${W}" stroke="${S}" stroke-width="2.6"/>`,

  fridge:
    `<rect x="26" y="12" width="48" height="78" rx="6" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M26 42 L74 42" stroke="${S}" stroke-width="3"/>` +
    `<rect x="64" y="22" width="4" height="12" rx="2" fill="${Y}" stroke="${S}" stroke-width="1.6"/>` +
    `<rect x="64" y="52" width="4" height="16" rx="2" fill="${Y}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="50" cy="30" r="5" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="34" y="56" width="14" height="10" rx="2" fill="${T}" stroke="${S}" stroke-width="1.8"/>`,

  // ======================= 身体：拆开原四合一 =======================
  eye:
    `<path d="M12 54 Q50 18 88 54 Q50 88 12 54 Z" fill="${M}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<circle cx="50" cy="54" r="17" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="54" r="8" fill="${S}"/>` +
    `<circle cx="45" cy="48" r="3.4" fill="${M}"/>` +
    `<path d="M20 44 L28 38 M38 30 L44 24 M62 30 L56 24 M80 44 L72 38" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,

  ear:
    `<path d="M64 18 Q34 18 32 48 Q30 74 50 84 Q64 90 66 76 Q68 66 58 64 Q50 62 50 52 Q50 40 60 38 Q70 38 70 48" fill="${P}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M56 34 Q44 36 44 50 Q44 60 52 62" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="58" cy="50" r="3" fill="${S}" opacity="0.4"/>`,

  nose:
    `<path d="M50 18 L50 52 Q50 62 42 66 Q34 70 36 76 Q38 82 48 82 L58 82 Q66 82 64 74" fill="${P}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M42 74 Q46 78 50 74" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<ellipse cx="43" cy="70" rx="3" ry="2" fill="${S}"/>` +
    `<ellipse cx="57" cy="70" rx="3" ry="2" fill="${S}"/>`,

  mouth:
    `<path d="M18 50 Q50 34 82 50 Q50 82 18 50 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M18 50 Q50 60 82 50" fill="none" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M28 46 Q50 54 72 46" fill="none" stroke="${M}" stroke-width="4"/>` +
    `<path d="M34 54 L34 62 M44 58 L44 66 M56 58 L56 66 M66 54 L66 62" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>`,

  tooth:
    `<path d="M28 26 Q28 14 50 14 Q72 14 72 26 Q72 40 68 52 Q64 64 60 76 Q58 84 54 84 Q50 84 50 76 Q50 64 46 56 Q42 64 42 76 Q42 84 38 84 Q34 84 32 76 Q28 64 26 52 Q24 40 28 26 Z" fill="${M}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M34 26 Q40 22 46 26" fill="none" stroke="${S}" stroke-width="2.2" opacity="0.5"/>` +
    `<circle cx="62" cy="34" r="2.4" fill="${Y}"/>`,

  hand:
    `<path d="M32 50 L32 28 Q32 20 39 20 Q46 20 46 28 L46 44 L50 44 L50 22 Q50 14 57 14 Q64 14 64 22 L64 44 L68 44 L68 28 Q68 21 74 21 Q80 21 80 28 L80 66 Q80 88 56 88 Q34 88 32 70 Z" fill="${P}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M46 66 Q56 70 66 66" fill="none" stroke="${S}" stroke-width="2.2" opacity="0.55"/>` +
    `<path d="M42 76 Q52 80 62 76" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,

  hair:
    `<path d="M18 56 Q14 20 50 16 Q86 20 82 56 Q78 44 70 40 Q66 52 58 46 Q52 56 44 46 Q38 54 32 44 Q24 48 18 56 Z" fill="#3D2616" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M30 34 Q38 26 48 28" fill="none" stroke="#6B4A2F" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M56 26 Q66 26 72 34" fill="none" stroke="#6B4A2F" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M24 60 Q26 74 32 82 M76 60 Q74 74 68 82" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,

  foot:
    `<path d="M32 20 Q42 16 44 28 L46 56 Q48 68 58 72 L74 76 Q84 80 82 88 L22 88 Q16 88 16 80 L18 50 Q20 30 32 20 Z" fill="${P}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<circle cx="24" cy="80" r="4" fill="${P}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="34" cy="80" r="4" fill="${P}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="44" cy="80" r="4" fill="${P}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="54" cy="80" r="4" fill="${P}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="64" cy="80" r="4" fill="${P}" stroke="${S}" stroke-width="2"/>`,

  // ======================= 文具：拆开原三合一 =======================
  book:
    `<rect x="18" y="20" width="64" height="64" rx="4" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="18" y="20" width="12" height="64" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="34" y="28" width="40" height="46" rx="3" fill="${M}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M40 38 L66 38 M40 46 L66 46 M40 54 L58 54" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M22 26 L22 78" stroke="${M}" stroke-width="2" opacity="0.5"/>`,

  pencil:
    `<g transform="rotate(-28 50 50)">` +
    `<rect x="40" y="18" width="20" height="46" rx="2" fill="${G}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M40 64 L60 64 L50 84 Z" fill="${P}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M47 76 L50 84 L53 76 Z" fill="${S}"/>` +
    `<rect x="40" y="18" width="20" height="10" fill="${C}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M46 22 L46 60 M54 22 L54 60" stroke="${S}" stroke-width="1.6" opacity="0.35"/>` +
    `</g>`,

  ruler:
    `<rect x="12" y="40" width="76" height="22" rx="3" fill="${G}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M22 40 L22 50 M30 40 L30 54 M38 40 L38 50 M46 40 L46 54 M54 40 L54 50 M62 40 L62 54 M70 40 L70 50 M78 40 L78 54" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M16 56 L84 56" stroke="${S}" stroke-width="1.8" opacity="0.4"/>`,

  eraser:
    `<g transform="rotate(-14 50 54)">` +
    `<rect x="24" y="40" width="52" height="28" rx="4" fill="#FF8FA3" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M24 56 L76 56" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="24" y="56" width="52" height="12" rx="4" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M32 48 L45 48" stroke="${M}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="70" cy="48" r="1.8" fill="${M}" opacity="0.8"/>` +
    `</g>`,

  backpack:
    `<path d="M28 34 Q28 18 50 18 Q72 18 72 34 L72 82 Q72 88 66 88 L34 88 Q28 88 28 82 Z" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M38 22 Q38 10 50 10 Q62 10 62 22" fill="none" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M28 50 L72 50" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="38" y="58" width="24" height="20" rx="4" fill="${G}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="68" r="2.4" fill="${S}"/>` +
    `<path d="M36 30 L64 30" stroke="${M}" stroke-width="2.4" opacity="0.55"/>`,

  blackboard:
    `<rect x="10" y="18" width="80" height="56" rx="3" fill="${D}" stroke="${S}" stroke-width="3.4"/>` +
    `<text x="34" y="48" font-family="Georgia,serif" font-size="18" font-weight="900" fill="${M}" text-anchor="middle">A</text>` +
    `<text x="54" y="48" font-family="Georgia,serif" font-size="18" font-weight="900" fill="${G}" text-anchor="middle">B</text>` +
    `<text x="70" y="48" font-family="Georgia,serif" font-size="14" font-weight="900" fill="${M}" text-anchor="middle">C</text>` +
    `<rect x="10" y="74" width="80" height="6" rx="2" fill="${W}" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="20" y="68" width="16" height="5" rx="2" fill="${M}" stroke="${S}" stroke-width="1.6"/>` +
    `<rect x="44" y="68" width="10" height="5" rx="2" fill="${C}" stroke="${S}" stroke-width="1.6"/>`,

  notebook:
    `<rect x="24" y="14" width="56" height="74" rx="3" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="24" y="14" width="10" height="74" fill="${B}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M24 24 L34 24 M24 34 L34 34 M24 44 L34 44 M24 54 L34 54 M24 64 L34 64 M24 74 L34 74" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M44 32 L72 32 M44 44 L72 44 M44 56 L72 56 M44 68 L62 68" stroke="${S}" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>`,

  scissors:
    `<path d="M28 20 L58 62" stroke="${Y}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M28 20 L58 62" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M72 20 L42 62" stroke="${Y}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M72 20 L42 62" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="36" cy="76" r="10" fill="none" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="64" cy="76" r="10" fill="none" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="50" cy="52" r="3" fill="${S}"/>`,

  crayon:
    `<g transform="rotate(-20 50 50)">` +
    `<rect x="40" y="26" width="20" height="52" rx="3" fill="${T}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M40 26 L60 26 L50 10 Z" fill="${T}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<rect x="40" y="42" width="20" height="20" fill="${M}" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M44 46 L56 46 M44 52 L56 52 M44 58 L52 58" stroke="${S}" stroke-width="1.6"/>` +
    `</g>`,

  glue:
    `<path d="M36 44 L64 44 L64 84 Q64 88 60 88 L40 88 Q36 88 36 84 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M42 44 L42 30 L58 30 L58 44" fill="${C}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M50 30 L50 16" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M50 16 L46 10 L54 10 Z" fill="${S}"/>` +
    `<path d="M44 58 L56 58 M44 68 L56 68" stroke="${S}" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>`,

  // ======================= 自然天气：拆开原共形组 =======================
  sun:
    `<circle cx="50" cy="50" r="21" fill="${G}" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="43" cy="46" r="3" fill="${S}"/><circle cx="57" cy="46" r="3" fill="${S}"/>` +
    `<path d="M43 56 Q50 62 57 56" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M50 14 L50 22 M50 78 L50 86 M14 50 L22 50 M78 50 L86 50 M25 25 L31 31 M75 25 L69 31 M25 75 L31 69 M75 75 L69 69" stroke="${C}" stroke-width="4.4" stroke-linecap="round"/>`,

  moon:
    `<path d="M66 16 A34 34 0 1 0 78 76 A28 28 0 1 1 66 16 Z" fill="${G}" stroke="${S}" stroke-width="3.4" stroke-linejoin="round"/>` +
    `<circle cx="52" cy="42" r="3.4" fill="#D9A441"/>` +
    `<circle cx="62" cy="58" r="2.6" fill="#D9A441"/>` +
    `<circle cx="44" cy="62" r="2.2" fill="#D9A441"/>` +
    `<path d="M84 24 L86 30 M90 34 L86 36" stroke="${G}" stroke-width="2.4" stroke-linecap="round"/>`,

  star:
    `<polygon points="50,12 61,40 91,42 67,61 76,89 50,73 24,89 33,61 9,42 39,40" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<circle cx="44" cy="46" r="2.6" fill="${S}"/><circle cx="56" cy="46" r="2.6" fill="${S}"/>` +
    `<path d="M46 54 Q50 58 54 54" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>`,

  cloud:
    cloudShape('#CFE8F5') +
    `<circle cx="42" cy="46" r="2.6" fill="${S}"/><circle cx="58" cy="46" r="2.6" fill="${S}"/>` +
    `<path d="M45 54 Q50 58 55 54" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>`,

  rain_cloud:
    cloudShape('#B9D6E8', 46) +
    `<path d="M32 70 L28 82 M48 70 L44 84 M64 70 L60 82" stroke="${B}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M26 90 L22 96 M42 90 L38 96" stroke="${B}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,

  snowflake:
    `<path d="M50 12 L50 88 M18 31 L82 69 M82 31 L18 69" stroke="${B}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M50 22 L42 14 M50 22 L58 14 M50 78 L42 86 M50 78 L58 86" stroke="${B}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M30 24 L30 34 M70 24 L70 34 M30 66 L30 76 M70 66 L70 76" stroke="${B}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="50" cy="50" r="6" fill="${M}" stroke="${B}" stroke-width="2.6"/>`,

  rainbow:
    `<path d="M14 78 A36 36 0 0 1 86 78" fill="none" stroke="${C}" stroke-width="8"/>` +
    `<path d="M22 78 A28 28 0 0 1 78 78" fill="none" stroke="${G}" stroke-width="8"/>` +
    `<path d="M30 78 A20 20 0 0 1 70 78" fill="none" stroke="${T}" stroke-width="8"/>` +
    `<path d="M38 78 A12 12 0 0 1 62 78" fill="none" stroke="${B}" stroke-width="8"/>` +
    `<circle cx="16" cy="82" r="6" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="84" cy="82" r="6" fill="${M}" stroke="${S}" stroke-width="2"/>`,

  wind_swirl:
    `<path d="M14 34 L62 34 Q74 34 74 26 Q74 18 66 18 Q60 18 58 24" fill="none" stroke="${B}" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M20 52 L74 52 Q86 52 86 60 Q86 68 76 68 Q70 68 68 62" fill="none" stroke="${T}" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M14 70 L48 70 Q58 70 58 78 Q58 86 50 86" fill="none" stroke="${B}" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M80 28 Q88 34 84 42" fill="none" stroke="${Y}" stroke-width="2.6" stroke-linecap="round"/>`,

  tree:
    `<rect x="44" y="62" width="12" height="28" rx="3" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="34" r="20" fill="${T}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="30" cy="48" r="15" fill="#52B788" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="70" cy="48" r="15" fill="#52B788" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="54" r="14" fill="${T}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="40" cy="30" r="2.6" fill="${C}"/>` +
    `<circle cx="58" cy="42" r="2.6" fill="${C}"/>`,

  flower:
    `<path d="M50 62 L50 88" stroke="${T}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M50 74 Q38 70 34 80 Q44 86 50 78 Z" fill="${T}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<circle cx="50" cy="28" r="10" fill="#FF8FA3" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="34" cy="40" r="10" fill="#FF8FA3" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="66" cy="40" r="10" fill="#FF8FA3" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="40" cy="56" r="10" fill="#FF8FA3" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="60" cy="56" r="10" fill="#FF8FA3" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="44" r="9" fill="${G}" stroke="${S}" stroke-width="2.6"/>`,

  grass:
    `<path d="M50 86 L50 46" stroke="${T}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M50 66 Q34 58 26 40" stroke="${T}" stroke-width="3.6" stroke-linecap="round" fill="none"/>` +
    `<path d="M50 72 Q66 64 74 44" stroke="${T}" stroke-width="3.6" stroke-linecap="round" fill="none"/>` +
    `<path d="M50 56 Q36 46 34 28" stroke="#52B788" stroke-width="3.4" stroke-linecap="round" fill="none"/>` +
    `<path d="M50 60 Q64 50 66 30" stroke="#52B788" stroke-width="3.4" stroke-linecap="round" fill="none"/>` +
    `<path d="M26 88 L74 88" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M22 84 L22 92 M78 84 L78 92" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`,

  mountain:
    `<path d="M8 82 L38 26 L54 54 L64 38 L92 82 Z" fill="#8FA3B0" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M38 26 L48 44 L38 50 L30 42 Z" fill="${M}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M64 38 L72 52 L64 56 L58 48 Z" fill="${M}" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<path d="M8 82 L92 82" stroke="${S}" stroke-width="3"/>`,

  river:
    `<path d="M14 22 Q34 34 30 50 Q26 66 46 78 Q60 86 72 92" fill="none" stroke="${B}" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M14 22 Q34 34 30 50 Q26 66 46 78 Q60 86 72 92" fill="none" stroke="#7EC8E3" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M8 24 Q16 18 22 24 M8 76 Q16 70 22 76 M66 20 Q74 14 80 20" fill="none" stroke="${T}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="60" cy="30" r="5" fill="${G}" stroke="${S}" stroke-width="2"/>`,

  ocean_wave:
    `<path d="M6 62 Q22 40 38 62 Q54 84 70 62 Q86 40 96 56" fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M6 78 Q22 58 38 78 Q54 96 70 78 Q86 58 96 74" fill="none" stroke="#7EC8E3" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M28 40 Q36 30 44 38" fill="none" stroke="${M}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M52 34 Q60 24 68 32" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="20" cy="30" r="3" fill="${M}" opacity="0.8"/>`,

  lake:
    `<ellipse cx="50" cy="62" rx="36" ry="18" fill="#7EC8E3" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="62" rx="26" ry="11" fill="#A8DCEF"/>` +
    `<path d="M22 62 Q32 56 42 62 M52 66 Q62 60 72 66" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M30 44 L30 24 M30 30 L24 24 M30 34 L36 26" stroke="${T}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M70 44 L70 28 M70 34 L64 28 M70 38 L76 30" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`,

  hill:
    `<path d="M10 80 Q34 34 58 80 Z" fill="#52B788" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M46 80 Q70 44 92 80 Z" fill="${T}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M6 80 L96 80" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="30" cy="62" r="3" fill="${G}"/>` +
    `<path d="M78 26 A8 8 0 1 0 84 38 A6 6 0 1 1 78 26 Z" fill="${G}" stroke="${S}" stroke-width="2"/>`,

  island:
    `<ellipse cx="50" cy="74" rx="32" ry="9" fill="${G}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M50 68 L50 32" stroke="${W}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M50 34 Q34 26 22 34 Q34 40 50 40 Z" fill="${T}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M50 30 Q64 20 78 28 Q66 36 50 36 Z" fill="#52B788" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<circle cx="46" cy="38" r="2.4" fill="${W}"/>` +
    `<path d="M6 88 Q22 82 38 88 T70 88 T102 88" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`,

  volcano:
    `<path d="M12 84 L38 40 L50 52 L62 40 L88 84 Z" fill="#7D8794" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M38 40 L50 52 L62 40 L58 34 L42 34 Z" fill="${C}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M44 32 Q42 22 48 16 Q50 24 54 18 Q58 26 56 32" fill="${C}" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<path d="M50 52 Q46 62 50 72 Q54 64 52 54" fill="${C}" opacity="0.85"/>` +
    `<path d="M12 84 L88 84" stroke="${S}" stroke-width="3"/>`,

  maple_leaf:
    `<path d="M50 14 L58 34 L74 26 L70 46 L88 52 L72 62 L80 78 L60 74 L56 88 L44 88 L40 74 L20 78 L28 62 L12 52 L30 46 L26 26 L42 34 Z" fill="${C}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M50 40 L50 82 M50 54 L38 46 M50 62 L62 52 M50 70 L40 68" stroke="${S}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`,

  umbrella:
    `<path d="M10 52 Q10 16 50 16 Q90 16 90 52 Q78 44 66 52 Q58 44 50 52 Q42 44 34 52 Q22 44 10 52 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 16 L50 84 Q50 92 40 92 Q32 92 32 84" fill="none" stroke="${S}" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M30 20 Q40 30 34 50 M70 20 Q60 30 66 50" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M14 66 L12 74 M84 66 L86 74" stroke="${B}" stroke-width="2.6" stroke-linecap="round"/>`,

  // ======================= 食物：真实颜色（原 switch 全被 icon_tint 染成青色） =======================
  apple:
    `<path d="M50 32 C36 24 20 34 22 54 C24 74 38 88 50 84 C62 88 76 74 78 54 C80 34 64 24 50 32 Z" fill="#E63946" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 32 Q52 18 60 14" fill="none" stroke="${W}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<ellipse cx="64" cy="19" rx="10" ry="5" fill="${T}" stroke="${S}" stroke-width="2.4" transform="rotate(-25 64 19)"/>` +
    `<path d="M34 46 Q38 40 45 42" fill="none" stroke="#FF8FA3" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`,

  banana:
    `<path d="M24 68 C24 38 46 18 68 18 C72 18 74 22 70 26 C52 34 40 50 40 70 C40 78 34 82 30 80 C26 78 24 74 24 68 Z" fill="#F2C14E" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M68 18 L74 13" stroke="${S}" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M32 66 C34 48 46 34 62 26" fill="none" stroke="#E0A82E" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`,

  pear:
    `<path d="M50 26 C57 26 61 32 58 39 C55 46 70 52 70 66 C70 80 60 88 50 88 C40 88 30 80 30 66 C30 52 45 46 42 39 C39 32 43 26 50 26 Z" fill="#C5D86D" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 26 Q50 15 57 11" fill="none" stroke="${W}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<ellipse cx="61" cy="16" rx="9" ry="5" fill="${T}" stroke="${S}" stroke-width="2.2" transform="rotate(-20 61 16)"/>` +
    `<path d="M36 62 Q38 54 44 52" fill="none" stroke="#E4EEB0" stroke-width="3" stroke-linecap="round"/>`,

  grape:
    `<circle cx="50" cy="34" r="9.5" fill="#7B3F9E" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="37" cy="46" r="9.5" fill="#8B4FAE" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="63" cy="46" r="9.5" fill="#8B4FAE" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="50" cy="54" r="9.5" fill="#7B3F9E" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="43" cy="66" r="9.5" fill="#8B4FAE" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="57" cy="66" r="9.5" fill="#8B4FAE" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="50" cy="78" r="9.5" fill="#7B3F9E" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M50 26 Q52 14 60 10" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="65" cy="14" rx="9" ry="5" fill="${T}" stroke="${S}" stroke-width="2.2" transform="rotate(-18 65 14)"/>`,

  watermelon:
    `<path d="M14 42 A36 36 0 0 0 86 42 Z" fill="#E63946" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M14 42 A36 36 0 0 0 86 42" fill="none" stroke="${T}" stroke-width="8"/>` +
    `<path d="M14 42 L86 42" stroke="${T}" stroke-width="4.4"/>` +
    `<ellipse cx="38" cy="54" rx="2.8" ry="4" fill="${S}"/>` +
    `<ellipse cx="50" cy="60" rx="2.8" ry="4" fill="${S}"/>` +
    `<ellipse cx="62" cy="54" rx="2.8" ry="4" fill="${S}"/>` +
    `<ellipse cx="44" cy="68" rx="2.6" ry="3.6" fill="${S}"/>` +
    `<ellipse cx="56" cy="68" rx="2.6" ry="3.6" fill="${S}"/>` +
    `<ellipse cx="50" cy="76" rx="2.4" ry="3.2" fill="${S}"/>`,

  strawberry:
    `<path d="M50 88 C30 76 22 58 26 44 C30 32 40 27 50 32 C60 27 70 32 74 44 C78 58 70 76 50 88 Z" fill="#E63946" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 32 L40 22 L47 25 L44 14 L50 22 L56 14 L53 25 L60 22 Z" fill="${T}" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<ellipse cx="40" cy="50" rx="2" ry="2.6" fill="#F2C14E"/>` +
    `<ellipse cx="52" cy="48" rx="2" ry="2.6" fill="#F2C14E"/>` +
    `<ellipse cx="62" cy="54" rx="2" ry="2.6" fill="#F2C14E"/>` +
    `<ellipse cx="46" cy="62" rx="2" ry="2.6" fill="#F2C14E"/>` +
    `<ellipse cx="58" cy="68" rx="2" ry="2.6" fill="#F2C14E"/>` +
    `<ellipse cx="50" cy="76" rx="2" ry="2.6" fill="#F2C14E"/>`,

  peach:
    `<circle cx="50" cy="58" r="28" fill="#FFB4A2" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 30 Q45 58 50 86" fill="none" stroke="#E5989B" stroke-width="2.8"/>` +
    `<path d="M50 30 Q52 17 60 13" fill="none" stroke="${W}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<ellipse cx="64" cy="18" rx="10" ry="5" fill="${T}" stroke="${S}" stroke-width="2.2" transform="rotate(-25 64 18)"/>` +
    `<path d="M34 48 Q37 41 44 42" fill="none" stroke="#FFD8CC" stroke-width="3.2" stroke-linecap="round"/>`,

  citrus:
    `<circle cx="50" cy="58" r="28" fill="#F4A261" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="50" cy="58" r="19" fill="none" stroke="#E8873C" stroke-width="2.4" opacity="0.55"/>` +
    `<path d="M50 30 Q50 20 56 16" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="62" cy="20" rx="9" ry="5" fill="${T}" stroke="${S}" stroke-width="2.2" transform="rotate(-20 62 20)"/>` +
    `<path d="M33 46 Q36 40 42 41" fill="none" stroke="#FFD3B0" stroke-width="3" stroke-linecap="round"/>`,

  carrot:
    `<path d="M50 90 L35 42 Q50 33 65 42 Z" fill="#E8873C" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M41 56 L57 52 M39 66 L58 62 M43 76 L56 72" stroke="${S}" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>` +
    `<path d="M42 36 Q34 22 29 13 M50 32 Q50 17 50 8 M58 36 Q66 22 71 13" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`,

  tomato:
    `<circle cx="50" cy="58" r="28" fill="#E63946" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 32 L41 22 L46 33 L34 28 L44 37 L50 32 L56 37 L66 28 L54 33 L59 22 Z" fill="${T}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M34 48 Q37 41 44 42" fill="none" stroke="#FF8FA3" stroke-width="3.2" stroke-linecap="round"/>`,

  potato:
    `<ellipse cx="50" cy="58" rx="30" ry="24" fill="#C89B6A" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="36" cy="50" r="2.6" fill="#8C5A3C"/>` +
    `<circle cx="52" cy="44" r="2.4" fill="#8C5A3C"/>` +
    `<circle cx="62" cy="56" r="2.6" fill="#8C5A3C"/>` +
    `<circle cx="44" cy="66" r="2.4" fill="#8C5A3C"/>` +
    `<circle cx="58" cy="70" r="2.2" fill="#8C5A3C"/>` +
    `<path d="M30 44 Q36 38 44 39" fill="none" stroke="#DDB58A" stroke-width="3" stroke-linecap="round"/>`,

  corn:
    `<path d="M50 12 Q64 20 64 50 Q64 78 50 86 Q36 78 36 50 Q36 20 50 12 Z" fill="#F2C14E" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<circle cx="43" cy="30" r="2" fill="#E0A82E"/><circle cx="50" cy="28" r="2" fill="#E0A82E"/><circle cx="57" cy="30" r="2" fill="#E0A82E"/>` +
    `<circle cx="43" cy="42" r="2" fill="#E0A82E"/><circle cx="50" cy="40" r="2" fill="#E0A82E"/><circle cx="57" cy="42" r="2" fill="#E0A82E"/>` +
    `<circle cx="43" cy="54" r="2" fill="#E0A82E"/><circle cx="50" cy="52" r="2" fill="#E0A82E"/><circle cx="57" cy="54" r="2" fill="#E0A82E"/>` +
    `<circle cx="43" cy="66" r="2" fill="#E0A82E"/><circle cx="50" cy="64" r="2" fill="#E0A82E"/><circle cx="57" cy="66" r="2" fill="#E0A82E"/>` +
    `<path d="M36 40 Q22 44 17 62 Q30 60 38 52" fill="#52B788" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M64 40 Q78 44 83 62 Q70 60 62 52" fill="#52B788" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>`,

  egg:
    `<ellipse cx="50" cy="56" rx="26" ry="32" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M33 44 Q38 33 47 31" fill="none" stroke="${Y}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<ellipse cx="44" cy="66" rx="8" ry="5" fill="#F7F3E6" opacity="0.9"/>`,

  bread:
    `<path d="M22 46 Q22 24 38 22 Q50 14 62 22 Q78 24 78 46 L78 78 Q78 84 72 84 L28 84 Q22 84 22 78 Z" fill="#E9B872" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M30 48 L70 48 L70 78 L30 78 Z" fill="#F7E1B5"/>` +
    `<path d="M34 56 L44 56 M50 56 L64 56 M34 66 L44 66 M50 66 L64 66" stroke="#DDB58A" stroke-width="2.2" stroke-linecap="round"/>`,

  cake:
    `<rect x="24" y="52" width="52" height="32" rx="4" fill="#FFC9D4" stroke="${S}" stroke-width="3"/>` +
    `<path d="M24 52 Q30 43 36 52 Q42 43 48 52 Q54 43 60 52 Q66 43 72 52 L76 52" fill="none" stroke="#FF8FA3" stroke-width="4.4" stroke-linecap="round"/>` +
    `<rect x="47" y="30" width="6" height="22" fill="${M}" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="50" cy="26" r="4.4" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M32 64 L32 76 M44 64 L44 76 M56 64 L56 76 M68 64 L68 76" stroke="#FF8FA3" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>`,

  cookie:
    `<circle cx="50" cy="54" r="28" fill="#D9A441" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="40" cy="44" r="4" fill="${S}"/>` +
    `<circle cx="58" cy="40" r="3.6" fill="${S}"/>` +
    `<circle cx="62" cy="58" r="4" fill="${S}"/>` +
    `<circle cx="44" cy="62" r="3.6" fill="${S}"/>` +
    `<circle cx="52" cy="72" r="3.2" fill="${S}"/>` +
    `<path d="M30 42 Q34 36 40 36" fill="none" stroke="#EBC878" stroke-width="3" stroke-linecap="round"/>`,

  candy:
    `<ellipse cx="50" cy="54" rx="20" ry="14" fill="#FF8FA3" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M30 54 L14 40 L14 68 Z" fill="#FF8FA3" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M70 54 L86 40 L86 68 Z" fill="#FF8FA3" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M38 46 L44 62 M50 44 L50 64 M62 46 L56 62" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>`,

  cheese:
    `<path d="M16 78 L16 46 L84 46 L84 78 Z" fill="#F2C14E" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M16 46 L50 24 L84 46" fill="#F7D97A" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="34" cy="60" r="5" fill="#E0A82E" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="56" cy="54" r="4" fill="#E0A82E" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="68" cy="68" r="5.4" fill="#E0A82E" stroke="${S}" stroke-width="1.6"/>`,

  sandwich:
    `<path d="M16 76 L50 26 L84 76 Z" fill="#E9B872" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M23 66 L77 66" stroke="#52B788" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M29 55 L71 55" stroke="#E76F51" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M16 76 L84 76" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="50" cy="40" r="2.6" fill="#DDB58A"/>`,

  salad:
    `<path d="M18 54 L82 54 Q82 86 50 86 Q18 86 18 54 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="36" cy="47" r="10" fill="#52B788" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="55" cy="43" r="11" fill="${T}" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="69" cy="49" r="9" fill="#52B788" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="46" cy="52" r="6" fill="#E63946" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="62" cy="55" r="5" fill="#F2C14E" stroke="${S}" stroke-width="1.8"/>`,

  steak:
    `<path d="M22 46 Q22 31 41 31 L63 31 Q81 31 81 47 Q81 63 63 63 L41 63 Q22 63 22 46 Z" fill="#A9714B" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M33 39 L69 39 M33 47 L69 47 M33 55 L69 55" stroke="#7A4E30" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M77 46 Q90 43 92 51 Q90 59 77 57" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M28 40 Q33 35 40 36" fill="none" stroke="#C08A63" stroke-width="2.6" stroke-linecap="round"/>`,

  rice_bowl:
    `<path d="M16 56 L84 56 Q84 86 50 86 Q16 86 16 56 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 56 Q24 38 50 38 Q76 38 80 56 Z" fill="#F7F6F0" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M28 52 Q32 46 38 47 M44 44 Q48 39 54 41 M60 46 Q64 42 68 45" stroke="#DCD9CE" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M58 34 L84 12" stroke="${W}" stroke-width="3.6" stroke-linecap="round"/>`,

  noodle_bowl:
    `<path d="M16 56 L84 56 Q84 86 50 86 Q16 86 16 56 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 56 Q26 42 38 45 Q45 33 56 40 Q70 34 80 56 Z" fill="#F2C14E" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<path d="M26 52 Q34 44 42 50 M48 44 Q56 38 64 46" fill="none" stroke="#E0A82E" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M56 32 L82 10" stroke="${W}" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M66 36 L88 16" stroke="${W}" stroke-width="3.6" stroke-linecap="round"/>`,

  milk_box:
    `<path d="M30 38 L70 38 L70 84 Q70 88 66 88 L34 88 Q30 88 30 84 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M30 38 L50 20 L70 38" fill="${B}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<rect x="30" y="58" width="40" height="16" fill="${B}"/>` +
    `<path d="M38 66 Q44 60 50 66 Q56 60 62 66" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="42" cy="48" r="3.4" fill="#CFE8F5"/>` +
    `<circle cx="58" cy="48" r="3.4" fill="#CFE8F5"/>`,

  bottle:
    `<rect x="38" y="16" width="24" height="12" rx="3" fill="${B}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M40 28 L60 28 L62 46 L62 84 Q62 88 58 88 L42 88 Q38 88 38 84 L38 46 Z" fill="#CFE8F5" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M40 56 L60 56 L62 84 Q62 88 58 88 L42 88 Q38 88 38 84 Z" fill="#7EC8E3"/>` +
    `<path d="M44 36 L44 50" stroke="${M}" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`,

  water_drop:
    `<path d="M50 14 Q50 14 76 52 A26 26 0 1 1 24 52 Q50 14 50 14 Z" fill="#7EC8E3" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M36 54 Q38 44 46 40" fill="none" stroke="${M}" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="58" cy="64" r="4.4" fill="${M}" opacity="0.45"/>`,

  tea_cup:
    `<path d="M24 40 L72 40 L68 76 Q68 82 62 82 L34 82 Q28 82 28 76 Z" fill="${M}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<ellipse cx="48" cy="40" rx="24" ry="5.4" fill="${W}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M72 50 Q84 50 84 60 Q84 70 72 70" fill="none" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M36 30 Q42 22 38 14 M52 30 Q58 22 54 14" fill="none" stroke="${Y}" stroke-width="2.6" stroke-linecap="round"/>`,

  cup_drink:
    `<path d="M28 36 L72 36 L66 84 Q66 88 62 88 L38 88 Q34 88 34 84 Z" fill="#CFE8F5" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M31 54 L69 54 L64 84 Q64 88 62 88 L38 88 Q36 88 36 84 Z" fill="#F4A261"/>` +
    `<path d="M62 26 L74 12" stroke="${C}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M36 42 L36 58" stroke="${M}" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>`,

  // ======================= 食物：补齐高频 =======================
  hamburger:
    `<path d="M16 44 Q16 22 50 22 Q84 22 84 44 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<circle cx="36" cy="32" r="2.4" fill="${M}"/><circle cx="50" cy="28" r="2.4" fill="${M}"/><circle cx="64" cy="32" r="2.4" fill="${M}"/>` +
    `<path d="M14 50 Q30 42 44 50 Q58 58 72 50 Q82 46 86 50 L86 56 L14 56 Z" fill="${T}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<rect x="14" y="56" width="72" height="12" rx="3" fill="${W}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M16 70 Q50 64 84 70 L84 76 Q84 82 76 82 L24 82 Q16 82 16 76 Z" fill="${G}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>`,

  pizza:
    `<path d="M50 14 L88 82 Q50 92 12 82 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 24 L78 76 Q50 84 22 76 Z" fill="#F4C27A"/>` +
    `<circle cx="50" cy="46" r="5" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="38" cy="62" r="5" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="60" cy="64" r="5" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="50" cy="74" r="4" fill="${T}" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M12 82 Q50 92 88 82" fill="none" stroke="${S}" stroke-width="3"/>`,

  ice_cream:
    `<path d="M34 52 L66 52 L50 88 Z" fill="${G}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M38 60 L62 60 M42 70 L58 70" stroke="${S}" stroke-width="2.2" opacity="0.5"/>` +
    `<circle cx="42" cy="42" r="14" fill="#FFC9D4" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="58" cy="40" r="13" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="28" r="12" fill="#A8DCEF" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="14" r="5" fill="${C}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M50 9 Q54 4 58 8" fill="none" stroke="${T}" stroke-width="2"/>`,

  juice:
    `<path d="M30 30 L70 30 L64 86 Q64 88 60 88 L40 88 Q36 88 36 86 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M33 46 L67 46 L63 84 Q63 86 60 86 L40 86 Q37 86 37 84 Z" fill="#F4A261"/>` +
    `<path d="M58 24 L70 10" stroke="${C}" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="50" cy="40" r="7" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M46 40 L54 40 M50 36 L50 44" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M40 56 L40 78" stroke="${M}" stroke-width="2.4" opacity="0.6"/>`,

  soup:
    `<path d="M14 48 L86 48 Q86 84 50 84 Q14 84 14 48 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="48" rx="36" ry="7" fill="${C}" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="42" cy="48" rx="7" ry="3.4" fill="${G}"/>` +
    `<ellipse cx="58" cy="50" rx="6" ry="3" fill="${T}"/>` +
    `<path d="M66 40 L84 20" stroke="${Y}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<ellipse cx="86" cy="18" rx="5" ry="4" fill="${Y}" stroke="${S}" stroke-width="2" transform="rotate(-40 86 18)"/>` +
    `<path d="M30 34 Q36 26 32 18 M50 32 Q56 24 52 16 M70 34 Q76 26 72 18" fill="none" stroke="${Y}" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>`,

  dumpling:
    `<path d="M12 56 Q12 34 34 34 Q56 34 56 56 Q56 62 50 62 L18 62 Q12 62 12 56 Z" fill="${M}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M22 34 Q24 28 28 34 M32 34 Q34 28 38 34 M42 34 Q44 28 48 34" fill="none" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M44 74 Q44 54 64 54 Q84 54 84 74 Q84 80 78 80 L50 80 Q44 80 44 74 Z" fill="${M}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M54 54 Q56 48 60 54 M64 54 Q66 48 70 54 M74 54 Q76 48 80 54" fill="none" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="34" cy="48" r="2" fill="${T}"/><circle cx="64" cy="68" r="2" fill="${T}"/>`,

  coffee:
    `<path d="M22 36 L72 36 L68 78 Q68 84 62 84 L32 84 Q26 84 26 78 Z" fill="${M}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M72 46 Q86 46 86 58 Q86 70 72 70" fill="none" stroke="${S}" stroke-width="3.4"/>` +
    `<ellipse cx="47" cy="36" rx="25" ry="6" fill="${W}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M36 56 L58 56 M36 66 L58 66" stroke="${S}" stroke-width="2" opacity="0.35"/>` +
    `<path d="M38 26 Q44 18 40 12 M54 26 Q60 18 56 12" fill="none" stroke="${Y}" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>`,

  hot_dog:
    `<path d="M14 58 Q14 44 30 44 L70 44 Q86 44 86 58 Q86 72 70 72 L30 72 Q14 72 14 58 Z" fill="${G}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 58 Q20 50 32 50 L68 50 Q80 50 80 58 Q80 66 68 66 L32 66 Q20 66 20 58 Z" fill="${C}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M26 54 Q38 62 50 54 Q62 62 74 54" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M22 68 Q34 62 46 68 Q58 62 70 68" fill="none" stroke="${T}" stroke-width="2.6" stroke-linecap="round"/>`,

  chocolate:
    `<rect x="20" y="20" width="60" height="60" rx="4" fill="${W}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M40 20 L40 80 M60 20 L60 80 M20 40 L80 40 M20 60 L80 60" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M24 24 L36 24 L24 36 Z" fill="#A9764C" opacity="0.7"/>` +
    `<path d="M44 44 L56 44 L44 56 Z" fill="#A9764C" opacity="0.55"/>` +
    `<path d="M64 64 L76 64 L64 76 Z" fill="#A9764C" opacity="0.7"/>`,

  // ======================= 运动 / 娱乐 =======================
  ball:
    `<circle cx="50" cy="52" r="32" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 20 Q50 52 50 84" stroke="${C}" stroke-width="7"/>` +
    `<path d="M18 52 Q50 52 82 52" stroke="${B}" stroke-width="7"/>` +
    `<circle cx="50" cy="52" r="32" fill="none" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="36" cy="38" r="4.4" fill="${G}"/>` +
    `<circle cx="64" cy="66" r="4.4" fill="${T}"/>` +
    `<circle cx="64" cy="38" r="3.4" fill="#8338EC"/>` +
    `<circle cx="36" cy="66" r="3.4" fill="#FF8FA3"/>` +
    `<path d="M30 34 Q35 28 42 29" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>`,

  basketball:
    `<circle cx="50" cy="52" r="32" fill="#E8873C" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 20 L50 84 M18 52 L82 52" stroke="${S}" stroke-width="3"/>` +
    `<path d="M26 30 Q50 52 26 74 M74 30 Q50 52 74 74" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<path d="M28 26 Q34 32 30 38" fill="none" stroke="${M}" stroke-width="2.6" opacity="0.6"/>`,

  soccer:
    `<circle cx="50" cy="52" r="32" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<polygon points="50,38 60,46 56,58 44,58 40,46" fill="${S}"/>` +
    `<polygon points="50,22 58,28 55,36 45,36 42,28" fill="none" stroke="${S}" stroke-width="2.6"/>` +
    `<polygon points="24,46 32,50 30,60 20,58 18,50" fill="none" stroke="${S}" stroke-width="2.6"/>` +
    `<polygon points="76,46 68,50 70,60 80,58 82,50" fill="none" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M50 22 L50 38 M42 28 L40 46 M58 28 L60 46 M40 58 L30 60 M56 58 L70 60 M30 60 L38 76 M70 60 L62 76 M38 76 L50 84 M62 76 L50 84" stroke="${S}" stroke-width="2.4"/>`,

  ping_pong:
    `<ellipse cx="40" cy="46" rx="24" ry="26" fill="${C}" stroke="${S}" stroke-width="3.2" transform="rotate(-20 40 46)"/>` +
    `<rect x="46" y="62" width="12" height="28" rx="5" fill="${W}" stroke="${S}" stroke-width="2.8" transform="rotate(-20 52 76)"/>` +
    `<circle cx="76" cy="30" r="10" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M72 28 Q76 24 80 28" fill="none" stroke="${S}" stroke-width="1.8" opacity="0.5"/>`,

  tennis:
    `<ellipse cx="40" cy="48" rx="22" ry="25" fill="${G}" stroke="${S}" stroke-width="3.2" transform="rotate(-22 40 48)"/>` +
    `<path d="M26 34 L54 62 M54 34 L26 62" stroke="${S}" stroke-width="1.8" opacity="0.4"/>` +
    `<rect x="46" y="64" width="11" height="26" rx="5" fill="${B}" stroke="${S}" stroke-width="2.8" transform="rotate(-22 51 77)"/>` +
    `<circle cx="78" cy="32" r="10" fill="#D4E157" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M70 28 Q74 36 80 34" fill="none" stroke="${M}" stroke-width="2.4"/>`,

  kite:
    `<polygon points="50,12 80,44 50,78 20,44" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 12 L50 78 M20 44 L80 44" stroke="${S}" stroke-width="2.4"/>` +
    `<polygon points="50,12 80,44 50,44" fill="${G}" opacity="0.55"/>` +
    `<path d="M50 78 Q44 88 52 92 Q58 96 50 100" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M44 84 L38 80 M56 92 L62 88" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>`,

  balloon:
    `<ellipse cx="50" cy="40" rx="24" ry="28" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M46 26 Q40 32 42 40" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
    `<polygon points="46,68 54,68 50,74" fill="${C}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M50 74 Q58 82 50 88 Q42 94 50 100" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`,

  drum:
    `<ellipse cx="50" cy="38" rx="30" ry="12" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 38 L20 66 Q20 78 50 78 Q80 78 80 66 L80 38" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M20 50 L80 50 M20 62 L80 62" stroke="${S}" stroke-width="2" opacity="0.35"/>` +
    `<path d="M24 40 L38 66 M44 42 L54 66 M64 40 L74 64" stroke="${G}" stroke-width="2.4"/>` +
    `<path d="M70 16 L82 34 M82 16 L70 34" stroke="${W}" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="70" cy="16" r="3.4" fill="${W}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="82" cy="16" r="3.4" fill="${W}" stroke="${S}" stroke-width="1.8"/>`,

  guitar:
    `<path d="M50 78 Q30 78 30 62 Q30 50 42 46 Q38 40 42 34 Q46 28 54 32 Q60 36 56 44 Q70 48 70 62 Q70 78 50 78 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="46" y="10" width="8" height="34" rx="3" fill="${W}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="42" y="6" width="16" height="8" rx="3" fill="#3A3F47" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="50" cy="62" r="9" fill="#3A3F47" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M47 20 L47 74 M50 20 L50 76 M53 20 L53 74" stroke="${M}" stroke-width="1.2" opacity="0.75"/>` +
    `<rect x="46" y="44" width="8" height="4" fill="${S}"/>`,

  piano:
    `<rect x="12" y="30" width="76" height="44" rx="4" fill="#2C3E50" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="16" y="34" width="68" height="22" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M25 34 L25 56 M34 34 L34 56 M43 34 L43 56 M52 34 L52 56 M61 34 L61 56 M70 34 L70 56 M79 34 L79 56" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="29" y="34" width="6" height="13" fill="${S}"/>` +
    `<rect x="38" y="34" width="6" height="13" fill="${S}"/>` +
    `<rect x="56" y="34" width="6" height="13" fill="${S}"/>` +
    `<rect x="65" y="34" width="6" height="13" fill="${S}"/>` +
    `<rect x="16" y="60" width="68" height="10" fill="#3A3F47" stroke="${S}" stroke-width="2"/>`,

  violin:
    `<path d="M50 76 Q34 76 34 62 Q34 52 44 48 Q40 42 44 36 Q48 30 56 34 Q62 38 58 46 Q68 50 68 62 Q68 76 50 76 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M40 56 L60 56" stroke="${S}" stroke-width="2.2"/>` +
    `<rect x="46" y="10" width="8" height="30" rx="3" fill="${W}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M48 12 Q44 6 48 2 M52 12 Q56 6 52 2" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M76 24 L84 84" stroke="${W}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M76 24 L84 84" stroke="${M}" stroke-width="1.2"/>`,

  camera:
    `<rect x="14" y="34" width="72" height="46" rx="7" fill="#3A3F47" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="34" y="24" width="22" height="12" rx="3" fill="#3A3F47" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="58" r="17" fill="${Y}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="50" cy="58" r="10" fill="#2C3E50" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="45" cy="53" r="3.4" fill="${M}" opacity="0.8"/>` +
    `<circle cx="74" cy="44" r="4" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="20" y="40" width="10" height="6" rx="2" fill="${G}" stroke="${S}" stroke-width="1.6"/>`,

  microphone:
    `<rect x="38" y="14" width="24" height="40" rx="12" fill="${Y}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M42 24 L58 24 M42 32 L58 32 M42 40 L58 40" stroke="${S}" stroke-width="1.8" opacity="0.5"/>` +
    `<path d="M28 44 Q28 68 50 68 Q72 68 72 44" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M50 68 L50 82" stroke="${S}" stroke-width="3.6"/>` +
    `<path d="M34 86 L66 86" stroke="${S}" stroke-width="3.6" stroke-linecap="round"/>`,

  chess:
    `<rect x="14" y="24" width="72" height="60" rx="3" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<g fill="#3A3F47">` +
    `<rect x="14" y="24" width="12" height="12"/><rect x="38" y="24" width="12" height="12"/><rect x="62" y="24" width="12" height="12"/>` +
    `<rect x="26" y="36" width="12" height="12"/><rect x="50" y="36" width="12" height="12"/><rect x="74" y="36" width="12" height="12"/>` +
    `<rect x="14" y="48" width="12" height="12"/><rect x="38" y="48" width="12" height="12"/><rect x="62" y="48" width="12" height="12"/>` +
    `<rect x="26" y="60" width="12" height="12"/><rect x="50" y="60" width="12" height="12"/><rect x="74" y="60" width="12" height="12"/>` +
    `</g>` +
    `<path d="M50 48 L50 40 L44 34 L50 30 L56 34 L54 40 L58 48 Z" fill="${M}" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>`,

  telescope:
    `<rect x="20" y="34" width="52" height="18" rx="9" fill="${B}" stroke="${S}" stroke-width="3.2" transform="rotate(-25 46 43)"/>` +
    `<ellipse cx="70" cy="27" rx="7" ry="11" fill="#CFE8F5" stroke="${S}" stroke-width="2.8" transform="rotate(-25 70 27)"/>` +
    `<path d="M34 56 L22 86 M34 56 L48 86 M34 56 L34 86" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="76" cy="16" r="2.6" fill="${G}"/>` +
    `<circle cx="86" cy="26" r="2" fill="${G}"/>` +
    `<circle cx="66" cy="12" r="1.8" fill="${G}"/>`,

  lantern:
    `<path d="M50 10 L50 18" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="38" y="16" width="24" height="6" rx="2" fill="${G}" stroke="${S}" stroke-width="2.2"/>` +
    `<ellipse cx="50" cy="52" rx="24" ry="28" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M50 24 L50 80 M34 32 Q50 52 34 72 M66 32 Q50 52 66 72" stroke="${G}" stroke-width="2.4" fill="none"/>` +
    `<rect x="38" y="78" width="24" height="6" rx="2" fill="${G}" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M44 84 L44 94 M50 84 L50 96 M56 84 L56 94" stroke="${C}" stroke-width="2.4" stroke-linecap="round"/>`,

  castle:
    `<path d="M14 86 L14 46 L24 46 L24 34 L34 34 L34 46 L44 46 L44 46 L44 86" fill="${Y}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M56 86 L56 46 L66 46 L66 34 L76 34 L76 46 L86 46 L86 86 Z" fill="${Y}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<rect x="40" y="34" width="20" height="52" fill="${Y}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M40 34 L46 26 L54 26 L60 34" fill="${C}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M46 86 L46 68 Q50 60 54 68 L54 86 Z" fill="${W}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="18" y="56" width="6" height="8" fill="${B}" stroke="${S}" stroke-width="1.6"/>` +
    `<rect x="76" y="56" width="6" height="8" fill="${B}" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M8 86 L92 86" stroke="${S}" stroke-width="3"/>`,

  rocket:
    `<path d="M50 10 Q68 30 68 56 L32 56 Q32 30 50 10 Z" fill="${M}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<circle cx="50" cy="34" r="9" fill="#BFE8F5" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M32 44 L20 62 L32 62 Z" fill="${C}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M68 44 L80 62 L68 62 Z" fill="${C}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<rect x="38" y="56" width="24" height="8" fill="#3A3F47" stroke="${S}" stroke-width="2.2"/>` +
    `<path d="M42 64 Q42 82 50 94 Q58 82 58 64 Z" fill="${G}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M46 64 Q46 76 50 84 Q54 76 54 64 Z" fill="${C}"/>`,

  astronaut:
    `<circle cx="50" cy="46" r="28" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M30 40 Q30 26 50 26 Q70 26 70 40 L70 50 Q70 62 50 62 Q30 62 30 50 Z" fill="#BFE8F5" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="41" cy="44" r="3" fill="${S}"/><circle cx="59" cy="44" r="3" fill="${S}"/>` +
    `<path d="M44 53 Q50 58 56 53" fill="none" stroke="${S}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M24 78 Q24 70 38 70 L62 70 Q76 70 76 78 L76 88 L24 88 Z" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="40" y="76" width="20" height="8" rx="2" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="78" cy="30" r="2.6" fill="${G}"/><circle cx="86" cy="46" r="2" fill="${G}"/>`,

  planet:
    `<circle cx="50" cy="50" r="24" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M30 40 Q40 46 52 42 Q62 38 70 44" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M32 60 Q42 54 54 60 Q64 66 72 60" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>` +
    `<ellipse cx="50" cy="52" rx="42" ry="13" fill="none" stroke="${G}" stroke-width="3.4" transform="rotate(-18 50 52)"/>` +
    `<circle cx="34" cy="34" r="4" fill="${M}" opacity="0.6"/>`,

  helmet:
    `<path d="M18 62 Q18 26 50 26 Q82 26 82 62 Z" fill="${C}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M14 62 L86 62 L86 70 Q86 74 80 74 L20 74 Q14 74 14 70 Z" fill="${C}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M36 30 Q50 40 64 30" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M50 26 L50 62" stroke="${S}" stroke-width="2" opacity="0.3"/>` +
    `<path d="M30 74 L30 82 Q30 86 36 86 L64 86 Q70 86 70 82 L70 74" fill="none" stroke="${S}" stroke-width="3"/>`,

  wallet:
    `<rect x="14" y="32" width="72" height="48" rx="7" fill="${W}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M14 44 L86 44" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="58" y="52" width="30" height="18" rx="5" fill="${G}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="70" cy="61" r="3.4" fill="${W}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M20 38 L60 38" stroke="${G}" stroke-width="2.4" opacity="0.6"/>`,

  ticket:
    `<path d="M14 40 L86 40 L86 52 Q78 56 78 62 Q78 68 86 72 L86 84 L14 84 L14 72 Q22 68 22 62 Q22 56 14 52 Z" fill="${G}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M38 40 L38 84" stroke="${S}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
    `<text x="62" y="62" font-family="Georgia,serif" font-size="13" font-weight="900" fill="${S}" text-anchor="middle">AD</text>` +
    `<path d="M46 50 L52 50 M46 58 L56 58 M46 66 L52 66" stroke="${S}" stroke-width="2" opacity="0.55"/>`,

  passport:
    `<rect x="26" y="12" width="48" height="76" rx="5" fill="#3F6FA8" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="50" cy="40" r="14" fill="none" stroke="${G}" stroke-width="2.6"/>` +
    `<ellipse cx="50" cy="40" rx="6" ry="14" fill="none" stroke="${G}" stroke-width="2"/>` +
    `<path d="M36 40 L64 40 M38 32 L62 32 M38 48 L62 48" stroke="${G}" stroke-width="1.8"/>` +
    `<path d="M38 64 L62 64 M38 72 L62 72" stroke="${M}" stroke-width="2.4" opacity="0.7"/>` +
    `<rect x="26" y="12" width="7" height="76" fill="#2C4E7A" stroke="${S}" stroke-width="2"/>`,

  suitcase:
    `<rect x="16" y="34" width="68" height="50" rx="7" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M36 34 L36 24 Q36 20 40 20 L60 20 Q64 20 64 24 L64 34" fill="none" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M16 52 L84 52" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="28" y="42" width="8" height="6" rx="2" fill="${G}" stroke="${S}" stroke-width="1.6"/>` +
    `<rect x="64" y="42" width="8" height="6" rx="2" fill="${G}" stroke="${S}" stroke-width="1.6"/>` +
    `<circle cx="30" cy="84" r="4" fill="#2C3E50" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="70" cy="84" r="4" fill="#2C3E50" stroke="${S}" stroke-width="2"/>`,

  medicine:
    `<rect x="34" y="26" width="32" height="56" rx="6" fill="#F4A261" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="38" y="16" width="24" height="12" rx="3" fill="${M}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="38" y="48" width="24" height="20" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M50 52 L50 64 M44 58 L56 58" stroke="${C}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M40 34 L60 34" stroke="${S}" stroke-width="2" opacity="0.4"/>`,

  pill:
    `<rect x="18" y="40" width="64" height="26" rx="13" fill="${M}" stroke="${S}" stroke-width="3.2" transform="rotate(-30 50 53)"/>` +
    `<path d="M50 30 L50 76" stroke="${S}" stroke-width="2.6" transform="rotate(-30 50 53)"/>` +
    `<path d="M22 44 L40 66" stroke="${S}" stroke-width="2.6" transform="rotate(-30 50 53)"/>` +
    `<path d="M32 34 L40 42" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity="0.7" transform="rotate(-30 50 53)"/>`,

  magnet:
    `<path d="M26 24 L44 24 L44 54 Q44 68 58 68 Q72 68 72 54 L72 24 L90 24" fill="none" stroke="${C}" stroke-width="0"/>` +
    `<path d="M28 22 L46 22 L46 52 Q46 64 58 64 Q70 64 70 52 L70 22 L74 22" fill="none" stroke="${S}" stroke-width="0"/>` +
    `<path d="M30 22 L30 54 Q30 74 58 74 Q86 74 86 54 L86 22" fill="none" stroke="${S}" stroke-width="16" stroke-linecap="butt"/>` +
    `<path d="M30 22 L30 54 Q30 74 58 74 Q86 74 86 54 L86 22" fill="none" stroke="${C}" stroke-width="11" stroke-linecap="butt"/>` +
    `<rect x="24" y="14" width="12" height="14" fill="${Y}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="80" y="14" width="12" height="14" fill="${Y}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M70 26 L74 30 M76 34 L78 40" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>`,

  calculator:
    `<rect x="24" y="12" width="52" height="76" rx="5" fill="#3A3F47" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="30" y="18" width="40" height="16" rx="2" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<text x="64" y="30" font-family="Arial,sans-serif" font-size="9" font-weight="900" fill="${S}" text-anchor="end">0.5</text>` +
    `<g fill="${Y}" stroke="${S}" stroke-width="1.6">` +
    `<rect x="30" y="40" width="10" height="8" rx="2"/><rect x="45" y="40" width="10" height="8" rx="2"/><rect x="60" y="40" width="10" height="8" rx="2"/>` +
    `<rect x="30" y="54" width="10" height="8" rx="2"/><rect x="45" y="54" width="10" height="8" rx="2"/><rect x="60" y="54" width="10" height="8" rx="2"/>` +
    `<rect x="30" y="68" width="10" height="8" rx="2"/><rect x="45" y="68" width="10" height="8" rx="2"/><rect x="60" y="68" width="10" height="8" rx="2"/>` +
    `</g>`,

  map:
    `<path d="M14 26 L38 18 L62 26 L86 18 L86 78 L62 86 L38 78 L14 86 Z" fill="${M}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M38 18 L38 78 M62 26 L62 86" stroke="${S}" stroke-width="2.2" opacity="0.45"/>` +
    `<path d="M22 62 Q34 44 46 54 Q56 62 66 44 Q74 32 80 40" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 4"/>` +
    `<circle cx="66" cy="44" r="6" fill="${C}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="66" cy="42" r="2" fill="${M}"/>` +
    `<path d="M20 34 Q28 30 34 34" fill="none" stroke="${T}" stroke-width="2.6"/>`,

  globe:
    `<circle cx="50" cy="44" r="26" fill="#A8DCEF" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M24 44 L76 44 M50 18 L50 70" stroke="${S}" stroke-width="1.8" opacity="0.45"/>` +
    `<ellipse cx="50" cy="44" rx="12" ry="26" fill="none" stroke="${S}" stroke-width="1.8" opacity="0.45"/>` +
    `<path d="M32 32 Q40 28 44 36 Q48 44 40 48 Q32 50 30 42 Z" fill="${T}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M58 50 Q66 46 70 54 Q68 62 60 60 Q54 58 58 50 Z" fill="${T}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M34 70 L66 70 L60 82 L40 82 Z" fill="${W}" stroke="${S}" stroke-width="2.6"/>`,

  photo:
    `<rect x="16" y="22" width="68" height="56" rx="4" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="22" y="28" width="56" height="36" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="38" cy="40" r="5" fill="${G}" stroke="${S}" stroke-width="1.6"/>` +
    `<path d="M22 58 L40 44 L54 58 Z" fill="${T}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M46 58 L60 46 L78 58 Z" fill="#52B788" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M30 70 L70 70" stroke="${S}" stroke-width="2" opacity="0.3"/>`,

  phone:
    `<rect x="32" y="10" width="36" height="80" rx="8" fill="#3A3F47" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="37" y="20" width="26" height="58" rx="3" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="50" cy="84" r="4" fill="${M}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M46 15 L54 15" stroke="${M}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<rect x="42" y="28" width="16" height="10" rx="2" fill="${T}"/>` +
    `<path d="M42 46 L58 46 M42 54 L54 54 M42 62 L58 62" stroke="${S}" stroke-width="1.8" opacity="0.4"/>`,

  computer:
    `<rect x="14" y="20" width="72" height="46" rx="5" fill="#3A3F47" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="20" y="26" width="60" height="34" rx="2" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<path d="M26 34 L44 34 M26 42 L54 42 M26 50 L38 50" stroke="${S}" stroke-width="2" opacity="0.5"/>` +
    `<path d="M40 66 L36 78 L64 78 L60 66" fill="${Y}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M28 82 L72 82" stroke="${S}" stroke-width="3.6" stroke-linecap="round"/>`,

  key:
    `<circle cx="36" cy="38" r="16" fill="none" stroke="${S}" stroke-width="4"/>` +
    `<circle cx="36" cy="38" r="6" fill="none" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M47 49 L80 82" stroke="${S}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M66 68 L74 60 M74 76 L82 68" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M47 49 L80 82" stroke="${G}" stroke-width="2" stroke-linecap="round"/>`,

  coin:
    `<circle cx="50" cy="50" r="30" fill="${G}" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="50" cy="50" r="22" fill="none" stroke="${S}" stroke-width="2.4"/>` +
    `<text x="50" y="60" font-family="Georgia,serif" font-size="22" font-weight="900" fill="${S}" text-anchor="middle">$</text>` +
    `<path d="M34 34 Q40 28 48 30" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`,

  // ======================= 补：高频但原先落在大桶的词 =======================
  breakfast:
    `<ellipse cx="50" cy="70" rx="34" ry="10" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="50" cy="68" rx="24" ry="7" fill="none" stroke="${S}" stroke-width="2"/>` +
    `<path d="M34 62 Q34 44 50 44 Q66 44 66 62 Z" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="54" r="6" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="66" y="34" width="14" height="18" rx="3" fill="${C}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M70 34 Q74 28 78 34" fill="none" stroke="${S}" stroke-width="2"/>` +
    `<path d="M26 40 Q32 32 28 24 M40 36 Q46 28 42 20" fill="none" stroke="${Y}" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>`,

  lunch:
    `<rect x="24" y="26" width="52" height="40" rx="5" fill="${B}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="24" y="26" width="52" height="8" fill="${B}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M32 44 L68 44 M32 54 L68 54" stroke="${M}" stroke-width="2.4" opacity="0.6"/>` +
    `<path d="M30 66 L30 74 Q30 80 36 80 L64 80 Q70 80 70 74 L70 66" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="50" cy="38" r="3" fill="${G}"/>`,

  dinner:
    `<ellipse cx="50" cy="56" rx="32" ry="20" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="56" rx="22" ry="12" fill="none" stroke="${S}" stroke-width="2"/>` +
    `<path d="M40 52 Q44 46 48 52 Q52 58 56 52" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M20 24 L20 46 M26 24 L26 46" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M76 24 L76 46" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M72 24 L72 34 Q72 38 76 38 Q80 38 80 34 L80 24" fill="none" stroke="${S}" stroke-width="2.4"/>`,

  watch:
    `<rect x="42" y="8" width="16" height="14" rx="3" fill="${W}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="42" y="78" width="16" height="14" rx="3" fill="${W}" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="50" cy="50" r="22" fill="${M}" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M50 34 L50 50 L62 58" stroke="${S}" stroke-width="3" stroke-linecap="round" fill="none"/>` +
    `<circle cx="50" cy="50" r="2.6" fill="${C}"/>` +
    `<path d="M50 30 L50 34 M50 66 L50 70 M30 50 L34 50 M66 50 L70 50" stroke="${S}" stroke-width="2.2"/>`,

  clock:
    `<circle cx="50" cy="54" r="28" fill="${M}" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="50" cy="54" r="22" fill="none" stroke="${S}" stroke-width="1.8" opacity="0.4"/>` +
    `<path d="M50 36 L50 54 L62 62" stroke="${S}" stroke-width="3.4" stroke-linecap="round" fill="none"/>` +
    `<circle cx="50" cy="54" r="3" fill="${C}"/>` +
    `<path d="M38 18 L34 10 M62 18 L66 10" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M50 26 L50 30 M50 78 L50 82 M22 54 L26 54 M74 54 L78 54" stroke="${S}" stroke-width="2.4"/>`,

  calendar_leaf:
    `<rect x="18" y="22" width="64" height="66" rx="5" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="18" y="22" width="64" height="16" fill="${C}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M34 14 L34 28 M66 14 L66 28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<g fill="${S}">` +
    `<circle cx="30" cy="48" r="2.6"/><circle cx="42" cy="48" r="2.6"/><circle cx="54" cy="48" r="2.6"/><circle cx="66" cy="48" r="2.6"/>` +
    `<circle cx="30" cy="62" r="2.6"/><circle cx="42" cy="62" r="2.6"/><circle cx="54" cy="62" r="2.6"/><circle cx="66" cy="62" r="2.6"/>` +
    `<circle cx="30" cy="76" r="2.6"/><circle cx="42" cy="76" r="2.6"/>` +
    `</g>` +
    `<circle cx="54" cy="76" r="4" fill="${C}"/>`,

  school:
    `<polygon points="50,14 16,40 84,40" fill="${B}" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<rect x="22" y="40" width="56" height="46" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="50" cy="30" r="5" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="44" y="64" width="12" height="22" fill="${C}" stroke="${S}" stroke-width="2.4"/>` +
    `<rect x="27" y="48" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="62" y="48" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="27" y="66" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="62" y="66" width="11" height="11" fill="${G}" stroke="${S}" stroke-width="2"/>`,

  park:
    `<rect x="44" y="62" width="12" height="28" rx="3" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="34" r="20" fill="${T}" stroke="${S}" stroke-width="3.2"/>` +
    `<circle cx="30" cy="48" r="15" fill="#52B788" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="70" cy="48" r="15" fill="#52B788" stroke="${S}" stroke-width="3"/>` +
    `<path d="M14 84 L30 84 L30 78 L14 78 Z" fill="${W}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M14 84 L14 74 M30 84 L30 74" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M70 82 L86 82" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,

  toy:
    `<circle cx="32" cy="30" r="11" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="68" cy="30" r="11" fill="${W}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="32" cy="30" r="5" fill="${G}"/><circle cx="68" cy="30" r="5" fill="${G}"/>` +
    `<circle cx="50" cy="56" r="25" fill="${W}" stroke="${S}" stroke-width="3.2"/>` +
    `<ellipse cx="50" cy="64" rx="12" ry="9" fill="#C89B6A" stroke="${S}" stroke-width="2.2"/>` +
    `<circle cx="41" cy="50" r="3" fill="${S}"/><circle cx="59" cy="50" r="3" fill="${S}"/>` +
    `<ellipse cx="50" cy="60" rx="4.6" ry="3.4" fill="${S}"/>`,

  doll:
    `<circle cx="50" cy="30" r="16" fill="${P}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M34 26 Q50 12 66 26" fill="${G}" stroke="${S}" stroke-width="2.6"/>` +
    `<circle cx="44" cy="30" r="2.6" fill="${S}"/><circle cx="56" cy="30" r="2.6" fill="${S}"/>` +
    `<path d="M45 38 Q50 42 55 38" fill="none" stroke="${C}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M38 46 L62 46 L68 78 L32 78 Z" fill="#FF8FA3" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M32 78 L28 88 M68 78 L72 88" stroke="${P}" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="50" cy="60" r="3" fill="${M}"/>`,

  gift_box:
    `<rect x="20" y="42" width="60" height="42" rx="3" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="16" y="32" width="68" height="12" rx="3" fill="${C}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="44" y="32" width="12" height="52" fill="${G}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M50 32 Q34 32 34 22 Q34 14 42 16 Q50 18 50 32 Z" fill="${G}" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M50 32 Q66 32 66 22 Q66 14 58 16 Q50 18 50 32 Z" fill="${G}" stroke="${S}" stroke-width="2.4"/>`,

  room:
    `<rect x="14" y="24" width="72" height="60" fill="${K}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M14 24 L50 10 L86 24" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<rect x="24" y="50" width="22" height="26" rx="3" fill="${B}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="56" y="40" width="20" height="16" rx="2" fill="#BFE8F5" stroke="${S}" stroke-width="2.4"/>` +
    `<path d="M56 48 L76 48 M66 40 L66 56" stroke="${S}" stroke-width="1.8"/>` +
    `<rect x="58" y="64" width="16" height="12" rx="2" fill="${W}" stroke="${S}" stroke-width="2.2"/>`,

  city:
    `<rect x="12" y="46" width="18" height="42" fill="${B}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="34" y="26" width="20" height="62" fill="${T}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="58" y="38" width="16" height="50" fill="${C}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="78" y="54" width="12" height="34" fill="${G}" stroke="${S}" stroke-width="2.8"/>` +
    `<g fill="${M}">` +
    `<rect x="17" y="54" width="5" height="6"/><rect x="17" y="66" width="5" height="6"/>` +
    `<rect x="39" y="34" width="5" height="6"/><rect x="47" y="34" width="5" height="6"/><rect x="39" y="46" width="5" height="6"/><rect x="47" y="46" width="5" height="6"/>` +
    `<rect x="62" y="46" width="5" height="6"/><rect x="62" y="58" width="5" height="6"/>` +
    `<rect x="82" y="62" width="4" height="6"/>` +
    `</g>` +
    `<path d="M8 88 L92 88" stroke="${S}" stroke-width="3"/>`,

  road:
    `<path d="M28 88 L44 16 L56 16 L72 88 Z" fill="#4A4E57" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M50 20 L50 32 M50 42 L50 54 M50 64 L50 76" stroke="${M}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M20 88 L28 88 M72 88 L80 88" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="34" cy="70" r="4" fill="${T}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="66" cy="34" r="4" fill="${T}" stroke="${S}" stroke-width="2"/>`,

  street:
    `<rect x="10" y="30" width="16" height="44" fill="${B}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="30" y="42" width="14" height="32" fill="${G}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="48" y="24" width="16" height="50" fill="${T}" stroke="${S}" stroke-width="2.8"/>` +
    `<rect x="68" y="46" width="14" height="28" fill="${C}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M6 74 L94 74" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M16 82 L16 88 M34 82 L34 88 M50 82 L50 88 M66 82 L66 88 M82 82 L82 88" stroke="${M}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M8 96 L92 96" stroke="${S}" stroke-width="2.4"/>`,

  airport:
    `<path d="M14 78 L86 78" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="18" y="44" width="64" height="34" rx="3" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="26" y="52" width="20" height="12" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<rect x="54" y="52" width="20" height="12" fill="#BFE8F5" stroke="${S}" stroke-width="2"/>` +
    `<path d="M50 18 L58 30 L50 26 L42 30 Z" fill="${C}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M50 26 L50 44" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M14 60 L14 78 M86 60 L86 78" stroke="${S}" stroke-width="3"/>`,

  sea:
    `<path d="M6 56 Q22 40 38 56 Q54 72 70 56 Q86 40 96 54" fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M6 72 Q22 58 38 72 Q54 88 70 72 Q86 58 96 70" fill="none" stroke="#7EC8E3" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="74" cy="26" r="10" fill="${G}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M74 12 L74 18 M74 34 L74 40 M60 26 L66 26 M82 26 L88 26" stroke="${C}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M20 32 Q26 26 32 32" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>`,

  beach:
    `<path d="M6 66 Q24 54 42 66 Q60 78 78 66 Q88 60 96 64" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M6 84 L94 84" stroke="${G}" stroke-width="3"/>` +
    `<path d="M64 62 L64 24" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M64 24 Q48 22 40 34 Q54 36 64 32 Z" fill="${T}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M64 24 Q80 22 88 34 Q74 36 64 32 Z" fill="#52B788" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<circle cx="30" cy="46" r="6" fill="${C}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M22 74 L22 78 M30 72 L30 78 M38 74 L38 78" stroke="${M}" stroke-width="2.4"/>`,

  forest:
    `<path d="M30 84 L30 60" stroke="${W}" stroke-width="4"/>` +
    `<polygon points="30,20 46,52 14,52" fill="${T}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<polygon points="30,36 44,60 16,60" fill="#52B788" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M64 84 L64 58" stroke="${W}" stroke-width="4"/>` +
    `<polygon points="64,26 80,58 48,58" fill="${T}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<polygon points="64,42 78,64 50,64" fill="#52B788" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M8 88 L92 88" stroke="${S}" stroke-width="3"/>`,

  doctor_bag:
    `<rect x="16" y="36" width="68" height="46" rx="6" fill="${C}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M34 36 L34 28 Q34 24 38 24 L62 24 Q66 24 66 28 L66 36" fill="none" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="44" y="48" width="12" height="26" fill="${M}"/>` +
    `<rect x="36" y="56" width="28" height="10" fill="${M}"/>` +
    `<path d="M16 56 L84 56" stroke="${S}" stroke-width="2" opacity="0.3"/>`,

  medicine_pill:
    `<rect x="18" y="40" width="64" height="26" rx="13" fill="${M}" stroke="${S}" stroke-width="3.2" transform="rotate(-30 50 53)"/>` +
    `<path d="M50 30 L50 76" stroke="${S}" stroke-width="2.6" transform="rotate(-30 50 53)"/>` +
    `<path d="M22 44 L40 66" stroke="${S}" stroke-width="2.6" transform="rotate(-30 50 53)"/>`,

  first_aid:
    `<rect x="14" y="30" width="72" height="54" rx="6" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="14" y="30" width="72" height="12" fill="${C}" stroke="${S}" stroke-width="2.6"/>` +
    `<rect x="44" y="46" width="12" height="28" fill="${C}"/>` +
    `<rect x="36" y="54" width="28" height="12" fill="${C}"/>` +
    `<path d="M38 24 L38 30 M62 24 L62 30" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/>`,

  thermometer:
    `<rect x="44" y="14" width="12" height="54" rx="6" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="50" cy="76" r="11" fill="${C}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="47" y="44" width="6" height="30" fill="${C}"/>` +
    `<path d="M50 30 L50 36 M50 40 L50 46" stroke="${C}" stroke-width="2.4"/>` +
    `<path d="M58 22 L64 22 M58 32 L64 32 M58 42 L64 42" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,

  microscope:
    `<rect x="22" y="78" width="56" height="8" rx="3" fill="${Y}" stroke="${S}" stroke-width="2.6"/>` +
    `<path d="M40 78 L40 56 Q40 44 52 40 L58 26" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="52" y="14" width="12" height="16" rx="4" fill="${B}" stroke="${S}" stroke-width="2.8"/>` +
    `<path d="M58 30 L66 34" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<ellipse cx="40" cy="60" rx="14" ry="6" fill="#CFE8F5" stroke="${S}" stroke-width="2.4"/>` +
    `<circle cx="70" cy="44" r="6" fill="${G}" stroke="${S}" stroke-width="2.2"/>`,

  magnifier:
    `<circle cx="42" cy="42" r="24" fill="#CFE8F5" stroke="${S}" stroke-width="4"/>` +
    `<circle cx="42" cy="42" r="17" fill="none" stroke="${S}" stroke-width="1.8" opacity="0.5"/>` +
    `<path d="M59 59 L82 82" stroke="${S}" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M59 59 L82 82" stroke="${W}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M32 32 Q38 26 46 28" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round"/>`,

  chicken:
    `<path d="M34 84 L34 92 M46 84 L46 92 M34 92 L28 92 M34 92 L40 92 M46 92 L40 92 M46 92 L52 92" stroke="${G}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="50" cy="62" rx="24" ry="22" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M40 44 Q44 36 40 30" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M50 42 Q54 34 50 28" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M60 44 Q64 36 60 30" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="62" cy="40" r="11" fill="${M}" stroke="${S}" stroke-width="2.8"/>` +
    `<circle cx="66" cy="38" r="2.4" fill="${S}"/>` +
    `<polygon points="72,40 82,44 72,48" fill="${G}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M70 50 Q74 54 70 56" fill="${C}" stroke="${S}" stroke-width="1.8"/>` +
    `<path d="M32 62 Q24 58 26 50 Q34 50 36 58" fill="${M}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M50 62 Q58 58 66 62" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,

  glass:
    `<path d="M30 20 L70 20 L64 86 Q64 88 60 88 L40 88 Q36 88 36 86 Z" fill="#E8F6FB" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>` +
    `<path d="M33 44 L67 44 L62 86 Q62 88 60 88 L40 88 Q38 88 38 86 Z" fill="#7EC8E3"/>` +
    `<ellipse cx="50" cy="44" rx="17" ry="3.4" fill="#A8DCEF"/>` +
    `<path d="M40 54 L40 76" stroke="${M}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>` +
    `<circle cx="56" cy="64" r="3" fill="${M}" opacity="0.45"/>`,

  salt:
    `<rect x="34" y="40" width="32" height="42" rx="5" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<rect x="32" y="26" width="36" height="16" rx="6" fill="${Y}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="42" cy="33" r="2.2" fill="${S}"/><circle cx="50" cy="31" r="2.2" fill="${S}"/><circle cx="58" cy="33" r="2.2" fill="${S}"/>` +
    `<circle cx="46" cy="37" r="2.2" fill="${S}"/><circle cx="54" cy="37" r="2.2" fill="${S}"/>` +
    `<rect x="40" y="52" width="20" height="18" rx="2" fill="none" stroke="${S}" stroke-width="1.8" opacity="0.5"/>` +
    `<circle cx="44" cy="58" r="1.4" fill="${B}"/><circle cx="50" cy="62" r="1.4" fill="${B}"/><circle cx="56" cy="58" r="1.4" fill="${B}"/>`,

  sugar:
    `<rect x="20" y="48" width="26" height="26" rx="3" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="48" y="48" width="26" height="26" rx="3" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="34" y="26" width="26" height="20" rx="3" fill="${M}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M24 54 L42 54 M24 62 L42 62 M52 54 L70 54 M52 62 L70 62" stroke="${S}" stroke-width="1.6" opacity="0.35"/>` +
    `<path d="M76 34 Q84 26 88 38 Q90 50 80 52" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<ellipse cx="78" cy="32" rx="6" ry="4.4" fill="${Y}" stroke="${S}" stroke-width="2" transform="rotate(-30 78 32)"/>`,

  menu:
    `<path d="M26 14 L74 14 L74 86 L26 86 Z" fill="${M}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M74 14 L84 24 L84 96 L74 86 Z" fill="${K}" stroke="${S}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M26 14 L36 24 L36 96 L26 86 Z" fill="${K}" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<text x="55" y="34" font-family="Georgia,serif" font-size="10" font-weight="900" fill="${C}" text-anchor="middle">MENU</text>` +
    `<path d="M36 44 L64 44 M36 54 L64 54 M36 64 L58 64" stroke="${S}" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M36 74 L50 74" stroke="${G}" stroke-width="2.6" stroke-linecap="round"/>`,

  face:
    `<circle cx="50" cy="52" r="30" fill="${P}" stroke="${S}" stroke-width="3.2"/>` +
    `<path d="M22 44 Q22 16 50 16 Q78 16 78 44 Q72 34 62 32 Q56 40 50 32 Q44 40 38 32 Q28 34 22 44 Z" fill="#3D2616" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>` +
    `<circle cx="39" cy="52" r="4" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="61" cy="52" r="4" fill="${M}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="39" cy="52" r="2.2" fill="${S}"/><circle cx="61" cy="52" r="2.2" fill="${S}"/>` +
    `<circle cx="31" cy="62" r="4" fill="#FF758F" opacity="0.55"/>` +
    `<circle cx="69" cy="62" r="4" fill="#FF758F" opacity="0.55"/>` +
    `<path d="M42 68 Q50 76 58 68" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,

  // ======================= 数字 / 颜色 / 抽象兜底（保持原语义） =======================
  number_seal:
    `<circle cx="50" cy="50" r="34" fill="${T}" stroke="${S}" stroke-width="3.4"/>` +
    `<circle cx="50" cy="50" r="26" fill="none" stroke="${M}" stroke-width="2.4" opacity="0.65"/>` +
    `<text x="50" y="64" font-family="Georgia,serif" font-size="34" font-weight="900" fill="${M}" text-anchor="middle">1</text>`,

  color_drop:
    `<path d="M50 12 Q50 12 76 50 A26 26 0 1 1 24 50 Q50 12 50 12 Z" fill="${C}" stroke="${S}" stroke-width="3.4"/>` +
    `<path d="M36 52 Q38 42 46 38" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    `<circle cx="58" cy="62" r="4" fill="${M}" opacity="0.45"/>`
};

/* 精确词形 → 模板 映射。
   优先级高于词库自带的 word_icon（后者是按主题聚类分配的，会把 eat/drink/hungry 全指到苹果图）。
   只有在这张表里的词才被认为是「强具象」，可进入听音选图 / 看图选词的四宫格。 */
const CONCRETE_MAP = {
  // ---- 人物 ----
  grandpa: 'grandpa_portrait', grandfather: 'grandpa_portrait', grandparent: 'grandpa_portrait',
  grandma: 'grandma_portrait', grandmother: 'grandma_portrait', granny: 'grandma_portrait',
  dad: 'dad_portrait', daddy: 'dad_portrait', father: 'dad_portrait', papa: 'dad_portrait',
  mom: 'mom_portrait', mommy: 'mom_portrait', mother: 'mom_portrait', mum: 'mom_portrait',
  sister: 'sister_portrait', brother: 'brother_portrait',
  baby: 'baby_portrait', infant: 'baby_portrait',
  teacher: 'teacher_portrait', doctor: 'doctor_portrait', dentist: 'doctor_portrait',
  nurse: 'nurse', farmer: 'farmer', police: 'police', policeman: 'police', policewoman: 'police',
  driver: 'driver', chef: 'chef', cook: 'chef', singer: 'singer', artist: 'artist',
  scientist: 'scientist', pilot: 'pilot', worker: 'worker', player: 'player',
  athlete: 'player', coach: 'player', hero: 'player', heroine: 'player',
  king: 'castle', queen: 'castle', prince: 'castle', princess: 'castle',
  friend: 'two_friends', family: 'family_group', people: 'family_group',
  vet: 'doctor_bag', mechanic: 'worker', builder: 'worker', engineer: 'worker',
  gardener: 'farmer', astronaut: 'astronaut',

  // ---- 场所 / 建筑 ----
  home: 'house', house: 'house', building: 'house',
  school: 'school', classroom: 'school', class: 'blackboard', grade: 'school',
  library: 'library', hospital: 'hospital', clinic: 'hospital',
  zoo: 'zoo', park: 'park', playground: 'playground', gym: 'playground',
  cinema: 'cinema', movie: 'cinema', museum: 'museum', bank: 'bank',
  hotel: 'hotel', farm: 'farm', garden: 'park', market: 'market',
  shop: 'shop', store: 'shop', supermarket: 'shop',
  restaurant: 'market', kitchen: 'kitchen', bedroom: 'bedroom',
  bathroom: 'bathroom', living: 'living_room', room: 'room',
  city: 'city', street: 'street', road: 'road', avenue: 'street',
  country: 'mountain', world: 'globe', place: 'map', castle: 'castle',
  palace: 'castle', bridge: 'bridge', airport: 'airport', station: 'airport',
  laundry: 'bathroom', garage: 'shop', closet: 'fridge',
  center: 'city', square: 'city', address: 'house', neighbor: 'house',
  community: 'city', continent: 'globe', capital: 'city', desert: 'mountain',
  ocean: 'sea', sea: 'sea', beach: 'beach', forest: 'forest',
  mountain: 'mountain', hill: 'hill', valley: 'mountain', island: 'island',
  lake: 'lake', pond: 'lake', river: 'river', stream: 'river',
  grassland: 'grass', scenery: 'mountain', tunnel: 'road', railway: 'train',
  traffic: 'road', vehicle: 'car', journey: 'road', trip: 'road',

  // ---- 动物 ----
  cat: 'cat', kitty: 'cat', dog: 'dog', puppy: 'dog',
  bird: 'bird', duck: 'duck', chicken: 'chicken', hen: 'chicken',
  rabbit: 'rabbit', bunny: 'rabbit', panda: 'panda',
  lion: 'lion', tiger: 'tiger', bear: 'bear', pig: 'pig', monkey: 'monkey',
  cow: 'cow', sheep: 'sheep', goat: 'goat', horse: 'horse', deer: 'deer',
  fox: 'fox', wolf: 'wolf', elephant: 'elephant', giraffe: 'giraffe',
  zebra: 'zebra', kangaroo: 'kangaroo', penguin: 'penguin', owl: 'owl',
  mouse: 'mouse', squirrel: 'squirrel', camel: 'camel', snake: 'snake',
  spider: 'spider', ant: 'ant', eagle: 'eagle', dragon: 'dragon',
  fish: 'fish', whale: 'whale', shark: 'shark', dolphin: 'dolphin',
  frog: 'frog', turtle: 'turtle', bee: 'bee', butterfly: 'butterfly',
  bug: 'bug', insect: 'bug', animal: 'panda', wildlife: 'panda',

  // ---- 食物 / 饮品 ----
  apple: 'apple', banana: 'banana', pear: 'pear', grape: 'grape',
  watermelon: 'watermelon', strawberry: 'strawberry', peach: 'peach',
  orange: 'citrus', lemon: 'citrus', fruit: 'apple', vegetable: 'carrot',
  carrot: 'carrot', tomato: 'tomato', potato: 'potato', corn: 'corn',
  bean: 'corn', egg: 'egg', bread: 'bread', cake: 'cake', cookie: 'cookie',
  candy: 'candy', cheese: 'cheese', sandwich: 'sandwich', salad: 'salad',
  steak: 'steak', meat: 'steak', rice: 'rice_bowl', noodle: 'noodle_bowl',
  soup: 'soup', dumpling: 'dumpling', pizza: 'pizza', hamburger: 'hamburger',
  burger: 'hamburger', hotdog: 'hot_dog', chocolate: 'chocolate',
  ice: 'ice_cream', snack: 'hamburger', milk: 'milk_box', juice: 'juice',
  water: 'water_drop', tea: 'tea_cup', coffee: 'coffee', drink: 'cup_drink',
  cup: 'cup_drink', glass: 'glass', bottle: 'bottle', bowl: 'bowl',
  plate: 'plate', spoon: 'spoon', fork: 'fork', knife: 'knife',
  chopsticks: 'spoon', salt: 'salt', sugar: 'sugar', menu: 'menu',
  breakfast: 'breakfast', lunch: 'lunch', dinner: 'dinner', supper: 'dinner',

  // ---- 交通 ----
  car: 'car', bus: 'bus', train: 'train', bike: 'bike', bicycle: 'bike',
  ship: 'ship', boat: 'boat', plane: 'plane', airplane: 'plane',
  taxi: 'taxi', truck: 'truck', subway: 'subway', metro: 'subway',
  helicopter: 'helicopter', rocket: 'rocket', space: 'rocket',
  planet: 'planet', moon: 'moon',

  // ---- 文具 / 学习 ----
  book: 'book', notebook: 'notebook', pencil: 'pencil', pen: 'pencil',
  ruler: 'ruler', eraser: 'eraser', crayon: 'crayon', paper: 'notebook',
  bag: 'backpack', schoolbag: 'backpack', backpack: 'backpack',
  blackboard: 'blackboard', chalkboard: 'blackboard', scissors: 'scissors',
  glue: 'glue', calculator: 'calculator', map: 'map', globe: 'globe',
  homework: 'notebook', lesson: 'blackboard', subject: 'blackboard',
  test: 'blackboard', question: 'blackboard', answer: 'blackboard',
  page: 'book', story: 'book', cartoon: 'cinema', magazine: 'book',
  newspaper: 'book', article: 'book', novel: 'book', poem: 'book',
  chapter: 'book', title: 'book', dictionary: 'book',

  // ---- 身体 ----
  head: 'face', face: 'face', eye: 'eye', ear: 'ear', nose: 'nose',
  mouth: 'mouth', tooth: 'tooth', teeth: 'tooth', hand: 'hand',
  hair: 'hair', foot: 'foot', feet: 'foot', arm: 'muscle_arm',
  leg: 'foot', finger: 'hand', knee: 'foot', heart: 'heart',

  // ---- 家居 / 生活用品 ----
  bed: 'bed', sofa: 'sofa', couch: 'sofa', chair: 'chair', desk: 'desk',
  table: 'table', rug: 'rug', carpet: 'rug', door: 'door',
  window: 'window', lamp: 'lamp', lantern: 'lantern', mirror: 'mirror',
  towel: 'towel', soap: 'soap', comb: 'comb', brush: 'comb',
  fridge: 'fridge', box: 'gift_box', key: 'key', clock: 'clock',
  watch: 'watch', calendar: 'calendar_leaf', phone: 'phone',
  computer: 'computer', screen: 'computer', camera: 'camera',
  photo: 'photo', television: 'computer', tv: 'computer',
  radio: 'microphone', microphone: 'microphone',

  // ---- 衣服 ----
  shirt: 'shirt', tshirt: 'shirt', dress: 'dress', skirt: 'dress',
  pants: 'pants', trousers: 'pants', shorts: 'pants', jeans: 'jeans',
  scarf: 'scarf', glove: 'glove', gloves: 'glove', hat: 'hat',
  cap: 'hat', shoe: 'shoe', shoes: 'shoe', sock: 'sock', socks: 'sock',
  sweater: 'sweater', coat: 'sweater', jacket: 'sweater',
  sandal: 'sandal', sandals: 'sandal', raincoat: 'raincoat',
  sunglasses: 'glasses', helmet: 'helmet', seatbelt: 'helmet',

  // ---- 自然 / 天气 ----
  sun: 'sun', sunny: 'sun', star: 'star', cloud: 'cloud',
  cloudy: 'cloud', rain: 'rain_cloud', rainy: 'rain_cloud',
  snow: 'snowflake', snowy: 'snowflake', snowflake: 'snowflake',
  rainbow: 'rainbow', wind: 'wind_swirl', windy: 'wind_swirl',
  tree: 'tree', flower: 'flower', grass: 'grass', leaf: 'maple_leaf',
  maple: 'maple_leaf', bamboo: 'grass', plant: 'tree', sprout: 'sprout',
  mountain: 'mountain', volcano: 'volcano', umbrella: 'umbrella',
  earth: 'globe', nature: 'tree', sunshine: 'sun', frost: 'snowflake',
  storm: 'rain_cloud', climate: 'sun', temperature: 'thermometer',
  season: 'calendar_leaf', spring: 'flower', summer: 'sun',
  fall: 'maple_leaf', autumn: 'maple_leaf', winter: 'snowflake',
  sky: 'cloud', air: 'wind_swirl', breeze: 'wind_swirl',

  // ---- 运动 / 娱乐 / 乐器 ----
  ball: 'ball', football: 'soccer', soccer: 'soccer',
  basketball: 'basketball', volleyball: 'ball', baseball: 'ball',
  tennis: 'tennis', badminton: 'tennis', pingpong: 'ping_pong',
  sport: 'ball', game: 'chess', chess: 'chess',
  kite: 'kite', balloon: 'balloon', drum: 'drum', guitar: 'guitar',
  piano: 'piano', violin: 'violin', music: 'drum', instrument: 'guitar',
  concert: 'microphone', stage: 'microphone', dance: 'singer',
  toy: 'toy', doll: 'doll', gift: 'gift_box', present: 'gift_box',
  party: 'gift_box', birthday: 'cake', festival: 'lantern',
  celebration: 'lantern', holiday: 'lantern', vacation: 'beach',

  // ---- 钱 / 出行物品 ----
  money: 'coin', coin: 'coin', wallet: 'wallet', price: 'coin',
  ticket: 'ticket', passport: 'passport', suitcase: 'suitcase',
  luggage: 'suitcase', medicine: 'medicine', pill: 'pill',
  magnet: 'magnet', telescope: 'telescope', microscope: 'microscope',
  magnifier: 'magnifier', firstaid: 'first_aid',
  thermometer: 'thermometer', doctorbag: 'doctor_bag'
};

/* 主题聚类桶：这些 word_icon 属于抽象/通用符号，不能用来判定具象度 */
const ABSTRACT_TEMPLATES = {
  action_gear: 1, clock: 1, prism_gem: 1, book: 1, compass: 1, ruler: 1,
  specimen_tag: 1, number_seal: 1, runner: 1, coin: 1, calendar_leaf: 1,
  sprout: 1, smile_badge: 1, place_landmark: 1, link_knot: 1, speech_bubble: 1,
  check_seal: 1, cross_seal: 1, two_friends: 1, medal: 1, crown: 1,
  heart: 1, heart_gift: 1, star_gem: 1, color_drop: 1, cube: 1,
  wind_swirl: 1, recycle: 1, link_knot: 1, first_aid: 1, thermometer: 1,
  medicine_pill: 1, magnet: 1, factory_smoke: 1, map: 1, treasure_map: 1,
  name_tag: 1, stamp: 1, envelope: 1, palette: 1, music_note: 1,
  backpack: 1, bag_shop: 1, desk: 1, chair: 1, bed: 1, sofa: 1, rug: 1,
  door: 1, window: 1, phone: 1, laptop: 1, lamp: 1, lantern: 1, bolt: 1,
  car: 1, bus: 1, train: 1, bike: 1, ship: 1, shirt: 1, dress: 1, pants: 1,
  scarf: 1, glove: 1, hat: 1, shoe: 1, sock: 1, camera: 1, microphone: 1,
  guitar: 1, drum: 1, kite: 1, balloon: 1, eye: 1, glasses: 1, ear: 1,
  nose: 1, mouth: 1, tooth: 1, book: 1, chalkboard: 1, pencil: 1, eraser: 1,
  brick: 1, tree: 1, cactus: 1, flower: 1, sprout: 1, maple_leaf: 1,
  earth: 1, ball: 1, planet: 1, house: 1, school_building: 1,
  microscope: 1, flask: 1, telescope: 1, magnifier: 1, key: 1, coin: 1,
  cloud: 1, rain_cloud: 1, sun: 1, sun_cloud: 1, moon: 1, snowflake: 1,
  rainbow: 1, umbrella: 1, fish: 1, whale: 1, shark: 1, dolphin: 1,
  bee: 1, butterfly: 1, bug: 1, lion: 1, tiger: 1, bear: 1, pig: 1,
  monkey: 1, cow: 1, sheep: 1, fox: 1, wolf: 1, dragon: 1,
  cat: 1, dog: 1, bird: 1, duck: 1, rabbit: 1, panda: 1, elephant: 1,
  horse: 1, deer: 1, frog: 1, turtle: 1, apple: 1, banana: 1, pear: 1,
  grape: 1, watermelon: 1, strawberry: 1, peach: 1, citrus: 1, carrot: 1,
  tomato: 1, potato: 1, corn: 1, egg: 1, bread: 1, cake: 1, cookie: 1,
  candy: 1, cheese: 1, sandwich: 1, salad: 1, steak: 1, rice_bowl: 1,
  noodle_bowl: 1, milk_box: 1, bottle: 1, water_drop: 1, tea_cup: 1,
  cup_drink: 1, cutlery: 1, gift_box: 1, party_popper: 1,
  doctor_portrait: 1, teacher_portrait: 1, cook_hat: 1, family_group: 1,
  mom_portrait: 1, dad_portrait: 1, grandpa_portrait: 1,
  grandma_portrait: 1, sister_portrait: 1, brother_portrait: 1,
  baby_portrait: 1
};

module.exports = {
  EXTRA_ICONS,
  CONCRETE_MAP,
  ABSTRACT_TEMPLATES
};

});

__def("word_icons_dedup", function (module, exports, require) {
// utils/word_icons_dedup.js
/* 同单元插画消重专库（2026-12-08）
 *
 * 背景：word_icons_extra.js 的 CONCRETE_MAP 是「多词共用模板名」，
 * 39 组同单元词会并排撞图（G4_U01 五个词共用黑板、G4_U16 五个词共用城堡）。
 * 这里为审计报告列出的 38 组（class 已单独修为 blackboard）各补专属模板，
 * 并用 DEDUP_MAP 覆盖这些词的模板名。指纹 = 模板名，因此同屏绝不撞图。
 *
 * 绘制规范：viewBox 100×100，深墨粗描边，零渐变，颜色写死 SVG 属性。
 */

const S = '#3B2618';   // 描边墨
const M = '#FFFDF7';   // 米白
const C = '#E76F51';   // 朱砂
const B = '#457B9D';   // 石青
const G = '#E9C46A';   // 赤金
const T = '#2A9D8F';   // 石绿
const D = '#264635';   // 深绿
const W = '#8C5A3C';   // 棕
const P = '#FAD2C3';   // 肤色
const Y = '#E2E8F0';   // 灰白
const K = '#F4EFE2';   // 浅纸

function p(d, fill, sw) {
  return `<path d="${d}" fill="${fill}" stroke="${S}" stroke-width="${sw || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function c(x, y, r, fill, sw) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${S}" stroke-width="${sw || 3}"/>`;
}
function r(x, y, w, h, rad, fill, sw) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${fill}" stroke="${S}" stroke-width="${sw || 3}"/>`;
}
function l(x1, y1, x2, y2, sw, color) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color || S}" stroke-width="${sw || 3}" stroke-linecap="round"/>`;
}
function t(txt, x, y, size, fill, anchor) {
  return `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size || 18}" font-weight="900" fill="${fill || S}" text-anchor="${anchor || 'middle'}">${txt}</text>`;
}

const DEDUP_ICONS = {
  /* ---------- G1_U05 头 / 脸 ---------- */
  head_side:
    c(48, 50, 25, P) +
    p('M28 47 Q27 20 51 21 Q70 22 72 43 Q62 31 45 35 Q33 38 28 47', '#5C3A21', 2.6) +
    c(39, 53, 6.5, P, 2.4) +
    p('M71 47 L84 54 L72 59', P, 2.6) +
    c(62, 45, 2.8, S, 0) +
    p('M64 62 Q71 66 76 60', 'none', 2.2),

  /* ---------- G1_U05 腿 / 脚 ---------- */
  leg:
    p('M32 16 H64 L60 62 H38 Z', B, 3) +
    r(36, 58, 28, 14, 3, M, 2.8) +
    p('M36 70 H64 Q72 71 74 80 Q75 88 62 88 H34 Q28 88 30 80 Q31 72 36 70 Z', T, 3) +
    l(42, 62, 42, 70, 2.2, Y) + l(50, 62, 50, 70, 2.2, Y) + l(58, 62, 58, 70, 2.2, Y),

  /* ---------- G1_U06 书包 / 手提包 ---------- */
  handbag:
    p('M32 40 H68 L74 84 H26 Z', '#8C5A3C', 3) +
    p('M38 42 V32 Q38 20 50 20 Q62 20 62 32 V42', 'none', 3.2) +
    r(44, 56, 12, 10, 3, G, 2.4) +
    l(33, 48, 67, 48, 1.6, '#C89B75'),

  /* ---------- G1_U06 铅笔 / 钢笔 ---------- */
  pen:
    p('M25 75 L68 20 Q72 16 76 20 Q80 24 76 28 L33 83 Z', B, 3) +
    p('M25 75 L18 87 L33 83 Z', W, 2.6) +
    l(70, 24, 78, 32, 2.2, M) +
    p('M60 34 L70 43', 'none', 2.2),

  /* ---------- G1_U09 苹果 / 水果篮 ---------- */
  fruit_basket:
    c(35, 52, 13, C, 2.8) + c(64, 55, 12, G, 2.8) + c(50, 44, 12, '#E76F51', 2.8) +
    p('M49 30 Q51 22 58 22', T, 2.4) +
    p('M24 58 Q50 84 76 58 L72 84 H28 Z', W, 3) +
    l(30, 68, 70, 68, 2, '#C89B75') + l(34, 76, 66, 76, 2, '#C89B75'),

  /* ---------- G1_U10 熊猫 / 动物爪印 ---------- */
  animal_paw:
    c(50, 64, 21, D, 3) +
    c(32, 39, 8, D, 2.6) + c(45, 29, 8, D, 2.6) + c(61, 29, 8, D, 2.6) + c(74, 41, 8, D, 2.6) +
    c(50, 62, 9, M, 0),

  /* ---------- G2_U03 连衣裙 / 裙子 ---------- */
  skirt:
    p('M36 22 H64 L62 38 H38 Z', C, 3) +
    p('M38 38 H62 L80 84 Q50 92 20 84 Z', C, 3) +
    l(43, 44, 34, 82, 2, '#B9543E') + l(57, 44, 66, 82, 2, '#B9543E') +
    r(36, 36, 28, 5, 1, G, 2),

  /* ---------- G2_U03 长裤 / 短裤 ---------- */
  shorts:
    p('M30 22 H70 L68 66 H54 L50 42 L46 66 H32 Z', B, 3) +
    r(28, 20, 44, 8, 2, D, 2.6) +
    l(34, 56, 46, 56, 2, Y) + l(54, 56, 66, 56, 2, Y),

  /* ---------- G2_U04 太阳 / 晴天 ---------- */
  sunny:
    c(34, 32, 13, G, 3) +
    Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4;
      return l(34 + Math.cos(a) * 17, 32 + Math.sin(a) * 17,
        34 + Math.cos(a) * 23, 32 + Math.sin(a) * 23, 2.6, G);
    }).join('') +
    p('M18 62 Q18 48 34 48 Q46 45 52 56 Q70 50 76 64 Q80 76 64 76 H30 Q16 76 18 62 Z', M, 3) +
    l(38, 86, 46, 86, 3, B) + l(54, 86, 62, 86, 3, B),

  /* ---------- G2_U04 风 / 大风 ---------- */
  windy:
    p('M46 84 V52', W, 5) +
    p('M46 56 Q30 46 20 56 Q34 40 50 50 Z', T, 2.8) +
    p('M46 50 Q62 38 76 48 Q62 34 46 44 Z', T, 2.8) +
    p('M16 30 Q34 24 46 30 Q58 36 74 28', 'none', 3) +
    p('M20 40 Q34 34 44 40', 'none', 2.4) +
    p('M60 68 Q74 62 86 68', 'none', 2.4),

  /* ---------- G2_U04 雨 / 下雨 ---------- */
  rainy:
    p('M16 52 Q50 10 84 52 Z', C, 3) +
    p('M12 54 H88 Q84 62 76 62 H24 Q16 62 12 54 Z', '#B9543E', 3) +
    p('M50 62 V76 Q50 84 42 84', 'none', 3) +
    l(28, 70, 25, 80, 2.4, B) + l(50, 70, 47, 80, 2.4, B) + l(72, 70, 69, 80, 2.4, B),

  /* ---------- G2_U04 云 / 天空 ---------- */
  sky:
    r(8, 18, 84, 64, 10, '#9FD3E8', 3) +
    c(72, 38, 10, G, 2.6) +
    p('M22 60 Q22 48 36 48 Q48 46 52 56 Q66 52 70 64 Q72 72 60 72 H30 Q20 72 22 60 Z', M, 2.8) +
    p('M28 34 Q34 28 40 34 M46 34 Q52 28 58 34', 'none', 2.2, 2.2),

  /* ---------- G2_U09 蔬菜 / 胡萝卜 ---------- */
  vegetable_basket:
    p('M40 24 Q30 14 26 22 Q26 32 40 34', T, 2.6) + c(44, 44, 12, C, 2.8) +
    c(66, 44, 11, '#E63946', 2.8) + c(66, 39, 4, T, 0) +
    p('M56 58 Q64 50 72 58 L68 76 H58 Z', G, 2.6) +
    p('M24 54 Q50 82 76 54 L72 86 H28 Z', W, 3) +
    l(30, 66, 70, 66, 2, '#C89B75'),

  /* ---------- G2_U09 豆 / 玉米 ---------- */
  bean_pods:
    p('M18 30 Q34 22 52 34 Q38 50 18 44 Q12 36 18 30 Z', T, 3) +
    c(28, 36, 4, D, 0) + c(38, 35, 4, D, 0) + c(46, 36, 4, D, 0) +
    p('M52 64 Q68 54 84 66 Q70 82 52 78 Q46 72 52 64 Z', D, 3) +
    c(62, 70, 4, T, 0) + c(72, 69, 4, T, 0) + c(80, 69, 4, T, 0),

  /* ---------- G3_U03 刷子 / 梳子 ---------- */
  hairbrush:
    p('M30 22 Q50 14 70 22 L66 48 Q50 56 34 48 Z', W, 3) +
    r(32, 46, 36, 10, 3, G, 2.6) +
    Array.from({ length: 7 }, (_, i) => l(36 + i * 5, 56, 36 + i * 5, 68, 2.4, B)).join('') +
    l(38, 30, 62, 30, 2, '#C89B75'),

  /* ---------- G3_U06 商店 / 商店购物袋 ---------- */
  store_bag:
    p('M24 36 H76 L72 84 H28 Z', C, 3) +
    p('M36 38 V28 Q36 18 50 18 Q64 18 64 28 V38', 'none', 3) +
    p('M50 50 L54 60 L65 61 L57 68 L59 79 L50 73 L41 79 L43 68 L35 61 L46 60 Z', G, 2),

  /* ---------- G3_U07 地点 / 地图 ---------- */
  place_pin:
    p('M50 14 Q28 14 28 38 Q28 60 50 86 Q72 60 72 38 Q72 14 50 14 Z', C, 3) +
    c(50, 38, 11, M, 2.8) +
    c(50, 38, 5, B, 0) +
    p('M20 86 H80', 'none', 2.4, 2.4),

  /* ---------- G3_U13 汉堡 / 零食 ---------- */
  snack_chips:
    p('M30 22 H70 L74 84 H26 Z', G, 3) +
    p('M30 22 Q50 30 70 22', 'none', 2.2, 2.2) +
    c(50, 50, 13, M, 2.6) +
    p('M42 50 Q48 42 54 48 Q60 42 58 52 Q52 60 42 50 Z', C, 2) +
    t('SNACK', 50, 74, 11, D),

  /* ---------- G4_U01 学科 / 书本 ---------- */
  subject_books:
    r(18, 26, 18, 56, 2, C, 2.8) + r(40, 20, 18, 62, 2, B, 2.8) + r(62, 30, 18, 52, 2, T, 2.8) +
    l(23, 40, 31, 40, 2, M) + l(45, 34, 53, 34, 2, M) + l(67, 44, 75, 44, 2, M) +
    t('ABC', 49, 66, 11, M),

  /* ---------- G4_U01 考试 / 试卷 ---------- */
  exam_paper:
    r(22, 14, 56, 72, 3, M, 3) +
    l(32, 30, 68, 30, 2, Y) +
    l(32, 42, 58, 42, 2, Y) + l(32, 54, 64, 54, 2, Y) +
    p('M36 70 L45 78 L62 60', 'none', 4, T) +
    t('A+', 76, 30, 16, C),

  /* ---------- G4_U01 问题 / 问号气泡 ---------- */
  question_bubble:
    p('M20 26 Q20 16 32 16 H68 Q80 16 80 26 V58 Q80 68 68 68 H44 L28 82 V68 Q20 66 20 58 Z', G, 3) +
    t('?', 50, 56, 42, S),

  /* ---------- G4_U01 答案 / 答题纸 ---------- */
  answer_sheet:
    r(20, 14, 60, 72, 3, M, 3) +
    t('100', 50, 44, 26, C) +
    l(30, 56, 70, 56, 2, Y) + l(30, 66, 70, 66, 2, Y) +
    c(72, 78, 9, T, 2.4) + p('M68 78 L71 81 L76 74', 'none', 2.4, M),

  /* ---------- G4_U01 操场 / 健身房 ---------- */
  gym_dumbbell:
    l(20, 50, 80, 50, 7, S) +
    r(14, 32, 14, 36, 3, D, 3) + r(72, 32, 14, 36, 3, D, 3) +
    r(28, 38, 10, 24, 2, B, 2.6) + r(62, 38, 10, 24, 2, B, 2.6),

  /* ---------- G4_U04 车站 / 机场 ---------- */
  airport:
    p('M14 58 L86 48 L70 60 L52 62 L40 84 L32 62 Z', B, 3) +
    p('M60 40 L86 48 L60 54 Z', M, 2.6) +
    r(18, 18, 12, 44, 1, G, 2.6) +
    p('M14 18 H34 L30 26 H18 Z', C, 2.6) +
    l(24, 32, 24, 40, 2, S),

  /* ---------- G4_U04 火车站 / 站台 ---------- */
  train_station:
    r(10, 14, 80, 13, 2, B, 2.6) + t('STATION', 50, 24, 9, M) +
    p('M16 38 H68 Q76 38 76 48 V68 H16 Z', C, 3) +
    r(22, 44, 14, 10, 2, M, 2.2) + r(42, 44, 14, 10, 2, M, 2.2) +
    c(26, 70, 5, S, 0) + c(66, 70, 5, S, 0) +
    l(12, 82, 88, 82, 3, W),

  /* ---------- G4_U05 国家 / 旗帜 ---------- */
  flag_country:
    l(26, 14, 26, 88, 4, W) +
    p('M26 20 Q48 12 66 22 Q78 28 86 20 V52 Q76 60 66 52 Q48 42 26 52 Z', C, 3) +
    c(50, 36, 7, G, 2) +
    p('M50 30 L52 34 L57 35 L53 38 L54 43 L50 40 L46 43 L47 38 L43 35 L48 34 Z', G, 1.8),

  /* ---------- G4_U06 电脑 / 屏幕 ---------- */
  screen_device:
    r(16, 16, 68, 68, 8, D, 3) +
    r(22, 24, 56, 44, 3, B, 2.6) +
    p('M30 40 L42 50 L30 60', 'none', 3, M) + l(48, 60, 70, 60, 3, M) +
    c(50, 78, 3, M, 0),

  /* ---------- G4_U07 电影 / 动画片 ---------- */
  cartoon_tv:
    r(12, 22, 76, 54, 6, C, 3) +
    r(20, 28, 52, 42, 4, M, 2.6) +
    c(38, 44, 3.4, S, 0) + c(56, 44, 3.4, S, 0) +
    p('M38 56 Q47 64 56 56', 'none', 2.6, S) +
    r(78, 32, 8, 14, 2, G, 2.4) + l(72, 78, 80, 86, 3, S) + l(80, 78, 72, 86, 3, S),

  /* ---------- G4_U08 空气 / 微风 ---------- */
  breeze_flag:
    l(24, 16, 24, 88, 4, W) +
    p('M24 24 Q44 16 60 24 Q70 30 82 22 L82 46 Q68 54 58 46 Q42 38 24 48 Z', T, 3) +
    p('M34 64 Q52 58 70 64', 'none', 2.6, B) +
    p('M40 74 Q56 68 76 74', 'none', 2.4, B),

  /* ---------- G4_U15 头盔 / 安全带 ---------- */
  seatbelt:
    p('M16 84 L84 16', 'none', 12, B) +
    r(52, 44, 20, 18, 4, G, 3) +
    r(58, 49, 8, 8, 2, D, 2) +
    c(20, 82, 6, S, 0) + c(84, 14, 6, S, 0),

  /* ---------- G4_U16 国王 / 王冠 ---------- */
  king_crown:
    p('M18 70 L24 32 L40 48 L50 22 L60 48 L76 32 L82 70 Z', G, 3) +
    r(18, 68, 64, 12, 3, G, 3) +
    c(50, 44, 5, C, 2) + c(32, 50, 3.5, B, 0) + c(68, 50, 3.5, B, 0) +
    l(88, 36, 88, 82, 3, S) + p('M82 30 H94 L91 40 H85 Z', C, 2.2),

  /* ---------- G4_U16 王后 / 王冠头饰 ---------- */
  queen_tiara:
    p('M16 64 L26 30 L42 50 L50 22 L58 50 L74 30 L84 64 Z', '#E9C46A', 3) +
    l(16, 70, 84, 70, 4, C) +
    c(50, 34, 4, C, 2) + c(32, 42, 3, T, 0) + c(68, 42, 3, T, 0) +
    p('M28 78 Q50 92 72 78', 'none', 2.4, W),

  /* ---------- G4_U16 王子 / 小皇冠佩剑 ---------- */
  prince_crown:
    p('M24 62 L30 36 L44 50 L50 28 L56 50 L70 36 L76 62 Z', G, 3) +
    l(22, 68, 78, 68, 4, G) +
    l(84, 26, 84, 84, 3, S) + l(78, 76, 90, 76, 3, S) +
    c(50, 46, 3.5, C, 0),

  /* ---------- G4_U16 公主 / 头饰魔法棒 ---------- */
  princess_tiara:
    p('M22 58 L30 34 L44 48 L50 24 L56 48 L70 34 L78 58 Z', '#E9C46A', 3) +
    l(20, 64, 80, 64, 4, C) +
    p('M70 76 L88 56', 'none', 3, S) +
    p('M88 46 L91 53 L99 55 L93 60 L94 68 L88 64 L81 68 L83 60 L77 55 L85 53 Z', G, 2),

  /* ---------- G5_U05 广场 / 喷泉 ---------- */
  town_square:
    c(50, 66, 22, B, 3) +
    c(50, 60, 8, M, 2.6) +
    p('M50 52 V34', 'none', 4, S) +
    p('M38 34 Q50 22 62 34 Q50 44 38 34 Z', T, 2.6) +
    l(20, 88, 80, 88, 3, '#8C5A3C') +
    p('M30 56 Q34 46 34 56', 'none', 2.4, M),

  /* ---------- G5_U05 地址 / 门牌 ---------- */
  address_plate:
    r(22, 16, 56, 74, 3, W, 3) +
    r(32, 26, 36, 18, 3, G, 2.8) +
    t('12', 50, 41, 16, S) +
    c(64, 62, 3, S, 0) +
    r(30, 54, 32, 30, 2, '#B57850', 2.4) +
    l(36, 58, 56, 58, 2, '#E0B894'),

  /* ---------- G5_U05 邻居 / 两栋房子 ---------- */
  neighbor_houses:
    p('M10 46 L30 28 L50 46 V84 H10 Z', C, 3) + r(22, 58, 14, 26, 1, M, 2.4) +
    p('M50 42 L70 24 L90 42 V84 H50 Z', B, 3) + r(62, 56, 14, 28, 1, M, 2.4) +
    l(46, 84, 46, 50, 2, W) +
    c(34, 50, 3, G, 0) + c(74, 48, 3, G, 0),

  /* ---------- G5_U07 气候 / 温度计地球 ---------- */
  climate:
    c(50, 52, 26, B, 3) +
    p('M28 40 Q50 30 72 40 M28 64 Q50 74 72 64 M50 26 V78', 'none', 2.2, M) +
    l(78, 24, 78, 64, 6, M) + c(78, 70, 10, C, 2.6) +
    l(78, 46, 78, 70, 3, C),

  /* ---------- G5_U08 太空 / 星系 ---------- */
  galaxy:
    c(48, 52, 22, B, 3) +
    c(42, 45, 5, T, 0) + c(58, 58, 7, D, 0) +
    p('M14 62 Q50 34 86 58 Q50 82 14 62 Z', 'none', 3, G) +
    c(20, 22, 2.5, G, 0) + c(80, 18, 3, G, 0) + c(86, 80, 2.5, G, 0),

  /* ---------- G5_U09 修理工 / 扳手 ---------- */
  mechanic:
    p('M22 78 L62 38', 'none', 9, Y) +
    p('M58 22 Q68 16 76 24 Q84 32 78 42 L68 32 Z', Y, 3) +
    p('M16 84 Q12 76 18 70 L30 82 Q24 88 16 84 Z', Y, 3) +
    c(44, 60, 6, B, 0),

  /* ---------- G5_U09 建筑工 / 锤子 ---------- */
  builder:
    l(36, 80, 62, 34, 6, W) +
    r(56, 20, 32, 14, 3, D, 3) +
    r(14, 66, 34, 16, 2, C, 2.6) + r(20, 48, 34, 16, 2, G, 2.6) +
    l(24, 74, 38, 74, 1.8, M) + l(30, 56, 44, 56, 1.8, M),

  /* ---------- G5_U09 工程师 / 安全帽图纸 ---------- */
  engineer:
    p('M18 58 Q18 28 50 28 Q82 28 82 58 Z', G, 3) +
    r(12, 56, 76, 9, 3, G, 3) +
    r(22, 68, 56, 20, 2, M, 2.6) +
    l(30, 74, 46, 74, 2, B) + l(30, 80, 58, 80, 2, B) +
    p('M58 72 L70 72 L70 84', 'none', 2, B),

  /* ---------- G5_U10 庆祝 / 彩纸 ---------- */
  celebration_confetti:
    p('M22 78 L62 38', 'none', 8, C) +
    p('M56 24 Q68 18 78 26 Q86 34 78 46 L68 36 Z', G, 3) +
    c(28, 26, 3.5, B, 0) + c(46, 18, 3.5, T, 0) + c(72, 58, 3.5, C, 0) +
    c(36, 42, 3, G, 0) + c(60, 62, 3, B, 0) +
    p('M24 54 L30 48 M40 64 L46 58', 'none', 2.4, T),

  /* ---------- G5_U13 竹子 ---------- */
  bamboo:
    l(34, 20, 34, 88, 8, D) + l(64, 14, 64, 88, 8, T) +
    l(30, 40, 38, 40, 2, M) + l(30, 62, 38, 62, 2, M) +
    l(60, 36, 68, 36, 2, M) + l(60, 60, 68, 60, 2, M) +
    p('M34 34 Q16 24 14 38 Q26 44 34 34 Z', D, 2.4) +
    p('M64 30 Q84 20 88 34 Q76 44 64 30 Z', T, 2.4),

  /* ---------- G5_U13 草原 ---------- */
  grassland:
    r(6, 20, 88, 68, 8, '#BFE3C8', 3) +
    c(74, 36, 11, G, 2.6) +
    Array.from({ length: 8 }, (_, i) => p(`M${14 + i * 10} 82 Q${12 + i * 10} 64 ${18 + i * 10} 60 Q${20 + i * 10} 72 ${14 + i * 10} 82`, T, 2)).join('') +
    p('M16 86 Q50 78 84 86', 'none', 2.4, D),

  /* ---------- G5_U15 音乐会 / 舞台 ---------- */
  concert_stage:
    r(12, 18, 76, 48, 3, D, 3) +
    r(18, 26, 18, 32, 2, B, 2.6) + r(64, 26, 18, 32, 2, B, 2.6) +
    c(27, 38, 5, M, 0) + c(73, 38, 5, M, 0) +
    p('M46 30 V52', 'none', 3, G) + c(46, 28, 5, G, 2.4) +
    p('M8 74 Q50 64 92 74 V88 H8 Z', C, 3),

  /* ---------- G6_U09 章节 / 书签 ---------- */
  chapter_bookmark:
    r(20, 16, 60, 68, 4, B, 3) +
    r(26, 22, 48, 56, 2, M, 2.4) +
    p('M36 22 V66 L44 58 L52 66 V22', C, 2.6) +
    l(58, 38, 68, 38, 2, Y) + l(58, 46, 68, 46, 2, Y) +
    t('Ch.1', 50, 80, 11, G),

  /* ---------- G6_U09 小说 / 封面 ---------- */
  novel_cover:
    r(20, 12, 60, 76, 4, C, 3) +
    r(26, 18, 48, 64, 2, '#F3E2C7', 2.4) +
    c(50, 40, 14, B, 2.6) +
    l(34, 66, 66, 66, 2.4, C) + l(38, 72, 62, 72, 2, C),
  /* ---------- G6_U09 诗 / 羽毛笔 ---------- */
  poem_quill:
    r(18, 38, 48, 46, 3, M, 3) +
    l(26, 50, 58, 50, 2, Y) + l(26, 58, 54, 58, 2, Y) + l(26, 66, 48, 66, 2, Y) +
    p('M84 12 Q64 30 56 52 L70 62 Q80 38 84 12 Z', G, 3) +
    p('M56 52 L46 76 L70 62 Z', M, 2.6),

  /* ---------- G6_U09 标题 / 标题条 ---------- */
  title_label:
    p('M12 32 H88 L80 50 L88 68 H12 L20 50 Z', G, 3) +
    t('Aa', 50, 57, 28, S) +
    l(24, 24, 76, 24, 2, C) + l(24, 76, 76, 76, 2, C),

  /* ---------- G6_U13 隧道 ---------- */
  tunnel:
    p('M8 84 Q22 24 50 24 Q78 24 92 84 Z', '#8C5A3C', 3) +
    p('M32 84 Q32 48 50 48 Q68 48 68 84 Z', S, 3) +
    p('M36 84 Q36 54 50 54 Q64 54 64 84 Z', M, 0) +
    l(12, 84, 30, 84, 4, Y) + l(70, 84, 88, 84, 4, Y),

  /* ---------- G6_U13 交通 / 红绿灯 ---------- */
  traffic_light:
    r(32, 12, 36, 70, 6, D, 3) +
    c(50, 28, 9, C, 2.4) + c(50, 48, 9, G, 2.4) + c(50, 68, 9, T, 2.4) +
    l(50, 82, 50, 92, 4, S) + l(32, 92, 68, 92, 3, S),

  /* ---------- G6_U13 旅程 / 行李与路 ---------- */
  journey:
    r(24, 30, 52, 46, 5, B, 3) +
    r(38, 20, 24, 12, 3, W, 2.6) +
    l(38, 44, 38, 64, 2, M) + l(62, 44, 62, 64, 2, M) +
    p('M14 88 Q34 76 50 88 Q66 100 86 86', 'none', 3, G),

  /* ---------- G6_U15 杂志 ---------- */
  magazine:
    r(18, 12, 64, 76, 3, C, 3) +
    r(24, 18, 52, 36, 2, B, 2.4) +
    c(50, 36, 11, G, 2) +
    l(24, 62, 76, 62, 2.4, M) + l(24, 70, 68, 70, 2, M) + l(24, 78, 58, 78, 2, M) +
    t('NO.1', 74, 22, 9, M),

  /* ---------- G6_U15 文章 / 报纸 ---------- */
  article:
    r(12, 16, 76, 68, 2, M, 3) +
    r(18, 22, 40, 26, 2, Y, 2.2) +
    l(64, 24, 84, 24, 2.4, S) + l(64, 32, 84, 32, 2, S) + l(64, 40, 78, 40, 2, S) +
    l(18, 58, 46, 58, 2.2, S) + l(18, 64, 46, 64, 2.2, S) + l(18, 70, 42, 70, 2.2, S) +
    l(54, 58, 84, 58, 2.2, S) + l(54, 64, 84, 64, 2.2, S) + l(54, 70, 78, 70, 2.2, S)
};

/* 覆盖 CONCRETE_MAP：只列出需要脱离原共用模板的词。
   class 已在 word_icons_extra.js 里单独修成 blackboard，不在这里重复。 */
const DEDUP_MAP = {
  // G1_U05
  head: 'head_side',
  // G1_U05 face 保留 tpl_face
  leg: 'leg',
  // G1_U06 schoolbag 保留 tpl_backpack
  bag: 'handbag',
  // G1_U06 pencil 保留 tpl_pencil
  pen: 'pen',
  // G1_U09 apple 保留 tpl_apple
  fruit: 'fruit_basket',
  // G1_U10 panda 保留 tpl_panda
  animal: 'animal_paw',
  // G2_U03 dress 保留 tpl_dress
  skirt: 'skirt',
  // G2_U03 pants 保留 tpl_pants
  shorts: 'shorts',
  // G2_U04 sun 保留 tpl_sun
  sunny: 'sunny',
  windy: 'windy',
  rainy: 'rainy',
  // G2_U04 cloud 保留 tpl_cloud
  sky: 'sky',
  // G2_U09 carrot 保留 tpl_carrot
  vegetable: 'vegetable_basket',
  // G2_U09 corn 保留 tpl_corn
  bean: 'bean_pods',
  // G3_U03 comb 保留 tpl_comb
  brush: 'hairbrush',
  // G3_U06 shop 保留 tpl_shop
  store: 'store_bag',
  // G3_U07 map 保留 tpl_map
  place: 'place_pin',
  // G3_U13 hamburger 保留 tpl_hamburger
  snack: 'snack_chips',
  // G4_U01 lesson 保留 tpl_blackboard
  subject: 'subject_books',
  test: 'exam_paper',
  question: 'question_bubble',
  answer: 'answer_sheet',
  // G4_U01 playground 保留 tpl_playground
  gym: 'gym_dumbbell',
  // G4_U04 airport 保留 tpl_airport，station 拆成火车站台
  station: 'train_station',
  // G4_U05 mountain 保留 tpl_mountain
  country: 'flag_country',
  // G4_U06 computer 保留 tpl_computer
  screen: 'screen_device',
  // G4_U07 movie 保留 tpl_cinema
  cartoon: 'cartoon_tv',
  // G4_U08 air 保留 tpl_wind_swirl
  breeze: 'breeze_flag',
  // G4_U15 helmet 保留 tpl_helmet
  seatbelt: 'seatbelt',
  // G4_U16 castle 保留 tpl_castle
  king: 'king_crown',
  queen: 'queen_tiara',
  prince: 'prince_crown',
  princess: 'princess_tiara',
  // G5_U05 center 保留 tpl_city
  square: 'town_square',
  // G5_U05 building 保留 tpl_house
  address: 'address_plate',
  neighbor: 'neighbor_houses',
  // G5_U07 sunshine 保留 tpl_sun
  climate: 'climate',
  // G5_U08 rocket 保留 tpl_rocket
  space: 'galaxy',
  // G5_U09 三个词都从 tpl_worker 拆出
  mechanic: 'mechanic',
  builder: 'builder',
  engineer: 'engineer',
  // G5_U10 lantern 保留 tpl_lantern
  celebration: 'celebration_confetti',
  // G5_U13 grass 保留 tpl_grass
  bamboo: 'bamboo',
  grassland: 'grassland',
  // G5_U15 stage 保留 tpl_microphone
  concert: 'concert_stage',
  // G6_U09 book 保留 tpl_book
  chapter: 'chapter_bookmark',
  novel: 'novel_cover',
  poem: 'poem_quill',
  title: 'title_label',
  // G6_U13 road 保留 tpl_road
  tunnel: 'tunnel',
  traffic: 'traffic_light',
  journey: 'journey',
  // G6_U15 两词都从 tpl_book 拆出
  magazine: 'magazine',
  article: 'article'
};

module.exports = { DEDUP_ICONS, DEDUP_MAP };

});

__def("word_art_v1", function (module, exports, require) {
/* 由 preview/word-art.js 机械转成 CommonJS，供小程序 require。
   改插画请改 preview/ 里的样张源文件，再跑 node scripts/sync-word-art.js 重新生成。 */
/* 小芽英语 · 抽象词情境插画（样张用）
 *
 * 现有 word_svg_factory 对抽象词用 weak_* 通用徽章，导致：
 *   hello / meet / please 共用 handshake（握手）
 *   hi / bye 共用 wave_hand（挥手）
 *   sit / stop / begin / practice / rest … 78 词共用 action_gear（播放按钮）
 *   full / tired / dirty / strong … 56 词共用 prism_gem（五边形）
 * 这里为样张 30 词里有歧义的重画，风格与现有工厂一致：
 *   120×120 viewBox · 奶油底圆角方 + 内圆 · #3B2618 墨线勾边 · 零渐变 · 平涂
 * 画面取自词库例句语境（如 please = "Help me, please."）。
 * 仅覆盖样张，不动 miniprogram 源码。
 */
(function (root) {
  var S = '#3B2618';

  function enc(inner) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' + inner + '</svg>';
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    var str = unescape(encodeURIComponent(svg));
    var out = '';
    for (var block = 0, cc, i = 0, map = chars;
      str.charAt(i | 0) || ((map = '='), i % 1);
      out += map.charAt(63 & (block >> (8 - (i % 1) * 8)))) {
      cc = str.charCodeAt((i += 3 / 4));
      block = (block << 8) | cc;
    }
    return 'data:image/svg+xml;base64,' + out;
  }

  /* 外框：tint 浅底圆角方 + 米白内圆 */
  function frame(tintLight, body) {
    return '<rect x="4" y="4" width="112" height="112" rx="28" fill="' + tintLight + '"/>' +
      '<circle cx="60" cy="60" r="45" fill="#FFFDF7"/>' + body;
  }

  /* 简笔小人：头 + 肩。cy 为头心，肩底落在 cy+34 */
  function person(cx, cy, tint, r) {
    r = r || 13;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + tint + '" stroke="' + S + '" stroke-width="3"/>' +
      '<path d="M' + (cx - 19) + ' ' + (cy + 34) + 'c0-11 8-19 19-19s19 8 19 19" fill="' + tint + '" stroke="' + S +
      '" stroke-width="3" stroke-linecap="round"/>';
  }

  /* 对话泡：x0..x1 横向范围，y0 顶，尾巴朝左下 */
  function bubble(x0, y0, w, h, inner) {
    var x1 = x0 + w, y1 = y0 + h, r = 9;
    return '<path d="M' + (x0 + r) + ' ' + y0 + 'H' + (x1 - r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r +
      'V' + (y1 - r) + 'a' + r + ' ' + r + ' 0 0 1-' + r + ' ' + r + 'H' + (x0 + 20) + 'l-9 9v-9h-' + (11 - r) +
      'a' + r + ' ' + r + ' 0 0 1-' + r + '-' + r + 'V' + (y0 + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + '-' + r + 'z" ' +
      'fill="#FFF" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>' + inner;
  }

  /* 星星：中心 cx,cy，半径 r */
  function star(cx, cy, r, fill, sw) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rr = i % 2 ? r * 0.46 : r;
      pts.push((cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1));
    }
    return '<path d="M' + pts.join('L') + 'z" fill="' + fill + '" stroke="' + S + '" stroke-width="' + (sw || 2.6) + '" stroke-linejoin="round"/>';
  }

  /* 心：中心 cx,cy，尺寸 s（半宽约 1.02s） */
  function heart(cx, cy, s, fill, sw) {
    var h = s * 0.52, d = s * 0.44;
    return '<path d="M' + cx + ' ' + (cy + s * 0.95) +
      'C' + (cx - s * 1.3) + ' ' + (cy + s * 0.1) + ' ' + (cx - s * 1.02) + ' ' + (cy - s * 0.78) + ' ' + (cx - h) + ' ' + (cy - s * 0.78) +
      'a' + h + ' ' + h + ' 0 0 1 ' + h + ' ' + d +
      'a' + h + ' ' + h + ' 0 0 1 ' + h + ' -' + d +
      'c' + (s * 0.5) + ' 0 ' + (s * 0.78) + ' ' + (s * 0.88) + ' ' + (-h) + ' ' + (s * 1.73) + 'z" ' +
      'fill="' + fill + '" stroke="' + S + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round"/>';
  }

  var A = {
    /* 你好 · "Hello! Nice to meet you." —— 一个人举手挥动 + 对话泡。
       原图用握手：握手语义偏「见面/言和」，且与 meet / please 三词撞图 */
    hello: frame('#FDEBD3',
      bubble(52, 10, 54, 28,
        '<path d="M66 19v9M78 19v9M90 19v9" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round"/>') +
      person(34, 68, '#F4A261') +
      '<path d="M48 88l12-22" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="62" cy="62" r="7" fill="#F4A261" stroke="' + S + '" stroke-width="3"/>' +
      '<path d="M70 52c3-3 7-3 10 0" fill="none" stroke="' + S + '" stroke-width="2.8" stroke-linecap="round"/>'),

    /* 嗨 · "Hi! How are you today?" —— 两个人互相挥手。
       原图与 bye 共用 wave_hand，两词无法区分 */
    hi: frame('#FDEBD3',
      person(28, 70, '#F4A261') +
      person(92, 70, '#2A9D8F') +
      '<path d="M42 90L48 64" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="50" cy="58" r="6" fill="#F4A261" stroke="' + S + '" stroke-width="3"/>' +
      '<path d="M78 90L72 64" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="70" cy="58" r="6" fill="#2A9D8F" stroke="' + S + '" stroke-width="3"/>' +
      '<path d="M43 48c3-4 8-4 11 0M66 48c3-4 8-4 11 0" fill="none" stroke="' + S + '" stroke-width="2.8" stroke-linecap="round"/>'),

    /* 再见 · "Bye! See you tomorrow." —— 一个人挥手 + 门，表达「离开」。
       原图与 hi 共用 wave_hand */
    bye: frame('#FCE4DC',
      '<rect x="18" y="22" width="30" height="70" rx="6" fill="#E8D5B7" stroke="' + S + '" stroke-width="3"/>' +
      '<circle cx="41" cy="58" r="3" fill="' + S + '"/>' +
      person(72, 68, '#E76F51') +
      '<path d="M87 88l11-22" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="100" cy="62" r="7" fill="#E76F51" stroke="' + S + '" stroke-width="3"/>' +
      '<path d="M106 52c3-3 7-3 10 0" fill="none" stroke="' + S + '" stroke-width="2.8" stroke-linecap="round"/>'),

    /* 见面 · "Glad to meet you!" —— 两个人面对面，中间一颗星表示「相遇」。
       原图用握手，与 hello / please 撞图 */
    meet: frame('#D9EDE8',
      person(30, 68, '#2A9D8F') +
      person(90, 68, '#F4A261') +
      star(60, 30, 12, '#F6C85F')),

    /* 请 · "Help me, please." —— 一个人举手求助 + 气泡里的问号。
       原图用握手，与 hello / meet 撞图，且与「请求」无关 */
    please: frame('#FBF0D4',
      bubble(54, 12, 52, 30,
        '<path d="M74 21a7 7 0 1 1 7 7v5" fill="none" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="81" cy="38" r="1.8" fill="' + S + '"/>') +
      person(32, 70, '#E9C46A') +
      '<path d="M47 90L40 52" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="39" cy="45" r="7" fill="#E9C46A" stroke="' + S + '" stroke-width="3"/>'),

    /* 谢谢 · "Thank you so much!" —— 对话泡里一颗心。
       原图只有一颗裸爱心，与 love 难以区分 */
    thank: frame('#FCE1E1',
      bubble(24, 14, 72, 44, heart(60, 30, 11, '#E63946', 2.6)) +
      '<path d="M40 76h40M40 89h26" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round"/>'),

    /* 爱 · "I love you, Mom." —— 双心。
       原图用 smile_badge 笑脸，与 19 个情感词共用 */
    love: frame('#FDEBD3',
      heart(48, 62, 20, '#E63946', 3) +
      heart(84, 40, 11, '#F4A261', 2.6)),

    /* 也 · "I like it, too." —— 两个人各说一颗相同的心，表达「我也是」。
       原图用 link_knot（绳结），与词义无关，且与 15 个连词共用。
       早先用过「两圆 + 等号」，读起来是「相等」而不是「也」，已弃用 */
    too: frame('#FDEBD3',
      heart(30, 34, 9, '#E63946', 2.6) +
      heart(90, 34, 9, '#E63946', 2.6) +
      person(30, 72, '#2A9D8F') +
      person(90, 72, '#F4A261')),

    /* 名字 · "What is your name?" —— 带横线的名牌。
       原图是信封，与「名字」不对应 */
    name: frame('#D9EDE8',
      '<path d="M50 34v-7a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v7" fill="none" stroke="' + S + '" stroke-width="3"/>' +
      '<rect x="18" y="34" width="84" height="58" rx="10" fill="#FFF" stroke="' + S + '" stroke-width="3"/>' +
      '<circle cx="40" cy="63" r="12" fill="#2A9D8F" stroke="' + S + '" stroke-width="2.8"/>' +
      '<path d="M62 54h28M62 71h18" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round"/>')
  };

  var uri = {};
  Object.keys(A).forEach(function (k) { uri[k] = enc(A[k]); });

  module.exports = { uri: uri, keys: Object.keys(A) };
})(typeof window !== 'undefined' ? window : globalThis);

});

__def("word_art_v2", function (module, exports, require) {
/* 由 preview/word-art-v2.js 机械转成 CommonJS，供小程序 require。
   改插画请改 preview/ 里的样张源文件，再跑 node scripts/sync-word-art.js 重新生成。 */
if (!String.prototype.padStart) {
  String.prototype.padStart = function (n, p) {
    var s = String(this);
    p = p === undefined ? ' ' : String(p);
    while (s.length < n) s = p + s;
    return s;
  };
}
/* 小芽英语 · 插画 v2（样张阶段，未接入 miniprogram）
 *
 * 三档处理：
 *   keep   保留现有 word_svg_factory 输出
 *   badge  抽象词 → 首字母徽章（226 词）
 *   redraw 情境插画（按模板族参数化生成）
 *
 * 模板族：
 *   space  空间介词 15 词 —— 盒子 + 球，参数=球的位置与箭头方向
 *   cube   几何 3 词      —— 立方体，参数=高亮部位
 *   face   情绪/状态 25 词 —— 脸谱，参数=眉/眼/嘴 + 附加符号
 *   action 动作 11 词（G1/G2 优先）—— 逐词手绘
 *
 * 风格与现有工厂一致：120×120 · 奶油底圆角方 + 米白内圆 · #3B2618 墨线 · 零渐变 · 平涂
 */
(function (root) {
  var S = '#3B2618';

  function enc(inner) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' + inner + '</svg>';
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    var str = unescape(encodeURIComponent(svg));
    var out = '';
    for (var block = 0, cc, i = 0, map = chars;
      str.charAt(i | 0) || ((map = '='), i % 1);
      out += map.charAt(63 & (block >> (8 - (i % 1) * 8)))) {
      cc = str.charCodeAt((i += 3 / 4));
      block = (block << 8) | cc;
    }
    return 'data:image/svg+xml;base64,' + out;
  }

  /* tint 提亮成浅底 */
  function light(hex) {
    if (!hex || hex[0] !== '#' || hex.length !== 7) return '#EEF2F8';
    var n = parseInt(hex.slice(1), 16);
    var f = function (v) { return Math.round(v + (255 - v) * 0.82); };
    return '#' + [f((n >> 16) & 255), f((n >> 8) & 255), f(n & 255)]
      .map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
  }

  function frame(tint, body) {
    return '<rect x="4" y="4" width="112" height="112" rx="28" fill="' + light(tint) + '"/>' +
      '<circle cx="60" cy="60" r="45" fill="#FFFDF7"/>' + body;
  }

  /* ── 徽章字母色 ──
     浅 tint 直接用，对比只有 1.45–2.7:1（#F6C85F on #FEF6DC）。
     保持色相与饱和度、只降亮度，迭代到 4.5:1 为止；深 tint 原样返回。
     早先试过「混墨色」，浅蓝被压成灰、浅黄压成棕，色相身份丢了，已弃用。 */
  function hex2rgb(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgb2hex(r, g, b) {
    return '#' + [r, g, b].map(function (v) {
      return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    }).join('');
  }
  function relLum(hex) {
    var c = hex2rgb(hex).map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var x = relLum(a), y = relLum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    var l = (mx + mn) / 2, h = 0, s = 0;
    if (mx !== mn) {
      var d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hsl2rgb(h, s, l) {
    if (s === 0) { var v = l * 255; return [v, v, v]; }
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    var f = function (t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
  }
  function deep(hex) {
    if (!hex || hex[0] !== '#' || hex.length !== 7) return '#3B2618';
    var bg = light(hex);
    if (contrast(hex, bg) >= 4.5) return hex;
    var c = hex2rgb(hex);
    var hsl = rgb2hsl(c[0], c[1], c[2]);
    var L = hsl[2];
    for (var i = 0; i < 40; i++) {
      L = Math.max(0.1, L - 0.02);
      var out = rgb2hex.apply(null, hsl2rgb(hsl[0], hsl[1], L));
      if (contrast(out, bg) >= 4.5) return out;
      if (L <= 0.1) break;
    }
    return '#3B2618';
  }

  /* ══════════ 徽章：抽象词兜底 ══════════
     只放首字母时，同字母 + 同词库 tint 的词会撞成一张图（226 词只剩 124 张唯一图），
     一个单元里出现 3 个 T 开头的词就全一样。改成「首字母 … 末字母」后升到 206 张，
     而且首尾字母正好是孩子拼写时最先抓住的两个位置，与四阶「挖空 → 全拼」同一套锚点逻辑。 */
  /* 首尾撞车的例外：last / lost 同在 G4「过去时间标志词」这一关，首尾都是 L…T，
     同屏出现孩子分不出。这两个词改用「首字母 + 第二个字母」，L-A / L-O 一眼可分。
     名单由 scripts/sync-word-art.js 算出来写进 word_art_sets.js 的 SECOND，
     运行时通过 useSecond 传进来，不在这里硬编码。 */
  /* 第二个字符怎么取：
       'last'   末字母（默认，T…G 这种首尾锚点，最好认）
       'second' 第二个字母（首尾撞车时用，L-A / L-O）
       'len'    词长（连第二个字母都撞时才用，W…4 / W…7）
     名单由 scripts/sync-word-art.js 两轮算出来写进 word_art_sets.js。 */
  function badgeUri(word, tint, token, mode) {
    var t = tint || '#4B5563';
    var w = String(word || '').toLowerCase();
    var ink = deep(t);
    var FONT = 'Arial Rounded MT Bold,SF Pro Rounded,Helvetica Neue,Arial,sans-serif';
    var body;

    /* token 模式：词库自带 2–3 字缩写（MON / JAN / 1st）时直接用它，
       星期、月份、序数词在同一个单元里，只有缩写能彼此分开。 */
    var tok = token ? String(token).trim() : '';
    if (tok && tok.length >= 2 && tok.length <= 3) {
      body =
        '<text x="60" y="63" text-anchor="middle" dominant-baseline="central" ' +
        'font-family="' + FONT + '" font-size="' + (tok.length >= 3 ? 34 : 42) + '" ' +
        'font-weight="500" fill="' + ink + '">' + tok.toUpperCase() + '</text>';
      return enc(
        '<rect x="4" y="4" width="112" height="112" rx="28" fill="' + light(t) + '"/>' +
        '<circle cx="60" cy="60" r="45" fill="#FFFDF7"/>' + body);
    }

    var a = (w[0] || '?').toUpperCase();
    var b = '';
    if (w.length > 1) {
      if (mode === 'len') b = String(w.length);
      else if (mode === 'second') b = w[1].toUpperCase();
      else b = w[w.length - 1].toUpperCase();
    }
    body =
      '<text x="' + (b ? 38 : 60) + '" y="63" text-anchor="middle" dominant-baseline="central" ' +
      'font-family="' + FONT + '" font-size="' + (b ? 46 : 58) + '" font-weight="500" fill="' + ink + '">' + a + '</text>';
    if (b) {
      body +=
        '<path d="M55 60h10" stroke="' + ink + '" stroke-width="3.2" stroke-linecap="round" opacity="0.4"/>' +
        '<text x="82" y="63" text-anchor="middle" dominant-baseline="central" ' +
        'font-family="' + FONT + '" font-size="46" font-weight="500" fill="' + ink + '">' + b + '</text>';
    }
    return enc(
      '<rect x="4" y="4" width="112" height="112" rx="28" fill="' + light(t) + '"/>' +
      '<circle cx="60" cy="60" r="45" fill="#FFFDF7"/>' + body);
  }

  /* ══════════ 空间族：盒子 + 球 ══════════ */
  function box(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' +
      (fill || '#FFF') + '" stroke="' + S + '" stroke-width="3"/>';
  }
  function ball(cx, cy, r, fill) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r || 11) + '" fill="' + (fill || '#F4A261') +
      '" stroke="' + S + '" stroke-width="3"/>';
  }
  function arrow(x1, y1, x2, y2, head) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    var h = head || 8;
    var p1 = (x2 - h * Math.cos(a - 0.5)) + ' ' + (y2 - h * Math.sin(a - 0.5));
    var p2 = (x2 - h * Math.cos(a + 0.5)) + ' ' + (y2 - h * Math.sin(a + 0.5));
    return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round" fill="none"/>' +
      '<path d="M' + p1 + 'L' + x2 + ' ' + y2 + 'L' + p2 + '" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  }

  var SPACE = {
    /* 球在盒子里 */
    in: function () { return box(34, 38, 52, 44) + ball(60, 60, 12); },
    /* 球在盒子上 */
    on: function () { return box(34, 52, 52, 36) + ball(60, 41, 12); },
    /* 球在盒子下 */
    under: function () { return box(34, 30, 52, 36) + ball(60, 79, 12); },
    /* 球在盒子后：盒子压住球的一半 */
    behind: function () { return ball(47, 52, 19) + box(48, 46, 44, 44, '#E8D5B7'); },
    /* 球在盒子旁（近） */
    near: function () {
      return box(22, 40, 32, 40) + ball(92, 60, 11) +
        '<circle cx="61" cy="60" r="2.4" fill="' + S + '"/><circle cx="69" cy="60" r="2.4" fill="' + S + '"/><circle cx="77" cy="60" r="2.4" fill="' + S + '"/>';
    },
    /* 球在盒子前：球压住盒子 */
    front: function () { return box(28, 34, 44, 40, '#E8D5B7') + ball(78, 66, 13); },
    /* 紧挨着 */
    next: function () { return box(30, 38, 38, 44) + ball(80, 60, 11) + arrow(88, 60, 100, 60, 6); },
    /* 在旁边 */
    beside: function () { return box(26, 38, 38, 44) + ball(77, 60, 12); },
    /* 在上方（悬空） */
    above: function () { return box(40, 66, 40, 24) + ball(60, 34, 13); },
    /* 越过：球在上方 + 弧形箭头 */
    over: function () {
      var a = ' fill="none" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round"';
      return box(34, 62, 52, 28) + ball(60, 36, 12) +
        '<path d="M18 54C24 34 34 22 47 19"' + a + '/>' +
        '<path d="M73 19C86 22 96 34 102 52"' + a + '/>' +
        '<path d="M93 47L102 53L105 42" stroke-linejoin="round"' + a + '/>';
    },
    /* 进入：箭头指向盒内 */
    into: function () { return box(42, 38, 48, 44) + ball(24, 60, 11) + arrow(34, 60, 52, 60, 7); },
    /* 出来：箭头指向盒外 */
    out: function () { return box(30, 38, 48, 44) + ball(92, 60, 11) + arrow(72, 60, 84, 60, 6); },
    /* 向上 */
    up: function () { return ball(60, 74, 13) + arrow(60, 58, 60, 28, 9); },
    /* 向下 */
    down: function () { return ball(60, 46, 13) + arrow(60, 62, 60, 92, 9); },
    /* 向后 */
    back: function () { return ball(80, 60, 13) + arrow(66, 60, 30, 60, 9); }
  };

  /* ══════════ 几何族：立方体 + 高亮 ══════════ */
  /* 等轴立方体：cx/cy 为顶面菱形中心，w 半宽，h 半高，d 侧棱长 */
  function iso(cx, cy, w, h, d, cTop, cLeft, cRight) {
    var st = '" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>';
    return '<path d="M' + cx + ' ' + (cy - h) + 'L' + (cx + w) + ' ' + cy + 'L' + cx + ' ' + (cy + h) + 'L' + (cx - w) + ' ' + cy + 'z" fill="' + cTop + st +
      '<path d="M' + (cx - w) + ' ' + cy + 'L' + cx + ' ' + (cy + h) + 'V' + (cy + h + d) + 'L' + (cx - w) + ' ' + (cy + d) + 'z" fill="' + cLeft + st +
      '<path d="M' + (cx + w) + ' ' + cy + 'L' + cx + ' ' + (cy + h) + 'V' + (cy + h + d) + 'L' + (cx + w) + ' ' + (cy + d) + 'z" fill="' + cRight + st;
  }

  function isoCube(hl) {
    /* piece：一整块 + 被切下的一小块，虚线表示切下来 */
    if (hl === 'piece') {
      return iso(44, 60, 21, 11, 23, '#FFF', '#E8D5B7', '#D9C2A0') +
        '<path d="M66 59L75 50" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 6"/>' +
        iso(88, 36, 12, 6.5, 13, '#F6C85F', '#F4A261', '#E08B4A');
    }
    var body = iso(60, 44, 34, 18, 36, '#FFF',
      hl === 'side' ? '#F4A261' : '#E8D5B7',
      hl === 'corner' ? '#F4A261' : '#D9C2A0');
    if (hl === 'corner') {
      body += '<circle cx="60" cy="62" r="7" fill="#F6C85F" stroke="' + S + '" stroke-width="2.6"/>';
    }
    return body;
  }
  var CUBE = {
    piece: function () { return isoCube('piece'); },
    corner: function () { return isoCube('corner'); },
    side: function () { return isoCube('side'); }
  };

  /* ══════════ 情绪族：脸谱 ══════════ */
  function faceBase(tint) {
    return '<circle cx="60" cy="62" r="33" fill="' + tint + '" stroke="' + S + '" stroke-width="3"/>';
  }
  /* 眉：dir = -1 下垂（难过） 0 平 1 上挑（生气） */
  function brows(dir, dy) {
    var y = 46 + (dy || 0);
    var l1 = dir === -1 ? y + 5 : (dir === 1 ? y - 5 : y);
    var l2 = dir === -1 ? y - 2 : (dir === 1 ? y + 2 : y);
    return '<path d="M40 ' + l1 + 'L52 ' + l2 + '" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M80 ' + l1 + 'L68 ' + l2 + '" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>';
  }
  function eyes(kind) {
    if (kind === 'closed') {
      return '<path d="M41 58c3 4 9 4 12 0M67 58c3 4 9 4 12 0" fill="none" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round"/>';
    }
    if (kind === 'squint') {
      return '<path d="M41 60h11M68 60h11" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>';
    }
    if (kind === 'wide') {
      return '<circle cx="46" cy="58" r="6" fill="#FFF" stroke="' + S + '" stroke-width="2.8"/>' +
        '<circle cx="74" cy="58" r="6" fill="#FFF" stroke="' + S + '" stroke-width="2.8"/>' +
        '<circle cx="46" cy="58" r="2.4" fill="' + S + '"/><circle cx="74" cy="58" r="2.4" fill="' + S + '"/>';
    }
    return '<circle cx="46" cy="59" r="3.6" fill="' + S + '"/><circle cx="74" cy="59" r="3.6" fill="' + S + '"/>';
  }
  function mouth(kind) {
    if (kind === 'smile') return '<path d="M46 74c5 7 23 7 28 0" fill="none" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>';
    if (kind === 'bigsmile') return '<path d="M44 72c5 12 27 12 32 0z" fill="#FFF" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>';
    if (kind === 'frown') return '<path d="M46 80c5-7 23-7 28 0" fill="none" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>';
    if (kind === 'flat') return '<path d="M48 78h24" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>';
    if (kind === 'o') return '<ellipse cx="60" cy="78" rx="6" ry="7" fill="#FFF" stroke="' + S + '" stroke-width="3"/>';
    if (kind === 'yawn') return '<ellipse cx="60" cy="80" rx="9" ry="11" fill="#FFF" stroke="' + S + '" stroke-width="3"/>';
    if (kind === 'wavy') return '<path d="M44 78c4-5 8 5 12 0s8 5 12 0 6 3 8 1" fill="none" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round"/>';
    if (kind === 'zigzag') return '<path d="M44 78l5-5 5 5 5-5 5 5 5-5 5 5" fill="none" stroke="' + S + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
    return '';
  }
  function extra(kind) {
    if (kind === 'zzz') {
      return '<path d="M81 29h12l-12 12h12" fill="none" stroke="' + S + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M93 17h8l-8 8h8" fill="none" stroke="' + S + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    if (kind === 'sweat') {
      return '<path d="M88 26c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" fill="#8EC5E8" stroke="' + S + '" stroke-width="2.6" stroke-linejoin="round"/>';
    }
    if (kind === 'sweat2') {
      return '<path d="M84 24c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z" fill="#8EC5E8" stroke="' + S + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M97 24c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z" fill="#8EC5E8" stroke="' + S + '" stroke-width="2.4" stroke-linejoin="round"/>';
    }
    if (kind === 'hand') {
      return '<path d="M92 18c5 0 8 4 8 9v12c0 4-3 7-8 7s-8-3-8-7V27c0-5 3-9 8-9z" fill="#F4A261" stroke="' + S + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M88 26v8M92 24v10M96 26v8" stroke="' + S + '" stroke-width="2.2" stroke-linecap="round"/>';
    }
    if (kind === 'tear') {
      return '<path d="M46 68c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z" fill="#8EC5E8" stroke="' + S + '" stroke-width="2.4" stroke-linejoin="round"/>';
    }
    if (kind === 'spark') {
      return '<path d="M90 24l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8z" fill="#F6C85F" stroke="' + S + '" stroke-width="2.4" stroke-linejoin="round"/>';
    }
    if (kind === 'steam') {
      return '<path d="M84 22c4 4-4 8 0 12M94 20c4 4-4 8 0 12" fill="none" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>';
    }
    if (kind === 'heart') {
      return '<path d="M92 40c-7-5-10-9-10-13a5 5 0 0 1 10-2.5A5 5 0 0 1 102 27c0 4-3 8-10 13z" fill="#E63946" stroke="' + S + '" stroke-width="2.4" stroke-linejoin="round"/>';
    }
    if (kind === 'shush') {
      return '<rect x="55" y="63" width="10" height="29" rx="5" fill="#F4A261" stroke="' + S + '" stroke-width="2.8"/>';
    }
    if (kind === 'dots') {
      return '<path d="M60 31c4.5 0 7 3 7 6s-2.5 6-7 6-7-3-7-6 2.5-6 7-6z" fill="#8C6D46" stroke="' + S + '" stroke-width="2"/>' +
        '<circle cx="36" cy="68" r="5" fill="#8C6D46" stroke="' + S + '" stroke-width="2"/>' +
        '<circle cx="84" cy="66" r="4.2" fill="#8C6D46" stroke="' + S + '" stroke-width="2"/>';
    }
    if (kind === 'bolt') {
      return '<path d="M90 20l-9 15h8l-5 13 12-17h-8z" fill="#F6C85F" stroke="' + S + '" stroke-width="2.6" stroke-linejoin="round"/>';
    }
    if (kind === 'warn') {
      return '<path d="M90 18l14 24H76z" fill="#F6C85F" stroke="' + S + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M90 27v8" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="90" cy="39" r="1.8" fill="' + S + '"/>';
    }
    if (kind === 'shield') {
      return '<path d="M90 18l13 5v10c0 8-5 14-13 17-8-3-13-9-13-17V23z" fill="#8EC5E8" stroke="' + S + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M84 32l4 4 8-8" fill="none" stroke="' + S + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    if (kind === 'check') {
      return '<circle cx="91" cy="31" r="13" fill="#18B26B" stroke="' + S + '" stroke-width="2.8"/>' +
        '<path d="M85 31l4 4 8-9" fill="none" stroke="#FFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    if (kind === 'arm') {
      return '<path d="M76 64c0-11 6-18 14-18s13 6 13 13c0 5-3 9-8 10" fill="#F4A261" stroke="' + S + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<circle cx="97" cy="46" r="7.5" fill="#F4A261" stroke="' + S + '" stroke-width="2.8"/>' +
        '<path d="M80 60c2-6 7-8 12-6" fill="none" stroke="' + S + '" stroke-width="2.6" stroke-linecap="round"/>';
    }
    /* 怒火：angry 用火苗，frustrated 保留蒸汽，两词不再撞图 */
    if (kind === 'flame') {
      return '<path d="M90 17C96 24 100 29 100 35a10 10 0 0 1-20 0c0-4 2-7 4-9 .5 2.5 1.5 4 3 4.5C87 26 88.5 21 90 17z" fill="#F4A261" stroke="' + S + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M90 33c2.5 3 4 5 4 7a4 4 0 0 1-8 0c0-2 1.5-4 4-7z" fill="#F6C85F" stroke="' + S + '" stroke-width="2"/>';
    }
    /* 害怕：小幽灵。afraid 原与 worried 共用单汗滴，两词难分 */
    if (kind === 'ghost') {
      return '<path d="M90 17c-8 0-13 6-13 14v13l4-3 4.5 3 4.5-3 4.5 3 4.5-3 4 3V31c0-8-5-14-13-14z" fill="#FFF" stroke="' + S + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<circle cx="85" cy="29" r="2.2" fill="' + S + '"/><circle cx="95" cy="29" r="2.2" fill="' + S + '"/>';
    }
    if (kind === 'flower') {
      var s = '';
      for (var i = 0; i < 5; i++) {
        var a = (i * 72 - 90) * Math.PI / 180;
        s += '<circle cx="' + (89 + Math.cos(a) * 6.5).toFixed(1) + '" cy="' + (30 + Math.sin(a) * 6.5).toFixed(1) +
          '" r="4.6" fill="#F28482" stroke="' + S + '" stroke-width="2.2"/>';
      }
      return s + '<circle cx="89" cy="30" r="4" fill="#F6C85F" stroke="' + S + '" stroke-width="2.2"/>';
    }
    return '';
  }

  /* 情绪/状态词 → 脸谱参数 */
  var FACE = {
    tired:        { tint: '#E9C46A', brow: 0,  eye: 'closed', mouth: 'flat',     ex: 'zzz' },
    excited:      { tint: '#F4A261', brow: 0,  eye: 'wide',   mouth: 'bigsmile', ex: 'spark' },
    worried:      { tint: '#E9C46A', brow: -1, eye: 'dot',    mouth: 'wavy',     ex: 'sweat' },
    nervous:      { tint: '#E9C46A', brow: -1, eye: 'wide',   mouth: 'zigzag',   ex: 'sweat2' },
    upset:        { tint: '#E76F51', brow: -1, eye: 'dot',    mouth: 'frown',    ex: 'tear' },
    proud:        { tint: '#F4A261', brow: 0,  eye: 'closed', mouth: 'smile',    ex: 'spark' },
    lazy:         { tint: '#D9C2A0', brow: 0,  eye: 'squint', mouth: 'yawn',     ex: '' },
    serious:      { tint: '#B8A99A', brow: 0,  eye: 'dot',    mouth: 'flat',     ex: '' },
    sad:          { tint: '#9DB4C0', brow: -1, eye: 'dot',    mouth: 'frown',    ex: 'tear' },
    lonely:       { tint: '#9DB4C0', brow: -1, eye: 'dot',    mouth: 'frown',    ex: '' },
    frustrated:   { tint: '#E76F51', brow: 1,  eye: 'dot',    mouth: 'zigzag',   ex: 'steam' },
    surprised:    { tint: '#F4A261', brow: 0,  eye: 'wide',   mouth: 'o',        ex: '' },
    disappointed: { tint: '#B8A99A', brow: -1, eye: 'squint', mouth: 'frown',    ex: '' },
    grateful:     { tint: '#F4A261', brow: 0,  eye: 'closed', mouth: 'smile',    ex: 'heart' },
    angry:        { tint: '#E63946', brow: 1,  eye: 'dot',    mouth: 'frown',    ex: 'flame' },
    afraid:       { tint: '#9DB4C0', brow: -1, eye: 'wide',   mouth: 'wavy',     ex: 'ghost' },
    polite:       { tint: '#F4A261', brow: 0,  eye: 'dot',    mouth: 'smile',    ex: 'hand' },
    gentle:       { tint: '#F28482', brow: 0,  eye: 'closed', mouth: 'smile',    ex: 'flower' },
    dirty:        { tint: '#D9C2A0', brow: 0,  eye: 'dot',    mouth: 'flat',     ex: 'dots' },
    strong:       { tint: '#F4A261', brow: 0,  eye: 'dot',    mouth: 'smile',    ex: 'arm' },
    quiet:        { tint: '#B8A99A', brow: 0,  eye: 'dot',    mouth: 'flat',     ex: 'shush' },
    tidy:         { tint: '#8EC5E8', brow: 0,  eye: 'dot',    mouth: 'smile',    ex: 'check' },
    safe:         { tint: '#8EC5E8', brow: 0,  eye: 'dot',    mouth: 'smile',    ex: 'shield' },
    dangerous:    { tint: '#E76F51', brow: 1,  eye: 'dot',    mouth: 'flat',     ex: 'warn' },
    active:       { tint: '#F4A261', brow: 0,  eye: 'wide',   mouth: 'smile',    ex: 'bolt' }
  };

  /* 身体部件画在脸上；符号标记放右上角白底徽章。
     早先符号直接压在脸的边缘，62px 下糊成一团；现在脸缩到左下（scale .85），
     徽章与脸留 5px 间隙，用白底圆 + 墨线把「脸」和「符号」明确分成两组。 */
  var ON_FACE = { tear: 1, shush: 1, arm: 1, dots: 1 };
  function faceArt(w, tint) {
    var c = FACE[w];
    if (!c) return null;
    var face = '<g transform="translate(0,13.3) scale(0.85)">' +
      faceBase(c.tint) + brows(c.brow) + eyes(c.eye) + mouth(c.mouth) +
      (ON_FACE[c.ex] ? extra(c.ex) : '') + '</g>';
    var badge = '';
    if (c.ex && !ON_FACE[c.ex]) {
      badge = '<circle cx="87" cy="31" r="17" fill="#FFFDF7" stroke="' + S + '" stroke-width="2.6"/>' +
        '<g transform="translate(15,7) scale(0.8)">' + extra(c.ex) + '</g>';
    }
    return enc(frame(c.tint, face + badge));
  }

  /* ══════════ 动作族：G1 / G2 优先 ══════════ */
  /* 简笔人：头 + 躯干 + 四肢，关节坐标可调 */
  function person(hx, hy, tint, limbs) {
    var r = 10;
    var s = '<circle cx="' + hx + '" cy="' + hy + '" r="' + r + '" fill="' + tint + '" stroke="' + S + '" stroke-width="3"/>';
    s += '<path d="M' + hx + ' ' + (hy + r) + 'v22" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>';
    limbs.forEach(function (l) {
      s += '<path d="M' + l[0] + ' ' + l[1] + 'L' + l[2] + ' ' + l[3] + (l.length > 4 ? 'L' + l[4] + ' ' + l[5] : '') +
        '" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    });
    return s;
  }

  var ACTION = {
    /* 坐：人坐在椅子上 */
    sit: function () {
      return '<path d="M48 30V94M48 62H76V94" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        person(64, 28, '#F4A261', [[64, 44, 74, 56], [64, 58, 84, 60, 84, 90]]);
    },
    /* 打开：门向外打开 */
    open: function () {
      return '<rect x="38" y="24" width="38" height="72" rx="4" fill="#E8D5B7" stroke="' + S + '" stroke-width="3"/>' +
        '<path d="M38 24L22 34v52l16 10z" fill="#F4A261" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="30" cy="60" r="2.6" fill="' + S + '"/>';
    },
    /* 去：人 + 向前箭头 */
    go: function () {
      return person(40, 40, '#F4A261', [[40, 50, 28, 62], [40, 50, 54, 58], [40, 66, 30, 86], [40, 66, 50, 86]]) +
        arrow(68, 60, 96, 60, 9);
    },
    /* 跑：前倾 + 摆臂 + 速度线 */
    run: function () {
      return person(58, 34, '#F4A261', [[58, 46, 42, 54], [58, 46, 76, 40], [58, 64, 44, 72, 36, 88], [58, 64, 72, 74, 66, 90]]) +
        '<path d="M20 44h14M16 58h14M20 72h12" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>';
    },
    /* 跳：离地 + 弧线 */
    jump: function () {
      return person(60, 26, '#F4A261', [[60, 38, 44, 26], [60, 38, 76, 26], [60, 54, 46, 68], [60, 54, 74, 68]]) +
        '<path d="M34 92c8-8 44-8 52 0" fill="none" stroke="' + S + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/>';
    },
    /* 走：直立迈步 */
    walk: function () {
      return person(58, 30, '#F4A261', [[58, 42, 46, 54], [58, 42, 70, 54], [58, 60, 46, 78, 40, 92], [58, 60, 68, 76, 76, 92]]) +
        '<path d="M22 92h76" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>';
    },
    /* 玩：人 + 球 */
    play: function () {
      /* 球上原来有两道横纹，62px 下读作「禁止」符号；改成高光球 + 抛物线 + 地面影子 */
      return person(40, 38, '#F4A261', [[40, 50, 28, 62], [40, 50, 58, 40], [40, 66, 30, 88], [40, 66, 50, 88]]) +
        '<path d="M60 42c5-9 13-12 21-10" fill="none" stroke="' + S + '" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 6"/>' +
        '<circle cx="86" cy="34" r="12" fill="#E76F51" stroke="' + S + '" stroke-width="3"/>' +
        '<path d="M80 28c2-3 5-4 8-3" fill="none" stroke="#FFF" stroke-width="2.6" stroke-linecap="round"/>' +
        '<ellipse cx="86" cy="84" rx="13" ry="4" fill="#E8D5B7"/>';
    },
    /* 停止：手掌 + 红八角 */
    stop: function () {
      return '<path d="M44 30h32l14 14v32l-14 14H44L30 76V44z" fill="#E63946" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="42" y="52" width="36" height="16" rx="3" fill="#FFF" stroke="' + S + '" stroke-width="2.6"/>';
    },
    /* 打扫：人 + 扫帚 */
    clean: function () {
      return person(44, 34, '#F4A261', [[44, 46, 32, 58], [44, 46, 62, 52], [44, 64, 36, 86], [44, 64, 52, 86]]) +
        '<path d="M62 52L84 82" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M76 80l14 6-6 12-14-6z" fill="#E9C46A" stroke="' + S + '" stroke-width="2.8" stroke-linejoin="round"/>';
    },
    /* 游泳：人在水里 */
    swim: function () {
      return '<circle cx="46" cy="44" r="10" fill="#F4A261" stroke="' + S + '" stroke-width="3"/>' +
        '<path d="M54 48L92 40" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M56 50L80 58" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M16 70c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0" fill="none" stroke="#2A9D8F" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M16 86c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0" fill="none" stroke="#2A9D8F" stroke-width="3.4" stroke-linecap="round"/>';
    },
    /* 飞：鸟 + 弧线 */
    fly: function () {
      return '<path d="M30 62c10-14 24-14 30 0 6-14 20-14 30 0-10 4-20 8-30 8s-20-4-30-8z" fill="#F4A261" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M20 88c14-10 34-12 52-6" fill="none" stroke="' + S + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 7"/>';
    }
  };

  function actionArt(w) {
    var f = ACTION[w];
    return f ? enc(frame('#FDEBD3', f())) : null;
  }

  /* ══════════ 汇总 ══════════ */
  var uri = {};
  Object.keys(SPACE).forEach(function (k) { uri[k] = enc(frame('#FDEBD3', SPACE[k]())); });
  Object.keys(CUBE).forEach(function (k) { uri[k] = enc(frame('#FDEBD3', CUBE[k]())); });
  Object.keys(FACE).forEach(function (k) { uri[k] = faceArt(k); });
  Object.keys(ACTION).forEach(function (k) { uri[k] = actionArt(k); });

  module.exports = {
    uri: uri,
    badgeUri: badgeUri,
    families: {
      space: Object.keys(SPACE),
      cube: Object.keys(CUBE),
      face: Object.keys(FACE),
      action: Object.keys(ACTION)
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);

});

__def("word_art_v3", function (module, exports, require) {
/* 由 preview/word-art-v3.js 机械转成 CommonJS，供小程序 require。
   改插画请改 preview/ 里的样张源文件，再跑 node scripts/sync-word-art.js 重新生成。 */
if (!String.prototype.padStart) {
  String.prototype.padStart = function (n, p) {
    var s = String(this);
    p = p === undefined ? ' ' : String(p);
    while (s.length < n) s = p + s;
    return s;
  };
}
/* 小芽英语 · 插画 v3（样张阶段，由 scripts/sync-word-art.js 转成小程序模块）
 *
 * 接 v2 的 redraw 桶剩余 68 词：G3 10 / G4 14 / G5 20 / G6 24。
 * 这些词原来挂的是 action_gear（齿轮）与 runner（跑步人）两个通用模板 ——
 * twice、advice、therefore 旁边放一个齿轮，等于没有插画。
 *
 * 分诊原则：这一批全部有可画的具象物，不降级成徽章。
 *   agree / disagree  → 两个对勾 / 两个反向箭头
 *   compare           → 天平
 *   therefore 类逻辑词 → 箭头与因果节点
 * 抽象到画不出诚实图形的词（already / still / especially）留在徽章档，不进本文件。
 *
 * 风格与 v2 完全一致：120×120 · 奶油底圆角方 + 米白内圆 · #3B2618 墨线
 * · stroke 2.2–4.4 圆头 · 零渐变 · 平涂 · 颜色写死属性。
 */
(function (root) {
  var S = '#3B2618';      /* 墨线 */
  var SKIN = '#F4A261';   /* 肤色 / 木色 */
  var RED = '#E76F51';    /* 砖红 */
  var TEAL = '#2A9D8F';   /* 青绿（主行动色） */
  var GOLD = '#E9C46A';   /* 赤金 */
  var SAND = '#E8D5B7';   /* 沙 */
  var BLUE = '#8EC5E8';   /* 天青 */
  var CREAM = '#FFFDF7';  /* 米白 */
  var FONT = 'Arial Rounded MT Bold,SF Pro Rounded,Helvetica Neue,Arial,sans-serif';

  function enc(inner) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' + inner + '</svg>';
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    var str = unescape(encodeURIComponent(svg));
    var out = '';
    for (var block = 0, cc, i = 0, map = chars;
      str.charAt(i | 0) || ((map = '='), i % 1);
      out += map.charAt(63 & (block >> (8 - (i % 1) * 8)))) {
      cc = str.charCodeAt((i += 3 / 4));
      block = (block << 8) | cc;
    }
    return 'data:image/svg+xml;base64,' + out;
  }

  /* tint 提亮成浅底，与 v2 同一套算法 */
  function light(hex) {
    if (!hex || hex[0] !== '#' || hex.length !== 7) return '#EEF2F8';
    var n = parseInt(hex.slice(1), 16);
    var f = function (v) { return Math.round(v + (255 - v) * 0.82); };
    return '#' + [f((n >> 16) & 255), f((n >> 8) & 255), f(n & 255)]
      .map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
  }

  function frame(tint, body) {
    return '<rect x="4" y="4" width="112" height="112" rx="28" fill="' + light(tint) + '"/>' +
      '<circle cx="60" cy="60" r="45" fill="#FFFDF7"/>' + body;
  }

  /* ── 基础件（与 v2 同款，本模块自带一份，避免跨文件依赖） ── */

  /* 简笔人：头 + 躯干 + 四肢；limbs 每项 [x1,y1,x2,y2,(x3,y3)] */
  function person(hx, hy, tint, limbs) {
    var r = 10;
    var s = '<circle cx="' + hx + '" cy="' + hy + '" r="' + r + '" fill="' + tint +
      '" stroke="' + S + '" stroke-width="3"/>';
    s += '<path d="M' + hx + ' ' + (hy + r) + 'v22" stroke="' + S +
      '" stroke-width="3.4" stroke-linecap="round"/>';
    limbs.forEach(function (l) {
      s += '<path d="M' + l[0] + ' ' + l[1] + 'L' + l[2] + ' ' + l[3] +
        (l.length > 4 ? 'L' + l[4] + ' ' + l[5] : '') +
        '" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    });
    return s;
  }

  /* 箭头：直线 + 实心三角头，头始终落在 (x2,y2) */
  function arrow(x1, y1, x2, y2, head) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    var h = head || 8;
    var p1 = [x2 - h * Math.cos(a) + h * 0.55 * Math.sin(a), y2 - h * Math.sin(a) - h * 0.55 * Math.cos(a)];
    var p2 = [x2 - h * Math.cos(a) - h * 0.55 * Math.sin(a), y2 - h * Math.sin(a) + h * 0.55 * Math.cos(a)];
    return '<path d="M' + x1 + ' ' + y1 + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
      '" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + 'L' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) +
      'L' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) + 'z" fill="' + TEAL +
      '" stroke="' + S + '" stroke-width="2" stroke-linejoin="round"/>';
  }

  function ball(cx, cy, r, fill) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill +
      '" stroke="' + S + '" stroke-width="3"/>' +
      '<path d="M' + (cx - r * 0.4) + ' ' + (cy - r * 0.45) + 'c2-3 5-4 8-3" fill="none" stroke="#FFF"' +
      ' stroke-width="2.6" stroke-linecap="round"/>';
  }

  /* 张开的手：掌 + 四指 + 拇指，可整体旋转。
     早先用「圆角胶囊 + 三根短线」画手，62px 下三根线糊成一片，整只手读作香肠。
     改成先画四根手指、再用掌心盖住根部 —— 指缝自然出现，缩到 62px 仍能认出是手。
     rot 顺时针为正；默认手指朝上（-y），rot=90 时手指朝右。 */
  function hand(cx, cy, rot, fill) {
    var f = fill || SKIN;
    var s = '<g transform="translate(' + cx + ',' + cy + ') rotate(' + (rot || 0) + ')">';
    [[-11.5, 11], [-4, 15], [3.5, 14], [10.5, 10]].forEach(function (fg) {
      s += '<rect x="' + fg[0] + '" y="' + (-4 - fg[1]) + '" width="6.6" height="' + (fg[1] + 6) +
        '" rx="3.3" fill="' + f + '" stroke="' + S + '" stroke-width="2.4"/>';
    });
    s += '<rect x="-20" y="-2" width="7.2" height="15" rx="3.6" fill="' + f +
      '" stroke="' + S + '" stroke-width="2.4" transform="rotate(-30 -16.4 5.5)"/>';
    s += '<rect x="-14" y="-6" width="28" height="24" rx="10" fill="' + f +
      '" stroke="' + S + '" stroke-width="2.8"/>';
    return s + '</g>';
  }

  /* 握拳：掌 + 三个指节线 + 拇指，用于敲门 */
  function fist(cx, cy, rot, fill) {
    var f = fill || SKIN;
    var s = '<g transform="translate(' + cx + ',' + cy + ') rotate(' + (rot || 0) + ')">';
    s += '<rect x="-11" y="-10" width="22" height="23" rx="9" fill="' + f +
      '" stroke="' + S + '" stroke-width="2.8"/>';
    s += '<path d="M-6.5 -8v7M0 -8v7M6.5 -8v7" stroke="' + S +
      '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<rect x="-16.5" y="0" width="7.2" height="12" rx="3.6" fill="' + f +
      '" stroke="' + S + '" stroke-width="2.4" transform="rotate(-22 -13 6)"/>';
    return s + '</g>';
  }

  /* ══════════ G3 · 10 词 ══════════ */
  var G3 = {
    /* 开始：起跑虚线 + 发令旗 + 向前箭头 */
    begin: function () {
      return '<path d="M22 96h74" stroke="' + S + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 6"/>' +
        '<path d="M42 92V30" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M42 30l26 9-26 9z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.6" stroke-linejoin="round"/>' +
        arrow(66, 74, 98, 74, 9);
    },
    /* 练习：循环箭头 + 铅笔（反复写）
       早先箭头三角脱在圆外、指向也不对；改成「圆弧末端切向朝上」，
       铅笔缩进圆内，两者不再互相压。 */
    practice: function () {
      return '<path d="M74 35a27 27 0 1 0 13 25" fill="none" stroke="' + TEAL +
        '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M80 58l7-13 7 13z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M52 72l14-14 7 7-14 14z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M52 72l-4 9 10-3z" fill="' + S + '"/>';
    },
    /* 休息：躺椅 + 贴合靠背角度的斜靠垫
       靠垫原来用 rotate 摆，压住靠背线后糊成一团；改成按靠背方向直接算四边形。 */
    rest: function () {
      return '<path d="M28 74h58" stroke="' + S + '" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M28 74L44 40" stroke="' + S + '" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M36 74v16M80 74v16" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M27.7 66.1L39.9 43.3 52.3 49.9 40.1 72.7z" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M56 74h24" stroke="' + TEAL + '" stroke-width="3.4" stroke-linecap="round"/>';
    },
    /* 数数：算盘三档 */
    count: function () {
      var s = '<rect x="24" y="34" width="72" height="56" rx="8" fill="' + SAND +
        '" stroke="' + S + '" stroke-width="3.2"/>';
      [40, 60, 80].forEach(function (x) {
        s += '<path d="M' + x + ' 40v44" stroke="' + S + '" stroke-width="2.4"/>';
      });
      [[40, 46], [40, 58], [40, 70], [60, 50], [60, 62], [60, 74], [80, 44], [80, 56], [80, 68]]
        .forEach(function (b) {
          s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="6" fill="' + RED +
            '" stroke="' + S + '" stroke-width="2.2"/>';
        });
      return s;
    },
    /* 赢：奖杯 + 星 */
    win: function () {
      return '<path d="M42 26h36v16a18 18 0 0 1-36 0z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M42 32h-8a10 10 0 0 0 10 10" fill="none" stroke="' + S +
        '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M78 32h8a10 10 0 0 1-10 10" fill="none" stroke="' + S +
        '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M55 60h10v10H55z" fill="' + GOLD + '" stroke="' + S + '" stroke-width="3"/>' +
        '<rect x="44" y="70" width="32" height="10" rx="3" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M60 32l2.6 5.4 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.4-4.2 6-.8z" fill="' + CREAM +
        '" stroke="' + S + '" stroke-width="1.8" stroke-linejoin="round"/>';
    },
    /* 扔：人 + 球离手 + 抛物线 */
    throw: function () {
      return person(42, 36, SKIN, [[42, 48, 60, 34], [42, 48, 30, 60], [42, 68, 32, 88], [42, 68, 46, 88]]) +
        '<path d="M66 28c9-6 15-1 18 6" fill="none" stroke="' + S +
        '" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 6"/>' +
        ball(92, 30, 9, RED);
    },
    /* 接：双手上举接球（改用真正的手部构件，原来两只胶囊读作香肠） */
    catch: function () {
      return hand(36, 76, 22) + hand(84, 76, -22) +
        ball(60, 48, 14, RED) +
        '<path d="M44 26c6-5 12-5 18 0M62 22c6-5 12-5 18 0" fill="none" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 6"/>';
    },
    /* 搬：人 + 怀里抱箱子 */
    carry: function () {
      return person(42, 30, SKIN, [[42, 42, 58, 50], [42, 42, 28, 50], [42, 62, 34, 88], [42, 62, 50, 88]]) +
        '<rect x="56" y="42" width="38" height="30" rx="3" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M56 57h38" stroke="' + S + '" stroke-width="2.4"/>' +
        '<path d="M56 50h6M56 64h6" stroke="' + S + '" stroke-width="2.4" stroke-linecap="round"/>';
    },
    /* 拉：人后仰 + 绷直的绳 + 阻力线 */
    pull: function () {
      return person(38, 34, SKIN, [[38, 46, 58, 40], [38, 46, 26, 54], [38, 66, 28, 86], [38, 66, 46, 90]]) +
        '<path d="M58 40h34" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<rect x="90" y="24" width="10" height="32" rx="3" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.6"/>' +
        '<path d="M16 32h-8M14 44h-8" stroke="' + S + '" stroke-width="2.6" stroke-linecap="round"/>';
    },
    /* 推：人前倾、双手抵住箱子往前推（与 pull 的「后仰 + 绷绳」区分开） */
    push: function () {
      return person(30, 34, SKIN, [[30, 46, 54, 56], [30, 46, 18, 56], [30, 62, 26, 88], [30, 62, 44, 84]]) +
        '<rect x="54" y="52" width="36" height="34" rx="3" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M54 66h36" stroke="' + S + '" stroke-width="2.4"/>' +
        '<path d="M96 60h6M96 74h6" stroke="' + TEAL +
        '" stroke-width="2.8" stroke-linecap="round"/>';
    },
    /* 棍：一根带节疤的木棍 */
    stick: function () {
      return '<path d="M34 92L86 32" stroke="' + S + '" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M34 92L86 32" stroke="' + SAND + '" stroke-width="5.4" stroke-linecap="round"/>' +
        '<circle cx="72" cy="49" r="3" fill="' + S + '"/>' +
        '<circle cx="52" cy="72" r="2.6" fill="' + S + '"/>';
    }
  };

  /* ══════════ G4 · 14 词 ══════════ */
  var G4 = {
    /* 转弯：L 形路 + 右侧箭头 */
    turn: function () {
      var road = 'M36 98V58a22 22 0 0 1 22-22h30';
      return '<path d="' + road + '" fill="none" stroke="' + S + '" stroke-width="17" stroke-linecap="round"/>' +
        '<path d="' + road + '" fill="none" stroke="' + CREAM + '" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="' + road + '" fill="none" stroke="' + S +
        '" stroke-width="2.6" stroke-dasharray="6 8"/>' +
        '<path d="M92 26l12 10-12 10z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    /* 直走：笔直的路 + 顶部箭头 */
    straight: function () {
      var road = 'M60 100V34';
      return '<path d="' + road + '" fill="none" stroke="' + S + '" stroke-width="18" stroke-linecap="round"/>' +
        '<path d="' + road + '" fill="none" stroke="' + CREAM + '" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="' + road + '" fill="none" stroke="' + S +
        '" stroke-width="2.6" stroke-dasharray="6 8"/>' +
        '<path d="M48 30l12-16 12 16z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    /* 过马路：斑马线 + 走在上面的小人 */
    cross: function () {
      var s = '<rect x="14" y="54" width="92" height="26" rx="4" fill="#B9C4D2" stroke="' + S +
        '" stroke-width="2.6"/>';
      [22, 38, 54, 70, 86].forEach(function (x) {
        s += '<rect x="' + x + '" y="56" width="10" height="22" fill="' + CREAM +
          '" stroke="' + S + '" stroke-width="1.8"/>';
      });
      s += person(34, 28, SKIN, [[34, 40, 24, 50], [34, 40, 44, 50], [34, 58, 26, 78], [34, 58, 44, 78]]);
      return s;
    },
    /* 等：沙漏 */
    wait: function () {
      return '<path d="M42 24h36M42 96h36" stroke="' + S + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M46 24v8c0 12 14 16 14 28s-14 16-14 28v8h28V88c0-12-14-16-14-28s14-16 14-28v-8z" fill="' +
        CREAM + '" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M51 30c0 10 9 14 9 22 0-8 9-12 9-22z" fill="' + GOLD + '"/>' +
        '<path d="M51 90h18c0-8-9-10-9-16 0 6-9 8-9 16z" fill="' + GOLD + '"/>';
    },
    /* 旅行：行李箱 + 飞机
       侧视机身在这个尺寸下会跟行李箱挤成一团（上一版读作一条黄色鱼）；
       改成俯视飞机（机身 + 左右机翼 + 尾翼），与左下的行李箱彻底分开。 */
    travel: function () {
      return '<rect x="16" y="60" width="40" height="38" rx="5" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M28 60v-8a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v8" fill="none" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<path d="M16 74h40" stroke="' + S + '" stroke-width="2.4"/>' +
        '<rect x="76" y="18" width="9" height="44" rx="4.5" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.6"/>' +
        '<path d="M76 38L60 51v5l16-3z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M85 38l16 13v5l-16-3z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M76 56l-8 6v4l8-2z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M85 56l8 6v4l-8-2z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M80.5 26v30" stroke="' + S + '" stroke-width="1.6" opacity="0.5"/>';
    },
    /* 拜访：门 + 敲门的手
       原来那团橙色加几道射线认不出是手；换成握拳 + 三条敲击弧线。 */
    visit: function () {
      return '<rect x="28" y="22" width="42" height="76" rx="3" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<rect x="34" y="30" width="30" height="26" rx="2" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="2.4"/>' +
        '<circle cx="62" cy="64" r="3.2" fill="' + S + '"/>' +
        fist(86, 58, -14) +
        '<path d="M74 40l-5-6M82 36l-2-7M92 38l1-7" stroke="' + TEAL +
        '" stroke-width="2.6" stroke-linecap="round"/>';
    },
    /* 打电话：手机 + 声波 */
    call: function () {
      return '<rect x="36" y="20" width="34" height="62" rx="7" fill="' + S + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<rect x="40" y="28" width="26" height="46" rx="3" fill="' + BLUE + '"/>' +
        '<circle cx="53" cy="76" r="2.6" fill="' + CREAM + '"/>' +
        '<path d="M78 36a20 20 0 0 1 0 26M86 28a30 30 0 0 1 0 42" fill="none" stroke="' + TEAL +
        '" stroke-width="3.2" stroke-linecap="round"/>';
    },
    /* 发送：纸飞机 */
    send: function () {
      return '<path d="M18 60L102 24 72 100 58 70z" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M58 70L102 24" stroke="' + S + '" stroke-width="2.4"/>' +
        '<path d="M58 70l14 30" stroke="' + S + '" stroke-width="2.4"/>' +
        '<path d="M14 82h-6M18 92h-8" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>';
    },
    /* 收集：三张收藏卡 + 星 */
    collect: function () {
      return '<rect x="24" y="48" width="42" height="48" rx="4" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.8" transform="rotate(-11 45 72)"/>' +
        '<rect x="38" y="40" width="42" height="50" rx="4" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="2.8" transform="rotate(-3 59 65)"/>' +
        '<rect x="52" y="34" width="42" height="50" rx="4" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<path d="M73 43l3 6 6.6.9-4.8 4.6 1.2 6.6-6-3.3-6 3.3 1.2-6.6-4.8-4.6 6.6-.9z" fill="' + GOLD +
        '" stroke="' + S + '" stroke-width="1.8" stroke-linejoin="round"/>';
    },
    /* 扫：扫帚 + 地上灰堆
       原来杆子与帚头脱节、左下那条波浪线读作杂讯；改成杆头接进帚头，灰改成一个小土堆。 */
    sweep: function () {
      return '<path d="M34 20L64 54" stroke="' + S + '" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M62 52l16 8-12 34-18-6z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M58 70l16 6M54 82l16 6" stroke="' + S + '" stroke-width="2.2"/>' +
        '<path d="M20 94c1-8 8-11 13-5 5-7 13-3 14 5z" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    /* 折叠：叠好的三件衣服 */
    fold: function () {
      return '<rect x="24" y="74" width="70" height="18" rx="4" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<rect x="28" y="54" width="62" height="18" rx="4" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<rect x="32" y="34" width="54" height="18" rx="4" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<path d="M32 43h54M28 63h62M24 83h70" stroke="' + S +
        '" stroke-width="2" opacity="0.45"/>';
    },
    /* 试穿：衣架挂衣 + 立镜
       原来「帘子 + 衣架」两样叠在一起，衣架缩在帘子里读作一盏灯；改成衣架与立镜左右分开。 */
    try: function () {
      return '<path d="M44 30v-6" stroke="' + S + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="44" cy="21" r="3.4" fill="none" stroke="' + S + '" stroke-width="2.4"/>' +
        '<path d="M44 30L28 42h32z" fill="none" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M32 42h24l-2 32H34z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<ellipse cx="82" cy="58" rx="15" ry="21" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M74 50c2-4 5-6 8-6" fill="none" stroke="' + CREAM +
        '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M82 79v11M72 92h20" stroke="' + S +
        '" stroke-width="3" stroke-linecap="round"/>';
    },
    /* 跟随：一大一小两串脚印沿虚线同行
       原来只是几个双色椭圆，读作色块；改成「脚掌 + 脚趾」两件套，缩小也能认出是脚印。 */
    follow: function () {
      function foot(x, y, rot, sc, fill) {
        return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + sc + ')">' +
          '<ellipse cx="0" cy="3" rx="5.2" ry="7.6" fill="' + fill + '" stroke="' + S +
          '" stroke-width="2"/>' +
          '<ellipse cx="0" cy="-7.6" rx="4.4" ry="3.1" fill="' + fill + '" stroke="' + S +
          '" stroke-width="2"/>' +
          '</g>';
      }
      return '<path d="M28 98c16-12 42-46 64-74" fill="none" stroke="' + S +
        '" stroke-width="2.2" stroke-dasharray="3 8" opacity="0.4"/>' +
        foot(86, 30, 16, 1.35, TEAL) + foot(70, 50, -14, 1.35, TEAL) +
        foot(50, 74, 14, 1.05, SAND) + foot(38, 88, -12, 1.05, SAND);
    },
    /* 打碎：两半碎块 + 锯齿缝 + 碎片 */
    break: function () {
      return '<path d="M28 34h24l-6 12 8 10-6 24H28z" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M92 34H68l6 12-8 10 6 24h20z" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M56 88l7-5 2 7z" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M40 26l4 6M76 26l-4 6" stroke="' + S +
        '" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>';
    },
    /* 课间：铃 + 摇响的弧线 */
    recess: function () {
      return '<path d="M40 64a20 20 0 0 1 40 0v10l6 8H34l6-8z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M54 84a6 6 0 0 0 12 0" fill="none" stroke="' + S +
        '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M60 34V24" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M30 42l-7-7M90 42l7-7" stroke="' + TEAL +
        '" stroke-width="2.8" stroke-linecap="round"/>';
    }
  };

  /* ══════════ G5 · 20 词 ══════════ */
  var G5 = {
    /* 明白：灯泡 */
    understand: function () {
      return '<path d="M60 20a26 26 0 0 0-14 48v8h28v-8a26 26 0 0 0-14-48z" fill="' + GOLD +
        '" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M48 80h24M50 88h20" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M60 38v20M60 38l-7 7M60 38l7 7" fill="none" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    /* 搅拌：碗 + 打蛋器 */
    mix: function () {
      return '<path d="M26 60h68a34 34 0 0 1-68 0z" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M20 60h80" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M76 20L58 52" stroke="' + S + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M58 52c-9 5-9 14 0 17M58 52c9 5 9 14 0 17M58 52v17" fill="none" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round"/>';
    },
    /* 计划：清单（两项已勾，一项未勾） */
    plan: function () {
      var s = '<rect x="30" y="24" width="60" height="74" rx="6" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<rect x="46" y="18" width="28" height="12" rx="4" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.6"/>';
      [40, 58, 76].forEach(function (y, i) {
        s += '<rect x="40" y="' + y + '" width="10" height="10" rx="2" fill="' +
          (i < 2 ? TEAL : CREAM) + '" stroke="' + S + '" stroke-width="2.2"/>';
        if (i < 2) {
          s += '<path d="M42 ' + (y + 5) + 'l3 3 5-6" fill="none" stroke="' + CREAM +
            '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
        }
        s += '<path d="M58 ' + (y + 5) + 'h22" stroke="' + S +
          '" stroke-width="2.6" stroke-linecap="round"/>';
      });
      return s;
    },
    /* 打包：敞口行李箱 + 露出的衣物 */
    pack: function () {
      return '<path d="M26 48h68v44a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6z" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M26 48l8-24h52l8 24" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M26 48h68" stroke="' + S + '" stroke-width="2.8"/>' +
        '<rect x="38" y="30" width="20" height="13" rx="3" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.2"/>' +
        '<rect x="62" y="28" width="18" height="15" rx="3" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.2"/>' +
        '<path d="M36 64h48M36 80h48" stroke="' + CREAM +
        '" stroke-width="2.4" stroke-linecap="round"/>';
    },
    /* 到达：定位针 + 落点虚线 */
    arrive: function () {
      return '<path d="M60 22a22 22 0 0 0-22 22c0 16 22 38 22 38s22-22 22-38a22 22 0 0 0-22-22z" fill="' +
        RED + '" stroke="' + S + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<circle cx="60" cy="44" r="8" fill="' + CREAM + '" stroke="' + S + '" stroke-width="2.6"/>' +
        '<path d="M22 88h76" stroke="' + S +
        '" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 6"/>';
    },
    /* 住：房子 */
    stay: function () {
      return '<path d="M26 58L60 28l34 30" fill="none" stroke="' + S +
        '" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="M34 56v42h52V56" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="50" y="70" width="20" height="28" rx="2" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="2.6"/>' +
        '<rect x="40" y="62" width="9" height="9" rx="2" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2"/>';
    },
    /* 返回：U 形回转箭头 */
    return: function () {
      return '<path d="M42 96V52a20 20 0 0 1 40 0v20" fill="none" stroke="' + TEAL +
        '" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M72 66l10 14 10-14z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    /* 庆祝：派对帽 + 彩纸
       原来帽子太窄，读作圆锥或火箭；加宽帽身、补上帽檐与绶带。 */
    celebrate: function () {
      return '<path d="M38 92L60 28l22 64z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M46 70h28M42 82h36" stroke="' + S + '" stroke-width="2.4"/>' +
        '<circle cx="60" cy="24" r="5.5" fill="' + RED + '" stroke="' + S + '" stroke-width="2.2"/>' +
        '<path d="M24 44l6 6M96 46l-6 6M84 24h8M26 64h-8M22 30l5 5" stroke="' + TEAL +
        '" stroke-width="3" stroke-linecap="round"/>';
    },
    /* 打喷嚏：脸 + 张开的嘴 + 飞沫
       原来嘴角上扬、只有几个圆点，读作笑脸加装饰；改成张嘴 + 嘴边的冲击线。 */
    sneeze: function () {
      return '<circle cx="50" cy="58" r="26" fill="' + SKIN + '" stroke="' + S + '" stroke-width="3"/>' +
        '<path d="M37 52l9 3M62 52l-8 5" stroke="' + S + '" stroke-width="2.8" stroke-linecap="round"/>' +
        '<ellipse cx="56" cy="72" rx="6" ry="7" fill="' + S + '" stroke="' + S + '" stroke-width="2"/>' +
        '<path d="M66 74l6 4M68 66l7 1" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>' +
        '<circle cx="86" cy="38" r="3" fill="' + TEAL + '"/>' +
        '<circle cx="94" cy="50" r="4" fill="' + TEAL + '"/>' +
        '<circle cx="87" cy="62" r="3" fill="' + TEAL + '"/>' +
        '<circle cx="97" cy="72" r="2.6" fill="' + TEAL + '"/>';
    },
    /* 放松：吊床（与 rest 的躺椅区分开） */
    relax: function () {
      return '<path d="M24 28v66M96 28v66" stroke="' + S + '" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M24 42c14 32 58 32 72 0" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M24 42l-7-5M96 42l7-5" stroke="' + S + '" stroke-width="2.6" stroke-linecap="round"/>';
    },
    /* 锻炼：哑铃 */
    exercise: function () {
      return '<path d="M40 60h40" stroke="' + S + '" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="28" y="42" width="14" height="36" rx="5" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<rect x="78" y="42" width="14" height="36" rx="5" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<rect x="20" y="50" width="8" height="20" rx="3" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.6"/>' +
        '<rect x="92" y="50" width="8" height="20" rx="3" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.6"/>';
    },
    /* 选择：两张卡，左边打勾 */
    choose: function () {
      return '<rect x="20" y="34" width="36" height="52" rx="6" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<rect x="64" y="34" width="36" height="52" rx="6" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M30 58l6 7 11-14" fill="none" stroke="' + TEAL +
        '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M60 44v32" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 7" opacity="0.6"/>';
    },
    /* 赛跑：格子终点旗 + 冲刺的人 */
    race: function () {
      var s = '';
      for (var r = 0; r < 4; r++) {
        for (var c = 0; c < 2; c++) {
          if ((r + c) % 2 === 0) {
            s += '<rect x="' + (80 + c * 11) + '" y="' + (24 + r * 11) + '" width="11" height="11" fill="' + S + '"/>';
          }
        }
      }
      s += '<rect x="80" y="24" width="22" height="44" fill="none" stroke="' + S + '" stroke-width="2.6"/>';
      s += '<path d="M80 24V98" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>';
      s += person(44, 34, SKIN, [[44, 46, 28, 54], [44, 46, 60, 40], [44, 64, 30, 74, 24, 88], [44, 64, 56, 74, 50, 90]]);
      return s;
    },
    /* 创作：画布 + 画笔 */
    create: function () {
      return '<rect x="20" y="28" width="56" height="62" rx="5" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M28 78c8-16 18-6 26-22s12-4 16-12" fill="none" stroke="' + TEAL +
        '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M62 42l26-20 12 12-26 20z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M62 42l-7 13 13-3z" fill="' + RED + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    /* 设计：三角尺 + 铅笔 */
    design: function () {
      return '<path d="M24 94V36l58 58z" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M34 84V58l26 26z" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M74 30l20 20-8 8-20-20z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M74 30l-9-8 1 14z" fill="' + S + '"/>';
    },
    /* 浪费：垃圾桶 */
    waste: function () {
      return '<path d="M30 40h60l-6 56a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M24 34h72" stroke="' + S + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M50 34V24h20v10" fill="none" stroke="' + S + '" stroke-width="3"/>' +
        '<path d="M48 54v34M60 54v34M72 54v34" stroke="' + CREAM +
        '" stroke-width="2.8" stroke-linecap="round"/>';
    },
    /* 洗手：水龙头 + 水流 + 双手
       原来两只手糊成一块，读作沙发；改用真手部构件，左右各一只、向内倾。 */
    wash: function () {
      return '<path d="M40 14h20a6 6 0 0 1 6 6v10" fill="none" stroke="' + S +
        '" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="60" y="28" width="9" height="7" rx="2" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.2"/>' +
        '<path d="M65 37v12" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="56" cy="44" r="3" fill="' + BLUE + '"/>' +
        '<circle cx="74" cy="48" r="2.6" fill="' + BLUE + '"/>' +
        hand(44, 78, 16) + hand(76, 78, -16);
    },
    /* 睡觉：月牙 + 三个 Z */
    sleep: function () {
      return '<path d="M66 24a28 28 0 1 0 22 46A24 24 0 0 1 66 24z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<text x="78" y="30" font-family="' + FONT + '" font-size="12" font-weight="700" fill="' + S + '">Z</text>' +
        '<text x="88" y="22" font-family="' + FONT + '" font-size="15" font-weight="700" fill="' + S + '">Z</text>' +
        '<text x="98" y="14" font-family="' + FONT + '" font-size="9" font-weight="700" fill="' + S + '">Z</text>';
    }
  };

  /* ══════════ G6 · 24 词 ══════════ */
  var G6 = {
    /* 准备：书包 + 口袋上的对勾 */
    prepare: function () {
      return '<path d="M34 40a26 26 0 0 1 52 0v52a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" fill="' + TEAL +
        '" stroke="' + S + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M48 40v-6a12 12 0 0 1 24 0v6" fill="none" stroke="' + S + '" stroke-width="3"/>' +
        '<rect x="46" y="60" width="28" height="22" rx="4" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.6"/>' +
        '<path d="M52 71l4 4 9-9" fill="none" stroke="' + S +
        '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    /* 复习：摊开的书 + 上方的回看箭头
       上一版右上角那圈小弧读作书签环；改成一条明确的向左箭头，位置抬到书外。 */
    review: function () {
      return '<path d="M26 44h30a8 8 0 0 1 8 8v38a8 8 0 0 0-8-8H26z" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M94 44H64a8 8 0 0 0-8 8v38a8 8 0 0 1 8-8h30z" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M34 58h18M34 70h18M34 82h12" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round"/>' +
        arrow(86, 24, 46, 24, 9);
    },
    /* 毕业：学士帽 + 流苏 */
    graduate: function () {
      return '<path d="M60 26L20 44l40 18 40-18z" fill="' + S + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M34 52v18c0 8 12 14 26 14s26-6 26-14V52" fill="' + S + '" stroke="' + S +
        '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M100 44v24" stroke="' + GOLD + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<circle cx="100" cy="72" r="4" fill="' + GOLD + '" stroke="' + S + '" stroke-width="2.2"/>';
    },
    /* 同意：两个对勾 */
    agree: function () {
      return '<circle cx="38" cy="54" r="18" fill="' + TEAL + '" stroke="' + S + '" stroke-width="3"/>' +
        '<path d="M30 54l6 7 11-14" fill="none" stroke="' + CREAM +
        '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="82" cy="54" r="18" fill="' + TEAL + '" stroke="' + S + '" stroke-width="3"/>' +
        '<path d="M74 54l6 7 11-14" fill="none" stroke="' + CREAM +
        '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    /* 不同意：两个反向箭头 */
    disagree: function () {
      return '<path d="M28 42h42" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M66 32l14 10-14 10z" fill="' + RED + '" stroke="' + S +
        '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M92 78H50" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M54 68L40 78l14 10z" fill="' + RED + '" stroke="' + S +
        '" stroke-width="2.2" stroke-linejoin="round"/>';
    },
    /* 支持：屋顶 + 横梁 + 柱子 + 地面
       原来只有梁 + 柱 + 底座，读作一张桌子；加一个人字屋顶才读成「柱子在撑住上面」。 */
    support: function () {
      return '<path d="M16 32L60 12l44 20z" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<rect x="24" y="32" width="72" height="12" rx="3" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<rect x="53" y="44" width="14" height="42" rx="4" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<path d="M34 86h52" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>';
    },
    /* 讨论：两个对话气泡 */
    discuss: function () {
      return '<path d="M22 32h44a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H40l-12 11V64h-6a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6z" fill="' +
        BLUE + '" stroke="' + S + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M64 52h34a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-6v11L80 82H64a6 6 0 0 1-6-6V58a6 6 0 0 1 6-6z" fill="' +
        GOLD + '" stroke="' + S + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<circle cx="34" cy="48" r="3" fill="' + S + '"/>' +
        '<circle cx="46" cy="48" r="3" fill="' + S + '"/>' +
        '<circle cx="58" cy="48" r="3" fill="' + S + '"/>' +
        '<circle cx="76" cy="66" r="2.6" fill="' + S + '"/>' +
        '<circle cx="88" cy="66" r="2.6" fill="' + S + '"/>';
    },
    /* 建议：对话气泡里一盏灯泡 */
    suggest: function () {
      return '<path d="M22 28h76a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H58L40 94V78h-18a8 8 0 0 1-8-8V36a8 8 0 0 1 8-8z" fill="' +
        CREAM + '" stroke="' + S + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M60 38a14 14 0 0 0-8 26v6h16v-6a14 14 0 0 0-8-26z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M54 74h12" stroke="' + S + '" stroke-width="2.6" stroke-linecap="round"/>';
    },
    /* 承诺：两只手相握
       原来两个橙色菱形对顶，读作蝴蝶结；改用两只真手，左右手用两种肤色区分，
       否则同色重叠后中间糊成一块。 */
    promise: function () {
      return hand(38, 60, 90) + hand(82, 60, -90, '#E08D4E') +
        '<path d="M60 34l-4-6M60 92l-4 6" stroke="' + TEAL +
        '" stroke-width="2.6" stroke-linecap="round"/>';
    },
    /* 连接：两个插头对接 */
    connect: function () {
      return '<rect x="16" y="46" width="34" height="28" rx="6" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M50 54h12M50 66h12" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<rect x="70" y="46" width="34" height="28" rx="6" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M80 54v12M88 54v12" stroke="' + CREAM + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M60 36V26M60 94v-10" stroke="' + TEAL + '" stroke-width="3" stroke-linecap="round"/>';
    },
    /* 捐赠：捐赠箱 + 投入的心 */
    donate: function () {
      return '<path d="M26 58h68v36a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6z" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<rect x="40" y="52" width="40" height="8" rx="3" fill="' + S + '"/>' +
        '<path d="M60 42C52 36 46 31 46 25a7 7 0 0 1 14-5 7 7 0 0 1 14 5c0 6-6 11-14 17z" fill="' + RED +
        '" stroke="' + S + '" stroke-width="2.6" stroke-linejoin="round"/>';
    },
    /* 信任：手掌托一颗心
       原来掌心是个无指头的大色块，读作一团云；改用真手部构件。 */
    trust: function () {
      return hand(60, 82, 0) +
        '<path d="M60 62C51 55 45 50 45 43a8 8 0 0 1 15-5 8 8 0 0 1 15 5c0 7-6 12-15 19z" fill="' + RED +
        '" stroke="' + S + '" stroke-width="2.6" stroke-linejoin="round"/>';
    },
    /* 鼓励：伸手把坐在地上的人拉起来 + 向上的小箭头
       原来两人并排站着，读作「大人和小孩」；改成一人站立伸手、一人坐地、一只手指向斜上方。 */
    encourage: function () {
      return person(32, 32, SKIN, [[32, 44, 54, 58], [32, 44, 22, 54], [32, 62, 24, 88], [32, 62, 42, 88]]) +
        '<circle cx="80" cy="60" r="8" fill="' + GOLD + '" stroke="' + S + '" stroke-width="2.8"/>' +
        '<path d="M80 68v10" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M80 78l-9 12M80 78l9 10" fill="none" stroke="' + S +
        '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M80 70l-14-8" fill="none" stroke="' + S +
        '" stroke-width="3" stroke-linecap="round"/>' +
        arrow(98, 52, 98, 30, 6);
    },
    /* 描述：画框里一个人像 + 铅笔 */
    describe: function () {
      return '<rect x="20" y="28" width="54" height="62" rx="5" fill="' + CREAM + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<circle cx="47" cy="52" r="9" fill="' + SAND + '" stroke="' + S + '" stroke-width="2.6"/>' +
        '<path d="M33 80c4-10 24-10 28 0" fill="none" stroke="' + S +
        '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M74 32l18 18-6 6-18-18z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M74 32l-8-7 2 13z" fill="' + S + '"/>';
    },
    /* 避开：路线绕过中间的空洞 */
    avoid: function () {
      return '<ellipse cx="62" cy="66" rx="15" ry="12" fill="' + S + '" opacity="0.22"/>' +
        '<path d="M24 92c0-30 14-50 32-50 15 0 27 15 30 34" fill="none" stroke="' + TEAL +
        '" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M78 68l14 4-11 11z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.2" stroke-linejoin="round"/>';
    },
    /* 伸展：双臂上举 */
    stretch: function () {
      return person(60, 36, SKIN, [[60, 48, 34, 26], [60, 48, 86, 26], [60, 68, 46, 92], [60, 68, 74, 92]]) +
        '<path d="M26 20l-6-6M94 20l6-6" stroke="' + TEAL +
        '" stroke-width="3" stroke-linecap="round"/>';
    },
    /* 消失：物体逐层变淡 + 虚线 */
    disappear: function () {
      return '<rect x="22" y="30" width="36" height="36" rx="8" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<rect x="48" y="44" width="36" height="36" rx="8" fill="' + SAND + '" stroke="' + S +
        '" stroke-width="2.4" opacity="0.5" stroke-dasharray="5 5"/>' +
        '<rect x="70" y="58" width="30" height="30" rx="7" fill="none" stroke="' + S +
        '" stroke-width="2" opacity="0.22" stroke-dasharray="4 8"/>';
    },
    /* 活下来：裂缝里长出的新芽 */
    survive: function () {
      return '<path d="M18 80h84" stroke="' + S + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M22 80l12 12M44 80l-8 14M66 80l10 12M88 80l-7 12" stroke="' + S +
        '" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>' +
        '<path d="M60 80V50" stroke="' + TEAL + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M60 64c-12 0-16-8-16-14 10 0 16 4 16 14z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M60 54c12 0 16-8 16-14-10 0-16 4-16 14z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    /* 整理：四个分类收纳格 */
    organize: function () {
      return '<rect x="20" y="32" width="32" height="30" rx="4" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<rect x="60" y="32" width="32" height="30" rx="4" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<rect x="20" y="70" width="32" height="30" rx="4" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<rect x="60" y="70" width="32" height="30" rx="4" fill="' + BLUE + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<path d="M28 47h16M68 47h16M28 85h16M68 85h16" stroke="' + CREAM +
        '" stroke-width="2.6" stroke-linecap="round"/>';
    },
    /* 比较：天平 */
    compare: function () {
      return '<path d="M60 26v58" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M26 36h68" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M26 36l-8 16h16z" fill="' + TEAL + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M94 36l-8 16h16z" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M44 90h32" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M60 84l-9 6M60 84l9 6" stroke="' + S +
        '" stroke-width="2.6" stroke-linecap="round"/>';
    },
    /* 证明：放大镜里的对勾 */
    prove: function () {
      return '<circle cx="54" cy="52" r="24" fill="' + CREAM + '" stroke="' + S + '" stroke-width="3.6"/>' +
        '<path d="M71 69l17 17" stroke="' + S + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M43 52l7 8 13-16" fill="none" stroke="' + TEAL +
        '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    /* 达成：台阶登顶 + 旗 */
    achieve: function () {
      return '<path d="M22 96h20V76h20V56h20V36h18" fill="none" stroke="' + S +
        '" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="M20 96h82" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M100 36V16" stroke="' + S + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M100 16l-17 6 17 6z" fill="' + RED + '" stroke="' + S +
        '" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    /* 放：手掌向下 + 虚线落向方块 */
    put: function () {
      return '<rect x="42" y="68" width="36" height="24" rx="4" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M60 64V48" stroke="' + S +
        '" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="4 6"/>' +
        '<path d="M44 22h32a6 6 0 0 1 6 6v10H38V28a6 6 0 0 1 6-6z" fill="' + SKIN + '" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M50 38v-7M60 38v-7M70 38v-7" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round"/>';
    },
    /* 拿：手握方块 + 向上箭头 */
    take: function () {
      return '<rect x="42" y="56" width="36" height="26" rx="4" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="3"/>' +
        '<path d="M38 56V40a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v16z" fill="' + SKIN + '" stroke="' + S +
        '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M38 56h44" stroke="' + S + '" stroke-width="2.6"/>' +
        arrow(60, 30, 60, 12, 7);
    },
    /* 给：手掌托着方块递出去 + 向右箭头
       原来那只手只是一根橙色小横条，认不出；改用真手部构件。 */
    give: function () {
      return hand(40, 80, 0) +
        '<rect x="30" y="44" width="28" height="22" rx="4" fill="' + GOLD + '" stroke="' + S +
        '" stroke-width="2.8"/>' +
        '<path d="M60 40V26" stroke="' + S +
        '" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 5" opacity="0.55"/>' +
        arrow(68, 62, 96, 62, 8);
    }
  };

  /* ══════════ 汇总 ══════════ */
  var GROUPS = { g3: G3, g4: G4, g5: G5, g6: G6 };
  var uri = {};
  Object.keys(GROUPS).forEach(function (g) {
    var grp = GROUPS[g];
    Object.keys(grp).forEach(function (k) {
      uri[k] = enc(frame('#FDEBD3', grp[k]()));
    });
  });

  module.exports = {
    uri: uri,
    families: {
      g3: Object.keys(G3),
      g4: Object.keys(G4),
      g5: Object.keys(G5),
      g6: Object.keys(G6)
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);

});

__def("word_art_sets", function (module, exports, require) {
/* 由 scripts/sync-word-art.js 生成，请勿手改。
   BADGE：抽象词 → 首尾字母徽章（226 词）。
   BADGE_FORCE：原厂模板出图会与同单元其它词完全相同的词（198 词），
                改走徽章，避免一屏里出现两张一样的图。
   SECOND：首字母 + 末字母仍会撞的词（4 词），改用首字母 + 第二个字母。
   THIRD：连第二个字母都撞的词（0 词），改用首字母 + 词长。
   其余词继续走 word_svg_factory 的原厂模板。 */
module.exports = {
  BADGE: ["about", "action", "advice", "after", "afterward", "ago", "all", "almost", "already", "also", "although", "always", "ancient", "and", "another", "around", "art", "atmosphere", "author", "balanced", "because", "before", "besides", "best", "better", "between", "big", "bought", "bring", "but", "by now", "came", "careful", "character", "choice", "chore", "close", "cold", "come", "complete", "convenient", "cool", "correct", "cost", "cotton", "cough", "crowd", "custom", "dark", "decide", "degree", "did", "different", "disabled", "discount", "dish", "download", "dream", "dry", "effort", "either", "elderly", "enough", "especially", "everything", "exchange", "explain", "famous", "fast", "feed", "fit", "flight", "flood", "focus", "for", "forget", "found", "fresh", "friendly", "full", "gave", "get", "giant", "got", "gravity", "greeting", "guide", "habit", "happened", "hard", "hardly", "harvest", "headache", "heavy", "help", "helpful", "hobby", "hot", "hour", "how", "however", "hurry", "hurt", "iceberg", "if", "imagine", "improve", "independent", "job", "juicy", "keep", "last", "leave", "less", "listen", "look", "lose", "lost", "loud", "lucky", "made", "make", "match", "matter", "maybe", "meanwhile", "memory", "method", "modern", "more", "most", "much", "need", "never", "new", "news", "normally", "occasionally", "often", "old", "once", "online", "opinion", "or", "other", "our", "own", "passenger", "perhaps", "population", "possibly", "praise", "quite", "ready", "really", "receipt", "refresh", "regular", "remember", "respect", "responsible", "round", "rule", "same", "saw", "say", "see", "seldom", "share", "shyly", "slow", "small", "so", "soft", "solar", "solution", "solve", "sometimes", "sore", "speak", "spend", "squad", "still", "sunset", "sure", "surface", "taste", "team", "their", "then", "therefore", "they", "thing", "though", "told", "too", "took", "tool", "toothache", "twice", "unless", "use", "usually", "value", "wake", "want", "warm", "was", "we", "weekday", "went", "were", "wet", "what", "whether", "which", "who", "whose", "why", "wild", "witty", "wonder", "work", "workout", "yet", "young"],
  BADGE_FORCE: ["above", "abroad", "afford", "affordable", "afraid", "after", "afternoon", "afterward", "ago", "also", "always", "and", "angry", "ate", "back", "before", "behind", "beside", "best", "better", "between", "big", "boil", "bought", "brave", "budget", "by now", "calm", "came", "champion", "change", "cheap", "clever", "cold", "confident", "cool", "cute", "day", "daytime", "did", "different", "direction", "disagree", "down", "download", "dynasty", "early", "east", "eat", "effort", "either", "emperor", "evening", "example", "exercise", "expensive", "explain", "flight", "fly", "for", "foreign", "forget", "found", "front", "funny", "gave", "go", "goal", "got", "graduate", "grateful", "had", "happened", "hard", "heavy", "here", "honest", "hot", "hour", "hungry", "hurry", "if", "in", "into", "invent", "invention", "job", "jump", "kind", "last", "late", "learn", "left", "listen", "lonely", "long", "look", "lose", "lost", "loud", "made", "match", "medal", "midnight", "minute", "modern", "money", "month", "morning", "near", "never", "new", "next", "night", "noon", "occasionally", "often", "old", "on", "online", "order", "out", "over", "pack", "patient", "pay", "plan", "plastic", "play", "polite", "pricey", "progress", "promise", "proud", "purchase", "race", "read", "ready", "receipt", "remember", "reuse", "review", "right", "run", "sale", "salty", "say", "see", "sell", "sentence", "short", "shy", "shyly", "slow", "small", "smart", "sneeze", "solve", "sometimes", "soon", "sour", "speak", "spicy", "stay", "straight", "study", "swim", "tall", "then", "there", "throw", "time", "today", "told", "tomorrow", "tonight", "took", "under", "up", "value", "wait", "walk", "warm", "was", "week", "weekend", "went", "were", "west", "where", "win", "wonder", "work", "workout", "write", "year", "yesterday", "young"],
  SECOND: ["last", "lost", "salty", "spicy"],
  THIRD: []
};

});

__def("word_art_overlay", function (module, exports, require) {
/**
 * utils/word_art_overlay —— 单词插画的三档覆盖层
 *
 * 优先级（与 preview/ 里的样张模块完全一致）：
 *   1. v3 重画 68 词（G3–G6 剩余 redraw 桶：动作、物件、符号）
 *   2. v2 重画 54 词（模板族参数化：空间介词 / 几何 / 脸谱 / 动作）
 *   3. v1 重画  9 词（hello hi bye meet please thank love too name）
 *   4. 首尾字母徽章（抽象词没有可画的具象物，用拼写锚点代替）
 *   5. 其余词继续走 word_svg_factory 的原厂模板
 *
 * 为什么需要这一层：原厂引擎对抽象词大量复用同一张图 ——
 * 226 个抽象词只出 67 张唯一图，其中 23 个词共用一张五边形。
 * 加了这一层以后，同单元内不再出现两张一样的图。
 *
 * 改插画请改 preview/word-art*.js，再跑 node scripts/sync-word-art.js。
 */
const V1 = require('word_art_v1');
const V2 = require('word_art_v2');
const V3 = require('word_art_v3');
const { BADGE, BADGE_FORCE, SECOND, THIRD } = require('word_art_sets');

const BADGE_SET = {};
for (let i = 0; i < BADGE.length; i++) BADGE_SET[BADGE[i]] = 1;
/* BADGE_FORCE：原厂模板给的是静态图（DEDUP_ICONS / EXTRA_ICONS 提前 return，
   把 badge 文字丢了），同一个单元里 Monday…Sunday 会出 7 张一模一样的日历。
   这些词改用徽章，保证同屏两张图绝不相同。 */
const FORCE_SET = {};
for (let j = 0; j < (BADGE_FORCE || []).length; j++) FORCE_SET[BADGE_FORCE[j]] = 1;
/* 第二个字符取什么：默认末字母，撞了改第二个字母，再撞改词长 */
const MODE_SET = {};
for (let k = 0; k < (SECOND || []).length; k++) MODE_SET[SECOND[k]] = 'second';
for (let m = 0; m < (THIRD || []).length; m++) MODE_SET[THIRD[m]] = 'len';

/* 归一化：词库里的 word 可能带前后空格，统一小写比对 */
function key(item) {
  if (!item) return '';
  const w = typeof item === 'string' ? item : item.word;
  return String(w || '').trim().toLowerCase();
}

/**
 * 取覆盖层插画。
 * @param {Object|string} item 词条（需要 word 与 icon_tint）或词字符串
 * @returns {string} data URI；返回 '' 表示这一档不接管，调用方回落到原厂引擎
 */
function overlayUri(item) {
  const w = key(item);
  if (!w) return '';
  if (V3.uri[w]) return V3.uri[w];
  if (V2.uri[w]) return V2.uri[w];
  if (V1.uri[w]) return V1.uri[w];
  if (BADGE_SET[w] || FORCE_SET[w]) {
    return V2.badgeUri(w, item && item.icon_tint, item && item.icon_badge, MODE_SET[w]);
  }
  return '';
}

/** 这一档是否接管（不生成图片，只回答归属，供校验脚本用） */
function sourceOf(item) {
  const w = key(item);
  if (!w) return 'none';
  if (V3.uri[w]) return 'v3';
  if (V2.uri[w]) return 'v2';
  if (V1.uri[w]) return 'v1';
  if (BADGE_SET[w]) return 'badge';
  if (FORCE_SET[w]) return 'badge-force';
  return 'keep';
}

module.exports = {
  overlayUri: overlayUri,
  sourceOf: sourceOf,
  badgeUri: V2.badgeUri,
  V1_KEYS: Object.keys(V1.uri),
  V2_KEYS: Object.keys(V2.uri),
  V3_KEYS: Object.keys(V3.uri),
  BADGE_KEYS: BADGE,
  FORCE_KEYS: BADGE_FORCE || [],
  SECOND_KEYS: SECOND || [],
  THIRD_KEYS: THIRD || []
};

});

__def("word_svg_factory", function (module, exports, require) {
// utils/word_svg_factory.js (Gemini 小样原版高审美美式卡通矢量引擎)
// 严格锁定小样预览图视觉标准：粗深棕描边(#3B2618)、柔和绘本渐变、完整五官神态与外显身份特征

const STROKE = '#3B2618';

const { EXTRA_ICONS, CONCRETE_MAP } = require('word_icons_extra');
const { DEDUP_ICONS, DEDUP_MAP } = require('word_icons_dedup');
const wordArtOverlay = require('word_art_overlay');

/* 同单元消重映射优先于原 CONCRETE_MAP：54 个词各有专属模板，
   指纹 = 模板名，同屏/同关绝不撞图。 */
const VISUAL_MAP = Object.assign({}, CONCRETE_MAP, DEDUP_MAP);

const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
function utf8ToBase64(str) {
  const utf8 = unescape(encodeURIComponent(str));
  let out = '';
  let i = 0;
  while (i < utf8.length) {
    const c1 = utf8.charCodeAt(i++);
    const c2 = utf8.charCodeAt(i++);
    const c3 = utf8.charCodeAt(i++);
    const e1 = c1 >> 2;
    const e2 = ((c1 & 3) << 4) | (c2 >> 4);
    let e3 = ((c2 & 15) << 2) | (c3 >> 6);
    let e4 = c3 & 63;
    if (isNaN(c2)) { e3 = 64; e4 = 64; }
    else if (isNaN(c3)) { e4 = 64; }
    out += B64_CHARS.charAt(e1) + B64_CHARS.charAt(e2) + B64_CHARS.charAt(e3) + B64_CHARS.charAt(e4);
  }
  return out;
}

function shadeColor(hex, percent) {
  const num = parseInt((hex || '#2A9D8F').replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, Math.max(0, (num >> 16) + amt));
  const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
  const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
  return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

function groundShadow(cy = 86, rx = 24) {
  return `<ellipse cx="50" cy="${cy}" rx="${rx}" ry="4" fill="#D8CCB8" opacity="0.75"/>`;
}

// 与 Gemini 小样 100% 一致的灵动大眼+腮红+睫毛/眉毛/圆框眼镜/微笑组件
function cartoonFace(cx, cy, spread = 8, cheekY = 4.5, smile = true, glasses = false, lashes = false, brows = false) {
  const lx = cx - spread;
  const rx = cx + spread;
  let res = `
    <ellipse cx="${lx - 2.5}" cy="${cy + cheekY}" rx="3.8" ry="2.2" fill="#FF758F" opacity="0.65"/>
    <ellipse cx="${rx + 2.5}" cy="${cy + cheekY}" rx="3.8" ry="2.2" fill="#FF758F" opacity="0.65"/>
    <circle cx="${lx}" cy="${cy}" r="3.2" fill="${STROKE}"/>
    <circle cx="${lx - 1.0}" cy="${cy - 1.1}" r="1.2" fill="#FFFFFF"/>
    <circle cx="${rx}" cy="${cy}" r="3.2" fill="${STROKE}"/>
    <circle cx="${rx - 1.0}" cy="${cy - 1.1}" r="1.2" fill="#FFFFFF"/>
  `;
  if (lashes) {
    res += `<path d="M${lx - 3.5} ${cy - 2} L${lx - 5.5} ${cy - 3.5} M${rx + 3.5} ${cy - 2} L${rx + 5.5} ${cy - 3.5}" stroke="${STROKE}" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  if (brows) {
    res += `<path d="M${lx - 4} ${cy - 5.5} Q${lx} ${cy - 7} ${lx + 3.5} ${cy - 5.5} M${rx - 3.5} ${cy - 5.5} Q${rx} ${cy - 7} ${rx + 4} ${cy - 5.5}" fill="none" stroke="${STROKE}" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  if (glasses) {
    res += `
      <circle cx="${lx}" cy="${cy}" r="6.5" fill="none" stroke="${STROKE}" stroke-width="2.2"/>
      <circle cx="${rx}" cy="${cy}" r="6.5" fill="none" stroke="${STROKE}" stroke-width="2.2"/>
      <line x1="${lx + 6.5}" y1="${cy}" x2="${rx - 6.5}" y2="${cy}" stroke="${STROKE}" stroke-width="2.2"/>
    `;
  }
  if (smile) {
    res += `<path d="M${cx - 4} ${cy + 5.5} Q${cx} ${cy + 9.5} ${cx + 4} ${cy + 5.5}" fill="none" stroke="${STROKE}" stroke-width="2.3" stroke-linecap="round"/>`;
  }
  return res;
}

/* 自带文字槽的模板：日历印日期、印章印序数。
   这类模板本来就能按词渲染出不同内容，不能被 EXTRA_ICONS 的静态图提前顶掉 ——
   否则 Monday…Sunday 会出 7 张一模一样的日历、first…tenth 出 6 张一样的印章。 */
const TEXT_TEMPLATES = { calendar_leaf: 1, number_seal: 1 };

function renderCartoonIllustration(tpl, c, badge, wordItem) {
  // 扩展库优先命中：覆盖原 switch 里 case 穿透造成的同构图
  // （狮子/老虎、熊/猪/猴/牛/羊、车/公交/火车/自行车/船、八种衣服、八种科学器材）
  if (!TEXT_TEMPLATES[tpl]) {
    if (DEDUP_ICONS[tpl]) return DEDUP_ICONS[tpl];
    if (EXTRA_ICONS[tpl]) return EXTRA_ICONS[tpl];
  }

  const light = shadeColor(c, 28);
  const dark = shadeColor(c, -22);

  switch (tpl) {
    // =========================================================================
    // 1. 家庭与人物（100% 复刻 Gemini 小样预览图）
    // =========================================================================
    case 'mom_portrait':
      return `
        ${groundShadow(86, 24)}
        <path d="M26 42 C22 58, 22 72, 28 76 H72 C78 72, 78 58, 74 42 C72 24, 28 24, 26 42 Z" fill="#5C3A21" stroke="${STROKE}" stroke-width="3"/>
        <path d="M28 82 C28 66, 72 66, 72 82 Z" fill="#E76F51" stroke="${STROKE}" stroke-width="3"/>
        <path d="M42 68 Q50 75 58 68" fill="none" stroke="#FFFDF7" stroke-width="2.5"/>
        <ellipse cx="50" cy="48" rx="17" ry="19" fill="#FFE5D9" stroke="${STROKE}" stroke-width="3"/>
        <path d="M33 44 C35 28, 65 28, 67 44 C60 36, 48 35, 33 44 Z" fill="#5C3A21" stroke="${STROKE}" stroke-width="2.6"/>
        <circle cx="32" cy="54" r="3" fill="#FFFDF7" stroke="${STROKE}" stroke-width="1.8"/>
        <circle cx="68" cy="54" r="3" fill="#FFFDF7" stroke="${STROKE}" stroke-width="1.8"/>
        ${cartoonFace(50, 48, 7.5, 4.5, true, false, true, false)}`;

    case 'dad_portrait':
      return `
        ${groundShadow(86, 25)}
        <path d="M25 82 C25 65, 75 65, 75 82 Z" fill="#2A9D8F" stroke="${STROKE}" stroke-width="3"/>
        <polygon points="44,67 56,67 50,74" fill="#FFFDF7" stroke="${STROKE}" stroke-width="2"/>
        <polygon points="48,73 52,73 53,82 47,82" fill="#E76F51" stroke="${STROKE}" stroke-width="1.8"/>
        <rect x="33" y="29" width="34" height="38" rx="15" fill="#FCD5CE" stroke="${STROKE}" stroke-width="3"/>
        <path d="M32 42 C30 22, 70 22, 68 42 C64 33, 56 32, 48 35 C42 32, 35 34, 32 42 Z" fill="#3D2616" stroke="${STROKE}" stroke-width="2.8"/>
        ${cartoonFace(50, 48, 8, 4.5, true, false, false, true)}`;

    case 'grandma_portrait':
      return `
        ${groundShadow(86, 24)}
        <circle cx="50" cy="21" r="9" fill="#E2E8F0" stroke="${STROKE}" stroke-width="3"/>
        <path d="M27 82 C27 66, 73 66, 73 82 Z" fill="#9D8189" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="43" cy="70" r="2.2" fill="#FFFDF7" stroke="${STROKE}" stroke-width="1.5"/>
        <circle cx="50" cy="72" r="2.2" fill="#FFFDF7" stroke="${STROKE}" stroke-width="1.5"/>
        <circle cx="57" cy="70" r="2.2" fill="#FFFDF7" stroke="${STROKE}" stroke-width="1.5"/>
        <circle cx="50" cy="48" r="18" fill="#FFE5D9" stroke="${STROKE}" stroke-width="3"/>
        <path d="M32 46 C32 27, 68 27, 68 46 C60 38, 40 38, 32 46 Z" fill="#E2E8F0" stroke="${STROKE}" stroke-width="2.8"/>
        ${cartoonFace(50, 48, 7.5, 5, true, true, false, false)}`;

    case 'grandpa_portrait':
      return `
        ${groundShadow(86, 25)}
        <path d="M26 82 C26 65, 74 65, 74 82 Z" fill="#D4A373" stroke="${STROKE}" stroke-width="3"/>
        <polygon points="43,66 57,66 50,76" fill="#FFFDF7" stroke="${STROKE}" stroke-width="2.2"/>
        <circle cx="32" cy="43" r="6" fill="#CBD5E1" stroke="${STROKE}" stroke-width="2.6"/>
        <circle cx="68" cy="43" r="6" fill="#CBD5E1" stroke="${STROKE}" stroke-width="2.6"/>
        <rect x="33" y="27" width="34" height="39" rx="16" fill="#FCD5CE" stroke="${STROKE}" stroke-width="3"/>
        <path d="M38 39 Q43 37 47 39 M53 39 Q57 37 62 39" fill="none" stroke="#94A3B8" stroke-width="2.8" stroke-linecap="round"/>
        ${cartoonFace(50, 46, 7.5, 5, false, true, false, false)}
        <path d="M40 57 Q45 52 50 56 Q55 52 60 57 Q55 61 50 58 Q45 61 40 57 Z" fill="#F8FAFC" stroke="${STROKE}" stroke-width="2.2"/>`;

    case 'sister_portrait':
      return `
        ${groundShadow(86, 24)}
        <ellipse cx="25" cy="54" rx="6" ry="13" transform="rotate(14 25 54)" fill="#7F4F24" stroke="${STROKE}" stroke-width="2.8"/>
        <ellipse cx="75" cy="54" rx="6" ry="13" transform="rotate(-14 75 54)" fill="#7F4F24" stroke="${STROKE}" stroke-width="2.8"/>
        <path d="M29 82 C29 67, 71 67, 71 82 Z" fill="#F28482" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="50" cy="49" r="17" fill="#FFE5D9" stroke="${STROKE}" stroke-width="3"/>
        <path d="M33 45 C34 29, 66 29, 67 45 C58 41, 42 41, 33 45 Z" fill="#7F4F24" stroke="${STROKE}" stroke-width="2.6"/>
        <polygon points="27,36 35,41 27,44" fill="#E63946" stroke="${STROKE}" stroke-width="2"/>
        <polygon points="73,36 65,41 73,44" fill="#E63946" stroke="${STROKE}" stroke-width="2"/>
        ${cartoonFace(50, 50, 7.5, 4.5, true, false, true, false)}`;

    case 'brother_portrait':
      return `
        ${groundShadow(86, 24)}
        <path d="M29 82 C29 67, 71 67, 71 82 Z" fill="#457B9D" stroke="${STROKE}" stroke-width="3"/>
        <path d="M42 68 Q50 74 58 68" fill="none" stroke="#F4C430" stroke-width="3"/>
        <circle cx="50" cy="50" r="17" fill="#FCD5CE" stroke="${STROKE}" stroke-width="3"/>
        <path d="M33 42 A17 16 0 0 1 67 42 Z" fill="#E76F51" stroke="${STROKE}" stroke-width="3"/>
        <rect x="31" y="39" width="38" height="5" rx="2.5" fill="#F4C430" stroke="${STROKE}" stroke-width="2.5"/>
        ${cartoonFace(50, 51, 7.5, 4.5, true, false, false, true)}`;

    case 'baby_portrait':
      return `
        ${groundShadow(86, 22)}
        <path d="M31 82 C31 69, 69 69, 69 82 Z" fill="#F4C430" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="50" cy="51" r="18" fill="#FFE5D9" stroke="${STROKE}" stroke-width="3"/>
        <path d="M46 33 C46 25, 56 25, 53 33" fill="none" stroke="#7F4F24" stroke-width="3" stroke-linecap="round"/>
        ${cartoonFace(50, 49, 7.5, 4.5, false, false, false, false)}
        <circle cx="50" cy="60" r="4.5" fill="#4EA8DE" stroke="${STROKE}" stroke-width="2.2"/>`;

    case 'family_group':
      return `
        ${groundShadow(86, 32)}
        <!-- 左侧爸爸 -->
        <path d="M18 78 C18 60, 46 60, 46 78 Z" fill="#2A9D8F" stroke="${STROKE}" stroke-width="2.8"/>
        <circle cx="32" cy="40" r="11.5" fill="#FCD5CE" stroke="${STROKE}" stroke-width="2.8"/>
        <path d="M20.5 38 C20.5 25, 43.5 25, 43.5 38 C38 33, 26 33, 20.5 38 Z" fill="#3D2616" stroke="${STROKE}" stroke-width="2.2"/>
        ${cartoonFace(32, 41, 4.8, 3, true, false, false, false)}
        <!-- 右侧妈妈 -->
        <path d="M55 38 C53 50, 53 60, 57 63 H79 C83 60, 83 50, 81 38 C79 25, 57 25, 55 38 Z" fill="#5C3A21" stroke="${STROKE}" stroke-width="2.6"/>
        <path d="M54 78 C54 60, 82 60, 82 78 Z" fill="#E76F51" stroke="${STROKE}" stroke-width="2.8"/>
        <circle cx="68" cy="41" r="11" fill="#FFE5D9" stroke="${STROKE}" stroke-width="2.8"/>
        <path d="M57 38 C59 27, 77 27, 79 38 C73 33, 63 33, 57 38 Z" fill="#5C3A21"/>
        ${cartoonFace(68, 42, 4.6, 3, true, false, false, false)}
        <!-- 中间孩子 -->
        <path d="M36 81 C36 67, 64 67, 64 81 Z" fill="#F4C430" stroke="${STROKE}" stroke-width="2.8"/>
        <circle cx="50" cy="55" r="9.5" fill="#FFE5D9" stroke="${STROKE}" stroke-width="2.6"/>
        <path d="M40.5 52 A9.5 9 0 0 1 59.5 52 Z" fill="#7F4F24"/>
        ${cartoonFace(50, 56, 4.2, 2.5, true, false, false, false)}`;

    case 'teacher_portrait':
    case 'doctor_portrait':
    case 'cook_hat':
      return `
        ${groundShadow(86, 25)}
        <path d="M26 82 C26 65, 74 65, 74 82 Z" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3"/>
        <polygon points="44,67 56,67 50,77" fill="${c}" stroke="${STROKE}" stroke-width="2"/>
        <circle cx="50" cy="47" r="17" fill="#FFE5D9" stroke="${STROKE}" stroke-width="3"/>
        <path d="M33 43 C34 26, 66 26, 67 43 C58 36, 42 36, 33 43 Z" fill="#3D2616" stroke="${STROKE}" stroke-width="2.6"/>
        ${cartoonFace(50, 47, 7.5, 4.5, true, tpl !== 'cook_hat', false, false)}`;

    case 'two_friends':
      return `
        ${groundShadow(86, 30)}
        <path d="M20 78 C20 60, 50 60, 50 78 Z" fill="#457B9D" stroke="${STROKE}" stroke-width="2.8"/>
        <circle cx="35" cy="43" r="12" fill="#FCD5CE" stroke="${STROKE}" stroke-width="2.8"/>
        <path d="M23 41 A12 12 0 0 1 47 41 Z" fill="#E76F51" stroke="${STROKE}" stroke-width="2.4"/>
        ${cartoonFace(35, 44, 5, 3, true, false, false, false)}
        <path d="M50 78 C50 60, 80 60, 80 78 Z" fill="#F28482" stroke="${STROKE}" stroke-width="2.8"/>
        <circle cx="65" cy="43" r="12" fill="#FFE5D9" stroke="${STROKE}" stroke-width="2.8"/>
        <path d="M53 41 C54 27, 76 27, 77 41 Z" fill="#7F4F24"/>
        ${cartoonFace(65, 44, 5, 3, true, false, false, false)}`;

    // =========================================================================
    // 2. 社交与动作
    // =========================================================================
    case 'handshake':
      return `
        ${groundShadow(84, 28)}
        <path d="M50 22 V28 M36 26 L40 31 M64 26 L60 31" stroke="#F4C430" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M16 42 L36 36 L62 46 L52 62 L28 56 L16 58 Z" fill="#FFE5D9" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M84 42 L64 36 L42 46 L52 64 L72 56 L84 58 Z" fill="#F4A261" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M44 52 L50 58 M48 48 L54 54 M52 44 L58 50" stroke="${STROKE}" stroke-width="2.6" stroke-linecap="round"/>`;

    case 'wave_hand':
      return `
        ${groundShadow(84, 22)}
        <path d="M22 34 Q16 25 22 19 M78 34 Q84 25 78 19" fill="none" stroke="#F4A261" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M32 54 V27 A5.5 5.5 0 0 1 43 27 V46 V22 A5.5 5.5 0 0 1 54 22 V46 V25 A5.5 5.5 0 0 1 65 25 V52 L73 45 A5.5 5.5 0 0 1 80 53 L63 76 H35 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <ellipse cx="49" cy="60" rx="9" ry="7" fill="#FFF3E0" opacity="0.85"/>`;

    case 'thumbs_up':
    case 'muscle_arm':
      return `
        ${groundShadow(84, 22)}
        <rect x="24" y="46" width="14" height="28" rx="4" fill="#2B7BBA" stroke="${STROKE}" stroke-width="3"/>
        <path d="M38 48 L48 26 A5 5 0 0 1 57 30 L54 44 H70 A5 5 0 0 1 70 54 H68 A5 5 0 0 1 68 63 H66 A5 5 0 0 1 66 72 H38 Z" fill="#FFE5D9" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"/>`;

    case 'smile_badge':
      return `
        ${groundShadow(84, 24)}
        <circle cx="50" cy="50" r="29" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 48, 11, 6, true, false, false, false)}`;

    case 'heart':
    case 'heart_gift':
      return `
        ${groundShadow(84, 20)}
        <path d="M50 78 C50 78,18 56,20 36 C22 22,38 20,50 33 C62 20,78 22,80 36 C82 56,50 78,50 78 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <ellipse cx="33" cy="34" rx="4.5" ry="8" transform="rotate(-25 33 34)" fill="#FFF" opacity="0.55"/>`;

    case 'envelope':
    case 'name_tag':
    case 'stamp':
      return `
        ${groundShadow(82, 26)}
        <rect x="18" y="28" width="64" height="46" rx="8" fill="#FFFDF8" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M18 32 L50 56 L82 32" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="50" cy="54" r="8" fill="#E63946" stroke="${STROKE}" stroke-width="2.5"/>`;

    case 'check_seal':
    case 'speech_bubble':
      return `
        ${groundShadow(84, 24)}
        <circle cx="50" cy="50" r="29" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <polyline points="37,50 46,60 64,40" fill="none" stroke="#FFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;

    case 'cross_seal':
      return `
        ${groundShadow(84, 24)}
        <circle cx="50" cy="50" r="29" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M39 39 L61 61 M61 39 L39 61" stroke="#FFF" stroke-width="5.5" stroke-linecap="round"/>`;

    case 'crown':
    case 'medal':
      return `
        ${groundShadow(82, 26)}
        <polygon points="18,68 24,30 39,48 50,24 61,48 76,30 82,68" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="24" cy="28" r="4" fill="#E63946"/><circle cx="50" cy="22" r="4.5" fill="#2B7BBA"/><circle cx="76" cy="28" r="4" fill="#E63946"/>`;

    // =========================================================================
    // 3. 自然地貌与场所（100% 复刻 Gemini 小样预览图）
    // =========================================================================
    case 'island':
      return `
        ${groundShadow(84, 30)}
        <path d="M14 68 Q32 62 50 68 T86 68 V78 H14 Z" fill="#4EA8DE" stroke="${STROKE}" stroke-width="2.8"/>
        <path d="M22 68 A28 18 0 0 1 78 68 Z" fill="#F4C430" stroke="${STROKE}" stroke-width="3"/>
        <path d="M48 60 Q44 42 52 28" fill="none" stroke="#8B5E34" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M52 28 Q34 22 28 34 Q42 32 52 28 Z" fill="#52B788" stroke="${STROKE}" stroke-width="2.5"/>
        <path d="M52 28 Q70 22 76 34 Q62 32 52 28 Z" fill="#40916C" stroke="${STROKE}" stroke-width="2.5"/>
        <path d="M52 28 Q42 14 36 20 M52 28 Q62 14 68 20" fill="none" stroke="#52B788" stroke-width="4" stroke-linecap="round"/>
        <circle cx="74" cy="22" r="6" fill="#F77F00" stroke="${STROKE}" stroke-width="2.2"/>`;

    case 'place_landmark':
      return `
        ${groundShadow(84, 30)}
        <rect x="24" y="44" width="52" height="34" rx="2" fill="#F4A261" stroke="${STROKE}" stroke-width="3"/>
        <rect x="20" y="34" width="14" height="44" fill="#E9C46A" stroke="${STROKE}" stroke-width="3"/>
        <polygon points="18,34 27,20 36,34" fill="#E76F51" stroke="${STROKE}" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="66" y="34" width="14" height="44" fill="#E9C46A" stroke="${STROKE}" stroke-width="3"/>
        <polygon points="64,34 73,20 82,34" fill="#E76F51" stroke="${STROKE}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M50 44 V26 L61 30 L50 34" fill="#E63946" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M42 78 V58 A8 8 0 0 1 58 58 V78 Z" fill="#FFFDF7" stroke="${STROKE}" stroke-width="2.8"/>`;

    case 'valley':
      return `
        ${groundShadow(84, 30)}
        <circle cx="50" cy="30" r="10" fill="#F4C430" stroke="${STROKE}" stroke-width="2.5"/>
        <polygon points="14,76 14,24 54,76" fill="#52B788" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="86,76 86,24 46,76" fill="#40916C" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M50 56 Q44 64 52 70 Q56 74 48 78 H58 Q62 73 56 68 Q50 63 50 56 Z" fill="#4EA8DE" stroke="${STROKE}" stroke-width="2"/>`;

    case 'river':
      return `
        ${groundShadow(84, 30)}
        <rect x="16" y="24" width="68" height="54" rx="12" fill="#95D5B2" stroke="${STROKE}" stroke-width="3"/>
        <path d="M42 24 C26 38, 68 48, 34 78 H64 C84 52, 46 40, 58 24 Z" fill="#4EA8DE" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M46 36 Q52 38 48 42 M44 58 Q52 60 46 66" fill="none" stroke="#FFFDF7" stroke-width="2.8" stroke-linecap="round"/>`;

    case 'ocean_wave':
      return `
        ${groundShadow(84, 28)}
        <path d="M16 56 Q30 34 48 46 Q62 56 54 64 Q44 58 38 66 Q24 72 16 56 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M16 68 Q34 58 50 68 T84 68 V78 H16 Z" fill="#4EA8DE" stroke="${STROKE}" stroke-width="3"/>`;

    case 'mountain':
    case 'volcano':
      return `
        ${groundShadow(82, 28)}
        <polygon points="16,76 44,24 72,76" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="44,24 35,41 44,37 53,41" fill="${tpl === 'volcano' ? '#E63946' : '#FFFDF9'}" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="48,76 66,38 84,76" fill="${light}" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>`;

    case 'bridge':
      return `
        ${groundShadow(84, 30)}
        <rect x="16" y="68" width="68" height="10" rx="3" fill="#4EA8DE" stroke="${STROKE}" stroke-width="2.5"/>
        <path d="M18 68 V46 Q50 32 82 46 V68 H68 A18 18 0 0 0 32 68 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>`;

    // =========================================================================
    // 4. 水果、蔬菜与饮食
    // =========================================================================
    case 'apple':
      return `
        ${groundShadow(84, 22)}
        <path d="M50 30 C31 25,18 41,23 63 C27 79,41 82,50 77 C59 82,73 79,77 63 C82 41,69 25,50 30 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M50 30 Q52 17 59 14" fill="none" stroke="${STROKE}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M51 22 Q66 13 71 23 Q60 29 51 22 Z" fill="#52B788" stroke="${STROKE}" stroke-width="2.6"/>
        <ellipse cx="34" cy="45" rx="4.5" ry="9" transform="rotate(-18 34 45)" fill="#FFF" opacity="0.55"/>`;

    case 'banana':
    case 'corn':
      return `
        ${groundShadow(83, 25)}
        <path d="M22 65 Q48 80 77 30 Q82 33 77 48 Q56 86 20 73 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="77" cy="30" r="3.5" fill="${STROKE}"/>`;

    case 'pear':
      return `
        ${groundShadow(84, 21)}
        <path d="M50 24 C40 24,38 37,31 48 C22 61,27 80,50 80 C73 80,78 61,69 48 C62 37,60 24,50 24 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M50 24 L53 14" stroke="${STROKE}" stroke-width="3.5" stroke-linecap="round"/>`;

    case 'grape':
      return `
        ${groundShadow(85, 18)}
        <path d="M50 23 V14 M50 18 Q64 13 68 22" stroke="${STROKE}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="40" cy="35" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="60" cy="35" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="33" cy="50" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="50" cy="50" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="67" cy="50" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="41" cy="64" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="59" cy="64" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="50" cy="76" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>`;

    case 'watermelon':
    case 'salad':
      return `
        ${groundShadow(82, 26)}
        <path d="M16 42 A34 34 0 0 0 84 42 Z" fill="#40916C" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M24 42 A26 26 0 0 0 76 42 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="2.5"/>
        <ellipse cx="38" cy="52" rx="2" ry="3.2" fill="${STROKE}"/><ellipse cx="50" cy="58" rx="2" ry="3.2" fill="${STROKE}"/><ellipse cx="62" cy="52" rx="2" ry="3.2" fill="${STROKE}"/>`;

    case 'citrus':
    case 'tomato':
      return `
        ${groundShadow(84, 23)}
        <circle cx="50" cy="52" r="27" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M36 28 L50 35 L64 28 L50 21 Z" fill="#52B788" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round"/>`;

    case 'peach':
    case 'strawberry':
      return `
        ${groundShadow(84, 20)}
        <path d="M26 35 C26 28,74 28,74 35 L52 80 C51 82,49 82,48 80 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M32 34 L42 40 L50 32 L58 40 L68 34 Q50 22 32 34 Z" fill="#52B788" stroke="${STROKE}" stroke-width="2.6"/>`;

    case 'carrot':
      return `
        ${groundShadow(85, 16)}
        <path d="M34 33 C34 27,66 27,66 33 L52 82 C51 84,49 84,48 82 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M50 30 Q40 16 35 22 M50 30 V14 M50 30 Q60 16 65 22" fill="none" stroke="#52B788" stroke-width="4" stroke-linecap="round"/>`;

    case 'potato':
    case 'cookie':
      return `
        ${groundShadow(82, 26)}
        <ellipse cx="50" cy="52" rx="30" ry="23" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="38" cy="45" r="3.5" fill="${STROKE}"/><circle cx="58" cy="44" r="3" fill="${STROKE}"/><circle cx="46" cy="60" r="3.5" fill="${STROKE}"/>`;

    case 'bread':
    case 'sandwich':
    case 'cheese':
      return `
        ${groundShadow(82, 26)}
        <path d="M22 44 C17 26,83 26,78 44 L75 76 H25 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <rect x="30" y="46" width="40" height="24" fill="#FFF8E7" opacity="0.85"/>`;

    case 'cake':
      return `
        ${groundShadow(82, 28)}
        <rect x="20" y="48" width="60" height="30" rx="6" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M20 55 Q35 65 50 55 Q65 65 80 55 V48 H20 Z" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.5"/>
        <rect x="46" y="28" width="8" height="20" rx="2" fill="#F4C430" stroke="${STROKE}" stroke-width="2.6"/>
        <circle cx="50" cy="21" r="4.5" fill="#E63946"/>`;

    case 'candy':
    case 'gift_box':
    case 'party_popper':
      return `
        ${groundShadow(82, 24)}
        <polygon points="16,36 34,50 16,64" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <polygon points="84,36 66,50 84,64" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="50" r="19" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'egg':
      return `
        ${groundShadow(83, 21)}
        <path d="M50 20 C31 20,24 47,27 65 C30 79,70 79,73 65 C76 47,69 20,50 20 Z" fill="#FFFDF7" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="56" r="13" fill="url(#gMain)" stroke="${STROKE}" stroke-width="2.5"/>`;

    case 'milk_box':
    case 'bottle':
      return `
        ${groundShadow(84, 20)}
        <rect x="31" y="34" width="38" height="46" rx="5" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.2"/>
        <polygon points="31,34 50,20 69,34" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
        <rect x="31" y="48" width="38" height="18" fill="url(#gMain)"/>`;

    case 'water_drop':
      return `
        ${groundShadow(84, 20)}
        <path d="M50 18 C50 18,24 48,24 63 A26 26 0 0 0 76 63 C76 48,50 18,50 18 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'tea_cup':
    case 'cup_drink':
      return `
        ${groundShadow(82, 24)}
        <path d="M25 40 H67 L62 74 C61 78,31 78,30 74 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M67 46 C79 46,79 64,64 64" fill="none" stroke="${STROKE}" stroke-width="4" stroke-linecap="round"/>`;

    case 'rice_bowl':
    case 'noodle_bowl':
      return `
        ${groundShadow(82, 26)}
        <path d="M22 48 Q50 26 78 48 Z" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3"/>
        <path d="M18 48 A32 28 0 0 0 82 48 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'steak':
    case 'cutlery':
      return `
        ${groundShadow(84, 24)}
        <path d="M35 22 V78 M28 22 V42 M42 22 V42" stroke="${STROKE}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M63 22 V78 M56 22 C56 22,70 22,70 46 H63" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.5" stroke-linecap="round"/>`;

    // =========================================================================
    // 5. 萌趣动物王国
    // =========================================================================
    case 'cat':
      return `
        ${groundShadow(84, 24)}
        <polygon points="24,44 29,18 46,33" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <polygon points="76,44 71,18 54,33" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="50" cy="54" rx="27" ry="22" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 50, 12, 6, false, false, false, false)}
        <polygon points="46,56 54,56 50,60" fill="#FF758F"/>`;

    case 'dog':
      return `
        ${groundShadow(84, 24)}
        <ellipse cx="23" cy="52" rx="9" ry="18" transform="rotate(12 23 52)" fill="${dark}" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="77" cy="52" rx="9" ry="18" transform="rotate(-12 77 52)" fill="${dark}" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="52" r="25" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 47, 11, 7, false, false, false, false)}
        <ellipse cx="50" cy="57" rx="5.5" ry="4" fill="${STROKE}"/>`;

    case 'bird':
    case 'duck':
    case 'dove':
      return `
        ${groundShadow(84, 22)}
        <path d="M23 56 C23 32,58 28,68 46 L82 44 L71 56 C69 75,27 77,23 56 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="58" cy="43" r="3.8" fill="${STROKE}"/><circle cx="57" cy="41.8" r="1.4" fill="#FFF"/>`;

    case 'rabbit':
      return `
        ${groundShadow(84, 22)}
        <ellipse cx="38" cy="27" rx="7" ry="18" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="62" cy="27" rx="7" ry="18" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="58" r="22" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 54, 10, 6, true, false, false, false)}`;

    case 'panda':
      return `
        ${groundShadow(84, 24)}
        <circle cx="29" cy="32" r="10" fill="#2B2D42" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="71" cy="32" r="10" fill="#2B2D42" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="54" r="25" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="39" cy="48" rx="7" ry="5.5" transform="rotate(-18 39 48)" fill="#2B2D42"/>
        <ellipse cx="61" cy="48" rx="7" ry="5.5" transform="rotate(18 61 48)" fill="#2B2D42"/>
        <circle cx="39" cy="48" r="2.2" fill="#FFF"/><circle cx="61" cy="48" r="2.2" fill="#FFF"/>
        <ellipse cx="50" cy="58" rx="4.5" ry="3" fill="#2B2D42"/>`;

    case 'lion':
      return `
        ${groundShadow(84, 26)}
        <circle cx="50" cy="50" r="30" fill="#D97706" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="51" r="21" fill="#FDE68A" stroke="${STROKE}" stroke-width="2.8"/>
        ${cartoonFace(50, 48, 9, 5, true, false, false, true)}`;

    case 'tiger':
      return `
        ${groundShadow(84, 24)}
        <circle cx="29" cy="32" r="9" fill="#F77F00" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="71" cy="32" r="9" fill="#F77F00" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="54" r="25" fill="#F77F00" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M44 31 V38 M50 29 V39 M56 31 V38 M26 52 H34 M66 52 H74" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
        ${cartoonFace(50, 50, 10, 6, true, false, false, false)}`;

    case 'bear':
    case 'pig':
    case 'monkey':
    case 'cow':
    case 'sheep':
    case 'fox':
    case 'wolf':
    case 'dragon':
      return `
        ${groundShadow(84, 24)}
        <circle cx="29" cy="32" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="71" cy="32" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="54" r="25" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="50" cy="61" rx="11" ry="8" fill="#FFF8E7" stroke="${STROKE}" stroke-width="2.4"/>
        ${cartoonFace(50, 48, 11, 7, false, false, false, false)}
        <ellipse cx="50" cy="59" rx="4.5" ry="3" fill="${STROKE}"/>`;

    case 'elephant':
      return `
        ${groundShadow(84, 24)}
        <ellipse cx="23" cy="50" rx="12" ry="17" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="77" cy="50" rx="12" ry="17" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="49" r="22" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 45, 10, 6, false, false, false, false)}
        <path d="M45 55 V76 Q55 79 55 70 V55" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2" stroke-linecap="round"/>`;

    case 'horse':
    case 'deer':
      return `
        ${groundShadow(84, 20)}
        <path d="M35 18 L42 36 M65 18 L58 36" stroke="${STROKE}" stroke-width="4" stroke-linecap="round"/>
        <rect x="33" y="34" width="34" height="44" rx="16" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 48, 9, 6, true, false, false, false)}`;

    case 'fish':
    case 'whale':
    case 'shark':
    case 'dolphin':
      return `
        ${groundShadow(82, 24)}
        <path d="M18 50 Q46 22 72 50 Q46 78 18 50 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <polygon points="70,50 85,35 85,65" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="33" cy="46" r="3.8" fill="${STROKE}"/>`;

    case 'frog':
    case 'turtle':
      return `
        ${groundShadow(82, 25)}
        <circle cx="36" cy="35" r="9" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="64" cy="35" r="9" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="50" cy="56" rx="28" ry="20" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 35, 14, 18, true, false, false, false)}`;

    case 'bee':
    case 'butterfly':
    case 'bug':
      return `
        ${groundShadow(84, 22)}
        <ellipse cx="31" cy="44" rx="16" ry="11" fill="#E0FBFC" stroke="${STROKE}" stroke-width="3"/>
        <ellipse cx="69" cy="44" rx="16" ry="11" fill="#E0FBFC" stroke="${STROKE}" stroke-width="3"/>
        <ellipse cx="50" cy="54" rx="13" ry="21" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M39 50 H61 M39 60 H61" stroke="${STROKE}" stroke-width="3.5"/>`;

    case 'paw_print':
    case 'foot_print':
      return `
        ${groundShadow(84, 22)}
        <ellipse cx="50" cy="61" rx="16" ry="13" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="32" cy="42" r="6" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="44" cy="33" r="6" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="56" cy="33" r="6" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="68" cy="42" r="6" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>`;

    // =========================================================================
    // 6. 其余全量模板（文具/五官/天文/居家/交通/穿戴/科学/数字/日历）
    // =========================================================================
    case 'eye':
    case 'glasses':
      return `
        ${groundShadow(82, 25)}
        <path d="M16 50 Q50 22 84 50 Q50 78 16 50 Z" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="50" r="14" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="50" cy="50" r="6" fill="${STROKE}"/><circle cx="46" cy="46" r="2.8" fill="#FFF"/>`;

    case 'ear':
    case 'nose':
    case 'mouth':
    case 'tooth':
      return `
        ${groundShadow(84, 20)}
        <path d="M32 30 C32 22,47 22,50 28 C53 22,68 22,68 30 C70 46,66 76,58 76 C53 76,53 58,50 58 C47 58,47 76,42 76 C34 76,30 46,32 30 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'book':
    case 'chalkboard':
    case 'treasure_map':
      return `
        ${groundShadow(83, 24)}
        <rect x="24" y="22" width="52" height="56" rx="7" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <rect x="24" y="22" width="11" height="56" rx="3" fill="${dark}" stroke="${STROKE}" stroke-width="3.2"/>
        <rect x="42" y="32" width="25" height="14" rx="3" fill="#FFFDF7" stroke="${STROKE}" stroke-width="2.4"/>`;

    case 'pencil':
      return `
        ${groundShadow(83, 20)}
        <polygon points="26,74 34,54 66,22 78,34 46,66" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <polygon points="66,22 78,34 83,29 71,17" fill="#FF8FA3" stroke="${STROKE}" stroke-width="3"/>
        <polygon points="26,74 34,54 46,66" fill="#FFE5D9" stroke="${STROKE}" stroke-width="2.8"/>`;

    case 'ruler':
    case 'eraser':
    case 'brick':
      return `
        ${groundShadow(76, 28)}
        <rect x="18" y="36" width="64" height="28" rx="6" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M30 36 V48 M42 36 V44 M54 36 V48 M66 36 V44" stroke="${STROKE}" stroke-width="3"/>`;

    case 'backpack':
    case 'bag_shop':
      return `
        ${groundShadow(84, 23)}
        <rect x="25" y="30" width="50" height="48" rx="15" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <rect x="34" y="50" width="32" height="20" rx="7" fill="#FFFDF7" stroke="${STROKE}" stroke-width="2.8"/>`;

    case 'sun':
    case 'sun_cloud':
      return `
        ${groundShadow(84, 22)}
        <path d="M50 15 V22 M50 78 V85 M15 50 H22 M78 50 H85 M25 25 L30 30 M70 70 L75 75 M75 25 L70 30 M30 70 L25 75" stroke="#F77F00" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="22" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${cartoonFace(50, 49, 9, 5, true, false, false, false)}`;

    case 'moon':
      return `
        ${groundShadow(84, 22)}
        <path d="M60 21 A29 29 0 1 0 77 70 A22 22 0 1 1 60 21 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'cloud':
    case 'rain_cloud':
    case 'factory_smoke':
      return `
        ${groundShadow(83, 25)}
        <path d="M26 62 H74 A13 13 0 0 0 71 36 A18 18 0 0 0 36 32 A15 15 0 0 0 26 62 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        ${tpl === 'rain_cloud' ? `<path d="M36 68 L32 77 M50 68 L46 77 M64 68 L60 77" stroke="#2B7BBA" stroke-width="3.5" stroke-linecap="round"/>` : ''}`;

    case 'snowflake':
      return `
        ${groundShadow(84, 20)}
        <path d="M50 18 V82 M18 50 H82 M27 27 L73 73 M73 27 L27 73" stroke="url(#gMain)" stroke-width="5.5" stroke-linecap="round"/>`;

    case 'rainbow':
    case 'umbrella':
      return `
        ${groundShadow(84, 24)}
        <path d="M18 54 A32 32 0 0 1 82 54 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M50 54 V74 A5 5 0 0 1 40 74" fill="none" stroke="${STROKE}" stroke-width="3.8" stroke-linecap="round"/>`;

    case 'tree':
    case 'cactus':
      return `
        ${groundShadow(84, 22)}
        <rect x="43" y="54" width="14" height="26" rx="3" fill="#8B5E34" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="35" cy="44" r="16" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="65" cy="44" r="16" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="32" r="19" fill="${light}" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'flower':
      return `
        ${groundShadow(84, 18)}
        <path d="M50 56 V80" stroke="#40916C" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="27" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="33" cy="39" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="67" cy="39" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="38" cy="56" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="62" cy="56" r="10" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="50" cy="43" r="11" fill="#F4C430" stroke="${STROKE}" stroke-width="3"/>`;

    case 'sprout':
    case 'maple_leaf':
      return `
        ${groundShadow(83, 20)}
        <path d="M50 80 V42" stroke="#40916C" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M50 55 C26 55,22 31,45 34 C50 36,50 55,50 55 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M50 47 C74 47,78 23,55 26 C50 28,50 47,50 47 Z" fill="${light}" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'earth':
    case 'ball':
      return `
        ${groundShadow(84, 24)}
        <circle cx="50" cy="50" r="29" fill="#4EA8DE" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M33 31 Q48 38 43 55 Q33 65 26 50 Z M60 36 Q72 46 65 64 Q55 59 60 36 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="2.5"/>`;

    case 'planet':
      return `
        ${groundShadow(84, 22)}
        <circle cx="50" cy="50" r="21" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <ellipse cx="50" cy="50" rx="36" ry="10" transform="rotate(-22 50 50)" fill="none" stroke="#F4C430" stroke-width="5"/>`;

    case 'rocket':
    case 'plane':
      return `
        ${groundShadow(85, 18)}
        <path d="M50 16 C65 32,65 56,60 70 H40 C35 56,35 32,50 16 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="43" r="8" fill="#E0FBFC" stroke="${STROKE}" stroke-width="3"/>
        <polygon points="43,70 57,70 50,83" fill="#F4C430"/>`;

    case 'house':
    case 'school_building':
      return `
        ${groundShadow(82, 28)}
        <rect x="27" y="46" width="46" height="32" rx="3" fill="#FFF8E7" stroke="${STROKE}" stroke-width="3.2"/>
        <polygon points="18,48 50,20 82,48" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <rect x="43" y="56" width="14" height="22" rx="2" fill="#D4A373" stroke="${STROKE}" stroke-width="2.8"/>`;

    case 'door':
    case 'window':
    case 'phone':
    case 'laptop':
      return `
        ${groundShadow(84, 20)}
        <rect x="30" y="20" width="40" height="60" rx="5" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="61" cy="52" r="3.5" fill="#F4C430" stroke="${STROKE}" stroke-width="2"/>`;

    case 'desk':
    case 'chair':
    case 'bed':
    case 'sofa':
    case 'rug':
      return `
        ${groundShadow(83, 28)}
        <rect x="20" y="34" width="60" height="12" rx="4" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <rect x="25" y="46" width="8" height="32" fill="${dark}" stroke="${STROKE}" stroke-width="3"/>
        <rect x="67" y="46" width="8" height="32" fill="${dark}" stroke="${STROKE}" stroke-width="3"/>`;

    case 'lamp':
    case 'lantern':
    case 'bolt':
      return `
        ${groundShadow(84, 18)}
        <path d="M36 42 A15 15 0 1 1 64 42 C64 51,57 54,57 60 H43 C43 54,36 51,36 42 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <rect x="42" y="61" width="16" height="10" rx="3" fill="#8D99AE" stroke="${STROKE}" stroke-width="3"/>`;

    case 'clock':
      return `
        ${groundShadow(84, 24)}
        <circle cx="50" cy="51" r="28" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="51" r="21" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.5"/>
        <path d="M50 51 V36 M50 51 L61 57" stroke="${STROKE}" stroke-width="3.8" stroke-linecap="round"/>`;

    case 'car':
    case 'bus':
    case 'train':
    case 'bike':
    case 'ship':
      return `
        ${groundShadow(80, 30)}
        <path d="M28 44 L36 28 H64 L72 44 Z" fill="#E0FBFC" stroke="${STROKE}" stroke-width="3.2"/>
        <rect x="18" y="44" width="64" height="23" rx="8" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="32" cy="68" r="8.5" fill="${STROKE}"/><circle cx="68" cy="68" r="8.5" fill="${STROKE}"/>`;

    case 'shirt':
    case 'dress':
    case 'pants':
    case 'scarf':
    case 'glove':
    case 'hat':
    case 'shoe':
    case 'sock':
      return `
        ${groundShadow(83, 24)}
        <path d="M35 24 L20 35 L26 47 L33 43 V76 H67 V43 L74 47 L80 35 L65 24 Q50 32 35 24 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'camera':
    case 'microphone':
    case 'guitar':
    case 'drum':
    case 'music_note':
      return `
        ${groundShadow(81, 27)}
        <rect x="20" y="34" width="60" height="40" rx="9" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="54" r="14" fill="#2B2D42" stroke="${STROKE}" stroke-width="3"/>
        <circle cx="50" cy="54" r="7" fill="#4EA8DE"/>`;

    case 'kite':
    case 'balloon':
      return `
        ${groundShadow(85, 16)}
        <polygon points="50,16 74,42 50,68 26,42" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M50 68 Q43 75 53 82" fill="none" stroke="${STROKE}" stroke-width="2.8" stroke-linecap="round"/>`;

    case 'palette':
      return `
        ${groundShadow(82, 26)}
        <path d="M50 21 C27 21,18 39,23 59 C27 77,48 79,55 68 C59 61,70 70,77 57 C84 41,70 21,50 21 Z" fill="#FFF3D6" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="36" cy="39" r="5.5" fill="#E63946"/><circle cx="52" cy="33" r="5.5" fill="#F4C430"/><circle cx="66" cy="43" r="5.5" fill="#2B7BBA"/><circle cx="37" cy="56" r="5.5" fill="#52B788"/>`;

    case 'color_drop':
      return `
        ${groundShadow(84, 22)}
        <path d="M50 20 C50 20,23 48,23 63 A27 27 0 0 0 77 63 C77 48,50 20,50 20 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'number_seal':
      return `
        ${groundShadow(84, 24)}
        <circle cx="50" cy="50" r="29" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="50" r="22" fill="#FFFDF7" stroke="${STROKE}" stroke-width="2.4" stroke-dasharray="4 3"/>
        <text x="50" y="60" text-anchor="middle" font-family="'Arial Rounded MT Bold', Georgia, sans-serif" font-size="${(badge || '').length >= 3 ? '21' : '28'}" font-weight="900" fill="${STROKE}">${badge || '1'}</text>`;

    case 'calendar_leaf':
      return `
        ${groundShadow(83, 25)}
        <rect x="21" y="24" width="58" height="54" rx="9" fill="#FFFDF7" stroke="${STROKE}" stroke-width="3.2"/>
        <path d="M21 39 H79 V32 A8 8 0 0 0 71 24 H29 A8 8 0 0 0 21 32 Z" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <text x="50" y="66" text-anchor="middle" font-family="'Arial Rounded MT Bold', sans-serif" font-size="20" font-weight="900" fill="${STROKE}">${badge || 'DAY'}</text>`;

    case 'runner':
    case 'action_gear':
      return `
        ${groundShadow(84, 23)}
        <circle cx="50" cy="50" r="27" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <polygon points="43,35 66,50 43,65" fill="#FFFDF7" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'prism_gem':
    case 'star_gem':
    case 'cube':
      return `
        ${groundShadow(84, 22)}
        <polygon points="50,18 78,40 67,76 33,76 22,40" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>`;

    case 'compass':
    case 'wind_swirl':
    case 'recycle':
    case 'link_knot':
      return `
        ${groundShadow(84, 24)}
        <circle cx="50" cy="50" r="28" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="50" r="21" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.4"/>
        <polygon points="50,28 58,50 50,72 42,50" fill="#E63946" stroke="${STROKE}" stroke-width="2.5"/>`;

    case 'microscope':
    case 'flask':
    case 'telescope':
    case 'magnifier':
    case 'first_aid':
    case 'thermometer':
    case 'medicine_pill':
    case 'magnet':
      return `
        ${groundShadow(84, 22)}
        <circle cx="43" cy="43" r="21" fill="#E0FBFC" stroke="${STROKE}" stroke-width="4"/>
        <line x1="58" y1="58" x2="77" y2="77" stroke="url(#gMain)" stroke-width="9" stroke-linecap="round"/>`;

    case 'coin':
    case 'key':
      return `
        ${groundShadow(84, 22)}
        <circle cx="50" cy="50" r="27" fill="url(#gMain)" stroke="${STROKE}" stroke-width="3.2"/>
        <circle cx="50" cy="50" r="20" fill="none" stroke="#FFFDF7" stroke-width="2.5"/>`;

    case 'specimen_tag':
    default:
      return buildDistinctFallback(wordItem, c, badge);
  }
}

/* 生词兜底：按词形哈希生成 15 种差异化徽章（5 配色 × 3 形状），
   取代原来所有未命中词都画同一张标本标签导致的连续撞图。 */
const FALLBACK_PALETTES = [
  { fg: '#E76F51', accent: '#2A9D8F' },
  { fg: '#2A9D8F', accent: '#E9C46A' },
  { fg: '#457B9D', accent: '#F4A261' },
  { fg: '#D9A441', accent: '#264635' },
  { fg: '#4E8C6A', accent: '#E76F51' }
];

function wordHash(word) {
  let hash = 0;
  const s = String(word || 'word');
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/* 6 形状 × 5 配色 = 30 种组合，40 个兜底词基本不会连续撞同一张 */
function fallbackShapeSvg(shapeType, fg) {
  switch (shapeType) {
    case 0:
      return `<rect x="21" y="21" width="58" height="58" rx="16" fill="${fg}" stroke="${STROKE}" stroke-width="3.6"/>`;
    case 1:
      return `<circle cx="50" cy="50" r="30" fill="${fg}" stroke="${STROKE}" stroke-width="3.6"/>`;
    case 2:
      return `<polygon points="50,19 79,40 68,78 32,78 21,40" fill="${fg}" stroke="${STROKE}" stroke-width="3.6" stroke-linejoin="round"/>`;
    case 3:
      return `<polygon points="50,18 78,34 78,66 50,82 22,66 22,34" fill="${fg}" stroke="${STROKE}" stroke-width="3.6" stroke-linejoin="round"/>`;
    case 4:
      return `<polygon points="50,17 83,50 50,83 17,50" fill="${fg}" stroke="${STROKE}" stroke-width="3.6" stroke-linejoin="round"/>`;
    default:
      return `<path d="M50 17 L81 30 L81 60 C81 75 66 83 50 87 C34 83 19 75 19 60 L19 30 Z" fill="${fg}" stroke="${STROKE}" stroke-width="3.6" stroke-linejoin="round"/>`;
  }
}

function buildDistinctFallback(wordItem, tint, badge) {
  const word = String((wordItem && wordItem.word) || badge || 'word');
  const pos = String((wordItem && (wordItem.posEn || wordItem.pos)) || '');
  // 词义 + 词性一起拌进哈希：同形不同词性也能分开
  const hash = (wordHash(word) * 31 + wordHash(pos)) >>> 0;
  const p = FALLBACK_PALETTES[hash % FALLBACK_PALETTES.length];
  const fg = tint && tint !== '#2A9D8F' ? tint : p.fg;
  const accent = p.accent;
  const initial = (word.charAt(0) || 'A').toUpperCase();
  const shape = fallbackShapeSvg(hash % 6, fg);

  return `
    ${groundShadow(84, 20)}
    ${shape}
    <circle cx="75" cy="27" r="8" fill="${accent}" stroke="${STROKE}" stroke-width="2.6"/>
    <text x="50" y="62" text-anchor="middle" font-family="'Arial Rounded MT Bold', Georgia, sans-serif" font-size="30" font-weight="900" fill="#FFFDF7">${initial}</text>`;
}

/* =========================================================================
   视觉指纹层（供闯关出题引擎做四宫格互斥）
   —— wordVisualMeta 只查表不出图，1000 词模块加载时用；
   —— resolveWordVisual 才真正渲染 SVG，出题时每屏只算 4 张。
   ========================================================================= */

const NUMBER_WORDS = {
  one: '1', two: '2', three: '3', four: '4', five: '5', six: '6',
  seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12',
  thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16',
  seventeen: '17', eighteen: '18', nineteen: '19', twenty: '20',
  thirty: '30', forty: '40', fifty: '50', sixty: '60', seventy: '70',
  eighty: '80', ninety: '90', hundred: '100'
};

const COLOR_WORDS = {
  red: '#E63946', blue: '#457B9D', yellow: '#E9C46A', green: '#2A9D8F',
  purple: '#8338EC', pink: '#FF8FA3', black: '#2B2D42', white: '#FFFDF7',
  brown: '#8C5A3C', grey: '#9AA5B1', gray: '#9AA5B1'
};

/* 复数 / 常见变形回退到词根：apples→apple、buses→bus、strawberries→strawberry */
function baseForm(word) {
  const s = String(word || '').trim().toLowerCase().replace(/[^a-z]/g, '');
  if (!s) return '';
  if (VISUAL_MAP[s]) return s;
  if (s.length > 3) {
    if (s.slice(-3) === 'ies' && VISUAL_MAP[s.slice(0, -3) + 'y']) return s.slice(0, -3) + 'y';
    if (s.slice(-2) === 'es' && VISUAL_MAP[s.slice(0, -2)]) return s.slice(0, -2);
    if (s.slice(-1) === 's' && VISUAL_MAP[s.slice(0, -1)]) return s.slice(0, -1);
  }
  return s;
}

/* 结构指纹：模板名即指纹，同模板必然同图。
   isConcrete=false 的词不进「听音选图 / 看图选词」，只在拼写模式里练。 */
function wordVisualMeta(wordItem) {
  const raw = String((wordItem && wordItem.word) || '').trim().toLowerCase();
  const base = baseForm(raw);

  if (NUMBER_WORDS[base]) {
    return { visualKey: 'num_' + NUMBER_WORDS[base], isConcrete: true, template: 'number_seal' };
  }
  if (VISUAL_MAP[base]) {
    return { visualKey: 'tpl_' + VISUAL_MAP[base], isConcrete: true, template: VISUAL_MAP[base] };
  }
  if (COLOR_WORDS[base]) {
    return { visualKey: 'color_' + base, isConcrete: true, template: 'color_drop' };
  }

  // 未进精确表：用词库自带主题图出图（拼写模式仍能看见画面），但不算强具象
  const fallbackTpl = (wordItem && (wordItem.word_icon || wordItem.icon)) || 'specimen_tag';
  const h = wordHash(raw) % 97;
  return { visualKey: 'weak_' + h + '_' + raw, isConcrete: false, template: fallbackTpl };
}

/* 数字卡：每个数字一张，指纹与图形都独立 */
function numberCardSvg(num) {
  const size = String(num).length >= 3 ? 30 : (String(num).length === 2 ? 40 : 46);
  return `<circle cx="50" cy="50" r="42" fill="#FFF3D6"/>` +
    `<rect x="22" y="22" width="56" height="56" rx="16" fill="#2A9D8F" stroke="${STROKE}" stroke-width="3.4"/>` +
    `<text x="50" y="${50 + size * 0.36}" font-family="Georgia,serif" font-size="${size}" font-weight="900" fill="#FFFDF7" text-anchor="middle">${num}</text>`;
}

/* 色滴：每个颜色一张，指纹独立 */
function colorDropSvg(hex) {
  return `<circle cx="50" cy="50" r="42" fill="#F4EFE2"/>` +
    `<path d="M50 16 Q50 16 76 54 A26 26 0 1 1 24 54 Q50 16 50 16 Z" fill="${hex}" stroke="${STROKE}" stroke-width="3.4"/>` +
    `<path d="M36 56 Q38 46 46 42" fill="none" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    `<circle cx="58" cy="66" r="4" fill="#FFFDF7" opacity="0.45"/>`;
}

function wrapSvg(inner, tint) {
  const c = tint || '#2A9D8F';
  const light = shadeColor(c, 32);
  const dark = shadeColor(c, -18);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="120" height="120">
    <defs>
      <linearGradient id="gMain" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${light}"/>
        <stop offset="55%" stop-color="${c}"/>
        <stop offset="100%" stop-color="${dark}"/>
      </linearGradient>
    </defs>
    <rect x="3" y="3" width="94" height="94" rx="22" fill="#FFFBF2" stroke="#E8DEC8" stroke-width="2.5"/>
    ${inner}
  </svg>`;
  return `data:image/svg+xml;base64,${utf8ToBase64(svg)}`;
}

/* 统一出图出口：uri + visualKey + isConcrete 一次给全。
   先问 word_art_overlay：v2 重画 54 词 / v1 重画 9 词 / 首尾字母徽章 226 词，
   它不接管的词才落到下面这套原厂模板引擎。 */
function resolveWordVisual(wordItem) {
  if (!wordItem) return { uri: '', visualKey: 'none', isConcrete: false, template: '' };
  const meta = wordVisualMeta(wordItem);

  const overlaid = wordArtOverlay.overlayUri(wordItem);
  if (overlaid) {
    return {
      uri: overlaid,
      visualKey: meta.visualKey,
      isConcrete: meta.isConcrete,
      template: meta.template,
      source: wordArtOverlay.sourceOf(wordItem)
    };
  }

  const base = baseForm(wordItem.word);
  const tint = wordItem.icon_tint || '#2A9D8F';
  const badge = wordItem.icon_badge || (wordItem.word ? String(wordItem.word)[0].toUpperCase() : 'A');

  let inner;
  if (NUMBER_WORDS[base]) {
    inner = numberCardSvg(NUMBER_WORDS[base]);
  } else if (VISUAL_MAP[base]) {
    inner = renderCartoonIllustration(VISUAL_MAP[base], tint, badge, wordItem);
  } else if (COLOR_WORDS[base]) {
    inner = colorDropSvg(COLOR_WORDS[base]);
  } else {
    inner = renderCartoonIllustration(meta.template, tint, badge, wordItem);
  }

  return {
    uri: wrapSvg(inner, tint),
    visualKey: meta.visualKey,
    isConcrete: meta.isConcrete,
    template: meta.template,
    source: 'keep'
  };
}

function getWordSvgDataUri(wordItem) {
  return resolveWordVisual(wordItem).uri;
}

module.exports = {
  getWordSvgDataUri,
  resolveWordVisual,
  wordVisualMeta
};
});
  var __entry = require("word_svg_factory");
  window.WordArt = { get: function (item) { return __entry.getWordSvgDataUri(item); }, visual: function (item) { return __entry.resolveWordVisual(item); } };
})();
