# Daily command to give Claude Code

Paste this in the repository (or turn it into your own command/skill):

更新今日 FUNDING DESK。
先完成今天的资金面预测，然后把最终版按本项目 data/schema.example.json 写入 data/YYYY-MM-DD.json。
更新 data/index.json，把今天放在第一行。
保持现有深蓝 FUNDING DESK 页面和历史数据不变。
运行 python scripts/validate_data.py 检查。
确认无误后 git add / commit / push，发布到生产站点。
如果关键数据仍不确定，不要编造；在 note 中保留待确认口径。
