'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyButton — styled button with Tailwind class overrides
//
//    Parameters:
//      children      — button contents
//      overrideClass — caller classes merged over MyButton_dftClass via myMergeClasses
//      disabled      — fades it with the not-allowed cursor (also sets aria-disabled)
//      ...rest       — all other standard <button> attributes, passed through
//
//  3) CHANGE HISTORY
//    2026-12-25 — disabled now also sets aria-disabled, so a disabled button is faded with the
//                 not-allowed cursor; a caller's own aria-disabled still wins
//==============================================================================================

import { myMergeClasses } from './MyMergeClasses'
import { MyButton_dftClass } from '../constants'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode
  overrideClass?: string
}

export function MyButton({ children, overrideClass = '', disabled, ...rest }: Props) {
  const className = myMergeClasses(MyButton_dftClass, overrideClass)
  //
  //  Output
  //
  return (
    <button disabled={disabled} aria-disabled={disabled} {...rest} className={className}>
      {children}
    </button>
  )
}
