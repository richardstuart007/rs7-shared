'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyInput — text input with Tailwind class overrides
//
//    Parameters:
//      overrideClass — caller classes merged over MyInput_dftClass via myMergeClasses
//      disabled      — fades it with the not-allowed cursor (also sets aria-disabled)
//      ...rest       — all other standard <input> attributes, passed through
//
//  3) CHANGE HISTORY
//    2026-12-25 — disabled now also sets aria-disabled, so a disabled input is faded with the
//                 not-allowed cursor; a caller's own aria-disabled still wins
//==============================================================================================

import { myMergeClasses } from './MyMergeClasses'
import { MyInput_dftClass } from '../constants'

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  overrideClass?: string
}

export function MyInput({ overrideClass = '', disabled, ...rest }: Props) {
  //
  // Use the mergeClasses function to combine the classes
  //
  const className = myMergeClasses(MyInput_dftClass, overrideClass)
  //
  //  Output
  //
  return <input disabled={disabled} aria-disabled={disabled} {...rest} className={className} suppressHydrationWarning />
}
