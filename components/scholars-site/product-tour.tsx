"use client"

import { useState } from "react"
import { track } from "@vercel/analytics"
import { ChevronLeft, ChevronRight } from "lucide-react"

type Step = { tag: string; title: string; text: string; image: string; alt: string }

/**
 * Screens from the app's demo mode (`pnpm shots:marketing` in collegeswipe-scholars,
 * and the fictional Riverbend Unified district for the organization side).
 * Re-take them when the app's look changes.
 */
const STEPS: Step[] = [
  {
    tag: "Student",
    title: "Only awards she can win",
    text: "Maya, a fictional senior, sees the scholarships she meets every rule for, with the next one to apply for on top.",
    image: "/images/scholars/tour/matches.jpg",
    alt: "The student's matches page: the scholarships she qualifies for, their total value, and the next application due.",
  },
  {
    tag: "Student",
    title: "Proof for every rule",
    text: "Each rule is checked against her profile, with the sponsor's own words under it. What only she can confirm, she's asked once.",
    image: "/images/scholars/tour/proof.jpg",
    alt: "A scholarship's rules, each with a check mark and the sponsor's exact wording.",
  },
  {
    tag: "Student",
    title: "Essays she can reuse",
    text: "Her essays, with the prompts each one already answers. The coach helps her plan and tailor; it never writes for her.",
    image: "/images/scholars/tour/essay.jpg",
    alt: "The essay workspace showing a career-goals essay and the scholarships it fits.",
  },
  {
    tag: "Student",
    title: "The form, filled",
    text: "Bucks fills the routine fields and attaches her resume. Social Security and bank fields stay empty, and she presses submit herself.",
    image: "/images/scholars/tour/autofill.jpg",
    alt: "A practice application filled in by the browser extension, sensitive fields left empty.",
  },
  {
    tag: "Your team",
    title: "Your whole caseload",
    text: "Every student by school or program, with who needs help first. Sort, filter, save views and assign students in bulk.",
    image: "/images/scholars/tour/caseload.jpg",
    alt: "The caseload table of a fictional school district's students.",
  },
  {
    tag: "Your team",
    title: "One page per student",
    text: "Matches, applications, essays and activity for one student, with private staff notes.",
    image: "/images/scholars/tour/student.jpg",
    alt: "A student's page in the organization dashboard.",
  },
  {
    tag: "Your team",
    title: "Reports for funders",
    text: "Dollars applied for and won, engagement and estimated hours saved, ready to export.",
    image: "/images/scholars/tour/reports.jpg",
    alt: "The program report with totals for applications, awards and hours saved.",
  },
]

export function ProductTour() {
  const [at, setAt] = useState(0)
  const step = STEPS[at]

  function go(next: number) {
    setAt(next)
    track("tour_step", { step: next + 1 })
  }

  return (
    <div className="ss-tour">
      <ol className="ss-tour__list">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button type="button" aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>
              <span className="ss-tour__n" aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <span className="ss-tour__tag">{s.tag}</span>
                <strong>{s.title}</strong>
                {i === at && <small>{s.text}</small>}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="ss-tour__stage">
        <figure>
          <div className="ss-window ss-window--shot">
            <div className="ss-window__bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <p>
                {step.tag === "Student" ? "Student view" : "Organization view"} · step {at + 1} of {STEPS.length}
              </p>
            </div>
            <img src={step.image} alt={step.alt} />
          </div>
          <figcaption>
            <p aria-live="polite">
              <strong>{step.title}.</strong> {step.text}
            </p>
            <span className="ss-tour__nav">
              <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous step">
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(at + 1)} disabled={at === STEPS.length - 1} aria-label="Next step">
                <ChevronRight aria-hidden="true" />
              </button>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
