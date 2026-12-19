"use client"

import { useState, type FormEvent } from "react"
import { track } from "@vercel/analytics"
import { ArrowRight } from "lucide-react"
import { DEMO_REQUEST_EMAIL } from "./site"

const ORG_TYPES = [
  "College access nonprofit",
  "School or school district",
  "TRIO or GEAR UP program",
  "Mentorship program",
  "Community or faith group",
  "Other",
]
const SIZES = ["Under 50", "50 to 200", "200 to 1,000", "Over 1,000"]

/**
 * The demo request. There's no email service yet, so it opens the visitor's own
 * email app with the request written out, addressed to DEMO_REQUEST_EMAIL; the
 * address is also shown, for anyone without an email app on this device.
 * Swap `send` for a POST to an API route once the company email and a sender
 * (for example Resend) exist.
 */
export function DemoRequestForm() {
  const [opened, setOpened] = useState(false)
  const [error, setError] = useState("")

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? "").trim()
    const org = value("organization")
    if (!org || !value("name") || !value("email")) {
      setError("Please fill in your name, email and organization.")
      return
    }
    setError("")

    const body = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `Role: ${value("role") || "-"}`,
      `Organization: ${org}`,
      `Type: ${value("type") || "-"}`,
      `Students served: ${value("size") || "-"}`,
      "",
      "What we'd like to see:",
      value("notes") || "-",
    ].join("\n")
    const subject = `Scholars demo request: ${org}`
    track("demo_request", { type: value("type") || "unknown", size: value("size") || "unknown" })
    window.location.href = `mailto:${DEMO_REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <div className="ss-card" id="request">
      <h2>Book a demo</h2>
      <p className="ss-fine" style={{ margin: 0 }}>
        Tell us about your program and we&rsquo;ll email you to find a time.
      </p>

      <form className="ss-form" onSubmit={send} noValidate={false}>
        <div className="ss-form__pair">
          <div className="ss-field">
            <label htmlFor="dr-name">Your name</label>
            <input id="dr-name" name="name" autoComplete="name" required />
          </div>
          <div className="ss-field">
            <label htmlFor="dr-email">Work email</label>
            <input id="dr-email" name="email" type="email" autoComplete="email" required />
          </div>
        </div>
        <div className="ss-form__pair">
          <div className="ss-field">
            <label htmlFor="dr-org">Organization</label>
            <input id="dr-org" name="organization" autoComplete="organization" required />
          </div>
          <div className="ss-field">
            <label htmlFor="dr-role">
              Your role <span>(optional)</span>
            </label>
            <input id="dr-role" name="role" autoComplete="organization-title" placeholder="Counselor, director…" />
          </div>
        </div>
        <div className="ss-form__pair">
          <div className="ss-field">
            <label htmlFor="dr-type">
              Type <span>(optional)</span>
            </label>
            <select id="dr-type" name="type" defaultValue="">
              <option value="">Choose one</option>
              {ORG_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="ss-field">
            <label htmlFor="dr-size">
              Students you serve <span>(optional)</span>
            </label>
            <select id="dr-size" name="size" defaultValue="">
              <option value="">Choose one</option>
              {SIZES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="ss-field">
          <label htmlFor="dr-notes">
            What would you like to see? <span>(optional)</span>
          </label>
          <textarea id="dr-notes" name="notes" />
        </div>

        {error && (
          <p className="ss-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="ss-button ss-button--primary">
          Send request <ArrowRight aria-hidden="true" />
        </button>

        <div aria-live="polite">
          {opened ? (
            <div className="ss-sent">
              <strong>Your email app should open with the request.</strong>
              <p>
                Press send there. If nothing opened, email us at{" "}
                <a href={`mailto:${DEMO_REQUEST_EMAIL}`}>{DEMO_REQUEST_EMAIL}</a>.
              </p>
            </div>
          ) : (
            <p className="ss-fine" style={{ margin: 0 }}>
              This opens your email app with the request filled in. Or write to{" "}
              <a href={`mailto:${DEMO_REQUEST_EMAIL}`}>{DEMO_REQUEST_EMAIL}</a>.
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
