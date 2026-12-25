# 小芽单词 · iPad 离线网页版（HTML / PWA）

一个**零账号、零审核、断网可用**的单词练习页：把小程序里的核心流程原样搬到浏览器里，
在 iPad 上用 Safari 打开后「分享 → 添加到主屏幕」，就能像 App 一样全屏使用。

- 词库：直接复用小程序现有 **1000 词**（一年级 120 / 二 150 / 三 170 / 四 180 / 五 190 / 六 190，每关 10 词）
- 流程：**选关地图 → 闪卡（元音高亮 + 正常读 / 0.7x 慢读）→ 闯关（辨义快筛 + 音节组块拼写，提示 / 退格 / 错词回炉）→ 学习记录（复制今日听写单 / 一键生成 10 词听写单）**
- 发音：调用 iPad 自带的 **en-US 系统语音**（SpeechSynthesis），不联网、不拷 MP3
- 进度：存在 iPad 本地 `localStorage`（key `sprout_ipad_v2`），换设备或清除 Safari 数据会丢失
- 原小程序的 95 个离线 MP3 分包**原封不动**，以后申请好账号上线时不受影响

## 文件清单

| 文件 | 说明 |
| --- | --- |
| `index.html` | 全部界面 + 逻辑（约 63KB，无外部依赖） |
| `lexicon-data.js` | 1000 词数据（由 `tools/build-ipad-web.js` 生成，约 300KB） |
| `spell-helper.js` | 拼写三件套：音节拆分 / 元音掩码 / 挖空 / 形近键（打包自 `miniprogram/utils/spell_helper.js`） |
| `word-art.js` | 1000 词插画（打包自 `utils/word_svg_factory.js`，内联 SVG data URI，约 343KB） |
| `manifest.webmanifest` | PWA 清单（名称、全屏模式、图标） |
| `sw.js` | Service Worker：首次打开把上面这些文件全部缓存，之后断网也能开 |
| `icons/` | 主屏幕图标 180 / 192 / 512 与 maskable 512 |

整个目录约 760KB。

## 怎么放到 iPad 上

**推荐：丢到任意静态托管，拿一个 https 链接**

1. 把整个 `ipad-web/` 文件夹上传到静态托管（GitHub Pages、Cloudflare Pages、腾讯云 COS 静态网站、对象存储都行），得到形如 `https://xxx.pages.dev/` 的地址（必须是 https，PWA 离线缓存与剪贴板都依赖它）。
2. iPad 用 **Safari** 打开这个地址，**联网**等页面完全出来（首次打开会把资源写进离线缓存）。
3. 点 Safari 顶部「分享」→「添加到主屏幕」→ 名称默认「小芽单词」→ 添加。
4. 之后从桌面图标进入就是全屏、无地址栏的样式；**飞行模式也能打开**。

### 用 GitHub Pages（有 GitHub 账号即可，免费）

> 免费账号要求仓库是 **Public**（私有仓库开 Pages 需要付费套餐）。页面本身就是公开可读的静态文件，不涉及任何账号或隐私数据。

1. 登录 GitHub → 右上角「+」→ **New repository** → 仓库名如 `sprout-words` → 选 **Public** → 勾选 Add a README 可不勾 → **Create repository**。
2. 在新仓库页面点 **uploading an existing file**（或 Add file → Upload files）。
3. 把 `sprout-ipad-web-pages-root-2026-12-25.zip` 解压，将里面的**全部内容**（`index.html`、`lexicon-data.js`、`spell-helper.js`、`word-art.js`、`manifest.webmanifest`、`sw.js`、`icons/` 文件夹、`README.md`）拖进上传框 —— 注意 `index.html` 要在仓库**根目录**，不要多套一层文件夹。
4. 下方填一句说明 → **Commit changes**。
5. 仓库顶部 **Settings → Pages** → Source 选 **Deploy from a branch** → Branch 选 **main**、目录选 **/ (root)** → **Save**。
6. 等 1–3 分钟刷新该页面，顶部会出现 `Your site is live at https://<你的用户名>.github.io/sprout-words/`。
7. iPad Safari 打开这个地址，按上面的「分享 → 添加到主屏幕」即可。

