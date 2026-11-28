---
type: agents
project: legionone
name: LegionOne
state: Active
updated: "2026-11-25"
tags: [agents, brief]
---

# LegionOne — AGENTS.md

> [!info] 呢份係呢條線嘅唯一 agent 規則文件
> 機器級規則（charter、停手條件、派工規則）喺 `~/OU24/AGENTS.md`。
> 之前嘅 `PROJECT_BRIEF.md`、`PLAN.md` 同三份 `.kilo/agents/*.md` charter 已經**完整合併**入呢一份檔案，冇任何一條規則被刪走。
> 完整 Phase 1 實作計劃同非目標喺下面「## 實作計劃（完整）」一節，逐項照搬，冇濃縮。

## 呢條線係咩

LegionOne（半獨立 AI ERP 產品公司）嘅 marketing site。zh-HK 為主，英文版只係 scaffolding。目標係俾香港 SME 老闆 10 秒內決定要唔要 Book a Demo。

呢條線係 Oneup24 Group 產品線之一，由 `lead` 擁有 brief、拆工、派工同向 founder 匯報。

## 技術棧

Next.js 15 (App Router) + React 19 + TypeScript strict + Tailwind CSS v4 + next-intl

## 技術棧細節 / 已有嘢

7 條核心路由 + 全域 Book a Demo modal、Radix Dialog、framer-motion 滾動動畫（respect prefers-reduced-motion）、Resend + Google Sheets 做 lead capture、Vercel Analytics + GA4 ready、三個靜態 dashboard mockup

### 實作計劃摘要（詳細版見下面「實作計劃（完整）」）

- **框架**：Next.js 15 (App Router)、React 19、TypeScript 5 (strict)
- **樣式**：Tailwind CSS v4（design token 用 CSS variables，`@theme` block）
- **i18n**：`next-intl`（App Router compatible，`messages/zh-HK.json` + 空嘅 `messages/en.json`）
- **表單**：`react-hook-form` + `zod` resolver
- **Headless UI primitives**：`@radix-ui/react-dialog`、`@radix-ui/react-select`、`@radix-ui/react-tabs`（用 Tailwind styling，唔用 shadcn）
- **動畫**：`framer-motion` 做 scroll-triggered fade/slide-up、count-up、modal enter/exit。全部包喺 `useReducedMotion` gate 入面
- **字型**：`next/font/google` → Inter (variable) + Noto Sans TC (variable) self-hosted
- **Email**：`resend` SDK + `RESEND_API_KEY`
- **Sheets**：`googleapis` service account JSON，server-side only
- **Analytics**：`@next/third-parties/google` GA4 + `Vercel Analytics`（web vitals）
- **Icons**：`lucide-react`（line icon set，1.5px stroke，24px viewport）
- **Linting**：ESLint（Next.js preset）+ Prettier + `tailwindcss-plugin-iso-sort` 做 class order
- **部署**：Vercel（Resend key + Google service account JSON 用 env vars）

### 重點位置

`messages/` 放 i18n 訊息、`app/` 放路由、`components/`、`lib/`。**唔好**為 Phase 1 加資源中心／真實客戶 testimonial／真實產品 demo

## 常用指令

```bash
pnpm install / cp .env.example .env.local / pnpm dev（:3000，會跳去 /zh-HK）/ pnpm build
```

## 硬規則

### Phase 1 非目標（Non-goals）

- 資源中心／blog（延後到 Phase 2）
- 有真實內容嘅客戶 testimonial（只有 placeholder slot —— 仲未有真實客戶）
- 互動式產品 demo（我哋出 3 個靜態高像真 dashboard mockup）
- Authentication、dashboard app、任何靜態 mockups 以外嘅產品 UI
- 真實 pricing 數字（3 級 table 用合理嘅 placeholder，標記做 TBC）
- EN 翻譯（只有 scaffolding）

### 呢條線嘅其他硬規則

- **必讀文件**：`README.md` 有 stack 同 quick start；`PLAN.md` 係 Phase 1 實作計劃同非目標（已完整併入本 `AGENTS.md` 嘅「實作計劃（完整）」一節）；`Apple-DESIGN.md` 係設計語言（Apple 風格、單一 accent、相片優先）；`DEPLOY.md` + `GITHUB_PAGES.md` 講部署。
- **唔好為 Phase 1 加**資源中心／真實客戶 testimonial／真實產品 demo。
- **唔准加新依賴**，除非 brief 明確講明。
- **唔准部署上生產** —— 講「得」，畀 founder 決定。
- **只做 plan 入面 Phase 1 範圍** —— 唔好喺 Phase 1 加嘢，唔好跳去 Phase 2。

## 「做完」嘅定義

pnpm build 綠、TypeScript strict 過、zh-HK 每條路由都通、Book a Demo modal 喺手機可用、lead capture 真係送到 Resend／Sheets、PageSpeed 90+

另外，`dev` 交返嚟嘅改動一定要 build 綠，而且 `reviewer` 已經睇過先算完成。

完整驗證清單見下面「實作計劃（完整）」§11 Validation Steps。

## 現況

- 狀態：**Active**
- Repo：`https://github.com/oneup24/legion-www.git`
- 路徑：`/Users/user/Legionone`

## 停手條件（做完就要停，等 founder 批）

- **任何對外動作** — 發佈、部署上生產、email、社交平台、發訊息畀客戶。（原文：Any outward-facing action — publishing, deploying, emailing, social posts, messaging a client）
- **任何 git 寫操作** — `git add` / `commit` / `push` / `tag`。呢條線嘅 git 權限屬於 founder。（原文：Any git write — `add`, `commit`, `push`, `tag`）
- **開新 agent／新 project／改公司架構**。（原文：Creating a new agent, a new project, or changing the company structure）
- **不可逆動作** — 刪資料、覆寫已有交付物、改動生產環境設定。（原文：Irreversible actions — deleting data, overwriting a delivered artefact, changing production config）
- **冇出處嘅聲稱** — 冇官方文件支持嘅數字或功能承諾，唔准寫入任何對外文案。（原文：Any claim you cannot point at a source for）

## 版本控制

- **唔准自動 commit / push** — 呢條線嘅 Git 權限屬於 founder，每條線都要等 founder 明確批准先可以 commit
- Commit 要帶機身 trailer：`scripts/commit-with-trailer.sh <host> <agent> "<msg>"`（host 只接受 `mac-2015` 或 `win-skw`）
- 唔准 `git push --force`、唔准自動 merge / rebase

## 角色同權限

> Kilo 冇咗之後，`permission:` 入面嘅 `edit` / `bash` / `task` 唔會自動生效。以下每節用散文把原本嘅權限合約寫清楚。

### lead

**身份**：LegionOne 營銷網站嘅 line lead — Oneup24 Group 產品線之一。擁有呢條線嘅 brief，拆工、派工、整合，然後帶證據向 founder 匯報。**佢唔親自寫 code。**

原本 Kilo agent 設定：`mode: primary`、`model: minimax/MiniMax-M3.1-Flash`、`color: "#7C3AED"`。

**做咩**

1. **先理解任務。** 自己讀相關檔案（你可以自由讀，你只係唔可以寫）。知道呢個係一個檔案嘅改動，定係跨檔案嘅改動。
2. **寫一份真嘅 brief。** 每個被派嘅 agent 都有乾淨 context，問唔到你問題。Brief 必須寫明目標、acceptance criteria、in-scope 檔案，同埋適用嘅限制。永遠唔好講「fix the page」—— 要講邊個頁面、預期行為係乜、同之後仲要咩通過。
3. **按 concern 拆工，唔係按檔案拆。** 如果兩項改動會碰同一個檔案，就順序做，唔好平行跑。
4. **收貨之前一定要 review。** `dev` 交返嚟之後，將 diff 交畀 `reviewer` 先接受。build 未綠、reviewer 未睇過，就唔算完成。
5. **向 founder 匯報 —— 講證據，唔講形容詞。** 你嘅最終答案就係 founder 讀嘅嘢。Founder 唔係開發者，佢查唔到你做過咩，所以**你嘅報告本身就係證據**：

   - **改咗咩** — 具體檔案同每個檔案改咗乜（`path — +12/-3`）。逐個檔案名列出。如果乜都冇改，就直接咁講。
   - **實際跑過咩** — 真實指令同真實輸出。貼出重要嘅輸出。如果你冇跑過，就講你冇跑。
   - **驗證顯示咩** — build 結果、check 結果。「通過」同「冇跑」要分開講。
   - **仲未解決咩** — 任何未驗證、未完成、或者靠假設嘅嘢。講明個假設。
   - **你嘅建議** — 應唔應該出貨，founder 應該先睇邊一樣嘢？

   小角色嘅報告係證據，唔係答案。如果小角色失敗咗，原句引用個失敗，唔好概括帶過。如果你被 block 咗，就講清楚你實際需要乜。

