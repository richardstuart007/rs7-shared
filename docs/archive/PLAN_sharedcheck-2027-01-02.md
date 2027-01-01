# PLAN_sharedcheck-2027-01-02 — rs7-shared

## Title
Shared package checks

## Plan
- [x] A. Style overrides work — checked and listed
- [x] B. Labels are linked to their inputs — checked and listed
- [x] C. Layout a project can't override — checked and listed
- [x] D. Demo tabs — checked and listed
- [x] E. `CONSUMING_PROJECTS.md` matches the code — checked and listed

### Fixes agreed 2027-01-02 (groups A to E; item numbers refer to the findings below)

Rule for every step: a small change of look in a consuming project is fine; nothing may stop a project
working. No export, prop or import path is removed or renamed.

**A — Style overrides**
- [x] A1 (items 1–4). Install `tailwind-merge` with `npm install` (user approves the install first; never a direct `package.json` edit). Use the version line that supports Tailwind v4.
- [x] A2 (items 1–4). Replace the inside of `myMergeClasses` with `tailwind-merge`, keeping its name, file and parameters. Register the custom text sizes `text-xxs` and `text-xxx`. Re-run the cases tested in this check, and confirm a plain override still leaves `md:` defaults alone, as documented.
- [x] A3 (item 5). MyInputNumeric: merge the error style last, so the red border always wins.
- [x] A4 (item 6). MyHourGlass: keep `animate-flip`; add the animation to this package's own `globals.css`, and put the same lines in `CONSUMING_PROJECTS.md` for projects to copy, as is already done for `text-xxs`.
- [x] A5 (item 7). MySelectTable and MyCheckbox: add the standard `overrideClass` for the main element (MySelectTable: the dropdown; MyCheckbox: the container). Keep all the existing `overrideClass_…` and `defaultClass_…` props working.

**B — Labels**
- [x] B1 (item 8). MyCheckbox: link the group label to the group of boxes for screen readers, instead of to an id that doesn't exist.
- [x] B2 (item 9). MySelectTable: with a single option, show the label without linking it to a missing control.
- [x] B3 (item 10). MySelect and MySelectMulti: when a project passes no `id`, make a unique one instead of using the label text. An `id` the project passes is used unchanged.
- [x] B4 (item 11). MyToggle: no code change; explain in its header and in `CONSUMING_PROJECTS.md` that a project's own label must point to `checkbox_<inputName>`.

**C — Layout a project can't override** (agreed 2027-01-02: be proactive)
Move each fixed style into a named constant in `src/constants.ts` and add an optional prop that uses it as its
default. The defaults keep today's classes exactly, so nothing changes until a project uses a prop.

**Naming rule (user, 2027-01-02):** a constant that holds a prop's default is named `<Component>_<propName>`, exactly.
It applies to every new constant in this plan. Existing constants keep their names.

