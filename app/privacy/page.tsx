export default function PrivacyPage() {
  return (
    <div style={{ background: "#02040A", minHeight: "100vh" }}>
      <section className="pt-32 pb-16 px-6 text-center relative overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none opacity-10"
          style={{ background: "linear-gradient(135deg, #764BA2, #6B9FFF)" }}
        />
        <div className="relative">
          <p style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 16 }}>
            Legal
          </p>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 900, color: "#fff", letterSpacing: "-1.5px", lineHeight: 1.08, marginBottom: 16 }}>
            CollegeSwipe Privacy Policy
          </h1>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.35)" }}>
            <strong>Effective date:</strong> December 27, 2026
          </p>
        </div>
      </section>
      <section className="pb-32 px-6">
        <div className="max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.65)", fontSize: 15, lineHeight: 1.8 }}>
          <div className="space-y-10">
            <div>
              <p>CollegeSwipe is made by EZCLICKAI LLC (&quot;we&quot;, &quot;us&quot;). This policy explains what the CollegeSwipe app collects, why, who we share it with, and the choices you have. If you have questions, email us at <a href="mailto:Tristan@ezclickai.com" style={{ color: "#6B9FFF", textDecoration: "none" }}>Tristan@ezclickai.com</a>.</p>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>Who can use CollegeSwipe</h2>
              <p>CollegeSwipe is for high school students, their parents, and anyone planning for college. You must be 13 or older to use CollegeSwipe. We don&apos;t knowingly collect information from children under 13; if we learn we have, we delete it. Many of our users are 13 to 17. If you are under 18, please review this policy with a parent or guardian.</p>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>What we collect</h2>
              <p><strong>When you use the app as a guest</strong>, your answers and saved schools stay on your phone. We don&apos;t create an account for you.</p>
              <p className="mt-4"><strong>When you create an account</strong>, we collect:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li><strong>Account details:</strong> your email address, your name, a username, and a profile photo if you add one. If you sign in with Apple or Google, we receive the account ID and the email address they share with us. (With Apple&apos;s &quot;Hide My Email&quot;, we receive a private relay address.)</li>
                <li><strong>What you tell us about yourself:</strong> your school year, home state, the majors you&apos;re interested in, location, school-size and budget preferences, and, if you choose to enter them, your GPA and SAT or ACT scores. These are used to pick colleges for you and to estimate your chances. All of them are optional except your majors.</li>
                <li><strong>Cost information you enter:</strong> if you use the cost estimator, the financial details you enter (for example family income figures), used only to estimate what a college might cost you.</li>
                <li><strong>Your college activity:</strong> the schools you save, like or skip, and your application tracking (status, deadlines you plan to apply by, checklist items).</li>
                <li><strong>Friends:</strong> friend requests, your accepted friends, schools you share or send to friends, and your answers to friend games. Friends never see your GPA, test scores, admission chances, skipped schools or decisions.</li>
                <li><strong>Family Hub:</strong> if you join a Family Hub, its membership and the suggestions made in it. See &quot;Who can see your information&quot; below.</li>
                <li><strong>Organizations:</strong> if you join with an organization code from your school or program, your membership and code attempts.</li>
                <li><strong>Reports and blocks:</strong> if you report or block someone, who you reported or blocked, the reason you picked, and the reported person&apos;s username, name and profile photo at that moment.</li>
                <li><strong>Notifications:</strong> if you turn on reminders, a push token for your device so we can send them.</li>
              </ul>
              <p className="mt-4"><strong>Automatically, while you use the app:</strong></p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li><strong>Usage information:</strong> which screens you open and actions such as swipes, saves and onboarding steps. When you&apos;re signed in, this is linked to your account ID (not your name or email). We use it to understand how the app is used and to improve it. You can turn this off in Settings.</li>
                <li><strong>Crash and error reports:</strong> when something goes wrong, a description of the error. We remove email addresses, IDs, tokens and numbers from error text before it&apos;s stored.</li>
              </ul>
              <p className="mt-4"><strong>What we don&apos;t collect:</strong> your precise or approximate location from your phone&apos;s GPS, your contacts, your camera or microphone, or advertising IDs. Photos are only uploaded when you pick one for your profile.</p>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>How we use it</h2>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>To run the app: show you colleges that fit, keep your list, estimate admission chances and costs, and sync your account across devices.</li>
                <li>To run Friends, Family Hub and organization features you choose to use.</li>
                <li>To send reminders you turned on. We don&apos;t send marketing messages through the app.</li>
                <li>To keep people safe: review reports, enforce blocks, and stop misuse.</li>
                <li>To fix problems and improve the app.</li>
              </ul>
              <p className="mt-4">Admission chances and costs are estimates for planning. They are not predictions or promises.</p>
              <p className="mt-4"><strong>We don&apos;t sell your information. We don&apos;t show ads, and we don&apos;t track you across other companies&apos; apps or websites.</strong></p>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>Who can see your information</h2>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li><strong>You.</strong> Everything in your account.</li>
                <li><strong>Your accepted friends</strong> see your name, username, profile photo and the schools you save or share. Not your grades, scores, chances, skips or decisions.</li>
                <li><strong>Family Hub.</strong> A parent can join only after the student creates a hub and shares its code. Before joining, the student is shown exactly what the parent will see: name and username, GPA, SAT or ACT, matched and saved schools, list balance (Safety, Target, Reach), and application status. Students in the hub can see the parent&apos;s matches. Leaving the hub ends access.</li>
                <li><strong>Your organization.</strong> If you join with an organization code, the organization knows you&apos;re a member. We&apos;ll update this policy before an organization can see anything more.</li>
                <li><strong>Our service providers</strong>, who process data only to run the app for us:
                  <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li><strong>Supabase</strong>: database, sign-in and file storage</li>
                    <li><strong>PostHog</strong>: usage analytics</li>
                    <li><strong>Expo</strong>: delivering push notifications</li>
                    <li><strong>Apple and Google</strong>: if you choose to sign in with them</li>
                    <li><strong>Sentry</strong>: crash reporting, if enabled</li>
                  </ul>
                </li>
                <li><strong>When required by law</strong>, or to protect someone&apos;s safety.</li>
              </ul>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>How long we keep it</h2>
              <p>We keep your account information while your account exists. Reports are kept until the reported account is deleted; if you delete your account, your ID is removed from reports you made. Usage events are kept by our analytics provider under its standard retention.</p>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>Your choices</h2>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li><strong>Edit your information</strong> any time in the app (Edit Profile, Settings).</li>
                <li><strong>Turn off usage analytics</strong> in Settings.</li>
                <li><strong>Turn off notifications</strong> in Settings or your phone&apos;s settings.</li>
                <li><strong>Reset your account:</strong> Settings → Reset Account &amp; Start Over erases your app data and keeps your login.</li>
                <li><strong>Delete your account:</strong> Settings → Delete Account permanently deletes your account and the data it holds in our database. Usage events already sent to our analytics provider are not linked to your name or email. You can also email <a href="mailto:Tristan@ezclickai.com" style={{ color: "#6B9FFF", textDecoration: "none" }}>Tristan@ezclickai.com</a> to ask us to delete it.</li>
                <li><strong>Leave a Family Hub or organization</strong> in the app at any time.</li>
              </ul>
              <p className="mt-4">Depending on where you live, you may have rights to access, correct, delete or get a copy of your information. Email us and we&apos;ll help.</p>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>Security</h2>
              <p>Data is encrypted in transit, and access to our database is restricted by account. No system is perfectly secure, but we work to protect your information.</p>
            </div>

            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>Changes</h2>
              <p>If we change this policy, we&apos;ll update the effective date above, and tell you in the app for important changes.</p>
            </div>

            <div className="rounded-2xl p-6" style={{ background: "rgba(107,159,255,0.06)", border: "1px solid rgba(107,159,255,0.15)" }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12, letterSpacing: "-0.4px" }}>Contact</h2>
              <p>EZCLICKAI LLC, <a href="mailto:Tristan@ezclickai.com" style={{ color: "#6B9FFF", textDecoration: "none" }}>Tristan@ezclickai.com</a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
