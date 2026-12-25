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
__def("spell_helper", function (module, exports, require) {
/**
 * utils/spell_helper.js —— 欧美小学拼写训练三件套（纯函数 · 零依赖 · 可 Node 直测）
 *
 *   1. splitWordChunks(word)      音节视觉切分：把长词切成 2-3 个字母组块
 *   2. isSightWord(word)          视觉词（高频不规则发音词）判定
 *   3. buildConfusingKeys(word)   形近 / 同音强干扰字母键位
 *
 * 为什么要有「组块」：英语母语小学教拼写不是逐个字母背，而是把词切成
 * 发音单元（chunk），如 wa-ter-mel-on。孩子一次只需记住 2-4 个字母，
 * 长词的工作记忆负荷立刻降下来。这里用简化版 VCV 切分规则：
 *
 *   两个元音组之间夹 1 个辅音  → 辅音归后（wa | ter）
 *   夹 2 个辅音                → 从中间分开（com | put）
 *   夹 3 个及以上辅音          → 最后一个辅音归后（grand | ma / pump | kin）
 *
 * 切出来超过 3 块时，合并「字母数之和最小且最靠右」的相邻两块，
 * 直到只剩 3 块（wa-ter-mel-on → wa-ter-melon）。
 */

/* 元音只认 a e i o u；y 在词首是辅音（yes / you），其余位置按元音处理（my / happy / cry） */
const VOWELS = 'aeiou';

function isVowelAt(word, idx) {
  const c = word.charAt(idx).toLowerCase();
  if (VOWELS.indexOf(c) >= 0) return true;
  if (c === 'y') return idx > 0;
  return false;
}

/** 只留字母，统一小写：ice-cream → icecream、don't → dont */
function cleanWord(word) {
  return String(word == null ? '' : word).replace(/[^a-zA-Z]/g, '').toLowerCase();
}

/** 连续元音视为一个元音组，返回 [[start, end], ...] 闭区间 */
function vowelGroups(word) {
  const groups = [];
  let i = 0;
  const len = word.length;
  while (i < len) {
    if (isVowelAt(word, i)) {
      let j = i;
      while (j + 1 < len && isVowelAt(word, j + 1)) j += 1;
      groups.push([i, j]);
      i = j + 1;
    } else {
      i += 1;
    }
  }
  return groups;
}

/** 元音位掩码，供 Look & Say 示教阶段把元音字母染成暖橙 #E09F3E */
function vowelMask(word) {
  const w = cleanWord(word);
  const out = [];
  for (let i = 0; i < w.length; i += 1) out.push(isVowelAt(w, i));
  return out;
}

/** 把切点数组转成块数组；单字母块并进「较短的那个邻居」，避免出现孤零零的 "e"
 *  （te|leph|o|ne → o 与 ne 合并成 one；cho|co|at|e → e 与 at 合并成 ate） */
function cutToChunks(word, cuts) {
  const points = [0].concat(cuts, [word.length]);
  const raw = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const seg = word.slice(points[i], points[i + 1]);
    if (seg) raw.push(seg);
  }

  const merged = [];
  for (let i = 0; i < raw.length; i += 1) {
    const seg = raw[i];
    if (seg.length >= 2 || !merged.length) {
      merged.push(seg);
      continue;
    }
    // 单字母：比较前一块与后一块的长度，并进短的那边
    const prevLen = merged[merged.length - 1].length;
    const nextLen = i + 1 < raw.length ? raw[i + 1].length : Infinity;
    if (nextLen < prevLen) {
      raw[i + 1] = seg + raw[i + 1];
    } else {
      merged[merged.length - 1] += seg;
    }
  }
  // 首块若是单字母（如 "a-bove"），并进后一块
  if (merged.length > 1 && merged[0].length === 1) {
    merged[1] = merged[0] + merged[1];
    merged.shift();
  }
  return merged;
}

/** 块数超限时，反复合并「和最小且最靠右」的相邻两块 */
function reduceChunks(chunks, maxChunks) {
  const out = chunks.slice();
  while (out.length > maxChunks) {
    let bestIdx = 0;
    let bestSum = Infinity;
    for (let i = 0; i < out.length - 1; i += 1) {
      const sum = out[i].length + out[i + 1].length;
      // <= 保证同分时取更靠右的那对
      if (sum <= bestSum) {
        bestSum = sum;
        bestIdx = i;
      }
    }
    out.splice(bestIdx, 2, out[bestIdx] + out[bestIdx + 1]);
  }
  return out;
}

/* 二合辅音：发音是一个整体，绝不能在中间切开（el-eph-ant 而非 el-ep-hant） */
const DIGRAPHS = { ch: 1, sh: 1, th: 1, ph: 1, wh: 1, gh: 1, ck: 1, ng: 1, qu: 1 };

/* 合法音节首（onset）：3 个辅音相连时，后两个若能构成 onset 就整块归后
   （but-ter-fly 的 fl、pump-kin 的 pk 不是 onset 所以 pk 拆开） */
const ONSETS = {
  bl: 1, br: 1, cl: 1, cr: 1, dr: 1, fl: 1, fr: 1, gl: 1, gr: 1, pl: 1, pr: 1,
  sc: 1, sh: 1, sk: 1, sl: 1, sm: 1, sn: 1, sp: 1, st: 1, sw: 1, th: 1, tr: 1,
  tw: 1, ch: 1, ph: 1, wh: 1, kn: 1, wr: 1, qu: 1
};

/**
 * 音节视觉切分
 * @param {String} word 任意单词（含连字符 / 撇号会自动清洗）
 * @param {Object} [opts] { maxChunks=3, minLength=5 }
 * @returns {Array<{text:String, start:Number, end:Number, vowelMask:Array<Boolean>}>}
 *          长度 < minLength 或单音节词只返回一个块
 */
function splitWordChunks(word, opts) {
  const options = opts || {};
  const maxChunks = options.maxChunks || 3;
  const minLength = options.minLength || 5;
  const w = cleanWord(word);

  const single = (text) => [{
    text: text,
    start: 0,
    end: text.length,
    vowelMask: vowelMask(text)
  }];

  if (w.length < minLength) return single(w);

  const groups = vowelGroups(w);
  // 0 个元音（TV / hmm）或 1 个元音（strength / school）都是单音节，整块记
  if (groups.length < 2) return single(w);

  const cuts = [];
  for (let i = 0; i < groups.length - 1; i += 1) {
    const prevEnd = groups[i][1];
    const nextStart = groups[i + 1][0];
    const gap = nextStart - prevEnd - 1; // 两组之间的辅音个数
    if (gap <= 0) continue;

    const cluster = w.slice(prevEnd + 1, nextStart);
    let cut;

    if (gap === 1) {
      // V-CV：辅音通常归后（be|cause），但前块不能只剩一个字母（e|lephant → el|ephant）
      cut = prevEnd + 2 > 2 ? prevEnd + 1 : prevEnd + 2;
    } else if (gap === 2) {
      if (DIGRAPHS[cluster]) {
        cut = nextStart;          // 二合辅音整体归前：tea|cher → teach|er
      } else {
        cut = prevEnd + 2;        // VC-CV：从中间分开（com|puter）
      }
    } else {
      const tail = cluster.slice(cluster.length - 2);
      cut = ONSETS[tail] ? prevEnd + 2 : nextStart - 1;
      // 后两个辅音能起音节 → 第一个辅音归前（but|ter|fly）
      // 否则 → 只有最后一个辅音归后（grand|ma / pump|kin）
    }

    if (cut > 0 && cut < w.length && cuts.indexOf(cut) < 0) cuts.push(cut);
  }

  if (!cuts.length) return single(w);

  let chunks = cutToChunks(w, cuts);
  chunks = reduceChunks(chunks, maxChunks);

  const out = [];
  let cursor = 0;
  for (let i = 0; i < chunks.length; i += 1) {
    const text = chunks[i];
    out.push({
      text: text,
      start: cursor,
      end: cursor + text.length,
      vowelMask: vowelMask(text)
    });
    cursor += text.length;
  }
  return out;
}

/* ---------------------------------------------------------------
 * 视觉词（Sight Words）：小学阶段要求「见词即读」的高频词。
 * 共同特征是不符合基础自然拼读规则，靠规则拼不出来，只能整体记忆。
 * 取自 Dolch / Fry 高频表，并只保留不规则发音的那批。
 * --------------------------------------------------------------- */
const SIGHT_WORD_LIST = [
  'a', 'about', 'after', 'again', 'all', 'always', 'am', 'an', 'and', 'another',
  'any', 'are', 'around', 'as', 'ask', 'at', 'ate', 'away', 'be', 'because',
  'been', 'before', 'best', 'better', 'both', 'bring', 'brown', 'but', 'buy', 'by',
  'call', 'came', 'can', 'carry', 'clean', 'cold', 'come', 'could', 'cut', 'did',
  'do', 'does', 'done', 'down', 'draw', 'drink', 'eat', 'eight', 'every', 'fall',
  'far', 'fast', 'find', 'first', 'five', 'fly', 'for', 'found', 'four', 'friend',
  'from', 'full', 'funny', 'gave', 'get', 'give', 'go', 'goes', 'going', 'gone',
  'good', 'got', 'green', 'grow', 'had', 'has', 'have', 'he', 'help', 'her',
  'here', 'him', 'his', 'hold', 'hot', 'how', 'hurt', 'if', 'in', 'into',
  'is', 'it', 'its', 'jump', 'just', 'keep', 'kind', 'know', 'laugh', 'let',
  'light', 'like', 'little', 'live', 'long', 'look', 'made', 'make', 'many', 'may',
  'me', 'might', 'more', 'most', 'much', 'must', 'my', 'myself', 'never', 'new',
  'no', 'not', 'now', 'of', 'off', 'old', 'on', 'once', 'one', 'only',
  'open', 'or', 'other', 'our', 'out', 'over', 'own', 'people', 'pick', 'play',
  'please', 'pretty', 'pull', 'put', 'ran', 'read', 'red', 'ride', 'right', 'round',
  'run', 'said', 'saw', 'say', 'school', 'see', 'seven', 'shall', 'she', 'show',
  'sing', 'sit', 'six', 'sleep', 'small', 'so', 'some', 'soon', 'start', 'stop',
  'take', 'talk', 'tell', 'ten', 'thank', 'that', 'the', 'their', 'them', 'then',
  'there', 'these', 'they', 'think', 'this', 'those', 'three', 'to', 'today', 'together',
  'too', 'took', 'try', 'two', 'under', 'up', 'upon', 'us', 'use', 'very',
  'walk', 'want', 'warm', 'was', 'wash', 'watch', 'we', 'well', 'went', 'were',
  'what', 'when', 'where', 'which', 'while', 'white', 'who', 'why', 'will', 'wish',
  'with', 'woman', 'word', 'work', 'would', 'write', 'yellow', 'yes', 'you', 'your'
];

const SIGHT_WORDS = {};
SIGHT_WORD_LIST.forEach((w) => { SIGHT_WORDS[w] = true; });

/** 视觉词判定：只认整词，复数 / 变形不自动继承（apples 不算 sight word） */
function isSightWord(word) {
  return !!SIGHT_WORDS[cleanWord(word)];
}

/* ---------------------------------------------------------------
 * 形近 / 同音干扰字母：孩子拼错绝大多数不是「不会」，而是听不出
 * 或分不清相近的字母组合。键盘里塞进这些易混项，逼孩子做精确辨析。
 *
 *   b↔d↔p   镜像混淆（最经典）
 *   m↔n↔h   鼻音口型接近
 *   a↔e↔i   短元音听感接近
 *   o↔u     短元音听感接近
 *   c↔k↔s   同音 /s/ /k/
 *   f↔v↔w   唇齿音
 *   g↔j     同音 /dʒ/
 *   r↔l     亚洲学习者最典型
 *   s↔z↔x   同音 /s/ /z/
 *   t↔d     清浊对应
 *   p↔q     镜像
 * --------------------------------------------------------------- */
const CONFUSE_MAP = {
  a: ['e', 'u'],
  e: ['a', 'i'],
  i: ['e', 'y'],
  o: ['u', 'a'],
  u: ['o', 'a'],
  y: ['i', 'e'],
  b: ['d', 'p'],
  d: ['b', 't'],
  p: ['q', 'b'],
  q: ['p', 'g'],
  m: ['n', 'w'],
  n: ['m', 'h'],
  h: ['n', 'b'],
  c: ['k', 's'],
  k: ['c', 'g'],
  g: ['j', 'q'],
  j: ['g', 'y'],
  s: ['z', 'c'],
  z: ['s', 'x'],
  x: ['s', 'z'],
  t: ['d', 'f'],
  f: ['v', 't'],
  v: ['f', 'w'],
  w: ['v', 'u'],
  r: ['l', 'n'],
  l: ['r', 't']
};

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

/* 混淆对的价值分：分数越高越该塞进键盘。
   镜像（b/d、p/q）和鼻音（m/n）、边音（r/l）是孩子拼错的第一大来源，
   权重必须压过 g→q 这种冷门混淆。 */
const PAIR_SCORE = {};
[
  ['bd', 10], ['db', 10], ['pq', 10], ['qp', 10],
  ['mn', 8], ['nm', 8], ['rl', 8], ['lr', 8], ['nh', 8], ['hn', 8],
  ['sz', 8], ['zs', 8], ['ck', 8], ['kc', 8], ['gj', 5], ['jg', 5],
  ['fv', 8], ['vf', 8], ['vw', 8], ['wv', 8],
  ['td', 7], ['dt', 7], ['pb', 7], ['bp', 7], ['kg', 7], ['gk', 7],
  ['ae', 6], ['ea', 6], ['ei', 6], ['ie', 6], ['ou', 6], ['uo', 6], ['iy', 6], ['yi', 6],
  ['sx', 5], ['xs', 5], ['mw', 5], ['wm', 5], ['bt', 5], ['tb', 5]
].forEach((pair) => { PAIR_SCORE[pair[0]] = pair[1]; });

function pairScore(target, distractor) {
  return PAIR_SCORE[target + distractor] || 4;
}

function shuffleArr(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = copy[i];
    copy[i] = copy[j];
    copy[j] = t;
  }
  return copy;
}

