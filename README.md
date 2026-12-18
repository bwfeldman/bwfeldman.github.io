# Benjamin Feldman: freelance portfolio site

Plain static site (HTML, CSS, a little JavaScript). No build step. Open `index.html` in a browser, or upload the whole folder to any web host.

## Pages
- `index.html` Home
- `services.html` Services
- `approach.html` My Approach
- `clients.html` My Clients
- `pricing.html` Pricing

Shared styles are in `css/site.css`; the menu, the Book a call form and the client filter are in `js/site.js`.

## Placeholders still to fill
Search the HTML for `class="placeholder"`:
- Headshot (Home, My Approach): replace the `.photo-slot` div with an `<img>`.
- Client logos: replace the text in each `.logo-slot` with an `<img>` of the full-color logo.
- Service timelines (Services), "What's included" for each pricing option (Pricing).
- FAQ answers on time zones, agencies and NDAs (Pricing).
- Testimonials and work-sample links (My Clients).
- Footer email and LinkedIn link (every page).

## Contact form
"Book a call" opens the same form on every page. It needs a form service to deliver messages: set `FORM_ENDPOINT` at the top of `js/site.js` to the service's URL (for example Formspree or Basin). Until then the form only shows a thank-you message.
