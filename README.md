# Nivya Maniyar · Portfolio

Static site (HTML, CSS, vanilla JS). No build step: deploy the folder as-is to Netlify, Vercel or GitHub Pages.

| File                                   | What                                                   |
| -------------------------------------- | ------------------------------------------------------ |
| `index.html`, `style.css`, `script.js` | Home page                                              |
| `projects/data.js`                     | All case-study content (edit this to change a project) |
| `projects/<slug>/index.html`           | Case-study pages, rendered by `projects/project.js`    |
| `assets/projects`, `assets/ui`         | Cover images and UI screen boards                      |
| `resume.html` → `Resume.pdf`           | Resume source and the PDF the site links to            |

The nav and footer are repeated in `index.html`, `404.html` and the four `projects/<slug>/index.html` pages, so change all six when you edit them. `404.html` is shown by Netlify for any missing URL (it uses root paths like `/style.css`, so open it through the deployed site, not as a file). The footer year updates itself (`#year` in `script.js`).

## Add the profile photo

1. Save a square photo (600 × 600 px or larger, JPG under ~150 KB) as `assets/nivya.jpg`.
2. In `index.html`, find the `PROFILE PHOTO` comment in the hero and uncomment the `<img class="portrait" …>` line under it.

The photo appears in the centre of the Lippan medallion, framed like a mirror.

## Contact form (FormSubmit): going live

The form posts to `https://formsubmit.co/ajax/nivyamaniyar@gmail.com`. FormSubmit has no sign-up, but each website must be activated once per inbox.

1. Deploy to the final address first (the `netlify.app` name or the custom domain you will keep). Activation is tied to the site the message is sent from, so localhost, `file://` pages and Netlify deploy previews do not count.
2. Open the live site over https and send one test message.
   The page will say the form is waiting for activation. That is expected.
3. In Nivya's Gmail, search for **FormSubmit**. Check Spam and Promotions too. Open the newest email, "Action Required: Activate FormSubmit on …", and click **Activate Form**.
4. The first test message is then delivered. Send a second test, which should arrive straight away with a subject like "Portfolio: Internship opportunity from …". Pressing Reply answers the visitor.
5. Optional, to hide the address from spam bots: the activation step gives a random-string alias. Replace the email in the form's `action` (in `index.html`) with that alias and test again.
6. Repeat steps 2–4 if the site address changes (new custom domain, or www ↔ no-www).

FormSubmit is free but had outages in Oct–Nov 2026, so keep the email address visible next to the form (it already is).

## Hosting on Netlify

- **"Powered by Netlify" badge.** Since 19 Aug 2026, new projects on the Free plan show this badge in the bottom-right corner. To turn it off for everyone, go to Project configuration → General → Powered by Netlify badge → Off → Save. No redeploy is needed. If the toggle is locked on the Free plan, Netlify's docs say upgrading to Personal or Pro unlocks it. "Hide this badge" in the badge's own menu only hides it in your browser.
- Netlify also adds an invisible HTML comment ("This site is hosted on Netlify…") at the top of every page. Visitors never see it, and there is no documented setting to remove it.
- Make the project **Public** (Project configuration → General → Visitor access). Private projects show visitors a Netlify login page.

## Rebuild the resume PDF

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf="$PWD\Resume.pdf" "file:///$($PWD -replace '\\','/')/resume.html"
```
