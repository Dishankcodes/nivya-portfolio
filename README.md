# Nivya Maniyar · Portfolio

Static site (HTML, CSS, vanilla JS). No build step: deploy the folder as-is to Netlify, Vercel or GitHub Pages.

| File | What |
| --- | --- |
| `index.html`, `style.css`, `script.js` | Home page |
| `projects/data.js` | All case-study content (edit this to change a project) |
| `projects/<slug>/index.html` | Case-study pages, rendered by `projects/project.js` |
| `assets/projects`, `assets/ui` | Cover images and UI screen boards |
| `resume.html` → `Resume.pdf` | Resume source and the PDF the site links to |

## Rebuild the resume PDF

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf="$PWD\Resume.pdf" "file:///$($PWD -replace '\','/')/resume.html"
```

## Contact form

Uses FormSubmit (`formsubmit.co`). The first message sends an activation email to nivyamaniyar@gmail.com; click the link once and later messages arrive normally.
