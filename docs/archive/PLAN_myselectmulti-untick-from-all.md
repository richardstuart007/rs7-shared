# PLAN_myselectmulti-untick-from-all — rs7-shared

## Title
MySelectMulti: optional untickFromAll prop

Why: for a "what to show" list (e.g. which table columns are shown), every item should start
ticked and a click should remove just that one. Today a click while everything is selected leaves
only that item.

The same prop, with the same rules, is being added to rs7-shared-native's MySelectMulti (in its
own session). Keep the two in sync.

## Agreed rules
Optional boolean `untickFromAll`, default false. Without it nothing changes for any existing user.
When true:
- Everything selected: the "All" row and every option show ticked.
- Clicking a ticked option removes only that one.
- An empty selection counts as everything selected: all ticked, and a click removes just that one.
- The last ticked option can't be unticked, so at least one always stays.
- Clicking the "All" row selects everything, as now.
- The trigger text is unchanged: selectAllLabel for all, else "N selected" ("N/max selected" when
  maxSelected is set, as now).

Only in rs7-shared:
- minSelected still applies; if it is not set, the minimum is 1.
- If maxSelected is below the number of options, "all" is impossible, so untickFromAll has no effect.
- Ticked items still move to the top, as now.

Details filled in while planning (not in the request; raised with the user before #code):
- minSelected = 0 is treated as 1 when untickFromAll is in effect, because "at least one always
  stays".
- Found while coding: selected values that are no longer in `options` are ignored when
  untickFromAll is in effect, and dropped at the next click. Otherwise a stale saved value would
  let the last ticked option be unticked.
- The default minimum of 1 does not add a "Select at least 1" hover tooltip; the tooltip still
  appears only when the caller sets minSelected/maxSelected.

## Plan
- [x] `src/components/MySelectMulti.tsx` — add `untickFromAll?: boolean` (default false) to Props,
      under Data / behavior
- [x] `src/components/MySelectMulti.tsx` — when untickFromAll is in effect (true, and "all" is
      possible), treat an empty `selected` as every option for the ticks, the ticked/unticked
      grouping and toggling, and show ticks on the "All" row and every option when all are selected
- [x] `src/components/MySelectMulti.tsx` — `toggle`: when in effect, clicking a ticked option
      removes only that one, ignored if it would go below the minimum (minSelected, at least 1);
      the existing path is left as it is for everyone else
- [x] `src/components/MySelectMulti.tsx` — header: Parameters entry, NOTES (the all/empty and
      minimum rules, and the keep-in-sync note for rs7-shared-native), first CHANGE HISTORY entry;
      update the `toggle` helper's comment
- [x] `src/UI/OwnerComponentTest.tsx` — add an untickFromAll control to the MySelectMulti demo tab
      and pass it to the live preview (project rule: the demo stays in sync with props)
- [x] `CONSUMING_PROJECTS.md` — mention untickFromAll in the one-line MySelectMulti description in
      the component table, with the details left to the source header
- [x] Run `npx tsc --noEmit`

## Changes
### src/components/MySelectMulti.tsx
- New `untickFromAll` prop (default false). When in effect, all/empty shows everything ticked and a
  click removes just that one, down to minSelected (at least 1). No effect if maxSelected is below
  the option count.
- New helpers `getUntickSelected` (the selection as this mode sees it) and `toggleUntick` (its click
  handling); the existing toggle logic is unchanged for everyone else.
- Header: Parameters, NOTES and first CHANGE HISTORY entry.
### src/UI/OwnerComponentTest.tsx
- `untickFromAll` switch (MyToggle) on the MySelectMulti demo tab, passed to the live preview.
### CONSUMING_PROJECTS.md
- `untickFromAll` mentioned in the MySelectMulti row of the component table.

## Testing
On /owner > Components > MySelectMulti (press Apply after changing a control):
- [ ] untickFromAll off: with All selected, clicking one fruit still leaves only that fruit
- [ ] Turn untickFromAll on with nothing selected: All and every fruit show ticked, trigger says "All"
- [ ] Click Banana: only Banana is unticked and drops below the divider; trigger says "5 selected"
- [ ] Tick Banana again: everything is ticked and the trigger says "All"
- [ ] Untick down to one fruit: the last one can't be unticked
- [ ] Click the All row: everything is selected again
- [ ] Set minSelected to 3: unticking stops at 3
- [ ] Clear minSelected and set maxSelected to 4: no All row, and it behaves as it does with untickFromAll off
