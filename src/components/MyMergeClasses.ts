//==============================================================================================
//  1) DESCRIPTION
//    myMergeClasses — merges default Tailwind classes with caller overrides, using tailwind-merge
//
//    Parameters:
//      defaultClass  — space-separated default Tailwind classes
//      overrideClass — space-separated caller classes; each one replaces the default classes that
//                      set the same thing, and is added when no default does
//
//    Returns:
//      the merged class string: the defaults that still apply, then the overrides
//
//  2) NOTES
//    A plain override never touches a default that has a variant: 'px-4' replaces 'px-1' but
//    leaves 'md:px-2' in place. Pass 'px-4 md:px-4' to change both.
//
//    tailwind-merge only knows Tailwind's own class names. The package's own ones (text-xxs,
//    text-xxx, animate-flip) are registered below; a new custom text size must be added there too,
//    or it is taken for a text colour and replaces the default colour.
//
//  3) CHANGE HISTORY
//    2027-01-02 — now uses tailwind-merge instead of a hand-written prefix list. Fixes overrides
//                 that removed an unrelated default (border width/colour, text alignment/colour),
//                 or were ignored (p-4 over px-1, justify-*, display, grid-cols-*, resize-*,
//                 overflow-*). The order of the returned classes differs; that has no effect
//==============================================================================================

import { extendTailwindMerge } from 'tailwind-merge'

const mergeTailwind = extendTailwindMerge({
  extend: {
    theme: {
      text: ['xxs', 'xxx'],
      animate: ['flip']
    }
  }
})

export function myMergeClasses(defaultClass: string, overrideClass: string): string {
  const result = mergeTailwind(defaultClass, overrideClass)
  return result
}