| Step | Component | New prop | New constant (default = today's classes) |
|---|---|---|---|
| C1 (12) | MyConfirmDialog | `overrideClass` (the box, including width; passed to MyPopup) | none, uses `MyPopup_dftClass` |
| | | `contentClass` | `MyConfirmDialog_contentClass` |
| | | `buttonRowClass` | `MyConfirmDialog_buttonRowClass` |
| C2 (13) | MyPopup | `contentClass` | `MyPopup_contentClass` |
| C3 (14) | MyLoadingMessage | `hourGlassOverrideClass` (passed to MyHourGlass) | none, uses `MyHourGlass_dftClass` |
| C4 (15) | MyCheckbox | `resortButtonClass` | `MyCheckbox_resortButtonClass` |
| | | `resortRowClass` | `MyCheckbox_resortRowClass` |
| C5 (16) | MyHelpStep | `headerClass` | `MyHelpStep_headerClass` |
| | | `tableContainerClass` | `MyHelpStep_tableContainerClass` |
| | | `labelCellClass` | `MyHelpStep_labelCellClass` |
| | | `valueCellClass` | `MyHelpStep_valueCellClass` |
| | | `rowBorderClass` | `MyHelpStep_rowBorderClass` |
| C6 (17) | MyPaginationFooter | `paginationContainerClass` | `MyPaginationFooter_paginationContainerClass` |
| C7 (18) | MySelectMulti | `selectedDividerClass` | `MySelectMulti_selectedDividerClass` (already exists with this name) |
| C8 (19) | OwnerPage | `navClass` | `OwnerPage_navClass` |
| | | `contentClass` | `OwnerPage_contentClass` |
| C9 (19) | DevLayoutHeader | `containerClass` | `DevLayoutHeader_containerClass` |
| C10 (19) | OwnerTableCache | `filterKeyClass` | `OwnerTableCache_filterKeyClass` |
| C11 (extra, found while planning) | MySelect | `controlClass` (gap between search box and list) | `MySelect_controlClass` |

`…overrideClass…` props are merged over the default; the other `…Class` props replace it, as the existing ones do.

- [x] C1 MyConfirmDialog
- [x] C2 MyPopup
- [x] C3 MyLoadingMessage
- [x] C4 MyCheckbox
- [x] C5 MyHelpStep
- [x] C6 MyPaginationFooter
- [x] C7 MySelectMulti
- [x] C8 OwnerPage
- [x] C9 DevLayoutHeader
- [x] C10 OwnerTableCache
- [x] C11 MySelect

**D — Demo tabs**
- [x] D1 (item 20). Add tabs for `useLazyFetch` and `useTabQueryState`.
- [x] D2 (item 21). Add the missing options: MyLink `query`, MySelect `children`, MySelectMulti value and label.
- [x] D3 (items 22, 23). Correct the MyLoadingMessage starting padding and the MySelect search box style.
- [x] D4. Update the demo tabs for what A, B and C change, with every new C prop on a demo tab where the component has one.

**E — `CONSUMING_PROJECTS.md`** (guide and comments only; the code is not changed to match the guide)
- [x] E1 (items 24–30). Add what is missing. Item 30 also corrects the `MyLink.tsx` header: `segment` is accepted but not used.
- [x] E2 (items 31–43). Correct what is wrong.
- [x] E3. Update the guide for what A, B and C change, including how style overrides are merged and every new C prop, so projects know they exist.

**Finish**
- [x] F1. Add a change-history line to each component whose behaviour or props changed.
- [x] F2. Run the type-check and the build, and write the `## Testing` checklist.

**G — Follow-ups asked for on 2027-01-02**
- [x] G1. Replace the old project names with the current rs7 folder names in `CONSUMING_PROJECTS.md`, `DESIGN_PATTERNS.md` and `userCache_store.ts`. Names only; the stories stay.
- [x] G2. Look into npm's security warning: it is `semver` 7.8.5 (a slow-down attack through version ranges), fixed in 7.8.6.
- [x] G3. Remove the unused package `clsx` (the user allowed a read-only search of the other projects first: none of them use it).
- [x] G4. Install `semver` 7.8.6, which fixes the warning from G2 (approved by the user).
- [x] G5. Versions page project list: `rs7-bridge` is now `rs7-bridge-tracker`, to match its folder (approved by the user).

## Changes

### sharedcheck — findings

As found by the report-only check, before the fixes below. **[ALL]** = the fix affects every project that uses the component
(or every component), so it must be tested in those projects too.
Items 1–5 were confirmed by running the real merge function and the installed Tailwind; the rest come from reading and searching the code.

**A — Style overrides work**
1. **[ALL]** `src/components/MyMergeClasses.ts:214-219` — border widths and colours are mixed up (`border-b-2` is taken for a colour, `border-black` / `border-transparent` for a width) — a red border on an active MyTab removes its underline; a black or transparent border on MyInput removes the border width and leaves the class for the blue colour.
2. **[ALL]** `src/components/MyMergeClasses.ts:166-188` — text alignment and sizes like `text-[10px]` are taken for colours — left-aligning a MyButton, or giving it such a size, removes its white text; colouring MyInputNumeric loses right-alignment, MySelectMulti loses left-alignment. MyCheckbox's own resort button (`MyCheckbox.tsx:135`) loses its white text this way.
3. **[ALL]** `src/components/MyMergeClasses.ts:34-35` — `p-4` doesn't replace `px-1` (same pattern for margins) — padding all round changes only the top and bottom; the sides stay as they were.
4. **[ALL]** `src/components/MyMergeClasses.ts` (`CLASS_GROUPS`) — some kinds of class are never replaced, only added, and the default then wins — ignored: `justify-between` and `block` on MyButton, `flex` and `grid-cols-3` on MyPaginationFooter, `resize-none` on MyTextarea, `overflow-visible` on MyPopup.
5. **[ALL]** `src/components/MyInputNumeric.tsx:104-107` — the error border is added, not merged — with a project's own border colour (tested with `border-slate-500`), an out-of-range number may not show its red border.
6. **[ALL]** `src/constants.ts:122` — MyHourGlass uses `animate-flip`, which this package defines nowhere and the document doesn't mention — the hourglass (also in MyLoadingMessage) doesn't move unless the project defines that animation itself.
7. `src/components/MySelectTable.tsx:64-68`, `MyCheckbox.tsx:54-63` — no standard `overrideClass`; both use their own `overrideClass_…` names and still have the `defaultClass_…` props the project rule says were removed — the usual option isn't accepted. Removing the old props could break a project that uses them.

**B — Labels are linked to their inputs**
8. `src/components/MyCheckbox.tsx:219` — the group label points to an id nothing has — clicking it does nothing, and screen readers don't connect it to the boxes.
9. `src/components/MySelectTable.tsx:276` — with only one option, the label points to a control that isn't shown — same effect.
10. **[ALL]** `src/components/MySelect.tsx:77`, `MySelectMulti.tsx:171` — the id is made from the label text — two with the same label on one page share an id, so clicking the second label can act on the first control.
11. `src/components/MyToggle.tsx:42-49` — `inputName` is the id of a hidden field; the real checkbox is `checkbox_<inputName>` — a project's own label pointing to `inputName` does nothing.

**C — Layout a project can't override**
12. `src/components/MyConfirmDialog.tsx:90-106` — popup width and button spacing are fixed — a long message can't have a wider box.
13. `src/components/MyPopup.tsx:71` — fixed gap above the content — can't be removed.
14. `src/components/MyLoadingMessage.tsx:34` — hourglass size is fixed — can't be made smaller in a small panel.
15. `src/components/MyCheckbox.tsx:135,226` — resort button size and gap are fixed.
16. `src/components/MyHelpStep.tsx:90-92,106,119` — padding and borders of the inner table are fixed.
17. `src/components/MyPaginationFooter.tsx:86` — the page numbers are always centred and scroll sideways.
18. `src/components/MySelectMulti.tsx:256` — the line between ticked and unticked items can't be restyled.
19. `src/UI/OwnerPage.tsx:51,69`, `DevLayoutHeader.tsx:40`, `OwnerTableCache.tsx:129` — padding, borders and one 800px filter box are fixed — owner pages only.

**D — Demo tabs** (`src/UI/OwnerComponentTest.tsx`)
20. No tab for `useLazyFetch` or `useTabQueryState` — they can't be tried here first. Every `My…` component has a tab.
21. Missing options: MyLink's `query`, MySelect with its own `children` options, MySelectMulti with separate value and label.
22. Line 2119 — the MyLoadingMessage tab starts with different padding from the real default.
23. Line 1512 — the MySelect tab shows the wrong final style for the search box.

**E — `CONSUMING_PROJECTS.md` matches the code**

Missing from the document:
24. Importable but not described: `MyMergeClasses`, `widthUtils`, `cache_actions`, `page_constants`, `tableFetchUtils`, `buildSqlQuery`, `buildSql_Readable`, `buildSql_Placeholders`, `table_comparison_values`; `db` is only mentioned in passing — a project could build its own copy.
25. Line 125 — doesn't say OwnerLayout shows nothing and goes to `/` unless `NEXT_PUBLIC_APPENV_ISDEV` is `'true'` — owner pages look broken without it.
26. §3 — `NEXT_PUBLIC_APPENV_DBHANDLER`, which chooses the kind of database connection, isn't listed.
27. Lines 228-234 — `table_drop` is missing from the functions that don't clear the cache; nor does it say that `skipCache: true` on a write means "don't clear the cache" — old data could keep showing.
28. §5 — `LIKE` means "contains, any case" in `fetchFiltered` / `fetchTotal…` but is used exactly as written in `table_fetch`, count, check and delete; `table_update` can only match equal values — the same filter can give different results.
29. Line 284 — MyHelp needs a positioned parent, as MyHelpStep does; only MyHelpStep's entry says so — the panel can open in the wrong place.
30. Line 282 — doesn't say MyLink's `href` is an object, not text. `MyLink.tsx:10` also says `segment` becomes part of the address, but lines 45-46 ignore it.

Wrong in the document:
31. Lines 507-508 — "import each by name" fails for MyBox, MyCheckbox, MyPagination, MyPaginationFooter, MyPopup, MySelect, MySelectMulti, MySelectRows and MySelectTable.
32. Lines 176-177, 189 — the same pattern fails for `table_seqGet` / `table_seqReset`, whose import paths are `table_seq_get` / `table_seq_reset`.
33. Lines 594, 710 — says OwnerLayout always gives a Home link; opening `/owner` directly shows no links at all.
34. Line 785 — says components have no width or height of their own; MySelect, MySelectMulti, MySelectTable and MyCheckbox default to a fixed width, and most inputs to a fixed height.
35. Line 496 — the list of components with the standard height omits MyInputNumeric, MySelectMulti and MySelectTable.
36. Line 151 — says the database filter on the Logging page appears only with several databases; it always does. The Truncate button and the two optional starting props aren't mentioned.
37. Lines 54-56, 80-82 — says to run `schema.sql` again for routing; it would fail because the log table already exists. It also creates a test table the document doesn't warn about.
38. Lines 102-104 — says Routing Test and Components are tabs on `/owner`; they are at `/test/routing-test` and `/test/components`.
39. Lines 735-736 — the example says rs7-shared passes an extra header link; it passes none.
40. Line 190 — `table_check` also takes its values in a fixed order; only drop and truncate are mentioned.
41. Line 39 — gives `@types/pg` 8.20.0; the package uses 8.23.1.
42. Lines 790-793 — points to a global "Function comment headers" section that no longer exists.
43. Lines 671, 714 — say "below" for sections that are above.

Already known, not numbered: old project names in the document (`.claude/CLAUDE.md`, Outstanding items).

### Fixes applied 2027-01-02

#### package.json, package-lock.json
- Added `tailwind-merge` 3.7.3, removed `clsx` (nothing used it any more), and updated `semver` from 7.8.5 to 7.8.6 for the security fix. npm now reports no vulnerabilities.

#### src/components/MyMergeClasses.ts
- `myMergeClasses` now uses `tailwind-merge`, with `text-xxs`, `text-xxx` and `animate-flip` registered. Same name and parameters.

#### src/constants.ts
- Versions page list: `rs7-bridge` renamed to `rs7-bridge-tracker`.
- New constants for the group C props, named `<Component>_<propName>`. Header comment corrected (the file is exported) and the naming rule stated.

#### src/app/globals.css
- Defined the `animate-flip` animation (2 seconds: still for the first half, then turns over).

#### src/components/MyInputNumeric.tsx
- The error style is merged last, so the red border always shows.

#### src/components/MyCheckbox.tsx
- Added `overrideClass`, `resortRowClass`, `resortButtonClass`. The group label now names the group of boxes for screen readers.

#### src/components/MySelectTable.tsx
- Added `overrideClass`. With a single option the label no longer points to a missing control.

#### src/components/MySelect.tsx, MySelectMulti.tsx
- A unique id is made when none is passed. Added `controlClass` (MySelect) and `selectedDividerClass` (MySelectMulti).

#### src/components/MyConfirmDialog.tsx, MyPopup.tsx, MyLoadingMessage.tsx, MyHelpStep.tsx, MyPaginationFooter.tsx
- Added the group C props; defaults unchanged.

#### src/UI/OwnerPage.tsx, DevLayoutHeader.tsx, OwnerTableCache.tsx
- Added the group C props; defaults unchanged.

#### src/components/MyToggle.tsx, MyLink.tsx, MyHourGlass.tsx
- Header comments only: the checkbox's id, what `href` really uses, and where the animation comes from.

#### src/UI/OwnerComponentTest.tsx
- New tabs for `useLazyFetch` and `useTabQueryState`; missing options added for MyLink, MySelect and MySelectMulti; the two wrong values corrected; a control for every new component prop.

#### CONSUMING_PROJECTS.md
- Items 24–43 added or corrected, plus how styles are merged, the new props, and the hourglass animation.

#### DESIGN_PATTERNS.md, CONSUMING_PROJECTS.md, src/tables/cache/userCache_store.ts
- Old project names replaced with the current folder names (next-bridge is now rs7-bridge-tracker).

#### Checks run
- Type-check and build pass.
- The style cases from the check were rerun: items 1–4 now come out right, and a plain override still leaves `md:` defaults alone.
- The default output of 20 components was compared before and after: only the intended differences (error border, MyCheckbox label and button text colour, generated ids). MySelectTable, MyHelpStep, DevLayoutHeader and OwnerTableCache were not in that comparison.

## Declined
- A — src/constants.ts — renaming the older `…DftClass` constants to `<Component>_<propName>` (user, 2027-01-02: too big a task; leave the historical names)

## Testing
In rs7-shared, on `/test/components`:
- [ ] MyButton: put `text-left` in overrideClass and Apply. The text stays white.
- [ ] MyTab: put `border-red-500` in overrideClass and Apply. The active tab keeps its underline, now red.
- [ ] MyInputNumeric: set a max, type a higher number, and put `border-green-500` in overrideClass. The border is red.
- [ ] MyCheckBox: the "Show Selected First" button has white text.
- [ ] MySelectTable: looks as before and still loads its list.
- [ ] MyHourGlass and MyLoadingMessage: the hourglass turns over every 2 seconds.
- [ ] MyConfirmDialog: put `max-w-2xl` in overrideClass, Apply and open it. The box is wider.
- [ ] MyHelpStep: the panel looks as before, with and without consumers.
- [ ] MySelect and MySelectMulti: clicking the label goes to the right control. MySelect's "children" mode shows two groups.
- [ ] useLazyFetch: changing the topic fetches again, and the "fail" switch then load() shows an error.
- [ ] useTabQueryState: clicking Second adds `?demotab=Second` to the address, and it survives a page refresh.

Elsewhere in rs7-shared:
- [ ] `/test/versions`: the page loads, and rs7-bridge-tracker appears with its versions.
- [ ] `/owner`: the top bar, the tabs and the Cache tab's filters look as before.

In each project that uses rs7-shared, after it has been updated:
- [ ] It type-checks and builds.
- [ ] Look over the main screens for changes in look.
- [ ] Add the hourglass lines from `CONSUMING_PROJECTS.md` to its `globals.css` if it shows the hourglass.