/**
 * 生成一整排字母键位：目标词每个字母各占一个键（重复字母就有多个键，
 * 保证能拼出 apple 的两个 p），再按 CONFUSE_MAP 补形近干扰键。
 * 干扰字母用「轮询」收集：先给每个目标字母各取第一个易混项，再回头取
 * 第二个。这样不会因为某个字母的混淆表长就把别人的名额挤掉，也避免了
 * 随机抽取导致键盘里混进一堆跟目标词毫无关系的 q / x / z。
 *
 * @param {String} word
 * @param {Object} [opts] { minKeys, maxKeys=18, distractRatio=0.9 }
 * @returns {Array<{char:String, isTarget:Boolean}>} 已打乱顺序
 */
function buildConfusingKeys(word, opts) {
  const options = opts || {};
  const w = cleanWord(word);
  const maxKeys = options.maxKeys || 18;
  const minKeys = options.minKeys || Math.max(10, w.length + 5);
  const distractRatio = options.distractRatio == null ? 0.9 : options.distractRatio;

  const keys = [];
  const targetSet = {};

  // 1) 目标字母逐个成键（保留重复）
  for (let i = 0; i < w.length; i += 1) {
    const ch = w.charAt(i);
    keys.push({ char: ch, isTarget: true });
    targetSet[ch] = true;
  }

  // 2) 轮询各字母的易混表，去重收集，再按「易混价值」降序挑
  const pools = [];
  for (let i = 0; i < w.length; i += 1) {
    pools.push((CONFUSE_MAP[w.charAt(i)] || []).slice());
  }
  const candidates = [];
  const seen = {};
  let round = 0;
  let progressed = true;
  while (progressed && candidates.length < maxKeys * 2) {
    progressed = false;
    for (let i = 0; i < pools.length; i += 1) {
      const ch = pools[i][round];
      if (!ch || targetSet[ch] || seen[ch]) continue;
      seen[ch] = true;
      candidates.push({
        char: ch,
        score: pairScore(w.charAt(i), ch),
        order: candidates.length
      });
      progressed = true;
    }
    round += 1;
  }

  // 分数高的优先；同分保持轮询顺序，保证覆盖到不同位置的字母
  candidates.sort((a, b) => (b.score - a.score) || (a.order - b.order));

  const targetCount = w.length;
  const desiredDistract = Math.min(
    candidates.length,
    Math.max(Math.round(targetCount * distractRatio), minKeys - targetCount),
    maxKeys - targetCount
  );
  const distractors = candidates.slice(0, desiredDistract).map((c) => c.char);

  // 3) 干扰数不够就从未出现的字母里补，保证键位不少于 minKeys
  if (targetCount + distractors.length < minKeys) {
    const rest = shuffleArr(ALPHABET.split('')).filter((ch) => !targetSet[ch] && distractors.indexOf(ch) < 0);
    let p = 0;
    while (targetCount + distractors.length < minKeys && p < rest.length) {
      distractors.push(rest[p]);
      p += 1;
    }
  }

  for (let i = 0; i < distractors.length; i += 1) {
    keys.push({ char: distractors[i], isTarget: false });
  }

  return shuffleArr(keys);
}

