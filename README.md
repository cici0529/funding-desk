# FUNDING DESK Web v1

这是一个纯静态、移动端自适应的 FUNDING DESK 看板。

## 本地预览
在项目目录运行：
`python -m http.server 8000`
然后打开 `http://localhost:8000`

> 不要直接双击 index.html，因为浏览器对 file:// 读取 JSON 有安全限制。

## 仓库结构
```
index.html              # 页面（日常更新不改）
assets/                 # 样式与脚本（日常更新不改）
data/                   # 每日内容：YYYY-MM-DD.json + index.json（历史永久保留）
data/schema.example.json# 数据结构模板
scripts/validate_data.py# 数据校验脚本
CLAUDE.md               # Claude Code 维护规则
DAILY_PROMPT.md         # 每日更新指令模板
```

## 每日内容在哪
- `data/YYYY-MM-DD.json`：当天内容
- `data/index.json`：历史日期索引，第一条就是首页默认日期
- `data/schema.example.json`：数据结构

## 给 Claude Code 的规则
项目根目录的 `CLAUDE.md` 已写好。正常每天更新时，Claude Code 只动 data/。
可直接使用 `DAILY_PROMPT.md` 的文字。

## 推荐部署
GitHub + Cloudflare Pages（Git 集成方式）。
首次部署完成后，网站 URL 固定（`xxx.pages.dev`）。

Cloudflare Pages 项目参数：
- Production branch：`main`
- Framework preset：None
- Build command：留空（纯静态站）
- Build output directory：留空（整个仓库根目录直接发布）
- Root directory (advanced)：留空（填 `/` 会报 root directory not found）

## 以后每天的更新
Claude Code 每天只更新 `data/`：
1. 写当天 `data/YYYY-MM-DD.json`
2. 更新 `data/index.json`（新日期放最前）
3. `python scripts/validate_data.py`
4. `git add data/` → commit → push
5. Cloudflare Pages 自动发布，网址不变，历史数据永久保留

## 完全自动
可进一步使用 Claude Code `/schedule` 云任务或 CI 定时运行。
完全自动前，先确认每日预测需要的数据源能在云任务中访问；如果依赖你电脑上的本地数据，建议先采用“你触发预测、Claude 自动发布”的半自动方式。
