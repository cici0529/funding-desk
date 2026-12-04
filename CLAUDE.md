# FUNDING DESK website maintenance rules

## Purpose
This repository is the public FUNDING DESK daily dashboard.
Keep the visual layout stable. Daily work should update data, not redesign the site.

## Daily update workflow
When the user says “更新今日 FUNDING DESK / 更新今天看板” and supplies or generates the day's forecast:

1. Convert the final forecast into `data/YYYY-MM-DD.json` using `data/schema.example.json`.
2. Preserve the user's financial terminology and numeric thresholds exactly.
3. Add the new date to the TOP of `data/index.json`.
4. Do not delete historical JSON files.
5. Run: `python scripts/validate_data.py`
6. Open/preview the site and verify:
   - mobile layout works;
   - 3 quote cards are present;
   - 3 scenarios and probabilities are correct;
   - intraday/checklist content is complete;
   - switch signal is visible;
   - history selector loads the new date.
7. If Git is configured and the user has approved publishing:
   - `git add data/`
   - `git commit -m "Update FUNDING DESK YYYY-MM-DD"`
   - `git push`
8. Do NOT change `index.html`, `assets/styles.css`, or `assets/app.js` during a normal daily update unless specifically requested.

## Content rule
The newest date in `data/index.json` is the default homepage.
The deployed site keeps one permanent URL; Git-connected hosting republishes on every push.