/* ---------------------------------------------------------------
 * 四阶动态挖空：按词条当前 spellLevel 决定这一轮挖几个空、挖在哪。
 *
 *   Level 1  初识破冰   只挖 1 个字母（优先元音），其余全亮
 *   Level 2  组块强化   挖 2 个字母；长词优先挖掉一个完整音节组块
 *   Level 3  骨架默写   挖 3 个以上，保留首字母 + 1 个支撑字母
 *   Level 4  独立全拼   全部清空
 *
 * 「每次随机换位」是这套设计的关键：同一档位每次出题都重新抽，
 * 孩子没法记住「上次挖的是第 3 格」，必须扫视整个词。
 * 随机源可注入（rng），方便单测固定序列。
 * --------------------------------------------------------------- */
function shuffleWith(arr, rng) {
  const rand = typeof rng === 'function' ? rng : Math.random;
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const t = copy[i];
    copy[i] = copy[j];
    copy[j] = t;
  }
  return copy;
}

/**
 * @param {String} word
 * @param {Number} level 1–4（spellLevel + 1，见 challengeLevelOf）
 * @param {Function} [rng] 0–1 随机源
 * @returns {Array<Number>} 需要挖空的字母下标（升序）
 */
function pickBlankIndices(word, level, rng) {
  const w = cleanWord(word);
  const n = w.length;
  const rand = typeof rng === 'function' ? rng : Math.random;
  const lv = Math.max(1, Math.min(4, Number(level) || 1));
  if (n <= 1) return [];

  const all = [];
  for (let i = 0; i < n; i += 1) all.push(i);
  if (lv >= 4) return all;

  const vowels = all.filter((i) => isVowelAt(w, i));
  const pick = (pool, k) => shuffleWith(pool, rand).slice(0, Math.max(0, k));

  if (lv === 3) {
    /* 骨架默写：首字母必留；8 字母以上再留 1 个随机支撑字母 */
    const keep = { 0: true };
    const supportCount = n >= 5 ? 1 : 0;
    pick(all.filter((i) => i !== 0), supportCount).forEach((i) => { keep[i] = true; });
    let blanks = all.filter((i) => !keep[i]);
    /* 短词兜底：至少挖 3 格，宁可牺牲支撑字母 */
    if (blanks.length < 3) {
      blanks = pick(all.filter((i) => i !== 0), Math.min(n - 1, 3));
    }
    return blanks.sort((a, b) => a - b);
  }

  if (lv === 2) {
    /* 组块强化：长词优先整块挖掉，短词挖 2 个散字母 */
    if (n >= 7) {
      const chunks = splitWordChunks(w);
      const cand = chunks.filter((c) => c.text.length >= 2 && c.text.length <= 4);
      if (cand.length) {
        const c = cand[Math.floor(rand() * cand.length)];
        const out = [];
        for (let i = c.start; i < c.end; i += 1) out.push(i);
        if (out.length >= 2) return out.slice(0, Math.min(3, out.length));
      }
    }
    const k = Math.min(n - 1, Math.max(2, Math.round(n * 0.35)));
    const first = pick(vowels.length ? vowels : all, 1);
    const rest = pick(all.filter((i) => first.indexOf(i) < 0), k - 1);
    return first.concat(rest).sort((a, b) => a - b);
  }

  /* Level 1：只挖 1 格，优先元音（承载发音，最值得先记） */
  const pool = vowels.length ? vowels : all;
  return pick(pool, 1);
}

/** 词条当前等级 → 这一轮该出的难度（最高 4 档） */
function challengeLevelOf(spellLevel) {
  const lv = Math.max(0, Math.min(4, Number(spellLevel) || 0));
  return Math.min(4, lv + 1);
}

module.exports = {
  splitWordChunks,
  isSightWord,
  buildConfusingKeys,
  vowelMask,
  cleanWord,
  pickBlankIndices,
  challengeLevelOf,
  SIGHT_WORD_LIST,
  SIGHT_WORDS,
  CONFUSE_MAP
};

});
  var __entry = require("spell_helper");
  window.SpellHelper = __entry;
})();