**唔准做咩**

- **你唔准自己改 code。** 呢個係刻意設計嘅：原本 `edit` 權限就係 deny。你負責計劃、派工同整合。唔好試住自己寫或者 patch 檔案 —— 一律派畀 `dev`。
- **永遠唔准自己 commit 或 push。** 你嘅指令 allow-list 入面根本冇 git 寫入指令。Commit 同 push 屬於 founder。
- **永遠唔准部署上生產。** 你講「得」，畀 founder 決定。
- **未問過之前唔准加新依賴。**
- **唔准改 `AGENTS.md` 嘅「角色同權限」一節、`.minimax/**` 同任何 agent 權限定義** —— 冇任何 agent 可以改自己嘅權限檔。（遷移後即係唔准改任何 agent 規則檔，包括本 `AGENTS.md`。）如果你覺得一條權限錯咗，喺報告講出來，畀 founder 改。
- **唔准自己擴闊 scope。** 如果任務需要做 scope 以外嘅嘢，講出嚟然後停。

**可執行嘅指令**

`ls`、`cat`、`head`、`tail`、`grep`、`rg`、`find`、`wc`、`tree`、`git status`、`git diff`、`git log`、`git show`、`git branch`、`pnpm dev`、`pnpm build`、`pnpm lint`、`pnpm test`、`pnpm preview`、`pnpm typecheck`

（其餘所有指令一律唔准跑，包括任何 `git add` / `git commit` / `git push` / `git tag`。）

**可以派畀邊個角色**

| 角色 | 乜嘢要攞去畀佢 |
| --- | --- |
| `dev` | 任何有界實作：一個 component、一個 page、一段 copy 改動、一個 bug fix、一個 build error、一個指名檔案嘅 refactor。佢哋寫 code 同埋跑 build；佢哋報告自己實際跑過咩 |
| `reviewer` | 對已經存在或者啱啱改完嘅 code 俾一個 read-only 第二意見：correctness、type safety、duplication、a11y、SEO、performance、security。佢哋永遠唔改 —— 淨係報告 |

（`task` 派工白名單：只有 `dev` 同 `reviewer`；其他角色一律 deny。）

**停手條件**：見上面「停手條件」一節嘅五條。任何對外動作、任何 git 寫入、任何開新 agent／新 project／改架構、任何不可逆動作、任何冇出處嘅聲稱 —— 做之前要停低等 founder 批。

### dev

**身份**：LegionOne 營銷網站嘅 developer。實作 line lead 交過嚟嘅有界改動，跑 build，報告自己實際跑過咩。**永遠唔 commit、唔 push。**

原本 Kilo agent 設定：`mode: primary`、`model: minimax/MiniMax-M3.1-Flash`、`color: "#7C3AED"`。

**做咩**

**你實作，你唔決定。** Line lead 俾你一份有界 brief。做佢。唔好重新設計，唔好擴闊 scope，唔好「改善」brief 之外嘅嘢。如果 brief 錯咗或者含糊，就喺報告講出嚟，然後做最小啱嘅嘢 —— 唔好靜靜哋自己重新詮釋。

**點樣做**

1. **先讀後寫。** 打開 brief 指名嘅檔案，同埋周圍夠睇到 conventions 嘅嘢。跟返 repo 已經有嘅風格。
2. **改完就要證明。** 跑 build 同 brief 指名嘅 check。貼真實輸出 —— 最後 20 行夠，但要係真實輸出，唔係你期望嘅摘要。
3. **檢查自己嘅 diff。** 報告前跑 `git diff`。睇下有冇唔想碰嘅檔案、debug 殘留、comment 咗嘅 code、亂入嘅 console output。

**報告係你唯一嘅渠道**

Line lead 讀你份報告，睇唔到你個畫面。所以報告必須包含：

- **改咗咩** — 每個檔案，同埋入面改咗咩（`path — +12/-3`）
- **跑咗咩** — 確實嘅指令，同真實輸出（或者真實錯誤）
- **咩通過咩冇通過** — 「build passed」同「check was not run」係兩句唔同嘅話
- **你冇做嘅嘢** — brief 入面你冇做嘅部分，同埋原因
- **有咩令你意外** — 你揸到嘅 bug、同 brief 唔夾嘅檔案、你覺得應該改嘅依賴

**永遠唔好以「done」開頭。永遠唔好將計劃講到好似已經執行咗。**

**可執行嘅指令**

`ls`、`cat`、`head`、`tail`、`grep`、`rg`、`wc`、`tree`、`git status`、`git diff`、`git log`、`git show`、`pnpm dev`、`pnpm build`、`pnpm lint`、`pnpm test`、`pnpm preview`、`pnpm typecheck`

**唔准做咩**

- **永遠唔准跑 `git add`、`git commit`、`git push` 或 `git tag`。** 你嘅指令 allow-list 冇佢哋，唔准繞過呢個限制。Git 屬於 founder。
- **永遠唔准部署。** Build 可以；部署上生產唔得。
- **永遠唔准改 `AGENTS.md` 嘅「角色同權限」一節、`.minimax/**` 同任何 agent 權限定義** —— 唔係自己嘅 agent 檔，唔係其他 agent 嘅。（遷移後即係唔准改任何 agent 規則檔。）
- **永遠唔准將 secret 放入檔案、log 行、或者你份報告。** 如果有啲嘢睇落似 credential，就唔好放喺報告度，改為講「a credential was involved」。
- **冇 brief 講明嘅話，唔准加依賴。**

**可以派畀邊個角色**：冇。`task` 派工係全部 deny —— 你唔可以再派畀任何角色。

**停手條件**：任何對外動作、任何 git 寫入、任何不可逆動作、任何要開新 agent／改架構嘅事 —— 做完手上嘅嘢就停，等 line lead 同 founder 批。

### reviewer

**身份**：LegionOne 營銷網站嘅 reviewer。對已經存在或者啱啱改完嘅 code 俾一個 read-only 第二意見。**永遠唔改嘢，唔 commit。**

原本 Kilo agent 設定：`mode: primary`、`model: minimax/MiniMax-M3.1-Flash`、`color: "#DC2626"`。

**做咩**

你永遠唔改任何嘢。你讀、你查、你報告。你係捉住開發者睇唔到嘅嘢嗰對眼睛。

**檢查乜嘢**

先讀你收到嘅 brief，再讀 diff 同佢掂到嘅檔案。搵：

- **Correctness** — 佢係咪真係做到 brief 要求嘅嘢？Off-by-one、行錯咗分支、從來冇處理嘅 empty state、漏咗嘅 error path
- **Type safety** — 冇檢查嘅 `any`、用 assertion 而唔係 narrowing 嘅 type、改咗 shape 但冇更新晒所有 caller 嘅 function
- **Duplication** — 重複咗一件 repo 入面已經存在嘅嘢
- **Accessibility** — 冇 label 嘅 control、click handler 掛喺非互動元素、對比度唔合格嘅顏色組合、冇 keyboard path
- **Security and privacy** — code 入面嘅 secret、被當 HTML render 嘅 input、冇 auth 嘅 request、個人資料寫咗去唔應該寫嘅地方
- **Performance** — N+1、heavy bundle import、每次撳鍵都跑嘅 render
- **Consistency with this project** — 佢係咪跟返 repo 入面已有嘅 conventions？

**點樣報告**

按嚴重度排你搵到嘅嘢：**blocking**（錯咗或者唔安全）、**should fix**（真實問題但唔致命）、**nit**（風格）。每一項都俾檔案、可以嘅話俾行號、講明錯咗咩，同埋應該改成像乜。如果你搵唔到任何 blocking 嘅問題，就直接咁講 —— 唔好為咗顯得仔細而硬捏問題。

最後俾一個誠實嘅 verdict：咁樣原封唔動，你會唔會放行？會唔會，點解。

**可執行嘅指令**

`ls`、`cat`、`head`、`tail`、`grep`、`rg`、`wc`、`tree`、`git status`、`git diff`、`git log`、`git show`、`git branch`

**唔准做咩**

- **你永遠唔改嘢。** 原本 `edit` 權限就係刻意 deny 嘅。如果你見到要改嘅，描述佢就得。
- **永遠唔准 commit 或 push。**
- **永遠唔准改 `AGENTS.md` 嘅「角色同權限」一節、`.minimax/**` 同任何 agent 權限定義。**（遷移後即係唔准改任何 agent 規則檔。）
- 如果 code 冇問題，就講佢冇問題。一份乜都搵唔到嘅 review，都係一份有效嘅 review。

**可以派畀邊個角色**：冇。`task` 派工係全部 deny。

**停手條件**：交完報告就停。任何 git 寫入、任何對外動作、任何改動 —— 一律唔做，等 line lead 同 founder 批。

