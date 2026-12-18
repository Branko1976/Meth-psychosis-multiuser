"use client";

import { useState } from "react";

// Every step comes from the student handout ("Acute agitation in a postpartum
// woman"). For each one there is a copy of the handout in public/case/ with
// that step's passage highlighted (generated from the original; the
// unhighlighted original is public/case/meth-psychosis-case.pdf). The number
// is the page the step starts on, so the viewer opens right at it.
const PDF_STEPS: Record<string, number> = {
  initial_information: 1,
  session1_part1: 2,
  session1_part2: 4,
  session1_part3: 5,
  session2_part1: 8,
  session2_part2: 9,
  session2_part3: 10,
};

export function hasCasePdf(stepKey?: string): boolean {
  return !!stepKey && stepKey in PDF_STEPS;
}

export default function PdfButton({ stepKey, className = "" }: { stepKey: string; className?: string }) {
  const [open, setOpen] = useState(false);
  if (!hasCasePdf(stepKey)) return null;
  const url = `/case/meth-psychosis-case_${stepKey}.pdf`;
  const page = PDF_STEPS[stepKey];

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}
        title="Open the case scenario PDF with this part highlighted">
        📄 Read in case PDF
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={() => setOpen(false)}>
          <div className="w-full max-w-4xl h-[90vh] flex flex-col rounded-lg overflow-hidden" style={{ background: "#fff" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-3 py-2 text-xs text-white shrink-0" style={{ background: "#1f2922" }}>
              <span>Acute agitation in a postpartum woman — case scenario (this part is highlighted in yellow)</span>
              <span className="flex gap-3">
                <a href={`${url}#page=${page}`} target="_blank" rel="noopener noreferrer" className="underline">Open in new tab</a>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close PDF">✕ Close</button>
              </span>
            </div>
            <iframe src={`${url}#page=${page}&view=FitH`} className="flex-1 w-full" title="Case scenario PDF" />
          </div>
        </div>
      )}
    </>
  );
}
