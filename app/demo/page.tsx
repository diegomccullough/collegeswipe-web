import type { Metadata } from "next"
import { Check } from "lucide-react"
import { SiteChrome } from "@/components/scholars-site/site-chrome"
import { DemoRequestForm } from "@/components/scholars-site/demo-request-form"
import { ProductTour } from "@/components/scholars-site/product-tour"
import { FILM_POSTER, FILM_SRC } from "@/components/scholars-site/site"

export const metadata: Metadata = {
  title: "Book a demo of CollegeSwipe Scholars",
  description:
    "See how CollegeSwipe Scholars gives every student a personal scholarship search, and your team one view of their progress.",
  openGraph: {
    title: "Book a demo of CollegeSwipe Scholars",
    description: "Watch the film, take the tour, and book a walkthrough for your program.",
    images: [FILM_POSTER],
  },
}

/*
 * /demo: the film, a clickable tour of real demo-mode screens, and the demo request.
 * Requests go to a founder's inbox for now (DEMO_REQUEST_EMAIL in site.ts).
 * Later, once Scholars is hosted, this page can also link to a hands-on demo.
 */
export default function DemoPage() {
  return (
    <SiteChrome current="demo">
      <section className="ss-hero ss-hero--short ss-dark" aria-labelledby="ss-demo-title">
        <div className="ss-demo">
          <div>
            <p className="ss-label">CollegeSwipe Scholars demo</p>
            <h1 id="ss-demo-title" className="ss-display">
              See it with your program.
            </h1>
            <p className="ss-lede">
              A live walkthrough for program leads, counselors and mentors: one student&rsquo;s matches from search
              to application, then your team&rsquo;s caseload and reports.
            </p>

            <div className="ss-expect">
              <h2>On the call</h2>
              <ul className="ss-checks">
                <li>
                  <Check aria-hidden="true" /> A fictional student and real public scholarships, never real student
                  data
                </li>
                <li>
                  <Check aria-hidden="true" /> How every eligibility rule is checked, and what&rsquo;s held back
                </li>
                <li>
                  <Check aria-hidden="true" /> The essay coach and the form filler
                </li>
                <li>
                  <Check aria-hidden="true" /> The caseload, staff roles and funder reports
                </li>
                <li>
                  <Check aria-hidden="true" /> Your questions, and what a first season with your students could look
                  like
                </li>
              </ul>
            </div>

            <div className="ss-window" style={{ marginTop: 40 }}>
              <div className="ss-window__bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <p>CollegeSwipe Scholars · 90-second film</p>
              </div>
              <video controls preload="metadata" playsInline poster={FILM_POSTER} aria-label="CollegeSwipe Scholars, a 90-second film">
                <source src={FILM_SRC} type="video/mp4" />
                <a href={FILM_SRC}>Download the 90-second film.</a>
              </video>
            </div>
          </div>

          <DemoRequestForm />
        </div>
      </section>

      <section id="tour" className="ss-section" aria-labelledby="ss-tour-title">
        <div className="ss-heading">
          <div>
            <p className="ss-label">Take the tour</p>
            <h2 id="ss-tour-title" className="ss-h2">
              Seven screens, two minutes.
            </h2>
          </div>
          <p className="ss-lede">
            Real screens from the app, first as a student sees it, then as your team does.
          </p>
        </div>
        <ProductTour />
        <p className="ss-honest">
          Maya Okafor-Reyes and the Riverbend Unified district are fictional. The scholarships, amounts and rules
          are real public awards; deadlines change, so numbers on screen are examples.
        </p>
      </section>
    </SiteChrome>
  )
}
