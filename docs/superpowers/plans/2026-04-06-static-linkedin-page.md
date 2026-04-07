# Static LinkedIn Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Gatsby portfolio site with a single static HTML page that links to Mark Kopec's LinkedIn profile.

**Architecture:** One self-contained `index.html` file with inline CSS and an inline SVG LinkedIn logo. Zero JavaScript dependencies. All Gatsby/React/Node infrastructure and source files removed.

**Tech Stack:** Plain HTML5, inline CSS

---

### Task 1: Rewrite index.html

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Replace index.html with the static landing page**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mark Kopec</title>
  <meta name="description" content="Learn more about Mark Kopec — Full-Stack Software Engineer based in Calgary, AB, Canada.">
  <meta property="og:title" content="Mark Kopec">
  <meta property="og:description" content="Learn more about Mark Kopec — Full-Stack Software Engineer.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.mkopec.com">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #0a192f;
      color: #ccd6f6;
      font-family: -apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      padding: 2rem;
      text-align: center;
    }
    .container {
      max-width: 480px;
    }
    .linkedin-logo {
      width: 64px;
      height: 64px;
      margin-bottom: 1.5rem;
    }
    p {
      font-size: 1.25rem;
      line-height: 1.6;
    }
    a {
      color: #64ffda;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <div class="container">
    <svg class="linkedin-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">
      <rect width="72" height="72" rx="8" fill="#0A66C2"/>
      <path d="M20.1 29.4h6.2v20H20.1zM23.2 17.6a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2M30.5 29.4h5.9v2.7h.1c.8-1.6 2.9-3.2 5.9-3.2 6.3 0 7.5 4.1 7.5 9.5v11h-6.2V39.8c0-2.3 0-5.2-3.2-5.2s-3.6 2.5-3.6 5v9.8h-6.2v-20z" fill="#fff"/>
    </svg>
    <p>To learn more about Mark Kopec, visit<br>
      <a href="https://www.linkedin.com/in/mark-kopec/" target="_blank" rel="noopener noreferrer">linkedin.com/in/mark-kopec</a>
    </p>
  </div>
</body>
</html>
```

- [ ] **Step 2: Verify the page renders correctly**

Run: `open index.html` (macOS) and visually confirm:
- Navy background (#0a192f)
- LinkedIn logo (blue rounded square with white "in" mark) centered
- Text "To learn more about Mark Kopec, visit" followed by a green link
- Link opens LinkedIn profile in a new tab
- Page is centered on mobile viewport (resize browser window to ~375px)
- View page source — confirm zero `<script>` tags

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: replace Gatsby site with static LinkedIn landing page"
```

---

### Task 2: Add CLAUDE.md to .gitignore

**Files:**
- Modify: `.gitignore`

- [ ] **Step 1: Append CLAUDE.md to .gitignore**

Add this line to the end of `.gitignore`:

```
CLAUDE.md
```

- [ ] **Step 2: Commit**

```bash
git add .gitignore
git commit -m "chore: add CLAUDE.md to gitignore"
```

---

### Task 3: Delete all Gatsby and source files

**Files:**
- Delete: `src/` (entire directory)
- Delete: `static/`
- Delete: `gatsby-browser.js`
- Delete: `gatsby-config.js`
- Delete: `gatsby-node.js`
- Delete: `gatsby-ssr.js`
- Delete: `package.json`
- Delete: `yarn.lock`
- Delete: `prettier.config.js`
- Delete: `.editorconfig`
- Delete: `.eslintrc`
- Delete: `.nvmrc`

- [ ] **Step 1: Remove the src directory**

```bash
rm -rf src/
```

- [ ] **Step 2: Remove the static directory**

```bash
rm -rf static/
```

- [ ] **Step 3: Remove Gatsby config files**

```bash
rm gatsby-browser.js gatsby-config.js gatsby-node.js gatsby-ssr.js
```

- [ ] **Step 4: Remove Node/package files**

```bash
rm package.json yarn.lock
```

- [ ] **Step 5: Remove linter/editor config files**

```bash
rm prettier.config.js .editorconfig .eslintrc .nvmrc
```

- [ ] **Step 6: Verify only expected files remain**

```bash
ls -la
```

Expected remaining files:
```
.gitignore
CLAUDE.md
LICENSE
README.md
index.html
docs/
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: remove all Gatsby infrastructure and source files"
```

---

### Task 4: Update README.md

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace README.md contents**

```markdown
# Mark Kopec Personal Site

A single static HTML page hosted on [Netlify](https://www.netlify.com/). Live at [mkopec.com](https://www.mkopec.com).

No build step, no dependencies. Netlify serves `index.html` from the repository root.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: update README for static site"
```

---

### Task 5: Update CLAUDE.md

**Files:**
- Modify: `CLAUDE.md`

- [ ] **Step 1: Replace CLAUDE.md contents**

```markdown
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal landing page for Mark Kopec (mkopec.com). A single static HTML file with inline CSS that links to his LinkedIn profile. Hosted on Netlify.

## Architecture

- `index.html` — the entire site. Self-contained HTML with inline CSS and an inline SVG LinkedIn logo. Zero JavaScript.
- No build step, no dependencies, no package manager.
- Netlify serves `index.html` from the repository root.

## Deployment

Push to `master` triggers a Netlify deploy. No build command needed — Netlify publishes the root directory as-is.
```

- [ ] **Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: update CLAUDE.md for static site"
```

---

### Task 6: Clean up plan artifacts

**Files:**
- Delete: `docs/` (the plans directory created for this work)

- [ ] **Step 1: Remove the docs directory**

```bash
rm -rf docs/
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "chore: remove planning artifacts"
```