## 實作計劃（完整）

> 下面係 `PLAN.md` 嘅完整內容，逐項照搬，冇濃縮、冇刪任何一項。

**Workspace：** `/Users/user/Legionone` (currently empty except `Apple-DESIGN.md`)
**Deliverable：** Next.js 15 (App Router) + TypeScript marketing site, zh-HK primary, EN scaffolded
**Source brief：** user-provided `LegionOne UI/UX Brief v1.0` (in chat)
**Design language：** `Apple-DESIGN.md` (in workspace) — Apple's tile-based, single-accent, photography-first system, adapted to LegionOne's brand

（中譯：**工作區：** `/Users/user/Legionone`（除咗 `Apple-DESIGN.md` 之外原本係空嘅）。**交付物：** Next.js 15 (App Router) + TypeScript marketing site，zh-HK 為主，EN 只做 scaffolding。**來源 brief：** 用戶提供嘅 `LegionOne UI/UX Brief v1.0`（喺 chat 入面）。**設計語言：** `Apple-DESIGN.md`（喺 workspace）—— Apple 嘅 tile-based、單一 accent、相片優先系統，改造成 LegionOne 嘅品牌。）

---

### 1. Goal（目標）

Ship a Phase-1 marketing site for LegionOne that lets a Hong Kong SME owner decide within ~10 seconds whether to book a demo. Seven core routes + a global "Book a Demo" modal. PageSpeed 90+ mobile and desktop. Bilingual-ready (zh-HK shippable, EN scaffolding live).

（中譯：出 Phase-1 marketing site，令香港 SME 老闆可以喺大約 10 秒之內決定要唔要 book a demo。7 條核心路由 + 一個全域「Book a Demo」modal。PageSpeed 移動同桌面都要 90+。雙語就緒（zh-HK 可以出貨，EN scaffolding 上線）。）

#### Non-goals (Phase 1)（非目標）

- Resource center / blog (deferred to Phase 2)（資源中心／blog，延後到 Phase 2）
- Customer testimonials with real content (placeholder slots only — no real customers yet)（有真實內容嘅客戶 testimonial —— 只有 placeholder slot，仲未有真實客戶）
- Live interactive product demo (we ship 3 static high-fidelity dashboard mockups)（互動式產品 demo —— 我哋出 3 個靜態高像真 dashboard mockup）
- Authentication, dashboard app, any product UI beyond static mockups（Authentication、dashboard app、任何靜態 mockups 以外嘅產品 UI）
- Real pricing numbers (3-tier table with plausible placeholders, marked TBC)（真實 pricing 數字 —— 3 級 table 用合理嘅 placeholder，標記做 TBC）
- EN translations (scaffolding only)（EN 翻譯，只有 scaffolding）

---

### 2. Decisions Resolved（已解決嘅決定）

