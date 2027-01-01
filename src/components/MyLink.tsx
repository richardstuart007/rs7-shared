'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyLink — styled Next.js Link with Tailwind class merging
//
//    Parameters:
//      children      — link contents
//      overrideClass — caller classes merged over MyLink_dftClass via myMergeClasses
//      href          — an object, not a string: { reference, pathname, segment?, query? }. The URL
//                      is built from pathname and query only; reference and segment are not used
//      caller        — accepted but unused (kept for call-site compatibility)
//      ...rest       — all other Next.js <Link> props, passed through
//==============================================================================================

import { myMergeClasses } from './MyMergeClasses'
import Link from 'next/link'
import { MyLink_dftClass } from '../constants'

type LinkHref = {
  reference: string
  pathname: string
  segment?: string
  query?: { [key: string]: string }
}

type Props = {
  children: React.ReactNode
  overrideClass?: string
  href: LinkHref
  caller?: string
  [rest: string]: any
}

export function MyLink({
  children,
  overrideClass = '',
  href,
  caller: _caller = '',
  ...rest
}: Props) {
  const className = myMergeClasses(MyLink_dftClass, overrideClass)
  //
  //  Build href string from pathname and optional query params
  //
  const queryParams = href.query ? `?${new URLSearchParams(href.query).toString()}` : ''
  const hrefValue = `${href.pathname}${queryParams}`

  return (
    <Link href={hrefValue} {...rest} className={className}>
      {children}
    </Link>
  )
}
