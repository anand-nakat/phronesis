# Phronesis: UGC NET PYQ practice site

*Phronesis* (Greek φρόνησις) is Aristotle's word for practical wisdom: knowing how to act well in a real situation. The site's tagline is "Practical wisdom for UGC NET".

A static site for practising Paper 1 and Philosophy previous-year questions (114 papers, 6,910 questions). It has no build step and no server code.

| File | What | How to put it on GitHub |
|---|---|---|
| `index.html` | Page shell | Paste |
| `style.css` | Styles (light and dark) | Paste |
| `app.js` | The app | Paste |
| `learn.js`, `learn.css` | The Learn section: engine, widgets and the Percentage chapter | Paste |
| `learn/` | The other Learn chapters (`.js`, some with `.css`) and `learn/notes/` (the revision notes for the Full notes pages) | Upload the folder |
| `vendor/katex/` | KaTeX maths renderer (MIT licence), with its fonts | Upload the folder |
| `quiz-data.json` | All papers and explanations, with the 21 images embedded (8.2 MB) | Upload: **Add file → Upload files** on the repo page, then drag it in |
| `README.md` | This file | Optional |

## Look and theme
The design uses the Plus Jakarta Sans font from Google Fonts. If the font can't load, the page falls back to the system font without delay. Light and dark themes follow the device setting until you use the moon/sun button in the top bar; that choice is then remembered in this browser. On phones, the main sections are in a tab bar at the bottom.

## Full exams
The Papers page defaults to **Full exam**: the Paper 1 and Philosophy papers of the same sitting attempted together (150 questions, 3 hours for NTA papers). There are 33 of these, built in `app.js` from the single papers, so `quiz-data.json` needs no change. Single papers are still available under "Paper 1 only" and "Philosophy only".

## Syllabus topics
Every question from 2021 on, and every mock question, is mapped to its UGC syllabus topic and, where the syllabus lists one, the exact item (for example *Unit 1 › Nyāya › Hetvābhāsa*). Practice mode shows the unit at once and the topic after you answer (so the topic does not give the answer away); exams hide both until you submit, then show them in review and on the answer sheet.

The exam result and every answer sheet break the score down by unit, one section per paper; open a unit to see its topics. Stats shows accuracy by unit and topic for all your attempts combined, or, with the **Show** selector, for one paper you have attempted (a full exam, a single paper or a mock).

## Mock papers
Papers → **Mocks** lists numbered mock exams written by Phronesis in the pattern of recent NTA papers. Each mock has a Paper 1 (50 questions) and a Philosophy paper (100 questions), and a full exam that joins them into one 150-question, 3-hour sitting. Mock 1 follows the averaged pattern of the June 2024 – June 2026 papers; later mocks each copy the layout of one real shift. Each mock has a level (real-exam level, easier or harder), which is shown only on the result and answer sheet after the attempt is submitted. Home has a Mock exams banner with every mock, your best score in each and the next one to take. Mocks do not repeat each other's topics. A mock full exam shows the latest real cut-offs for reference. Mocks are clearly labelled, are kept out of the previous-year lists, random practice and unit stats, and their sources are in `data/mocks/` (built with `cook/mocks/`).

## Scores and cut-offs
After a full exam, the result shows Paper 1, Paper 2 and the total separately, and compares the total with that cycle's official Philosophy JRF and Assistant Professor cut-offs for the category you pick (remembered in this browser). The paper page shows the same cut-offs before you start. For CBSE papers (2012–2017) Paper 1 had 60 questions of which the first 50 answered are marked, as in the real exam. Cut-off data lives in `data/cutoffs.json`.

