# PLAN_mybutton-fade-when-disabled — rs7-shared

## Title
MyButton: fade automatically when disabled (and the other components with the same gap)

## Plan

Problem: `MyButton_dftClass` fades the button with `aria-disabled:opacity-50` and
`aria-disabled:cursor-not-allowed`, but `MyButton` never sets `aria-disabled`. A caller using the
normal `disabled` prop gets a button that cannot be clicked but still looks clickable. Found in
rs7-dbadmin on 2026-12-24 (a disabled red "Copy to Prod" button stayed bright red).

This changes how disabled controls look in every consuming project. That is the intention; nothing
else about these components changes.

### Findings: every component in `src/components` checked

| Component | Accepts `disabled`? | Same gap? | Change |
|---|---|---|---|
| `MyButton` | Yes | Yes | Set `aria-disabled` from `disabled` |
| `MyInput` | Yes | Yes | Same |
| `MyInputNumeric` | Yes | Yes | Same |
| `MyTextarea` | Yes | Yes | Same |
| `MySelect` | Yes | Yes | Same |
| `MyTab` | Yes | Yes, and it has no faded classes at all | Same, plus add the two classes to its four default class constants |
| `MyToggle` | Yes, on its hidden checkbox | Yes, and it has no faded classes at all | Add `peer-disabled:opacity-50` and `peer-disabled:cursor-not-allowed` to `MyToggle_dftClass` |
| `MyLink` | No; callers pass `aria-disabled` themselves | No | None |
| `MySelectTable` | No such prop (its `aria-disabled:` classes are never triggered) | No | None |
| `MySelectRows`, `MySelectMulti`, `MyCheckbox` | No such prop | No | None |
| `MyPagination` | Has its own disabled arrow style, already works | No | None |
| All others | No `disabled` control | No | None |

### Steps

- [x] `src/components/MyButton.tsx`: take `disabled` out of the props and render
      `<button disabled={disabled} aria-disabled={disabled} {...rest} className={className}>`.
      `{...rest}` comes after, so a caller's own `aria-disabled` still wins
- [x] `MyInput.tsx`, `MyInputNumeric.tsx`, `MyTextarea.tsx`, `MySelect.tsx`: same change
- [x] `MyTab.tsx`: same change. `src/constants.ts`: add `aria-disabled:opacity-50` and
      `aria-disabled:cursor-not-allowed` to the four `MyTab_*Class` constants. A caller that
      replaces one of those whole classes through a prop does not get the fade
- [x] `src/constants.ts`: add the two `peer-disabled:` classes to `MyToggle_dftClass`. The visible
      switch is a `<div>` beside the hidden checkbox, so it has to react to the checkbox's own
      disabled state; `MyToggle.tsx` needs no logic change
- [x] Headers of all seven components: add `disabled` to Parameters and a dated
      `3) CHANGE HISTORY` entry
- [x] `src/UI/OwnerComponentTest.tsx`:
      - add a `disabled` control (using the shared `MyToggle`) to the MyButton, MySelect, MyTab and
        MyToggle tabs; MyInput, MyInputNumeric and MyTextarea already have one
      - empty the default rest props on the MyButton, MyInput and MyTextarea tabs. They are
        `aria-disabled="true"` today, which fades the control on its own and would hide whether
        `disabled` works
- [x] `CONSUMING_PROJECTS.md` section 7: update the rows of all seven components to say that
      `disabled` fades the control and shows the not-allowed cursor automatically
- [x] Run `npx tsc --noEmit`

## Changes
### src/components/MyButton.tsx, MyInput.tsx, MyInputNumeric.tsx, MyTextarea.tsx, MySelect.tsx, MyTab.tsx
- `disabled` now also sets `aria-disabled`, which triggers the faded style and not-allowed cursor.
  `{...rest}` comes after, so a caller's own `aria-disabled` still wins
- Headers: `disabled` parameter and a change history entry added
### src/components/MyToggle.tsx
- Header only: `disabled` parameter and a change history entry added
### src/constants.ts
- Added the faded style and not-allowed cursor to the four `MyTab_*Class` constants
  (`aria-disabled:`) and to `MyToggle_dftClass` (`peer-disabled:`)
### src/UI/OwnerComponentTest.tsx
- `disabled` switch (`MyToggle`) added to the MyButton, MySelect, MyTab and MyToggle tabs
- Default rest props emptied on the MyButton, MyInput and MyTextarea tabs: they set
  `aria-disabled="true"`, which hid whether `disabled` worked
### CONSUMING_PROJECTS.md
- Section 7: the rows of all seven components now describe the `disabled` look

## Testing
On the Components tab of `/owner`:
- [ ] MyButton: with `disabled` off, the button looks the same as before and counts clicks
- [ ] MyButton: turn `disabled` on and click Apply. The button is faded, shows the not-allowed cursor and does not count clicks
- [ ] MyButton: with `disabled` on, set overrideClass to `bg-red-600 hover:bg-red-700` and click Apply. The red button is faded too
- [ ] MyInput, MyInputNumeric, MyTextarea, MySelect: each is faded with the not-allowed cursor when `disabled` is on, and looks the same as before when it is off
- [ ] MyTab: the same check for both the `underline` and `pill` variants
- [ ] MyToggle: with `disabled` on, the switch is faded, shows the not-allowed cursor and cannot be switched
