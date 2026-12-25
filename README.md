# Week 1 — Full Stack Web Development (MERN)

**Student:** Surajkumar Gond  
**Topic:** Frontend Fundamentals (HTML, CSS, JavaScript and React)

## Assignment 1 — Personal Portfolio Website
- [Portfolio](index.html) and [CSS](style.css)
- About, Education, Projects and Contact sections
- Semantic HTML, responsive navigation, Flexbox, CSS Grid and media queries
- [Assignment 1 PDF report](Week1_Assignment1_Personal_Portfolio.pdf) (earlier version with example contact details; the website source has since been updated with the GitHub profile and links to the other exercises)

## Assignment 2 — React Components Practice
- [React page](react.html), first section; [React source code](react.js)
- Five reusable components: Header, Footer, Card, Button and Form
- Props, state, events, dynamic topic list and counter

## Mini Project — React Blog UI
- [React page](react.html), second section
- Blog cards loaded from [posts.json](posts.json), keyword search and category filter

## Practice questions
1. HTML and CSS portfolio: `index.html`
2. Responsive navigation: `index.html` and `practice.html`
3. JavaScript form validation: [practice.html](practice.html#contact)
4. E-commerce landing page: [practice.html](practice.html)
5. Flexbox and Grid: `style.css` and `week1.css`

## Run the code
Portfolio and practice can be opened directly in a browser. For the React page, use a local web server (for example VS Code Live Server or `python -m http.server 8000`), then open `http://localhost:8000/react.html`. React and ReactDOM 18.3.1 are loaded from a CDN and need internet access. No npm installation is needed. A server is required because the blog fetches a separate JSON file.

Alternatively, publish the repository using GitHub Pages (Settings > Pages > Deploy from a branch > main > / (root)). Then open the website and follow the React and practice links in the portfolio's Projects section. Upload all files at the repository root, not the ZIP file itself.

All product listings, blog entries, and the form are educational demos. The form validates input only and does not send messages or store data. No backend or payment processing is included.
