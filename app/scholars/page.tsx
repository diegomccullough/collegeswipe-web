import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, ClipboardList, FileBarChart, Info, ShieldCheck, Users } from "lucide-react"
import { SiteChrome } from "@/components/scholars-site/site-chrome"
import { FILM_POSTER, FILM_SRC } from "@/components/scholars-site/site"

export const metadata: Metadata = {
  title: "CollegeSwipe Scholars for programs and schools",
  description:
    "Your counselors can't search for every student. Bucks searches for each one's exact profile, every season, and shows them only scholarships they fully qualify for.",
  openGraph: {
    title: "CollegeSwipe Scholars for programs and schools",
    description: "A personal scholarship search for every student on your caseload, and a clear view of their progress for your team.",
    images: [FILM_POSTER],
  },
}

/*
 * The organization page for CollegeSwipe Scholars. Organizations are the main buyer
 * (ezclick-brain DECISIONS 2026-12-11), so every button leads to /demo. No prices here:
 * family plans stay off public pages and what organizations pay isn't set (2026-12-19).
 * Every claim must be true of the app today; the organization side is built but not
 * hosted, so it's described as shown in demos and opening with pilot programs.
 */
export default function ScholarsPage() {
  return (
    <SiteChrome current="scholars">
      <section className="ss-hero ss-dark" aria-labelledby="ss-hero-title">
        <div>
          <p className="ss-label">CollegeSwipe Scholars · for programs and schools</p>
          <h1 id="ss-hero-title" className="ss-display">
            A scholarship search for every student you serve.
          </h1>
          <p className="ss-lede">
            Your counselors can&rsquo;t search for every student. Bucks, our scholarship agent, searches for each
            one&rsquo;s exact profile every season, and shows them only the awards they fully qualify for.
          </p>
          <div className="ss-row">
            <Link className="ss-button ss-button--light" href="/demo">
              Book a demo <ArrowRight aria-hidden="true" />
            </Link>
            <a className="ss-button ss-button--ghost" href="#how-it-works">
              See how it works
            </a>
          </div>
        </div>
        <div>
          <div className="ss-window">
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
      </section>

      <section className="ss-facts" aria-label="Why it matters">
        <div className="ss-fact">
          <strong>385 students</strong>
          <p>for the average US school counselor. Nobody can search for each one of them by hand.</p>
          <small>ASCA, student-to-school-counselor ratio, 2022&ndash;23</small>
        </div>
        <div className="ss-fact">
          <strong>3 in 4</strong>
          <p>students who didn&rsquo;t use a scholarship never applied for one.</p>
          <small>Sallie Mae, How America Pays for College, 2026</small>
        </div>
      </section>

      <section id="how-it-works" className="ss-section" aria-labelledby="ss-how-title">
        <div className="ss-heading">
          <div>
            <p className="ss-label">For your students</p>
            <h2 id="ss-how-title" className="ss-h2">
              Find, write, apply. With every rule checked.
            </h2>
          </div>
          <p className="ss-lede">
            Not another database to scroll. Each student gets a short list they can actually win, help with the
            essays, and the busywork of each form done for them.
          </p>
        </div>

        <div className="ss-steps">
          <article className="ss-step">
            <div className="ss-step__copy">
              <span className="ss-step__num" aria-hidden="true">
                1
              </span>
              <h3>Find: only awards they can win</h3>
              <p>
                Bucks searches for one student&rsquo;s profile the way a mentor would: their school, town, activities
                and plans. An award shows up only when the student meets every rule, with the sponsor&rsquo;s own
                words beside each one.
              </p>
              <ul className="ss-checks">
                <li>
                  <Check aria-hidden="true" /> A rule that can&rsquo;t be confirmed never counts as met
                </li>
                <li>
                  <Check aria-hidden="true" /> Entry fees and prize drawings are held back
                </li>
                <li>
                  <Check aria-hidden="true" /> A new search every season, for what&rsquo;s new
                </li>
              </ul>
            </div>
            <div className="ss-shot">
              <img
                src="/images/scholars/tour/proof.jpg"
                alt="A scholarship's eligibility rules, each checked against the student's profile with the sponsor's own words quoted underneath."
                loading="lazy"
              />
            </div>
          </article>

          <article className="ss-step">
            <div className="ss-step__copy">
              <span className="ss-step__num" aria-hidden="true">
                2
              </span>
              <h3>Write: a coach, not a ghostwriter</h3>
              <p>
                The essay coach helps a student plan, flags what judges skip, and finds the essay they already wrote
                that fits a new prompt. Every word stays theirs.
              </p>
            </div>
            <div className="ss-shot">
              <img
                src="/images/scholars/essay-reuse.jpg"
                alt="A student's essay with the scholarship prompts it already answers, ready to reuse."
                loading="lazy"
              />
            </div>
          </article>

          <article className="ss-step">
            <div className="ss-step__copy">
              <span className="ss-step__num" aria-hidden="true">
                3
              </span>
              <h3>Apply: the form filled, the choice theirs</h3>
              <p>
                A browser extension fills the routine fields on the sponsor&rsquo;s own form and attaches the
                student&rsquo;s resume and letters. It never fills a Social Security number or bank details, and it
                never presses submit. The student does.
              </p>
            </div>
            <div className="ss-shot">
              <img
                src="/images/scholars/tour/autofill.jpg"
                alt="A practice scholarship application with the student's details filled in and the Social Security and bank fields left empty."
                loading="lazy"
              />
            </div>
          </article>
        </div>
      </section>

      <section className="ss-section ss-blue" aria-labelledby="ss-team-title">
        <div className="ss-heading">
          <div>
            <p className="ss-label">For your team</p>
            <h2 id="ss-team-title" className="ss-h2">
              See every student. Help the ones who need it.
            </h2>
          </div>
          <p className="ss-lede">
            One view of your whole caseload: who has matches, who is stuck, and what your students applied for and
            won.
          </p>
        </div>

        <div className="ss-team-shots">
          <figure className="ss-shot">
            <img
              src="/images/scholars/tour/caseload.jpg"
              alt="The caseload table: every student in the program with their matches, applications and next steps."
              loading="lazy"
            />
          </figure>
          <figure className="ss-shot">
            <img
              src="/images/scholars/tour/reports.jpg"
              alt="A program report with dollars applied for and won, engagement, and estimated counselor hours saved."
              loading="lazy"
            />
          </figure>
        </div>

        <div className="ss-caps">
          <div className="ss-cap">
            <Users aria-hidden="true" />
            <h3>A caseload you can sort</h3>
            <p>
              Every student by school or program, with filters and saved views. Students with open next steps older
              than a week are flagged.
            </p>
          </div>
          <div className="ss-cap">
            <ClipboardList aria-hidden="true" />
            <h3>One page per student</h3>
            <p>Their matches, applications, essays and activity in one place, with private notes for staff.</p>
          </div>
          <div className="ss-cap">
            <ShieldCheck aria-hidden="true" />
            <h3>Roles you control</h3>
            <p>
              Choose what staff can do: view, comment on essays, edit a profile or start a search. Assign and move
              students in bulk.
            </p>
          </div>
          <div className="ss-cap">
            <FileBarChart aria-hidden="true" />
            <h3>Reports for funders</h3>
            <p>
              Dollars applied for and won, engagement and estimated counselor hours saved, exported as a spreadsheet
              or a print-ready PDF.
            </p>
          </div>
        </div>

        <p className="ss-note">
          <Info aria-hidden="true" />
          The organization dashboard is built and shown in every demo. It opens first to our pilot programs.
        </p>
      </section>

      <section className="ss-section ss-dark" aria-labelledby="ss-trust-title">
        <div className="ss-heading">
          <div>
            <p className="ss-label">Built to be trusted</p>
            <h2 id="ss-trust-title" className="ss-h2">
              Safe for students. Honest with families.
            </h2>
          </div>
        </div>
        <div className="ss-trust">
          <div>
            <h3>Students do the work</h3>
            <p>They write every essay and submit every application themselves.</p>
          </div>
          <div>
            <h3>Searches stay anonymous</h3>
            <p>A search uses eligibility details only, never a student&rsquo;s name or contact details.</p>
          </div>
          <div>
            <h3>No data for sale</h3>
            <p>We never sell student data and never show ads.</p>
          </div>
          <div>
            <h3>No promises of money</h3>
            <p>No guarantees of winning, and never a cut of what a student wins.</p>
          </div>
        </div>
      </section>

      <section className="ss-section" aria-label="From our cofounder">
        <div className="ss-founder">
          <img src="/images/team/diego.jpg" alt="Diego McCullough" loading="lazy" />
          <figure style={{ margin: 0 }}>
            <blockquote>
              Bucks searches like Diego did when he won about $50k in private scholarships.
            </blockquote>
            <cite>
              Diego McCullough
              <span>Cofounder, CollegeSwipe</span>
            </cite>
          </figure>
        </div>
      </section>

      <section className="ss-final ss-dark" aria-labelledby="ss-final-title">
        <p className="ss-label">See it with your program</p>
        <h2 id="ss-final-title" className="ss-h2">
          Give every student a search of their own.
        </h2>
        <p className="ss-lede">
          We&rsquo;ll walk you through a student&rsquo;s matches and your team&rsquo;s caseload, using a fictional
          student and real public scholarships.
        </p>
        <div className="ss-row">
          <Link className="ss-button ss-button--light" href="/demo">
            Book a demo <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="ss-button ss-button--ghost" href="/demo#tour">
            Take the 2-minute tour
          </Link>
        </div>
      </section>
    </SiteChrome>
  )
}
