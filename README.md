# Mwangi Githinji — Personal Site

A minimalistic, newspaper-inspired personal portfolio and journal.

## Setup

```bash
# Install dependencies
pnpm install

# Start dev server (opens at http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
├── index.html                 # Entry HTML
├── vite.config.js             # Vite configuration
├── package.json               # Dependencies & scripts
├── public/
│   └── favicon.svg            # Site favicon
└── src/
    ├── main.jsx               # React entry point
    ├── App.jsx                # Root component & routing
    ├── index.css              # Global styles
    ├── data.js                # Projects, blog posts, skills data
    └── components/
        ├── FadeIn.jsx         # Scroll-reveal animation wrapper
        ├── Navigation.jsx     # Fixed top navigation
        ├── Masthead.jsx       # Hero / newspaper masthead
        ├── AboutSection.jsx   # About me section
        ├── SkillsSection.jsx  # Competencies table
        ├── ProjectsSection.jsx # Project grid
        ├── JournalPreview.jsx # Blog preview on homepage
        ├── JournalPage.jsx    # Full journal listing
        ├── ArticleView.jsx    # Individual article reader
        ├── ContactSection.jsx # Contact form & channels
        └── Footer.jsx         # Site footer
```

## Adding Blog Posts

Edit `src/data.js` and add entries to the `BLOG_POSTS` array:

```js
{
  id: "your-slug",
  date: "April 10, 2026",
  category: "Field Notes",
  headline: "Your Headline",
  subtitle: "A brief subtitle",
  body: `Your article body here. Separate paragraphs with double newlines.`,
  readTime: "5 min",
}
```

## Adding Projects

Edit `src/data.js` and add entries to the `PROJECTS` array:

```js
{
  title: "Project Name",
  description: "What it does.",
  tech: ["React", "Python"],
  link: "https://github.com/...",
  linkLabel: "GitHub",
  year: "2026",
}
```