之后要更新：在仓库里 **Add file → Upload files** 覆盖改动的文件并 Commit；若改了页面或词库，同时把 `sw.js` 里的 `CACHE` 版本号 +1，iPad 下次联网打开才会换新缓存。

> 中国大陆网络访问 `*.github.io` 有时会慢或打不开；如果 iPad 上打不开，可换 Cloudflare Pages（同样是免费、连 GitHub 仓库即可，域名 `*.pages.dev` 通常更稳）。

**备选：同一 Wi-Fi 下临时试用（不需要托管，但离线缓存不稳定）**

在电脑上进入 `ipad-web` 的上一级目录执行 `python3 -m http.server 8080`，
iPad 浏览器打开 `http://<电脑局域网IP>:8080/ipad-web/`。
这种方式只能临时体验，建议正式使用还是走 https 托管。

> 直接双击 `index.html` 用 `file://` 打开也能玩，但 Service Worker 和「添加到主屏幕」的离线能力不生效，不推荐。

## 发音说明

- 朗读走系统 `speechSynthesis`，`lang = en-US`，正常读 `rate = 1`，慢读 `rate = 0.7`；优先挑 Samantha 等美音音色，找不到就退回任意 en-US，再退回任意英文音色。
- 没有声音时依次检查：① iPad 侧边静音键 / 控制中心音量；② 「设置 → 辅助功能 → 朗读内容 → 声音 → 英语」里下载一个美音（如 Samantha）；③ 记录页底部「测试美音发音」按钮会连读两遍（正常速 + 0.7x）。
- iPadOS 上语音需要**一次用户点击之后**才允许自动朗读（页面已做处理：首次点按后才会自动读单词，点击喇叭/慢读按钮随时可读）。

## 进度与数据

- 记录内容：每词的掌握状态（新词 / 已会认 / 已精通）、拼写阶 0–4、错词次数、今日独立拼写通关词表、连续学习天数。
- 规则与小程序一致：快筛答对 → 会认；拼写全对 → 拼写阶 +1（封顶 4，到 4 才算「已精通」）；拼错 → 等级不变、记一次错并回炉到队尾；快筛答错 → 降一级。
- 星级：本关 10 词全部拼写阶 ≥1 → 1 星；一半以上 ≥2 → 2 星；全部 =4 → 3 星。
- 每关 10 词、一轮 10 词，连续 4 轮全对即可把这一关练到 3 星；「只练 5 词」用于快速热身。
- 记录页底部「重置本年级进度」会二次确认后清空当前年级的状态 / 拼写阶 / 错词。

## 更新词库 / 更新版本

```bash
node tools/build-ipad-web.js        # 重新生成 lexicon-data.js / spell-helper.js / word-art.js
```

改了 `index.html` 或重新生成了数据后，要把 `ipad-web/sw.js` 里的 `CACHE = 'sprout-ipad-v1'` 版本号 +1，
iPad 上下次联网打开才会丢掉旧缓存、换上新版本。

## 自动化验证

```bash
NODE_PATH=/Users/yiranchuanmei-studio/node_modules node tools/check-ipad-web.js
```

脚本会自己起静态服务，用 Chrome 的 iPad 视口（竖屏 820×1180、横屏 1180×820）跑完：
地图 → 闪卡（元音高亮 / 看中文 / 慢读 / 生词 / 翻页）→ 闯关 A/B（提示、退格、点错撤回、整词回炉 + Look & Say、升星）→ 记录（指标、错词榜、复制听写单、测试发音）→ 刷新持久化 → Service Worker 断网重开 → 年级切换，
并把截图存到 `tools/_ipad_shots/`。当前 82 项全部通过，控制台零报错。

## 已知边界

- 只做 iPad / 桌面浏览器横竖屏，未专门适配手机窄屏（能用，但按钮偏大）。
- 不包含小程序里的收费解锁、家长档案、每日一词等页面；这些仍只在原小程序里。
- 语音音色取决于设备装了哪些英文语音，不同 iPad 上音色可能略有差异（但都是系统离线语音，不联网）。
