# Scholars pages: /scholars and /demo

Two pages for organizations (programs, schools, nonprofits), built 2026-12-19:

- `/scholars` (`app/scholars/page.tsx`): what CollegeSwipe Scholars does for students and for a program's staff. Every button leads to `/demo`.
- `/demo` (`app/demo/page.tsx`): the 90-second film, the demo request form, and a 7-step tour of real app screens.

## How they fit the site

They use the site's own header, footer and fonts. Their content is styled by `scholars-site.css`, where every class starts with `ss-`, so it never clashes with `app/globals.css`. The header, footer and home page send "Scholars" to `/scholars` and "Request a Demo" to `/demo`. `/contact` stays as the general contact page.

## Demo requests

The form opens the visitor's email app with the request filled in, addressed to `DEMO_REQUEST_EMAIL` in `site.ts`. That's a founder's inbox until the company address exists. Change it there, in one place. Once there's a sender such as Resend, replace `send()` in `demo-request-form.tsx` with a POST to an API route.

Events sent to Vercel Analytics: `demo_request` (organization type and size, no names or emails) and `tour_step`. Custom events need a Vercel Pro plan; without one they're dropped and nothing breaks.

## Rules for the words

No prices on these pages: family plans stay off public pages, and what organizations pay isn't decided yet. Every claim must be true of the app today. The organization dashboard is built but not hosted, so it's described as "shown in every demo" and "opens first to our pilot programs". Don't promise winnings, and don't invent numbers or testimonials.

## Tour images

The images in `public/images/scholars/tour/` come from the app's demo mode in `collegeswipe-scholars`:

- Student screens: `pnpm shots:marketing`.
- Organization screens: the fictional Riverbend Unified seed (`pnpm org:seed`), with the prototype-only strip and the "View as" picker hidden.

Re-take them when the app's look changes.
