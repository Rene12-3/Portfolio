# Rene Bosire, portfolio site

A Next.js website with all content in one file you can edit. This guide assumes no coding experience.

## 1. Run it on your computer (optional, to preview changes)

1. Install Node.js (the "LTS" version) from nodejs.org.
2. Unzip this project. Open the folder, click the address bar in File Explorer, type `cmd`, press Enter.
3. Type `npm install` and press Enter (wait a minute or two).
4. Type `npm run dev` and press Enter. Open http://localhost:3000 in your browser.
5. Leave it running while you edit. The page updates when you save a file. Press Ctrl+C to stop.

## 2. Where everything lives

| What you want to change | File |
|---|---|
| Email, phone, social links, CV link | `src/content/data.ts`, the `site` section at the top |
| Projects, case studies | `src/content/data.ts`, the `projects` list |
| Experience, awards, certificates, skills | `src/content/data.ts` (`experience`, `awards`, `certificates`, `skills`) |
| Images | the `public` folder, for example `public/projects/<project-name>/` |
| Colours | `src/app/globals.css`, near the top (look for `--accent`, `--bg`, `--text`) |
| Hero text and About text | `src/app/page.tsx` |

Open `data.ts` in Notepad or VS Code. Keep the quotation marks, commas and brackets exactly as they are, and only change the text between the quotes.

## 3. Add a new project

Copy an existing entry in `projects` and paste it after the last one. Change:

- `slug`: a short lowercase name with dashes, for example `my-new-project`
- `title`, `category`, `summary`, `tags`
- `status`: be honest, for example "Prototype", "Solo capstone" or "In development"
- `tier`: `"featured"` (big card), `"progress"` or `"archive"` (small cards under More projects)
- `code`: the GitHub link. `demo`: the live link, only if one exists

Rules this site follows: never invent results, accuracy figures or deployments. If something is a prototype or uses sample data, say so in `status`.

To give it a full case-study page, add a `case` block (copy the one from Uwazi Trace) with `role`, `sections`, `shows`, `cannot` and `gallery`. Put its images in `public/projects/<slug>/`.

## 4. Your CV

Your CV is already included as `public/rene-bosire-cv.pdf`, and the Download CV button uses it. To replace it, save the new PDF over that file with the same name. To hide the button, set `cv: null` in `data.ts`.

## 5. Publish it (free) with GitHub and Vercel

**Put the code on GitHub**

1. On github.com, click the **+** at the top right, then **New repository**. Name it `portfolio` and click **Create repository**.
2. Click **uploading an existing file**, drag in the contents of this folder (the files and folders inside it, not the folder itself, and not `node_modules` or `.next` if you ran it), and click **Commit changes**.

**Publish with Vercel**

1. Go to vercel.com and click **Sign Up, then Continue with GitHub**.
2. Click **Add New, then Project**, choose your `portfolio` repository, and click **Import**.
3. Leave the settings as they are. Under **Environment Variables**, add the name `NEXT_PUBLIC_SITE_URL` with your final web address as the value (Vercel shows it after the first deploy; you can add it afterwards and redeploy).
4. Click **Deploy**. After about a minute you get a live address like `your-name.vercel.app`.
5. Optional: under **Settings, then Domains**, add your own domain if you buy one.

From then on, every time you edit a file on GitHub (open it, click the pencil, commit), Vercel rebuilds the site automatically in about a minute. You never need to touch Vercel again.

## 6. Before you share the link

- Open the live site on your phone and on a laptop, in light and dark mode (the ◐ button).
- Click every link, including LinkedIn, GitHub, TikTok and each project.
- Read each case study once and check it says only what is true.
- Add the live address to your GitHub profile and your LinkedIn.

## Known limits

- Fonts load from Google Fonts, so they need an internet connection.
- There is no contact form yet. Visitors see your email, phone and a copy button. A form needs a free key from web3forms.com.
- Browser-based visual testing has not been done. Please check on real devices.
