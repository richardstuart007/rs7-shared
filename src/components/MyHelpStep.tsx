'use client';

//==============================================================================================
//  1) DESCRIPTION
//    MyHelpStep — toggleable step help panel showing input/processing/output/consumers
//
//    Parameters:
//      title                — step name shown in the panel heading
//      input                — input line(s)
//      processing           — processing description
//      output               — output line(s)
//      consumers            — optional consumer line(s); the Consumers row is omitted when
//                             absent
//      label                — trigger button label; defaults to 'Help'
//      showCloseButton      — shows the "×" close button in the panel header; defaults to true
//      closeOnOutsideClick  — closes the panel on an outside click; defaults to true
//      buttonClass          — trigger button classes; defaults to MyHelpStep_buttonDftClass
//      panelClass           — popover panel classes; defaults to MyHelpStep_panelDftClass
//      closeButtonClass     — popover close button classes; defaults to
//                             MyHelpStep_closeButtonDftClass
//      labelColumnClass     — width class applied to the Input row's label cell, which
//                             sets the table's label-column width for every row; defaults
//                             to MyHelpStep_labelColumnDftClass
//      headerClass          — panel heading row; defaults to MyHelpStep_headerClass
//      tableContainerClass  — box around the table; defaults to MyHelpStep_tableContainerClass
//      labelCellClass       — left-hand cells; defaults to MyHelpStep_labelCellClass
//      valueCellClass       — right-hand cells; defaults to MyHelpStep_valueCellClass
//      rowBorderClass       — line under every row except the last; defaults to
//                             MyHelpStep_rowBorderClass
//
//  2) NOTES
//    See MyHelp.tsx's header for how showCloseButton/closeOnOutsideClick interact with the
//    trigger button's own always-on toggle — same behavior here.
//
//  3) CHANGE HISTORY
//    2026-08-25 — added showCloseButton/closeOnOutsideClick props (both default true,
//                 preserving the prior unconditional behavior for every existing caller)
//    2027-01-02 — added headerClass, tableContainerClass, labelCellClass, valueCellClass and
//                 rowBorderClass props
//==============================================================================================

import { useState, useRef, useEffect } from 'react';
import {
  MyHelpStep_buttonDftClass,
  MyHelpStep_panelDftClass,
  MyHelpStep_closeButtonDftClass,
  MyHelpStep_labelColumnDftClass,
  MyHelpStep_headerClass,
  MyHelpStep_tableContainerClass,
  MyHelpStep_labelCellClass,
  MyHelpStep_valueCellClass,
  MyHelpStep_rowBorderClass,
} from '../constants';

export type MyHelpStepProps = {
  title: string;
  input: string[];
  processing: string;
  output: string[];
  consumers?: string[];
  label?: string;
  showCloseButton?: boolean;
  closeOnOutsideClick?: boolean;
  buttonClass?: string;
  panelClass?: string;
  closeButtonClass?: string;
  labelColumnClass?: string;
  headerClass?: string;
  tableContainerClass?: string;
  labelCellClass?: string;
  valueCellClass?: string;
  rowBorderClass?: string;
};

export function MyHelpStep({
  title,
  input,
  processing,
  output,
  consumers,
  label = 'Help',
  showCloseButton = true,
  closeOnOutsideClick = true,
  buttonClass = MyHelpStep_buttonDftClass,
  panelClass = MyHelpStep_panelDftClass,
  closeButtonClass = MyHelpStep_closeButtonDftClass,
  labelColumnClass = MyHelpStep_labelColumnDftClass,
  headerClass = MyHelpStep_headerClass,
  tableContainerClass = MyHelpStep_tableContainerClass,
  labelCellClass = MyHelpStep_labelCellClass,
  valueCellClass = MyHelpStep_valueCellClass,
  rowBorderClass = MyHelpStep_rowBorderClass,
}: MyHelpStepProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!closeOnOutsideClick) return;
    //----------------------------------------------------------------------------------------------
    //  onClickOutside — closes the help panel when a mousedown lands outside the component
    //
    //  Params:
    //    e — the document mousedown event
    //----------------------------------------------------------------------------------------------
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [closeOnOutsideClick]);

  const inputLabelClass = `${labelCellClass} ${labelColumnClass} ${rowBorderClass}`;
  const processingLabelClass = `${labelCellClass} ${rowBorderClass}`;
  const borderedValueClass = `${valueCellClass} ${rowBorderClass}`;
  const outputBorderClass = consumers ? ` ${rowBorderClass}` : '';
  const outputLabelClass = `${labelCellClass}${outputBorderClass}`;
  const outputValueClass = `${valueCellClass}${outputBorderClass}`;

  return (
    <span ref={ref} className="inline-block">
      <button
        onClick={() => setOpen((o) => !o)}
        className={buttonClass}
        type="button"
      >
        {label}
      </button>

      {open && (
        <div className={panelClass}>
          <div className={headerClass}>
            <p className="font-semibold text-blue-800 text-sm">{title}</p>
            {showCloseButton && (
              <button
                onClick={() => setOpen(false)}
                className={closeButtonClass}
                type="button"
              >
                ×
              </button>
            )}
          </div>

          <div className={tableContainerClass}>
            <table className="w-full text-xs border-collapse">
              <tbody>
                <tr className="align-top">
                  <td className={inputLabelClass}>
                    Input
                  </td>
                  <td className={borderedValueClass}>
                    {input.map((s, i) => {
                      const itemClass = i > 0 ? 'mt-0.5' : '';
                      return (
                        <div key={i} className={itemClass}>
                          {s}
                        </div>
                      );
                    })}
                  </td>
                </tr>
                <tr className="align-top">
                  <td className={processingLabelClass}>
                    Processing
                  </td>
                  <td className={borderedValueClass}>
                    {processing}
                  </td>
                </tr>
                <tr className="align-top">
                  <td
                    className={outputLabelClass}
                  >
                    Output
                  </td>
                  <td
                    className={outputValueClass}
                  >
                    {output.map((s, i) => {
                      const itemClass = i > 0 ? 'mt-0.5' : '';
                      return (
                        <div key={i} className={itemClass}>
                          {s}
                        </div>
                      );
                    })}
                  </td>
                </tr>
                {consumers && (
                  <tr className="align-top">
                    <td className={labelCellClass}>
                      Consumers
                    </td>
                    <td className={valueCellClass}>
                      {consumers.map((s, i) => {
                        const itemClass = i > 0 ? 'mt-0.5' : '';
                        return (
                          <div key={i} className={itemClass}>
                            {s}
                          </div>
                        );
                      })}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </span>
  );
}
