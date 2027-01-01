'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyHourGlass — animated hourglass emoji spinner
//
//    Parameters:
//      overrideClass — caller classes merged over MyHourGlass_dftClass via myMergeClasses
//
//  2) NOTES
//    The movement comes from the animate-flip class, which Tailwind doesn't have: the project's own
//    globals.css must define it (see CONSUMING_PROJECTS.md). Without it the hourglass stands still.
//==============================================================================================

import { myMergeClasses } from './MyMergeClasses'
import { MyHourGlass_dftClass } from '../constants'

type Props = {
  overrideClass?: string
}

export function MyHourGlass({ overrideClass = '' }: Props) {
  const className = myMergeClasses(MyHourGlass_dftClass, overrideClass)
  return <div className={className}>⏳</div>
}
