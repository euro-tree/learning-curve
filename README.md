# Learning Curve

A simple lesson site built with [Docusaurus](https://docusaurus.io/) for writing lessons to refresh your memory, learn new things, and teach others.

## What's inside

```text
courses/                  # One folder per course (auto sidebar + homepage card)
  git-basics/
    course.json           # Course title, description, level, and display order
    index.mdx             # Course overview page
    01-commits-and-history.mdx
discoveries/              # Short posts on new things you learn (the blog)
  authors.yml
  tags.yml
  2026-12-25-git-switch-vs-checkout.mdx
templates/                # Copy-paste starting files (not published on the site)
  course-template.json
  lesson-template.mdx
  discovery-template.mdx
src/pages/index.js        # Homepage that lists all courses automatically
docusaurus.config.js      # Main site settings (title, GitHub username, search, etc.)
.github/workflows/deploy.yml  # Automatic GitHub Pages publishing
```

---

## First-time setup (do this once)

1. Open `docusaurus.config.js` and replace:
   - `YOUR-GITHUB-USERNAME` with your GitHub username.
   - `learning-curve` if your GitHub repository has a different name.
   - Optionally update `title` and `tagline` at the top.
2. Open `discoveries/authors.yml` and replace `Your Name` and `YOUR-GITHUB-USERNAME`.
3. Install dependencies (if you haven't already):

   ```bash
   npm install
   ```

---

## How to preview the site locally

To start a live preview while writing (reloads automatically when you save):

```bash
npm start
```

Your browser will open at `http://localhost:3000`. Press `Ctrl + C` in the terminal to stop it.

### How to test search locally

Offline local search only builds its search index during a full build. To test search on your computer:

```bash
npm run build
npm run serve
```

Then open the URL shown in the terminal (usually `http://localhost:3000`). Press `Ctrl + C` to stop.

---

## How to add a lesson to an existing course

1. Copy `templates/lesson-template.mdx` into the course folder, for example:
   `courses/git-basics/02-branches.mdx`
2. Update the top block (called **frontmatter**):
   ```yaml
   ---
   title: Working with Branches
   sidebar_label: 2. Branches
   sidebar_position: 2
   description: Learn what branches are and how to switch safely.
   ---
   ```
   - `sidebar_position` controls the order in the sidebar (`1`, `2`, `3`, ...).
3. Fill in the template sections:
   - What you will learn
   - Simple explanation
   - Example
   - Common mistakes
   - Quick quiz (keep the `<details>` and `<summary>` tags so answers stay hidden until clicked!)
   - Summary
   - Sources
4. Optional: add a link to the new lesson in that course's `index.mdx`.
5. Preview with `npm start`. The sidebar updates automatically.

---

## How to add a new course

You do **not** need to edit any code to add a course.

1. Create a new folder inside `courses/` using lowercase letters and hyphens, for example:
   `courses/python-basics/`
2. Copy `templates/course-template.json` into the new folder and rename it to `course.json`. Edit its values:
   ```json
   {
     "title": "Python Basics",
     "description": "Short, gentle lessons for getting started with Python.",
     "level": "Beginner",
     "order": 2
   }
   ```
   - `order` controls where the course appears on the homepage and in the **Courses** menu.
3. Add an `index.mdx` file inside the folder (copy `courses/git-basics/index.mdx` as a starting point).
4. Add your first lesson by copying `templates/lesson-template.mdx` into the folder as `01-your-first-lesson.mdx`.
5. Preview with `npm start`. Your new course automatically gets:
   - Its own URL (`/courses/python-basics`)
   - Its own automatic sidebar
   - A card on the homepage
   - An entry in the **Courses** menu
   - Inclusion in offline search (after running `npm run build`)

---

## How to add a Discovery post

Discoveries are short posts for new things you learn.

1. Copy `templates/discovery-template.mdx` into `discoveries/` using today's date in the filename, for example:
   `discoveries/2026-12-26-my-new-discovery.mdx`
2. Keep `{/* truncate */}` after the first one or two sentences so the Discoveries list stays clean and readable. (In `.mdx` files, comments use `{/* ... */}` instead of `<!-- ... -->`.)
3. Add any new tags you want to `discoveries/tags.yml`.

---

## How to publish (GitHub Pages)

Publishing is automated with GitHub Actions using `.github/workflows/deploy.yml`.

### One-time GitHub setup

1. Create a repository on GitHub (for example, `learning-curve`).
2. Push your code to the `main` branch.
3. On GitHub, open your repository and go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.

### Every time you update lessons or posts

```bash
git add .
git commit -m "Add new lesson"
git push
```

GitHub Actions will automatically build the site and publish it. You can watch progress in the **Actions** tab on GitHub.

---

## Helpful notes

- **Dark mode** is built in — click the sun/moon button in the top-right bar.
- **Offline search** indexes all courses and Discoveries automatically during `npm run build`. No external service or API key is needed.
- **If the build fails**, read the error line — the most common cause is a broken link or a missing closing tag in an `.mdx` file (for example, `<details>` without `</details>`).
