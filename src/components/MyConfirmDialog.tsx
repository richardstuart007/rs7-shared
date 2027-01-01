'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyConfirmDialog — modal confirmation dialog with optional detail lines
//
//    Parameters:
//      confirmDialog      — dialog content/state (isOpen, title, subTitle, up to 6 optional
//                           detail lines, and the onConfirm callback for "Yes")
//      setConfirmDialog   — setter used internally to close the dialog on "No"/backdrop
//      iconContainerClass — warning-icon wrapper classes; defaults to
//                           MyConfirmDialog_iconContainerDftClass
//      iconClass          — warning-icon (ExclamationCircleIcon) classes; defaults to
//                           MyConfirmDialog_iconDftClass
//      titleClass         — title classes; defaults to MyConfirmDialog_titleDftClass
//      subTitleClass      — subtitle classes; defaults to MyConfirmDialog_subTitleDftClass
//      lineClass          — detail-line classes; defaults to MyConfirmDialog_lineDftClass
//      noButtonClass      — "No" button classes; defaults to MyConfirmDialog_noButtonDftClass
//      yesButtonClass     — "Yes" button classes; defaults to
//                           MyConfirmDialog_yesButtonDftClass
//      overrideClass      — forwarded to MyPopup's overrideClass: the dialog box itself, e.g.
//                           'max-w-2xl' for a wider one
//      contentClass       — wrapper around the icon and text; defaults to
//                           MyConfirmDialog_contentClass
//      buttonRowClass     — wrapper around the two buttons; defaults to
//                           MyConfirmDialog_buttonRowClass
//
//  3) CHANGE HISTORY
//    2027-01-02 — added overrideClass, contentClass and buttonRowClass props
//==============================================================================================

import { ExclamationCircleIcon } from '@heroicons/react/24/solid'
import MyPopup from './MyPopup'
import { MyButton } from './MyButton'
import {
  MyConfirmDialog_iconContainerDftClass,
  MyConfirmDialog_iconDftClass,
  MyConfirmDialog_titleDftClass,
  MyConfirmDialog_subTitleDftClass,
  MyConfirmDialog_lineDftClass,
  MyConfirmDialog_noButtonDftClass,
  MyConfirmDialog_yesButtonDftClass,
  MyConfirmDialog_contentClass,
  MyConfirmDialog_buttonRowClass
} from '../constants'

export type ConfirmDialogInt = {
  isOpen: boolean
  title: string
  subTitle: string
  line1?: string
  line2?: string
  line3?: string
  line4?: string
  line5?: string
  line6?: string
  onConfirm: () => void | Promise<void>
}

type Props = {
  confirmDialog: ConfirmDialogInt
  setConfirmDialog: React.Dispatch<React.SetStateAction<ConfirmDialogInt>>
  iconContainerClass?: string
  iconClass?: string
  titleClass?: string
  subTitleClass?: string
  lineClass?: string
  noButtonClass?: string
  yesButtonClass?: string
  overrideClass?: string
  contentClass?: string
  buttonRowClass?: string
}

export function MyConfirmDialog({
  confirmDialog,
  setConfirmDialog,
  iconContainerClass = MyConfirmDialog_iconContainerDftClass,
  iconClass = MyConfirmDialog_iconDftClass,
  titleClass = MyConfirmDialog_titleDftClass,
  subTitleClass = MyConfirmDialog_subTitleDftClass,
  lineClass = MyConfirmDialog_lineDftClass,
  noButtonClass = MyConfirmDialog_noButtonDftClass,
  yesButtonClass = MyConfirmDialog_yesButtonDftClass,
  overrideClass = '',
  contentClass = MyConfirmDialog_contentClass,
  buttonRowClass = MyConfirmDialog_buttonRowClass,
}: Props) {
  //
  //  Ignore the dialog if not open
  //
  if (!confirmDialog.isOpen) return null
  //
  //  Build optionalLines: only include lines that were explicitly provided;
  //  filter removes nulls and narrows type to string
  //
  const optionalLines = [
    confirmDialog.line1 ?? null,
    confirmDialog.line2 ?? null,
    confirmDialog.line3 ?? null,
    confirmDialog.line4 ?? null,
    confirmDialog.line5 ?? null,
    confirmDialog.line6 ?? null
  ].filter((line): line is string => line !== null)

  return (
    <MyPopup
      isOpen={confirmDialog.isOpen}
      onClose={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
      overrideClass={overrideClass}
    >
      <div className={contentClass}>
        <div className={iconContainerClass}>
          <ExclamationCircleIcon className={iconClass} />
        </div>
        <h2 className={titleClass}>{confirmDialog.title}</h2>
        <p className={subTitleClass}>{confirmDialog.subTitle}</p>
        {optionalLines.map((line, index) => (
          <p key={index} className={lineClass}>
            {line}
          </p>
        ))}
      </div>
      <div className={buttonRowClass}>
        <MyButton
          overrideClass={noButtonClass}
          onClick={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
        >
          No
        </MyButton>
        <MyButton
          overrideClass={yesButtonClass}
          onClick={confirmDialog.onConfirm}
        >
          Yes
        </MyButton>
      </div>
    </MyPopup>
  )
}
