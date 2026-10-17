# Beel Officials

Frontend-only React website built with Vite, Tailwind CSS, React Router, Motion, GSAP ScrollTrigger, Lenis, and Lucide.

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Configure your static host to serve `dist/index.html` for unknown paths so React Router deep links work. The Sites deployment uses the tracked `.openai/hosting.json`.

## Content and configuration

- Edit services, portfolio concepts, FAQs, technology groups, and contact channels in `src/data/content.js`.
- Confirmed contact channels are configured in `contactConfig`: anfal.dev.12@gmail.com and +92 310 7855785 (phone and WhatsApp). The map displays Lahore city; no exact office address has been supplied.
- Portfolio previews and testimonial layouts are clearly marked demonstration content. The About page uses the confirmed founder names, roles, and original user-supplied photographs.
- The contact form validates locally and sends one JSON submission to FormSubmit for email delivery. It includes name, reply email, service, budget, project description, and page URL. No API secret or custom backend is required. First submit the form, then open the FormSubmit activation email in the recipient inbox (check spam) and click Activate Form. Verify a second submission reaches the inbox before business use. Activation and mail receipt cannot be confirmed by local browser tests. Failed or unconfirmed submissions preserve the brief and offer email/WhatsApp alternatives.
- Replace the demonstration privacy and terms notices with appropriate reviewed business policies before public commercial use.
- Theme selection persists in local storage; the cinematic split-screen loader runs on initial entry and every route change. Reduced motion and mobile data-saving preferences are respected.

## Assets

The official supplied JPEG is displayed through a proportion-preserving circular viewport. Its actual wordmark has not been recreated. The favicon embeds the same source asset. The hero video is the user-supplied Creating_technology_commercial_b…_20261015160328.mp4. Its audio track is removed and fast-start metadata enabled without re-encoding the picture. The poster is extracted from the same video. The optional procedural asset script is retained for future abstract alternatives; it would replace the hero assets if run. It requires NumPy, Pillow, and imageio-ffmpeg. Google Fonts provide Inter and Space Grotesk with system-font fallbacks.





## About page editorial assets
The earlier supplied Woman_working_on_laptop_202608291415.mp4 is reused as public/studio-film.mp4 in the About page, with its own extracted poster. It plays muted when visible, has a pause control, and respects reduced motion and data saving. The leadership section now displays Muhammad Anfal (CEO & Founder) and Muhammad Takmeel (Fullstack Developer & Co-Founder), using the original supplied photographs in public/team/. No additional biographies or technology expertise have been invented. Earlier generated sample assets are retained for reference but are no longer displayed. The built-in ImageGen portrait sheet is in public/team-portraits.png. The website loads the optimized public/team-portraits.webp (about 194 KB), with its exact generation prompt recorded in public/team-portraits-prompt.txt.




## Section flow and responsive motion
Home now progresses from introduction and services to work examples, delivery process, approach, technologies, demonstration testimonials, FAQ, and the project CTA. About places confirmed leadership before the studio film and development philosophy. Services and service details explain the process before their technology choices. Contact keeps the inquiry first, followed by FAQ and the city map. Portfolio, technology, careers, legal, and project-detail narratives retain their useful existing order.
The shared Reveal component uses reversible GSAP ScrollTrigger timelines: left/right entrance, a readable hold, and a small outward turn on exit. Scrolling back reverses the same timeline. Mobile uses vertical movement without rotation; reduced-motion settings show everything without scroll transforms. Focused interactive blocks stay visible. Layout refreshes after images, fonts, and size changes, and animations clean up on navigation.
Responsive rules are centralized in src/styles/responsive.css. Run node scripts/verify-scroll.mjs for scroll behavior and node scripts/verify-responsive.mjs for the 22-route, seven-width layout audit. Contact test requests remain intercepted in the verification scripts; no test email is sent.