## Learn (Paper 1, unit by unit)
The **Learn** tab teaches Paper 1 unit by unit, in 54 chapters:
- **Unit 1 Teaching aptitude** (5), **Unit 2 Research aptitude** (5), **Unit 4 Communication** (5), **Unit 6 Logical reasoning** (5), **Unit 8 ICT** (4), **Unit 9 People, development and environment** (8), **Unit 10 Higher education system** (8).
- **Unit 5 Mathematical aptitude** (14), in four groups: number basics; arithmetic (percentage, profit and loss, interest, averages, ratio, speed, work); shapes, sets and counting; and the mixed-statements exam format.

Each chapter has:
- **Ideas**: short guided lessons with a picture to play with. Maths chapters use sliders and diagrams; the other units use sorting boards, match-the-pairs, flip cards, timelines and scales.
- **Worked patterns**: questions in the NTA formats (match list, sequence, assertion–reason, "which statements are correct", "which is NOT"). You try first, then the solution opens one step at a time.
- **Practice**: 10 to 14 questions. Most are original; some are real NET questions from before 2016 (they also count in Stats). No question copies a 2016+ paper or the site's mocks.
- **A revision sheet**, and for the non-maths units a **Full notes** page: the matching sections of the revision notes, searchable, with tables shown as cards on a phone.

Every answer shows the working or reasoning line by line: maths on the left (drawn by KaTeX) with a plain note, or a statement with a True/False mark and the reason. Every wrong option is ruled out with a reason. Options of original questions are reordered so that answers and traps fall evenly on options 1 to 4.

**Your weak areas.** Learn uses the same Paper 1 answers as Stats (all previous-year papers; mocks are not counted) to tag each unit and chapter: **Weak** below 50%, **Needs work** 50–64%, **Strong** 65% or more. A unit needs at least 10 answers and a chapter at least 5; below that, the tag says "few answers yet". The **Your focus** card at the top ranks the units, weakest first, and lists up to 5 chapters to study first. **Weakest first** reorders the units on the page (the choice is remembered). Each chapter page also shows your accuracy on its topic. Chapters match questions through the syllabus topic tags (`LN_TOPICS` in `learn.js`). Only 2021+ papers carry these tags, so older answers do not count here.

Percentage is in `learn.js`. Every other chapter is a file `learn/<id>.js` that calls `learnAdd({...})`, sometimes with its own `learn/<id>.css`. The notes for the Full notes pages are copies in `learn/notes/`; after editing `notes/paper1/`, run `python3 tools/copy_learn_notes.py`. After you change any chapter or notes file, raise `LEARN_V` in `learn.js` so browsers fetch the new copy. To check a chapter end to end: `python3 -u cook/learn/check_chapter.py <id> <chrome-port> <http-port> --shots`.

## Deploy on GitHub Pages
1. Create a repository and add the files and folders above to its root.
2. Go to **Settings → Pages → Build and deployment**. Choose *Deploy from a branch*, then `main` and `/ (root)`, and save.
3. The site appears at `https://<username>.github.io/<repo>/` within a minute or two.

## Updating the questions
After `data/` changes, rebuild the bundle and upload `quiz-data.json` again:

    python3 tools/build_site_data.py

## Explanations
Questions from 2017 onward have plain-English explanations, written in ASD-STE100 style. They appear under the answer after you choose an option, and in exam review. For questions with no key, the app shows a suggested answer, labelled "not official", and marks that option with a dashed border. The sources are in `data/explanations/`; see the README there. They are merged into `quiz-data.json` by the same build command.

## Testing locally
Opening `index.html` straight from disk won't load the data, because browsers block it. Run a local server instead:

    python3 -m http.server 8791 --bind 127.0.0.1 --directory site

Then open http://127.0.0.1:8791/. (Port 8765 is used by the Trading project's server.)

## Where progress is stored
Attempts, bookmarks and exam history are saved in the browser's localStorage. Each submitted exam keeps your full answer sheet (for the 60 most recent exams), so you can reopen it from **Answers** in any attempts table and see what you picked, the key, and the explanation for every question. Exams taken before this feature keep only their score. Use **Stats → Export progress / Import progress** to move them between devices.
