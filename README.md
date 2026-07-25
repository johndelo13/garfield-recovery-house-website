# Garfield Recovery House — Website

A simple static (HTML/CSS/JS) website for Garfield Recovery House's sober living
homes: Garfield House (Phoenix), Villas House (Chandler), Sparrow House
(Chandler), Merrill House (Gilbert), and Ingram House (Mesa).

## Structure

```
index.html      Home page
about.html      Mission, values, team
houses.html     Details for all 5 homes
contact.html    Admissions info + contact form
css/style.css   All site styling
js/script.js    Mobile nav + contact form handling
images/         Put real photos here
```

## Previewing locally

No build step needed. Just open `index.html` in a browser, or run a local
server from this folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000

## Things marked with a dashed yellow box (`.placeholder`)

Search each page for the highlighted placeholder text and replace it with
real content: bed counts, gender served, addresses, drug testing policy,
mission statement, team bios, and testimonials.

## Adding real photos

1. Drop photos into the `images/` folder (e.g. `images/garfield-house-1.jpg`).
2. In each `.house-photo` div, replace the placeholder text with an
   `<img src="images/garfield-house-1.jpg" alt="Garfield House exterior">` tag.
3. Do the same for the hero image on `index.html`.

## Connecting the contact form

The form on `contact.html` is wired to Formspree's free tier, pointed at
`geraldwatson@lifelinepcs.com` (see the `action` attribute on `#contact-form`).

**One-time step:** the first time someone submits the form, Formspree emails
Gerald a confirmation link — he needs to click it once to activate the form.
After that, every submission is emailed to him automatically. If a submission
seems to have gone missing, check that this confirmation email wasn't missed
(check spam too).

To point submissions at a different inbox, change the email address in the
form's `action` attribute, or sign up at https://formspree.io to manage the
form from a dashboard (supports multiple recipients, spam filtering, etc.).

If you'd rather host on Netlify, you can switch to **Netlify Forms** instead —
add `netlify` and `name` attributes to the `<form>` tag and Netlify handles
delivery automatically with no third-party signup.

## Hosting

Any static host works. Easiest free/low-cost options:

- **Netlify** — drag-and-drop this folder at https://app.netlify.com/drop
- **GitHub Pages** — push this folder to a GitHub repo and enable Pages
- **Vercel** — `vercel deploy` from this folder

You'll also want to buy a domain (e.g. garfieldrecoveryhouse.com) and point
it at whichever host you choose.

## Compliance note

Sober living / recovery housing sites often have state-specific requirements
around advertising claims, testimonials, and licensing disclosures. Before
publishing, it's worth a quick review against Arizona Health Care Cost
Containment System (AHCCCS) / AZDHS and AzRHA certification requirements,
since this site references certified sober living homes.
