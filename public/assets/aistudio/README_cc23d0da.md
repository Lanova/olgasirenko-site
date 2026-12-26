# Promotions uploads: create new and edit in bulk

Screenshots of every state of both upload flows in the **Uploads/ bulk edit** prototype, on the Promotions Approval page.
Captured 25 Dec 2026 from the current version of the prototype, at 1440 × 900 (@2x).

Demo data: `Promotions_Q1_2026_v2.xlsx` has 2,000 rows. The "header errors" tweak is on, which is the default.

---

## 1. Create new promotions (`1-new/`)

**Entry:** Promotions → Create ▾ → *Upload new promotions*

**What it does:** turns a spreadsheet into new promotions on one page. Upload, fix and create all happen on the same screen, with no step-by-step wizard. Headers are checked before any rows load, so a broken header can't produce 2,000 wrong rows. After that, only the values that need attention are flagged.

| # | State | What the user sees |
|---|---|---|
| 01 | Entry | Promotions board, Create menu open with *Upload new promotions* |
| 02 | Empty | Dropzone (.xlsx / .csv, up to 20,000 rows) and *Download sample file*. Create is disabled. |
| 03 | Reading | File chip, then staged progress: Checking headers → Loading rows → Matching values, over skeleton rows |
| 04 | Header issues | Red banner "3 headers to fix" with prev/next. Each column shows its matched field below the file header. Unrecognised headers get a red **Choose a field** dropdown and the note "Not recognized". Rows stay as skeletons. |
| 05 | Partly fixed | One header resolved; "2 left" |
| 06 | Headers resolved | Green banner and footer with a check-circle icon ("All headers matched…"); rows stream in |
| 07 | Values to fix | Full grid. Red banner "N values to fix" with prev/next. **Needs a fix** count. Cells with no match are red; suggested values are amber with a sparkle (no action needed). |
| 08 | Cell picker | Popup on a no-match cell: why it failed, search, closest options, *Apply to N other rows*, **Skip line** |
| 09 | All fixed | Green banner "All values fixed". The count on Needs a fix becomes a bare green check. Footer reads "All issues resolved — ready to create"; **Create N promotions** is enabled. |
| 10 | Saving | Toast with server phases (Validating → Saving promotions → Saving lines → Finishing). No percentage, because the server only reports phase names. |
| 11 | Done | Back on Promotions with a success toast |

---

## 2. Edit promotions in bulk (`2-edit/`)

**Entry:** Promotions → *Upload edits*

**What it does:** changes existing promotions from a spreadsheet. The file can be a full export or just **Line Key** plus the columns that changed. Each file header maps to a Vividly field. A field that isn't in the file means no change, never an error. Fixing and seeing changes happen on **one screen**; there is no separate review step.

**Key rules**
- **Line Key** is the only required column. It's pinned, and the user can't unmap or skip it.
- **Skip** is the only verb for leaving something out: **Skip column**, **Skip line**, and the state **Skipped**.
- **All / Needs a fix / Changes** is a switch, so only one view shows at a time.
- Header dropdowns always use primary text colour. Match state shows only in the border and the note below.
- The CTA counts promotions with a real change, not lines in the file.

| # | State | What the user sees |
|---|---|---|
| 01 | Empty | "Edit promotions in bulk" dropzone; *Update promotions* is disabled |
| 02 | Header issues | Header check (same pattern as Create): red banner, *Choose a field*, *Skip column* in each dropdown |
| 03 | Headers matched | Green banner "Headers resolved", rows loading |
| 04 | Values to fix | Red banner "7 values to fix"; switch **All · Needs a fix 7 · Changes 29**, with Needs a fix selected |
| 05 | Changes | Only the rows with real edits (29). Changed values are blue text, with no background. |
| 06 | All | Every row (2,000, paginated) |
| 07 | Skip line | Value popup on "KRG-MA" with **Skip line** at the bottom |
| 08 | Line skipped | That line is unchecked and greyed. The count drops to 6, and the row count reads "1999 of 2000 rows selected · 1 skipped". |
| 09 | All fixed | Green banner "All values fixed. You're ready to update." Needs a fix shows a check. Footer: "All values fixed — 29 lines change across 21 promotions"; **Update 21 promotions** is enabled. |
| 10 | Saving | Phase toast; Update is disabled while saving |
| 11 | Done | Back on Promotions: "21 promotions successfully updated" |
| 12 | Select promotions | *Optional path:* pick promotions by name instead of uploading. Hidden by default behind the **Pick source** tweak. |
| 13 | Picked → edit | Grid of the picked promotions' lines, opened straight into the changes view |

---

## Open issues seen while capturing

1. **The Create CTA counts rows, not promotions.** It says "Create 2000 promotions", but the file has 2,000 *lines*. The Edit flow now counts real promotions; Create should match.
2. **The Select promotions path still uses the old two-step pattern.** It shows *Back to matching* and a "changed / cleared / unchanged" footer, which doesn't fit the single-screen edit flow. It's behind a tweak, but should be aligned before handoff.
3. **The header success state is short-lived.** In both flows the green "Headers resolved" banner shows only while rows load, a second or two on the demo file.
4. **Skipping a line in a multi-line promotion.** Skip line removes that one line. A promotion-level value (e.g. Customer "KRG-MA") still flags on the promotion's other lines, and those lines can only be fixed from the first line's popup. Decide whether *Skip line* on a promotion-level error should skip the whole promotion.
