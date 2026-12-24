'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyTextarea — textarea with Tailwind class overrides
//
//    Parameters:
//      overrideClass — caller classes merged over MyTextarea_dftClass via myMergeClasses
//      disabled      — fades it with the not-allowed cursor (also sets aria-disabled)
//      ...rest       — all other standard <textarea> attributes, passed through
//
//  3) CHANGE HISTORY
//    2026-12-25 — disabled now also sets aria-disabled, so a disabled textarea is faded with the
//                 not-allowed cursor; a caller's own aria-disabled still wins
//==============================================================================================

import { myMergeClasses } from './MyMergeClasses'
import { MyTextarea_dftClass } from '../constants'

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  overrideClass?: string
}

export function MyTextarea({ overrideClass = '', disabled, ...rest }: Props) {
  //
  // Use the mergeClasses function to combine the classes
  //
  const className = myMergeClasses(MyTextarea_dftClass, overrideClass)
  //
  //  Output
  //
  return <textarea disabled={disabled} aria-disabled={disabled} {...rest} className={className} />
}
