import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Building2, Check, ChevronRight, CircleCheck, ListChecks, SearchCheck, SlidersHorizontal, Sparkles, Users } from "lucide-react"
import { AppSwipeVideo } from "@/components/app-swipe-video"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/constants"

const scholarsCapabilities = [
  { icon: SearchCheck, title: "Personalized discovery", text: "Surface opportunities around each student’s background, goals, and eligibility." },
  { icon: CircleCheck, title: "Verified opportunities", text: "Help students focus on credible scholarships with requirements they can understand." },
  { icon: SlidersHorizontal, title: "Eligibility-based matching", text: "Reduce irrelevant results by matching students against stated eligibility criteria." },
  { icon: Sparkles, title: "Relevance and prioritization", text: "Make the next best opportunity easier to identify by fit, value, and deadline." },
]

const appFeatures = ["Personalized college exploration", "College comparison", "Saved college lists", "Detailed school profiles"]

export default function Home() {
  return (
    <main>
      <Header />

      <section id="student-app" className="section app-section app-section--lead">
        <div className="app-section__visual" aria-label="CollegeSwipe mobile app screens">
          <div className="phone phone--back"><Image src="/images/screenshot-list.png" alt="CollegeSwipe saved college list" width={1080} height={1920} priority /></div>
          <div className="phone phone--front"><AppSwipeVideo /></div>
        </div>
        <div className="app-section__copy">
          <p className="section-label">CollegeSwipe mobile app</p>
          <h1>Find colleges that fit you.</h1>
          <p>Swipe through personalized college cards, compare your options, and save the schools that stand out. College discovery stays free.</p>
          <div className="download-stat"><strong>1,000+</strong><span>CollegeSwipe app downloads</span></div>
          <ul>{appFeatures.map((feature) => <li key={feature}><Check aria-hidden="true" /> {feature}</li>)}</ul>
          <div className="app-download-buttons">
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="button button--dark">Download on the App Store <ArrowUpRight aria-hidden="true" /></a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="button button--play">Get it on Google Play <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <small>Available on iOS and Android · Free college discovery</small>
        </div>
      </section>

      <section className="hero hero--scholars">
        <div className="hero__copy">
          <p className="hero__kicker"><span>CollegeSwipe Scholars</span> is our flagship organizational platform</p>
          <h2>Helping students find their future and fund it.</h2>
          <p className="hero__lede">Connect students with personalized, verified scholarship opportunities while giving your team a clearer way to support their progress.</p>
          <div className="button-row">
            <Link href="/contact" className="button button--primary">Request a Demo <ChevronRight aria-hidden="true" /></Link>
            <Link href="#scholars" className="button button--secondary">Explore Scholars <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>

        <div className="hero__visual" aria-label="CollegeSwipe Scholars product demo">
          <div className="product-window product-window--video">
            <div className="product-window__bar"><span /><span /><span /><p>CollegeSwipe Scholars · 90-second demo</p></div>
            <video controls preload="metadata" playsInline poster="/images/scholars/scholarship-matches.jpg" aria-label="CollegeSwipe Scholars product demonstration">
              <source src="/videos/collegeswipe-scholars-demo.mp4" type="video/mp4" />
              Your browser does not support the video tag. <a href="/videos/collegeswipe-scholars-demo.mp4">Download the demo video.</a>
            </video>
          </div>
          <div className="hero__visual-note"><span>Watch the full product walkthrough</span><span>Matching · prioritization · application support</span></div>
        </div>
      </section>

      <section className="audience-strip" aria-label="Who CollegeSwipe Scholars serves">
        <p>Built for the people expanding college access</p>
        <div>
          <span><Users aria-hidden="true" /> College access programs</span><span><Building2 aria-hidden="true" /> Nonprofits</span><span><ListChecks aria-hidden="true" /> Mentorship organizations</span><span><CircleCheck aria-hidden="true" /> Educational institutions</span>
        </div>
      </section>

      <section id="scholars" className="section scholars-section">
        <div className="section-heading section-heading--split">
          <div><p className="section-label">CollegeSwipe Scholars</p><h2>Scholarship support that starts with the student.</h2></div>
          <div><p>Our paid organizational platform helps teams connect students with personalized, verified opportunities—without sending them into another endless scholarship database.</p><Link href="/contact" className="text-link">See Scholars with your program <ArrowUpRight aria-hidden="true" /></Link></div>
        </div>

        <div className="capability-grid">
          {scholarsCapabilities.map(({ icon: Icon, title, text }) => <article key={title} className="capability"><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
        </div>

        <div className="product-story">
          <div className="product-story__image"><Image src="/images/scholars/essay-reuse.jpg" alt="CollegeSwipe Scholars showing how a student can reuse an existing essay for relevant scholarship applications" width={1280} height={720} /></div>
          <div className="product-story__copy">
            <p className="section-label">From discovery to action</p><h3>Help students focus their effort where it counts.</h3><p>The Scholars experience brings matched awards, relevance signals, deadlines, and reusable application work into one clear workflow.</p>
            <ul><li><Check aria-hidden="true" /> See why an opportunity fits</li><li><Check aria-hidden="true" /> Prioritize by relevance and deadline</li><li><Check aria-hidden="true" /> Carry useful work into the next application</li></ul>
          </div>
        </div>

        <div className="roadmap-note">
          <div><span>Planned organizational capabilities</span><p>These tools are part of the product direction and are not presented as currently available.</p></div>
          <ul><li>Student progress tracking</li><li>Organizational management tools</li></ul>
        </div>
      </section>

      <section className="mission-section">
        <p className="section-label">One mission, two products</p><h2>Make higher education more accessible and affordable through technology.</h2>
        <div className="mission-section__products"><div><span>For organizations</span><h3>CollegeSwipe Scholars</h3><p>Paid organizational licensing is our primary commercial model.</p></div><div><span>For students</span><h3>CollegeSwipe mobile app</h3><p>College discovery remains free for individual students.</p></div></div>
      </section>

      <section className="final-cta"><div><p className="section-label">Bring better scholarship access to your students</p><h2>Let’s talk about your program.</h2></div><Link href="/contact" className="button button--light">Request a Demo <ArrowUpRight aria-hidden="true" /></Link></section>
      <Footer />
    </main>
  )
}
