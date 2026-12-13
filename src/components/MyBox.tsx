'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyBox — bordered box with optional title and class overrides; optionally collapsible
//
//    Parameters:
//      title             — optional heading; required (alongside collapsible) to show the
//                          collapse toggle
//      children          — box content
//      className         — box wrapper classes, merged over MyBox_dftClass
//      titleClass        — heading classes; defaults to MyBox_titleDftClass
//      collapsible       — when true (with a title present), renders a click-to-collapse
//                          toggle instead of a static heading; defaults to false
//      defaultOpen       — initial open state when collapsible; defaults to true
//      toggleButtonClass — collapse toggle button classes; defaults to
//                          MyBox_toggleButtonDftClass
//      chevronClass      — collapse chevron icon classes; defaults to MyBox_chevronDftClass
//      storageKey        — optional localStorage key; when set (and the box is collapsible with
//                          a title) the open/closed state is saved under this key ('1'/'0') on
//                          every toggle and restored after mount. Used exactly as given — no
//                          prefix added, so pass an rs7_-prefixed key. Omit for no memory.
//
//  2) NOTES
//    The first render always uses defaultOpen (no SSR/hydration mismatch); the stored value is
//    applied in a useEffect after mount. Only a toggle writes to localStorage, so a box never
//    toggled keeps following defaultOpen.
//
//  3) CHANGE HISTORY
//    2026-12-14 — added optional storageKey prop: open/closed state saved to and restored
//                 from localStorage
//==============================================================================================

import { useEffect, useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { myMergeClasses } from './MyMergeClasses'
import { MyBox_dftClass, MyBox_titleDftClass, MyBox_toggleButtonDftClass, MyBox_chevronDftClass } from '../constants'

type Props = {
  title?: string
  children: React.ReactNode
  className?: string
  titleClass?: string
  collapsible?: boolean
  defaultOpen?: boolean
  toggleButtonClass?: string
  chevronClass?: string
  storageKey?: string
}

export default function MyBox({
  title,
  children,
  className: overrideClass = '',
  titleClass = MyBox_titleDftClass,
  collapsible = false,
  defaultOpen = true,
  toggleButtonClass = MyBox_toggleButtonDftClass,
  chevronClass = MyBox_chevronDftClass,
  storageKey,
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  //
  //  Restore the saved open/closed state after mount ('1' open, '0' closed, else leave as is)
  //
  useEffect(() => {
    if (!storageKey) return
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored === '1') setIsOpen(true)
      if (stored === '0') setIsOpen(false)
    } catch {
      //
      //  localStorage unavailable — keep defaultOpen
      //
    }
  }, [storageKey])

  const className = myMergeClasses(MyBox_dftClass, overrideClass)
  const chevronClassName = `${chevronClass} ${isOpen ? 'rotate-0' : '-rotate-90'}`

  if (collapsible && title) {
    return (
      <div className={className}>
        <button type='button' onClick={handleToggle} className={toggleButtonClass}>
          <h3 className={titleClass}>{title}</h3>
          <ChevronDownIcon className={chevronClassName} />
        </button>
        {isOpen && children}
      </div>
    )
  }

  return (
    <div className={className}>
      {title && <h3 className={titleClass}>{title}</h3>}
      {children}
    </div>
  )

  //----------------------------------------------------------------------------------------------
  //  handleToggle — flips the open state and, when storageKey is set, saves it ('1'/'0')
  //----------------------------------------------------------------------------------------------
  function handleToggle(): void {
    const nextOpen = !isOpen
    setIsOpen(nextOpen)
    if (!storageKey) return
    const storedValue = nextOpen ? '1' : '0'
    try {
      localStorage.setItem(storageKey, storedValue)
    } catch {
      //
      //  localStorage unavailable — state still toggles, just isn't remembered
      //
    }
  }
}
