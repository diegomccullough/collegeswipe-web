# Scholars pages: /scholars and /demo

Two pages for organizations (programs, schools, nonprofits), built 2026-12-19:

- `/scholars` (`app/scholars/page.tsx`): what CollegeSwipe Scholars does for students and for a program's staff. Every button leads to `/demo`.
- `/demo` (`app/demo/page.tsx`): the 90-second film, the demo request form, and a 7-step tour of real app screens.

## Why they're self-contained

This repo's `master` is the September 2026 site. The live collegeswipe.app was rebuilt after that, and its code isn't in this repo. So these pages carry their own header, footer, fonts and styles, all prefixed `ss-`, in the live site's colors. They look the same dropped into either version.

## Moving them into the live site's code

1. Copy `app/scholars/`, `app/demo/`, `components/scholars-site/`, `public/images/scholars/tour/`, `public/images/team/diego.jpg` and `public/images/scholars/bucks-hello.webp`. The film and the two other Scholars images are already on the live site, at the same paths.
2. In the live header and footer, point "Scholars" at `/scholars` (not `/#scholars`), and "Request a Demo" and "See Scholars with your program" at `/demo`.
3. Optional: swap `SiteChrome`'s header and footer for the live site's own.
4. Set `metadataBase: new URL("https://www.collegeswipe.app")` in the root layout, so link previews get the full image address.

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