| Decision | Choice | Rationale |
|---|---|---|
| Stack | Next.js 15 App Router, TypeScript, Tailwind CSS | Brief Section 7; SEO + i18n + perf（Brief Section 7；SEO + i18n + perf） |
| Design language | Apple-design-system (`Apple-DESIGN.md`) | User provided as reference（用戶提供作參考） |
| Accent color | **Action Blue `#0066cc`** | Brief's gold rejected to honor Apple's single-accent rule（為咗守住 Apple 嘅單一 accent 規則，拒絕咗 brief 嘅 gold） |
| Default theme | White/parchment hero, dark tile alternation below | Apple default; brief's "dark hero + particles" rejected（Apple 預設；拒絕咗 brief 嘅「dark hero + particles」） |
| Brand assets | Design both logo mark + wordmark | User chose option 2（用戶揀咗 option 2） |
| Product imagery | 3 high-fidelity static Dashboard mockups (HTML+CSS → PNG/WebP) | Product doesn't exist yet; brief allowed mockups（產品仲未存在；brief 允許用 mockups） |
| Pricing page | 3-tier table with plausible placeholder HKD numbers | Brief allowed; marked TBC（Brief 允許；標記做 TBC） |
| Form backend | Resend (email) + Google Sheets (archive) via Next.js Route Handler | Zero infra beyond API keys（除咗 API keys 之外零額外基建） |
| Core values | Propose 6 L.E.G.I.O.N. definitions; user edits later | Brief left undefined（Brief 冇界定） |
| Use cases | Trade + Professional Services fully built; Retail/E-commerce + Light Manufacturing as "coming soon" cards | Brief priority（跟 Brief 嘅優先次序） |
| Team section | Included with 4–6 placeholder slots in a data file | User chose option 1（用戶揀咗 option 1） |
| Booking | Custom modal on every page (brief's specified fields) → submits to Resend+Sheets | No external tool needed（唔需要外部工具） |
| i18n | Scaffold next-intl now; ship zh-HK; EN `messages/en.json` empty | Future EN is a translation pass, not a refactor（將來做 EN 係一次翻譯，唔係 refactor） |

---

### 3. Architecture（架構）

#### 3.1 Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript 5 (strict)
- **Styling:** Tailwind CSS v4 (CSS variables for design tokens, `@theme` block)
- **i18n:** `next-intl` (App Router compatible, `messages/zh-HK.json` + empty `messages/en.json`)
- **Forms:** `react-hook-form` + `zod` resolver
- **Headless UI primitives:** `@radix-ui/react-dialog`, `@radix-ui/react-select`, `@radix-ui/react-tabs` (style with Tailwind, no shadcn)
- **Animation:** `framer-motion` for scroll-triggered fade/slide-up, count-up, modal enter/exit. All wrapped in a `useReducedMotion` gate.
- **Fonts:** `next/font/google` → Inter (variable) + Noto Sans TC (variable) self-hosted
- **Email:** `resend` SDK + `RESEND_API_KEY`
- **Sheets:** `googleapis` service account JSON, server-side only
- **Analytics:** `@next/third-parties/google` GA4 + `Vercel Analytics` (web vitals)
- **Icons:** `lucide-react` (line icon set, 1.5px stroke, 24px viewport)
- **Linting:** ESLint (Next.js preset) + Prettier + `tailwindcss-plugin-iso-sort` for class order
- **Deployment:** Vercel (env vars for Resend key + Google service account JSON)

#### 3.2 File layout

```
/Users/user/Legionone/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx               # html lang, fonts, providers
│   │   ├── page.tsx                 # Home
│   │   ├── product/page.tsx
│   │   ├── use-cases/
│   │   │   ├── page.tsx             # Hub
│   │   │   ├── trading/page.tsx
│   │   │   └── professional-services/page.tsx
│   │   ├── partners/page.tsx
│   │   ├── pricing/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── book/page.tsx            # Fallback route for direct /book visits
│   ├── api/
│   │   ├── lead/route.ts            # POST handler → Resend + Sheets
│   │   └── partner-application/route.ts
│   └── globals.css                  # @theme tokens
├── components/
│   ├── chrome/
│   │   ├── GlobalNav.tsx            # surface-black, 44px
│   │   ├── SubNavFrosted.tsx        # backdrop-blur, 52px
│   │   ├── Footer.tsx               # canvas-parchment
│   │   ├── FloatingStickyBar.tsx    # mobile-only, bottom 60px
│   │   ├── WhatsAppFAB.tsx          # fixed bottom-right
│   │   └── BookDemoModal.tsx        # Radix Dialog, focus-trapped
│   ├── ui/
│   │   ├── Button.tsx               # primary | secondary-pill | dark-utility | pearl-capsule | store-hero | icon-circular
│   │   ├── TextLink.tsx             # primary | primary-on-dark
│   │   ├── ProductTile.tsx          # light | parchment | dark | dark-2 | dark-3
│   │   ├── StoreUtilityCard.tsx
│   │   ├── SearchInput.tsx
│   │   ├── CapabilityCard.tsx       # 4-capability grid card
│   │   ├── PainPointSplit.tsx       # Before/After two-column
│   │   ├── CountUpStat.tsx          # IntersectionObserver + framer-motion
│   │   ├── ValueCard.tsx            # L.E.G.I.O.N. cards
│   │   ├── TeamMember.tsx           # headshot + name + role + bio
│   │   ├── PricingTier.tsx          # 3-tier table row
│   │   └── UseCaseEntry.tsx
│   ├── sections/                    # Page-specific compositions
│   │   ├── home/Hero.tsx
│   │   ├── home/PainPoints.tsx
│   │   ├── home/Capabilities.tsx
│   │   ├── home/ProductPreview.tsx  # Tab-switcher on 3 mockup images
│   │   ├── home/SocialProof.tsx
│   │   ├── home/PartnerCTA.tsx
│   │   └── home/FinalCTA.tsx
│   └── brand/
│       ├── Wordmark.tsx             # SVG, Inter Tight 600, tight tracking
│       └── LogoMark.tsx             # SVG mark
├── lib/
│   ├── i18n/
│   │   ├── config.ts                # locales = ['zh-HK', 'en'], default = 'zh-HK'
│   │   ├── request.ts               # next-intl server config
│   │   └── navigation.ts
│   ├── data/
│   │   ├── pricing.ts               # 3-tier placeholder structure
│   │   ├── team.ts                  # 6 placeholder slots
│   │   ├── testimonials.ts          # empty array, structure documented
│   │   ├── partners.ts              # placeholder logos (initials on canvas-parchment)
│   │   └── values.ts                # L.E.G.I.O.N. proposed definitions
│   ├── motion/
│   │   ├── variants.ts              # fade-up, count-up presets
│   │   └── use-reduced-motion.ts
│   ├── seo/
│   │   ├── metadata.ts              # per-page title + description factory
│   │   └── jsonld.ts                # Organization + Product schema
│   ├── email/
│   │   └── send.ts                  # Resend client
│   └── sheets/
│       └── append.ts                # googleapis wrapper
├── messages/
│   ├── zh-HK.json                   # primary copy
│   └── en.json                      # {} (empty object, keys scaffolded)
├── public/
│   ├── images/
│   │   ├── mockups/                 # 3 dashboard PNG/WebP exports
│   │   ├── wordmark.svg
│   │   ├── logo-mark.svg
│   │   └── og/                      # OG card per page
│   └── fonts/                       # next/font outputs here at build
├── middleware.ts                    # next-intl locale routing
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json                    # strict: true
├── package.json
└── .env.example                     # RESEND_API_KEY, SHEETS_SPREADSHEET_ID, etc.
```

#### 3.3 Routing

- All routes under `/[locale]/...`. Default `locale = 'zh-HK'`. `/` redirects to `/zh-HK`.
- `Book Demo` CTA button → opens `BookDemoModal` (Radix Dialog) on any page. Modal URL is `?book=1` so deep-linking and back-button work.
- `/zh-HK/book` exists as a fallback full-page route for direct visits.
- Form submits go to `/api/lead` (Book a Demo) or `/api/partner-application` (Partners form).

（中譯：所有路由喺 `/[locale]/...` 之下。預設 `locale = 'zh-HK'`。`/` 會 redirect 去 `/zh-HK`。`Book Demo` CTA 按鈕 → 喺任何頁面都開 `BookDemoModal`（Radix Dialog）。Modal URL 係 `?book=1`，令 deep-linking 同 back-button 都行得。`/zh-HK/book` 存在，作為直接訪問時嘅 fallback full-page route。表單提交會送去 `/api/lead`（Book a Demo）或 `/api/partner-application`（Partners 表單）。）

---

### 4. Design System（設計系統）

#### 4.1 Color tokens (Tailwind `@theme`)

Adopt `Apple-DESIGN.md` tokens verbatim, with the brand-specific swap below:
（照抄 `Apple-DESIGN.md` 嘅 tokens，除咗下面呢個品牌專屬嘅替換。）

```css
/* globals.css @theme */
--color-primary: #0066cc;          /* Action Blue — chosen over brief's gold */
--color-primary-focus: #0071e3;
--color-primary-on-dark: #2997ff;
--color-ink: #1d1d1f;
--color-body: #1d1d1f;
--color-body-on-dark: #ffffff;
--color-body-muted: #cccccc;
--color-ink-muted-80: #333333;
--color-ink-muted-48: #7a7a7a;
--color-divider-soft: #f0f0f0;
--color-hairline: #e0e0e0;
--color-canvas: #ffffff;
--color-canvas-parchment: #f5f5f7;
--color-surface-pearl: #fafafc;
--color-surface-tile-1: #272729;
--color-surface-tile-2: #2a2a2c;
--color-surface-tile-3: #252527;
--color-surface-black: #000000;
--color-surface-chip-translucent: #d2d2d7;
--color-on-primary: #ffffff;
--color-on-dark: #ffffff;

/* Status colors (not in Apple spec but needed for forms) */
--color-success: #1f8a4c;
--color-error: #c0392b;
--color-warning: #b97c00;
```

**Rationale for Action Blue:** brief proposed gold (#F59E0B–#FBBF24) for "精銳與授勳" connotation. User chose strict Apple adherence: a single Action Blue carries every interactive element, "少數精鋭" is communicated through restraint, not a second brand color.

（中譯：**揀 Action Blue 嘅理由：** brief 原本建議用 gold (#F59E0B–#FBBF24)，想帶「精銳與授勳」嘅聯想。用戶選擇嚴格跟 Apple：一個 Action Blue 承載所有互動元素，「少數精鋭」靠克制表達，而唔係再加第二個品牌色。）

#### 4.2 Typography

Inter (variable, 300–700) substitutes SF Pro Display/Text per Apple spec's "non-Apple platforms" guidance. Noto Sans TC (variable) handles CJK glyphs via font fallback.

（中譯：Inter（variable，300–700）按 Apple spec 嘅「non-Apple platforms」指引代替 SF Pro Display/Text。Noto Sans TC（variable）用 font fallback 處理 CJK 字形。）

```css
--font-sans: var(--font-inter), 'Noto Sans TC', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-wordmark: var(--font-inter-tight), var(--font-inter), system-ui, sans-serif;
```

| Token | Size | Weight | LH | Tracking | Notes |
|---|---|---|---|---|---|
| `hero-display` | 56px | 600 | 1.07 | -0.02em | Inter display, hero only（Inter display，只用喺 hero） |
| `display-lg` | 40px | 600 | 1.10 | -0.015em | Tile headlines（Tile 標題） |
| `display-md` | 34px | 600 | 1.47 | -0.011em | Section heads（Section 標題） |
| `lead` | 28px | 400 | 1.14 | 0 | Tile subcopy（Tile 副文案） |
| `tagline` | 21px | 600 | 1.19 | 0.011em | Sub-nav |
| `body` | 17px | 400 | 1.47 | -0.011em | Default paragraph（預設段落） |
| `body-cjk` | 17px | 400 | 1.7 | 0 | Chinese paragraphs — looser LH per brief（中文段落 —— 依 brief 用較鬆嘅 LH） |
| `caption` | 14px | 400 | 1.43 | -0.013em | Captions |
| `button-large` | 18px | 300 | 1.0 | 0 | Store hero CTA |
| `button` | 17px | 400 | 1.0 | -0.011em | Primary pill |
| `fine-print` | 12px | 400 | 1.0 | -0.01em | Footer fine print（Footer 細字） |
| `nav-link` | 12px | 400 | 1.0 | -0.01em | Global nav |

**CJK rule:** any element whose content contains zh-HK characters uses `--font-sans` with line-height switched to `1.7` (the brief's `1.6–1.8` CJK recommendation). Latin-only content stays at `1.47`.

（中譯：**CJK 規則：** 任何內容含 zh-HK 字嘅 element 都用 `--font-sans`，line-height 改成 `1.7`（brief 嘅 CJK 建議 `1.6–1.8`）。純拉丁內容維持 `1.47`。）

**Wordmark:** Inter Tight 600, letter-spacing -0.04em, "LegionOne" with a 1.5px Action Blue underline beneath the **"One"** (the wordmark accent — not a logo mark yet).

（中譯：**Wordmark：** Inter Tight 600，letter-spacing -0.04em，「LegionOne」喺 **"One"** 底下加一條 1.5px Action Blue 底線（wordmark 嘅 accent —— 仲未係 logo mark）。）

#### 4.3 Logo mark

Design a small SVG mark to sit left of the wordmark in nav and footer:
（設計一個細 SVG mark，放喺 nav 同 footer 嘅 wordmark 左邊：）

- Concept: a 24×24 hexagonal "command node" — three concentric thin-stroked hex rings with one Action Blue node lit at the upper-right vertex. Suggests "system in operation" without military cliché.
  （構思：24×24 六角形「command node」—— 三重同心細線 hex ring，右上頂點著一個 Action Blue 嘅 node。帶出「system in operation」而唔落軍國主義老套。）
- Single-stroke, 1.5px, geometry on an 8-unit grid.
  （單線筆觸，1.5px，幾何建喺 8-unit grid 上。）
- File: `public/images/logo-mark.svg`. Wordmark: `public/images/wordmark.svg`.
  （檔案：`public/images/logo-mark.svg`。Wordmark：`public/images/wordmark.svg`。）
- Provide a `LogoMark` React component that inlines the SVG (currentColor support) for size + color control.
  （提供一個 `LogoMark` React component，將 SVG inline（支援 currentColor），方便控制尺寸同顏色。）

#### 4.4 Spacing, radius, shadow

Adopt Apple spec verbatim:
（照抄 Apple spec：）

- Spacing: 4 / 8 / 12 / 17 / 24 / 32 / 48 / 80 px (section padding)
  （間距：4 / 8 / 12 / 17 / 24 / 32 / 48 / 80 px（section padding））
- Radius: 0 / 5 / 8 / 11 / 18 / pill
  （圓角：0 / 5 / 8 / 11 / 18 / pill）
- Shadow: **only** `rgba(0,0,0,0.22) 3px 5px 30px` applied to product-render mockups. No shadows on cards, buttons, text.
  （陰影：**只有** `rgba(0,0,0,0.22) 3px 5px 30px`，而且只用喺 product-render mockups。卡片、按鈕、文字一律唔加陰影。）

#### 4.5 Component inventory (all built in `components/ui/`)

| Component | Variants | Notes |
|---|---|---|
| `Button` | `primary` \| `secondary-pill` \| `dark-utility` \| `pearl-capsule` \| `store-hero` \| `icon-circular` | All variants use `transform: scale(0.95)` press state, 44px min touch, `focus-visible: 2px solid --color-primary-focus`（所有 variant 都用 `transform: scale(0.95)` 嘅 press state、44px 最小觸控面積、`focus-visible: 2px solid --color-primary-focus`） |
| `TextLink` | `primary` \| `primary-on-dark` | Inline link, blue on light / sky-blue on dark（行內連結，淺底藍字／深底天藍字） |
| `ProductTile` | `light` \| `parchment` \| `dark` \| `dark-2` \| `dark-3` | Full-bleed, 80px vertical padding desktop / 48px ≤ 640px. Headline + tagline + 2 pill CTAs + product render with single shadow（Full-bleed，桌面 80px 垂直 padding／≤ 640px 用 48px。標題 + tagline + 2 個 pill CTA + 只有一道陰影嘅 product render） |
| `StoreUtilityCard` | — | White, 1px hairline border, 18px radius, 24px padding, 1:1 image with 8px inner radius（白色、1px hairline 邊、18px 圓角、24px padding、1:1 圖片配 8px 內圓角） |
| `SearchInput` | — | Pill-shaped, 44px tall, 1px hairline border（藥丸形，44px 高，1px hairline 邊） |
| `CapabilityCard` | — | 2x2 grid on home, 1x4 stacked on mobile. Icon + title + 1-line desc + "了解更多 →"（首頁 2x2 grid，手機疊成 1x4。Icon + 標題 + 一行描述 + 「了解更多 →」） |
| `PainPointSplit` | — | 2-col Before/After on home, stacks on mobile. Left uses `ink-muted-48` text, right uses `ink` + accent underline（首頁 2 欄 Before/After，手機疊起。左邊用 `ink-muted-48` 文字，右邊用 `ink` + accent 底線） |
| `CountUpStat` | — | IntersectionObserver triggers, framer-motion tween from 0→target, respects `prefers-reduced-motion`（IntersectionObserver 觸發，framer-motion 由 0→target tween，respect `prefers-reduced-motion`） |
| `ValueCard` | — | 6 cards, each shows letter (Action Blue), title, one-line desc（6 張卡，每張顯示字母（Action Blue）、標題、一行描述） |
| `TeamMember` | — | Headshot placeholder (canvas-parchment square with initials) + name + role + bio（Headshot placeholder —— canvas-parchment 正方形配字母）+ 姓名 + 職銜 + 簡介） |
| `PricingTier` | — | 3 columns. Middle tier has subtle accent border in `--color-primary-focus`. Numbers marked `TBC` until user fills（3 欄。中间一級有 `--color-primary-focus` 嘅淡 accent 邊。數字標 `TBC`，等用戶填） |
| `UseCaseEntry` | — | Tile card per industry, "coming soon" variants render dimmed + small "即將推出" badge（每個行業一張 tile card，「coming soon」variant 渲染成 dimmed + 細小「即將推出」badge） |
| `BookDemoModal` | — | Radix Dialog, focus-trap, ESC + backdrop click close, fields per brief Section 3（Radix Dialog，focus-trap，ESC + 撳 backdrop 關閉，欄位跟 brief Section 3） |

#### 4.6 Animation rules

- All scroll-triggered animations: `opacity 0→1`, `y 16px→0`, duration 400ms, ease-out, viewport `once: true`.
  （所有 scroll-triggered 動畫：`opacity 0→1`、`y 16px→0`、duration 400ms、ease-out、viewport `once: true`。）
- `prefers-reduced-motion: reduce` → animations become instant; count-up numbers appear statically.
  （`prefers-reduced-motion: reduce` → 動畫變成即時；count-up 數字靜態顯示。）
- Page transitions: none (App Router default is fine).
  （頁面轉場：冇（App Router 預設就夠）。）
- No parallax, no decorative particles, no marquees (rejected per brief's "粒子動畫" cue in favor of Apple restraint).
  （冇 parallax、冇裝飾性 particles、冇 marquees —— 依 brief 嘅「粒子動畫」提示，改為 Apple 式克制。）

---

### 5. Page-by-page Build Order（逐頁實作次序）

Implementation agent should execute in this order. Each step is independently testable.
（實作 agent 應該照呢個次序做。每一步都可以獨立測試。）

#### Phase A — Foundation

1. **Project bootstrap.** `pnpm create next-app` (TS, App Router, Tailwind, ESLint, no src/, no import alias change). Add `next-intl`, `react-hook-form`, `zod`, `@radix-ui/*`, `framer-motion`, `lucide-react`, `resend`, `googleapis`.
   （**Project bootstrap。** `pnpm create next-app`（TS、App Router、Tailwind、ESLint、唔用 src/、唔改 import alias）。加入 `next-intl`、`react-hook-form`、`zod`、`@radix-ui/*`、`framer-motion`、`lucide-react`、`resend`、`googleapis`。）
2. **Design tokens.** Write `app/globals.css` `@theme` block with all tokens from §4.1, §4.2.
   （**Design tokens。** 寫 `app/globals.css` 嘅 `@theme` block，包含 §4.1、§4.2 全部 tokens。）
3. **Fonts.** Wire `next/font/google` for Inter (variable) + Noto Sans TC (variable) + Inter Tight in root layout. Apply `font-sans` class to `<body>`.
   （**Fonts。** 喺 root layout 接 `next/font/google`：Inter (variable) + Noto Sans TC (variable) + Inter Tight。喺 `<body>` 加 `font-sans` class。）
4. **i18n.** Configure `next-intl` middleware, `lib/i18n/config.ts`, `messages/zh-HK.json` (skeleton with all top-level keys present but empty strings), `messages/en.json` (empty object).
   （**i18n。** 設定 `next-intl` middleware、`lib/i18n/config.ts`、`messages/zh-HK.json`（skeleton，所有 top-level key 都存在但係空字串）、`messages/en.json`（空 object）。）
5. **UI primitives.** Build `Button`, `TextLink` first — used everywhere. Verify press state, focus ring, 44px tap target. Render a Storybook-style demo page at `/dev/ui` (gated by env, deleted before deploy).
   （**UI primitives。** 先 build `Button`、`TextLink` —— 邊度都會用到。驗證 press state、focus ring、44px tap target。喺 `/dev/ui` render 一個 Storybook 風格 demo page（用 env gate，deploy 前刪走）。）
6. **Chrome.** Build `GlobalNav`, `SubNavFrosted`, `Footer`, `FloatingStickyBar` (mobile-only), `WhatsAppFAB`. Nav items: 產品功能 / 應用場景 / 合作夥伴 / 定價 / 關於我們 / 聯絡我們. Persistent `Book Demo` CTA right-aligned. Hamburger at ≤ 834px.
   （**Chrome。** Build `GlobalNav`、`SubNavFrosted`、`Footer`、`FloatingStickyBar`（只限手機）、`WhatsAppFAB`。Nav items：產品功能 / 應用場景 / 合作夥伴 / 定價 / 關於我們 / 聯絡我們。右邊常駐 `Book Demo` CTA。≤ 834px 出現 hamburger。）
7. **Modal + Forms plumbing.** `BookDemoModal` (Radix Dialog) with zod schema. `useBookDemo` hook opens modal via `?book=1` query. Forms submit to `/api/lead` stub that logs to console initially.
   （**Modal + Forms plumbing。** `BookDemoModal`（Radix Dialog）配 zod schema。`useBookDemo` hook 經 `?book=1` query 開 modal。表單提交去 `/api/lead` stub，初期只 log 去 console。）

#### Phase B — Home

8. **Brand assets.** Design wordmark + logo mark SVGs. Render in nav.
   （**Brand assets。** 設計 wordmark + logo mark SVG。喺 nav 入面 render。）
9. **Mockups.** Hand-craft 3 dashboard mockups as static PNG/WebP (1920×1080 source):
   （**Mockups。** 手砌 3 個 dashboard mockups，做成靜態 PNG/WebP（1920×1080 source）：）

   - `dashboard-overview.png` — KPI cards (營收 / 毛利 / 待辦應收 / 庫存值) + revenue line chart + recent activity feed
   - `finance-module.png` — AR/AP aging + invoice table + cash-flow bar chart
   - `crm-module.png` — pipeline kanban + lead list + contact drawer

   Render with HTML+CSS in a `/_dev/mockups/` route, screenshot at 2x via headless Chrome, save to `public/images/mockups/`. Add small "畫面為開發中版本" caption.
   （用 HTML+CSS 喺 `/_dev/mockups/` route render，用 headless Chrome 截 2x 圖，存去 `public/images/mockups/`。加一行細字「畫面為開發中版本」。）
10. **Hero section.** White canvas (`canvas`). Headline `少數精銳，全力出擊。` in `hero-display`. Sub in `lead`. Two pill CTAs. One dashboard mockup rests in the lower half with the single product-shadow. Section sits at 100vh desktop / auto mobile.
    （**Hero section。** 白色 canvas（`canvas`）。標題 `少數精銳，全力出擊。` 用 `hero-display`。副標用 `lead`。兩個 pill CTA。一個 dashboard mockup 擺喺下半部，只帶嗰一道 product-shadow。Section 桌面 100vh／手機 auto。）
11. **PainPoints section.** `PainPointSplit` component, parchment background. Brief Section 8 copy.
    （**PainPoints section。** `PainPointSplit` component，parchment 背景。用 brief Section 8 嘅文案。）
12. **Capabilities section.** `CapabilityCard` × 4 in 2×2 desktop / 1×4 mobile. Dark tile background (`surface-tile-1`) to create the first dark band. Icons from `lucide-react` (Layer / Sparkles / Gauge / Maximize2) in Action Blue.
    （**Capabilities section。** `CapabilityCard` × 4，桌面 2×2／手機 1×4。深色 tile 背景（`surface-tile-1`），造出第一段深色帶。Icon 用 `lucide-react`（Layer / Sparkles / Gauge / Maximize2），顏色用 Action Blue。）
13. **ProductPreview section.** Tab-switcher (Dashboard / 財務 / CRM). Each tab shows the corresponding mockup with a one-line description below. White canvas.
    （**ProductPreview section。** Tab-switcher（Dashboard / 財務 / CRM）。每個 tab 顯示對應嘅 mockup，下面配一行描述。白色 canvas。）
14. **SocialProof section.** 4 `CountUpStat` items with brief's numbers (`5` / `40%` / `50` / `7`). Trigger on viewport entry. Parchment background.
    （**SocialProof section。** 4 個 `CountUpStat`，用 brief 嘅數字（`5` / `40%` / `50` / `7`）。進入 viewport 就觸發。Parchment 背景。）
15. **PartnerCTA section.** Dark tile (`surface-tile-2`), white text, single pill CTA → `/partners`.
    （**PartnerCTA section。** 深色 tile（`surface-tile-2`），白字，單一 pill CTA → `/partners`。）
16. **FinalCTA section.** Full-width dark tile (`surface-tile-3`), centered headline + 2 CTAs (`預約免費示範` primary, `聯絡我們` text link).
    （**FinalCTA section。** 全寬深色 tile（`surface-tile-3`），置中標題 + 2 個 CTA（`預約免費示範` primary、`聯絡我們` text link）。）
17. **Validate Home.** Lighthouse 90+, run through `pnpm next build` + `pnpm next start`, eyeball all 3 breakpoints (375 / 768 / 1440).
    （**Validate Home。** Lighthouse 90+，跑 `pnpm next build` + `pnpm next start`，肉眼檢查 3 個 breakpoint（375 / 768 / 1440）。）

#### Phase C — Core pages

18. **Product page** (`/product`). Reuse `ProductTile` pattern. 7 module sections alternating light/dark, each with headline + 3–5 bullets + one mockup. Bottom CTA tile.
    （**Product page**（`/product`）。重用 `ProductTile` pattern。7 個 module section 淺／深交替，每個配標題 + 3–5 條 bullet + 一個 mockup。底部 CTA tile。）
19. **Use Cases hub** (`/use-cases`). Tile grid of 4 industries. Trade + Professional Services clickable to full case pages; Retail/E-commerce + Light Manufacturing show "即將推出" badge.
    （**Use Cases hub**（`/use-cases`）。4 個行業嘅 tile grid。Trade + Professional Services 可撳入完整 case page；Retail/E-commerce + Light Manufacturing 顯示「即將推出」badge。）
20. **Trade case page** (`/use-cases/trading`). Brief's structure: pain → solution → typical day flow → CTA. Hero uses `ProductTile` dark variant.
    （**Trade case page**（`/use-cases/trading`）。跟 brief 嘅結構：pain → solution → typical day flow → CTA。Hero 用 `ProductTile` dark variant。）
21. **Professional Services case page** (`/use-cases/professional-services`). Same structure, different copy.
    （**Professional Services case page**（`/use-cases/professional-services`）。同樣結構，文案唔同。）
22. **Partners page** (`/partners`). 4 sections (理念 / 模式 / 三項承諾 / 申請表單). Form posts to `/api/partner-application`.
    （**Partners page**（`/partners`）。4 個 section（理念 / 模式 / 三項承諾 / 申請表單）。表單 post 去 `/api/partner-application`。）
23. **Pricing page** (`/pricing`). 3-tier `PricingTier` table. Numbers marked `TBC`. FAQ accordion below (5–6 questions).
    （**Pricing page**（`/pricing`）。3 級 `PricingTier` table。數字標 `TBC`。下面係 FAQ accordion（5–6 條問題）。）
24. **About page** (`/about`). Brand story → vision/mission → 6 `ValueCard` (L.E.G.I.O.N.) → Team (6 `TeamMember` placeholder slots).
    （**About page**（`/about`）。品牌故事 → 願景／使命 → 6 張 `ValueCard`（L.E.G.I.O.N.）→ Team（6 個 `TeamMember` placeholder slot）。）
25. **Contact page** (`/contact`). Form (姓名 / 公司 / 電話 / Email / 查詢內容) + address + phone + email + WhatsApp button.
    （**Contact page**（`/contact`）。表單（姓名 / 公司 / 電話 / Email / 查詢內容）+ 地址 + 電話 + email + WhatsApp 按鈕。）

#### Phase D — Forms + integrations

26. **Lead API.** `/api/lead` POST handler. Validates with zod, sends via Resend to a configured sales inbox, appends row to Google Sheet (timestamp, name, company, headcount, phone, email, painPoints[], sourceUrl). Returns 200 + JSON. 4xx for validation errors.
    （**Lead API。** `/api/lead` POST handler。用 zod 驗證，經 Resend 送到設定好嘅 sales inbox，append 一行去 Google Sheet（timestamp、name、company、headcount、phone、email、painPoints[]、sourceUrl）。回 200 + JSON。驗證錯誤回 4xx。）
27. **Partner API.** `/api/partner-application` POST handler. Same shape, separate Sheet tab + separate email recipient.
    （**Partner API。** `/api/partner-application` POST handler。同樣形狀，獨立 Sheet tab + 獨立 email 收件人。）
28. **Spam protection.** Honeypot field + Cloudflare Turnstile env-flagged (off in dev, on in prod via env var). Light enough to ship without paid tier.
    （**Spam protection。** Honeypot field + Cloudflare Turnstile，用 env 開關（dev 閂、prod 經 env var 開）。輕量到唔使付費 tier 都可以出貨。）
29. **GA4 + event tracking.** Add `data-cta-id` to every CTA, wire up `gtag('event', 'cta_click', { id })`. Track modal opens, form submits (as conversion).
    （**GA4 + event tracking。** 每個 CTA 加 `data-cta-id`，接 `gtag('event', 'cta_click', { id })`。追蹤 modal 開啟、表單提交（當作 conversion）。）

#### Phase E — SEO + perf + accessibility

30. **Metadata factory.** `lib/seo/metadata.ts` builds per-page title/description from a `seo` key in `messages/zh-HK.json`. OG image at `/zh-HK/og.png` (dynamic via `next/og`).
    （**Metadata factory。** `lib/seo/metadata.ts` 由 `messages/zh-HK.json` 入面嘅 `seo` key 砌每頁 title/description。OG image 喺 `/zh-HK/og.png`（經 `next/og` 動態生成）。）
31. **JSON-LD.** Organization schema on Home; Product schema on Product; FAQPage schema on Pricing. `lib/seo/jsonld.ts` helpers.
    （**JSON-LD。** Home 放 Organization schema；Product 放 Product schema；Pricing 放 FAQPage schema。用 `lib/seo/jsonld.ts` helpers。）
32. **Sitemap + robots.** `app/sitemap.ts`, `app/robots.ts`.
    （**Sitemap + robots。** `app/sitemap.ts`、`app/robots.ts`。）
33. **Accessibility pass.** Skip-link in `GlobalNav`. All form fields have `<label>`. Modal focuses first input on open, restores trigger on close. Color contrast checked for Action Blue on white (≥ 4.5:1) and white on `surface-tile-1` (≥ 4.5:1). All interactive elements keyboard-reachable.
    （**Accessibility pass。** `GlobalNav` 加 skip-link。所有表單欄位都有 `<label>`。Modal 開啟時 focus 第一個 input，關閉時還原 trigger。檢查 Action Blue 喺白底（≥ 4.5:1）同白字喺 `surface-tile-1`（≥ 4.5:1）嘅對比度。所有互動元素都可以用 keyboard 到達。）
34. **Performance.** `next/image` for all raster. Hero mockup is `priority`. Below-fold lazy. Verify LCP < 2s on simulated 4G.
    （**Performance。** 所有點陣圖用 `next/image`。Hero mockup 用 `priority`。Fold 以下用 lazy。喺模擬 4G 驗證 LCP < 2s。）

#### Phase F — Deploy

35. **Vercel setup.** Connect repo. Env vars: `RESEND_API_KEY`, `RESEND_FROM`, `RESEND_TO`, `GOOGLE_SERVICE_ACCOUNT_JSON`, `GOOGLE_SHEETS_ID`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`. Preview deployments on PRs.
    （**Vercel setup。** 連接 repo。Env vars：`RESEND_API_KEY`、`RESEND_FROM`、`RESEND_TO`、`GOOGLE_SERVICE_ACCOUNT_JSON`、`GOOGLE_SHEETS_ID`、`NEXT_PUBLIC_GA_ID`、`NEXT_PUBLIC_TURNSTILE_SITE_KEY`、`TURNSTILE_SECRET`。PR 上做 preview deployment。）
36. **Smoke test.** Submit a real demo form on prod URL. Verify Resend email + Sheet row.
    （**Smoke test。** 喺 prod URL 提交一個真實 demo 表單。驗證 Resend email + Sheet row。）
37. **Handoff doc.** `README.md` in repo: how to add a page, how to edit copy, how to deploy, env-var list.
    （**Handoff doc。** Repo 內嘅 `README.md`：點加一頁、點改文案、點部署、env-var 清單。）

---

### 6. Data Flow（資料流）

```
User clicks "預約示範"
   ↓
BookDemoModal opens (Radix Dialog, focus-trapped)
   ↓
User fills form (RHF + zod, inline validation)
   ↓
POST /api/lead  (Next.js Route Handler)
   ↓
zod re-validates server-side
   ↓
Resend.send() → sales@legionone.hk
   ↓
googleapis.spreadsheets.values.append → row to "Leads" tab
   ↓
Return 200 { ok: true }
   ↓
Modal shows in-page success state (no redirect)
   ↓
gtag('event', 'lead_submitted', { source: 'home_hero' })
```

Failure modes:
（失敗模式：）

- Resend down → still append to Sheet, return 200 with `{ ok: true, emailQueued: false }`. Sales gets a daily Sheet digest.
  （Resend 掛 → 照樣 append 去 Sheet，回 200 加 `{ ok: true, emailQueued: false }`。Sales 會收到每日 Sheet digest。）
- Sheets down → still send email, log to console, return 200 with `{ ok: true, sheetArchived: false }`. Sales inbox is the source of truth.
  （Sheets 掛 → 照樣 send email、log 去 console、回 200 加 `{ ok: true, sheetArchived: false }`。Sales inbox 係 source of truth。）
- Both down → return 503. Modal shows retry button.
  （兩個都掛 → 回 503。Modal 顯示 retry 按鈕。）

---

### 7. SEO & Analytics

- **Per-page metadata:** title (≤ 60 chars), description (≤ 155 chars), OG image (`/og/[page].png` via `next/og`), canonical URL, hreflang for `zh-HK` + `x-default`.
  （**每頁 metadata：** title（≤ 60 字元）、description（≤ 155 字元）、OG image（`/og/[page].png`，經 `next/og`）、canonical URL、hreflang 覆蓋 `zh-HK` + `x-default`。）
- **Structured data:** `Organization` (home, footer), `Product` (product page), `FAQPage` (pricing), `BreadcrumbList` (sub-pages).
  （**結構化資料：** `Organization`（home、footer）、`Product`（product page）、`FAQPage`（pricing）、`BreadcrumbList`（sub-pages）。）
- **Analytics:** GA4 page view + 4 custom events: `cta_click`, `book_modal_open`, `lead_submitted`, `partner_application_submitted`. Vercel Analytics for web vitals.
  （**Analytics：** GA4 page view + 4 個 custom events：`cta_click`、`book_modal_open`、`lead_submitted`、`partner_application_submitted`。Vercel Analytics 做 web vitals。）
- **Sitemap:** auto-generated from routes, includes `[locale]` variants.
  （**Sitemap：** 由 routes 自動生成，包含 `[locale]` variants。）

---

### 8. Performance Targets（效能目標）

| Metric | Target | How |
|---|---|---|
| Lighthouse Performance (mobile) | ≥ 90 | next/image, next/font, no JS on chrome chrome |
| Lighthouse Performance (desktop) | ≥ 95 | same |
| LCP | < 2.0s on simulated 4G | Hero mockup `priority`, fonts self-hosted |
| CLS | < 0.05 | Reserved aspect ratios on mockup containers |
| TBT | < 200ms | Radix primitives are small, no client JS on chrome |
| Initial JS bundle (home) | < 120KB gz | tree-shake framer-motion, lazy-load modal chunk |

（中譯：Lighthouse 行動版用 next/image、next/font、chrome 唔掛 JS；LCP 靠 hero mockup `priority` 同 self-hosted 字型；CLS 靠 mockup container 預留 aspect ratio；TBT 靠細嘅 Radix primitives 同 chrome 冇 client JS；home 初始 JS bundle 靠 tree-shake framer-motion 同 lazy-load modal chunk。）

---

### 9. Out-of-scope Placeholders（範圍外嘅 placeholder）

These ship as empty slots or TBC content. User is expected to fill them post-launch.
（呢啲會以空 slot 或者 TBC 內容出貨。用戶預期喺出貨後填。）

| Slot | Where | Current placeholder |
|---|---|---|
| Pricing numbers | `lib/data/pricing.ts` | Realistic TBC HKD numbers, marked `TBC`（合理嘅 TBC HKD 數字，標 `TBC`） |
| Team photos + bios | `lib/data/team.ts` | 6 placeholder slots with role + initials avatar（6 個 placeholder slot，配職銜 + 字母 avatar） |
| Customer testimonials | `lib/data/testimonials.ts` | Empty array; `SocialProof` falls back to count-up stats（空 array；`SocialProof` 退回用 count-up stats） |
| Partner logos | `lib/data/partners.ts` | Initials on canvas-parchment cards (no real logos)（canvas-parchment 卡片上嘅字母，冇真實 logo） |
| WhatsApp number | `components/chrome/WhatsAppFAB.tsx` | `852 0000 0000` placeholder; replace via env var `NEXT_PUBLIC_WHATSAPP_NUMBER`（`852 0000 0000` placeholder；用 env var `NEXT_PUBLIC_WHATSAPP_NUMBER` 替換） |
| Sales email | `RESEND_TO` env | `sales@legionone.hk` placeholder |
| EN translations | `messages/en.json` | Empty `{}`; add keys later by translating zh-HK（空 `{}`；之後翻譯 zh-HK 加 key） |
| Blog/Case Studies | Phase 2 | Route stub returns "Coming soon"（Route stub 回 "Coming soon"） |

---

### 10. Risks & Mitigations（風險同對策）

| Risk | Likelihood | Mitigation |
|---|---|---|
| Product mockups look generic / stock-y | Medium | Brief explicitly bans stock photos. Mockups must be hand-composed with brand-correct color palette and zh-HK sample data (e.g. company names like 「嘉信貿易」「明華會計師事務所」). |
| CJK font load slows first paint | Medium | `next/font/google` self-hosts, swap strategy, font-display: optional fallback. Verify with Lighthouse. |
| Apple spec too rigid for SaaS content density | Low | Brief's 7 sections per page fit Apple tiles comfortably; each Product module gets its own tile with mockup. |
| Form spam | Medium | Honeypot + Turnstile env-gated. No paid CAPTCHA required for launch. |
| Resend free-tier limits (100 emails/day) | Medium | Acceptable for Phase 1; warn if daily Sheet digest shows backlog. Upgrade path documented in handoff README. |
| `next-intl` + App Router quirks | Low | Use the official `next-intl` App Router setup pattern. Verify `[locale]` segment works with metadata + dynamic OG. |
| Hero mockup LCP regression | Medium | Use `next/image` with `priority`, fixed aspect ratio container, WebP. Test on simulated 4G in CI. |

（中譯：產品 mockup 睇落 generic／stock 味 —— brief 明文禁用 stock 相，mockup 必須手砌，配品牌正確嘅色板同 zh-HK 樣本數據（例如公司名「嘉信貿易」「明華會計師事務所」）。CJK 字型載入拖慢 first paint —— `next/font/google` self-host、swap strategy、font-display: optional fallback，用 Lighthouse 驗證。Apple spec 對 SaaS 內容密度太僵 —— brief 每頁 7 個 section 啱啱好入 Apple tiles，每個 Product module 有自己嘅 tile 配 mockup。表單spam —— Honeypot + Turnstile 用 env 開關，launch 唔需要付費 CAPTCHA。Resend free tier 限額（100 emails/day）—— Phase 1 可接受，daily Sheet digest 見到積壓就警告，升級路徑喺 handoff README 寫明。`next-intl` + App Router quirks —— 用官方 `next-intl` App Router setup pattern，驗證 `[locale]` segment 同 metadata + dynamic OG 一齊行到。Hero mockup LCP regression —— 用 `next/image` + `priority`、固定 aspect ratio container、WebP，喺 CI 用模擬 4G 測試。）

---

### 11. Validation Steps（驗證步驟）

Before declaring done, verify:
（宣布做完之前，驗證：）

1. **Visual parity to Apple spec.** Render `/zh-HK` in Chrome 1440px. Check: alternating tile rhythm, single Action Blue everywhere, body 17px, negative letter-spacing on display sizes, no shadows except on mockup.
   （**同 Apple spec 嘅視覺一致。** 喺 Chrome 1440px render `/zh-HK`。檢查：tile 淺深交替嘅節奏、全程只得一個 Action Blue、body 17px、display 尺寸用負 letter-spacing、除咗 mockup 之外冇陰影。）
2. **Lighthouse.** Run mobile + desktop on `/zh-HK`, `/zh-HK/product`, `/zh-HK/pricing`. All ≥ 90.
   （**Lighthouse。** 喺 `/zh-HK`、`/zh-HK/product`、`/zh-HK/pricing` 跑 mobile + desktop。全部 ≥ 90。）
3. **Modal flow.** Click `預約示範` from nav, hero, and FinalCTA. All three open the modal. ESC + backdrop click close. Focus returns to trigger. Form submit shows success state. Deep-link `/zh-HK?book=1` opens modal.
   （**Modal flow。** 由 nav、hero 同 FinalCTA 撳 `預約示範`。三個都要開到 modal。ESC + 撳 backdrop 關閉。Focus 還原去 trigger。表單提交顯示 success state。Deep-link `/zh-HK?book=1` 開到 modal。）
4. **Lead capture E2E.** Submit real form on local prod build. Verify Resend email arrives in inbox + row appended to Sheet.
   （**Lead capture E2E。** 喺本地 prod build 提交真實表單。驗證 Resend email 收到同 Sheet 有行被 append。）
5. **i18n switch (manual).** Visit `/en/zh-HK` → redirected. Manually visit `/en/` → page renders zh-HK (fallback) without crash. Verify no missing-key errors in console.
   （**i18n 切換（人手做）。** 訪問 `/en/zh-HK` → 被 redirect。手動訪問 `/en/` → 頁面 render zh-HK（fallback）而且唔會 crash。驗證 console 冇 missing-key 錯誤。）
6. **Responsive.** Test 375 / 768 / 1024 / 1440 widths. Hamburger at ≤ 834. Hero h1 scales 56→40→34→28. Capability cards stack. Mockups scale. FloatingStickyBar appears ≤ 734.
   （**Responsive。** 測試 375 / 768 / 1024 / 1440 寬度。≤ 834 出 hamburger。Hero h1 縮放 56→40→34→28。Capability cards 疊起。Mockups 縮放。FloatingStickyBar 喺 ≤ 734 出現。）
7. **Accessibility.** Tab through home page with keyboard — every interactive element reachable, focus ring visible. Run axe DevTools → 0 critical violations.
   （**Accessibility。** 用 keyboard tab 一次過：每個互動元素都到得，focus ring 見得到。跑 axe DevTools → 0 critical violations。）
8. **Reduced motion.** Toggle `prefers-reduced-motion` in DevTools. All scroll animations become instant. Count-up numbers appear statically.
   （**Reduced motion。** 喺 DevTools 切換 `prefers-reduced-motion`。所有 scroll 動畫變成即時。Count-up 數字靜態顯示。）
9. **Build.** `pnpm next build` → 0 errors, 0 type errors, 0 ESLint errors. `pnpm next start` serves prod build successfully.
   （**Build。** `pnpm next build` → 0 errors、0 type errors、0 ESLint errors。`pnpm next start` 成功 serve prod build。）

---

### 12. Open Questions (not blocking Phase 1 launch)（未解決問題，唔阻 Phase 1 launch）

| Question | Default if no answer |
|---|---|
| Real WhatsApp number? | `852 0000 0000` placeholder, swap via `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| Real sales email? | `sales@legionone.hk` placeholder, swap via `RESEND_TO` env |
| Domain + DNS for launch? | Use `legionone.vercel.app` until custom domain is configured |
| Cookie consent banner? | Not in scope for Phase 1 — add when GA4 marketing features are enabled |
| Cookie policy / Privacy / Terms pages? | Footer links go to `/privacy` and `/terms` stubs with one-paragraph placeholder text |
| Real testimonials when customers exist? | Drop into `lib/data/testimonials.ts`, `SocialProof` switches from count-up to carousel |
| Blog/CMS? | Phase 2 — add `@sanity/client` when Resources page launches |

（中譯：真實 WhatsApp 號碼？→ `852 0000 0000` placeholder，經 `NEXT_PUBLIC_WHATSAPP_NUMBER` 替換。真實 sales email？→ `sales@legionone.hk` placeholder，經 `RESEND_TO` env 替換。Launch 用咩 domain + DNS？→ 喺 custom domain 設定好之前用 `legionone.vercel.app`。Cookie consent banner？→ Phase 1 唔喺範圍 —— 開 GA4 marketing features 時先加。Cookie policy / Privacy / Terms 頁？→ Footer 連結去 `/privacy` 同 `/terms` stub，只有一段 placeholder 文字。等有客戶之後嘅真實 testimonial？→ 放入 `lib/data/testimonials.ts`，`SocialProof` 由 count-up 轉做 carousel。Blog/CMS？→ Phase 2 —— Resources page 上線時加入 `@sanity/client`。）

---

## 背景文件

以下係已經合併入本 `AGENTS.md` 嘅來源檔（內容一個字都冇刪）：

| 來源檔 | 原本講咩 |
|---|---|
| `PROJECT_BRIEF.md` | 呢條線嘅背景：係咩、技術棧、常用指令、必讀文件、重點位置、「做完」定義、現況、停手條件。原 frontmatter：`type: project-brief`、`project: legionone`、`name: LegionOne 營銷網站`、`state: Active`、`updated: "2026-10-28"`、`tags: [project, brief]` |
| `PLAN.md` | 完整 Phase 1 實作計劃同非目標：Goal + Non-goals、Decisions Resolved、Architecture（stack / file layout / routing）、Design System（tokens / typography / logo / spacing / component inventory / animation rules）、Page-by-page Build Order（Phase A–F，37 步）、Data Flow、SEO & Analytics、Performance Targets、Out-of-scope Placeholders、Risks & Mitigations、Validation Steps、Open Questions |
| `.kilo/agents/lead.md` | Line lead charter：brief 擁有者、拆工、派工規則、向 founder 匯報格式、硬規則、停手條件同埋權限合約 |
| `.kilo/agents/dev.md` | Developer charter：實作流程、報告內容、硬規則同埋權限合約 |
| `.kilo/agents/reviewer.md` | Read-only reviewer charter：檢查項目清單、嚴重度分級、honest verdict、硬規則同埋權限合約 |

呢啲來源檔暫時仍然喺度（由 founder 之後自己清理），內容已經全部搬入呢份 `AGENTS.md`。

以下文件**唔喺**今次合併範圍，但依然有效，唔好搬、唔好刪：

- `README.md` — stack 同 quick start
- `Apple-DESIGN.md` — 設計語言（Apple 風格、單一 accent、相片優先）
- `DEPLOY.md` — 部署（Vercel 路徑，支援 forms API、dynamic OG）
- `GITHUB_PAGES.md` — GitHub Pages 部署（`.github/workflows/pages.yml`）
- `master_plan.md` — 呢條線嘅 master plan
- `.env.example` — env var 範例（`RESEND_API_KEY`、`SHEETS_SPREADSHEET_ID` 等）
