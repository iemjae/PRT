# ajaysohal.com

A static site (HTML, CSS and plain JavaScript) for GitHub Pages. There's no build step, framework or server. Upload the folder as it is.

## 1. One thing to set before publishing: your email

Open `js/main.js`. Near the top, find this line and type your address between the quotes:

    var EMAIL = "";

Every "Email" link on the site uses this one setting. Because the address isn't written in the HTML, spam bots that scrape pages won't find it. Until you set it, the Email links scroll to the contact section.

The contact form doesn't need it: it sends through Web3Forms (access key already in the form), so messages go to the inbox you registered with Web3Forms.

## 2. Publishing

1. Put these files at the root of the GitHub repository that serves ajaysohal.com. `CNAME` must stay at the root.
2. In the repository, go to Settings → Pages → Source and choose "Deploy from a branch" with `main` and `/ (root)`. Turn on Enforce HTTPS.

## 3. Getting found on Google, Bing, ChatGPT, Claude and Perplexity

What the site already does:

- **Titles and descriptions.** Every page has its own title and meta description, with the main keyword first.
- **Canonical URLs, Open Graph and Twitter cards.** Each article has its own 1200 × 630 share image in `assets/og/`.
- **Structured data (JSON-LD).** This tells search engines and AI tools who you are and what each page is:
  - every page carries `Person` and `WebSite` data, with your role, employer, education, credentials, skills and `sameAs` links to LinkedIn and Medium;
  - the home page is a `ProfilePage`;
  - the About page is an `AboutPage`, plus an `FAQPage` with six questions and answers about you;
  - the Work page is a `CollectionPage` and includes `Book` data;
  - the writing index is a `Blog`;
  - each article is a `BlogPosting` with author, date, keywords and word count;
  - every page has breadcrumbs.
- **`sitemap.xml`.** Lists every page with its last-modified date, plus image entries.
- **`robots.txt`.** Allows everything, and names the search and AI crawlers explicitly: Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Applebot and others.
- **`llms.txt` and `llms-full.txt`.** Plain-text summaries of you and your writing, laid out the way AI assistants like to read them.
- **Article pages.** Each has a byline, an "In short" summary near the top (the sentence AI answers tend to quote), an author box and breadcrumbs.
- **Favicons.** `favicon.ico` (16–64 px) plus PNGs at 48, 96, 192 and 512 px, an apple-touch-icon and `site.webmanifest`.

What you need to do once:

1. **Google Search Console** (search.google.com/search-console). Add `ajaysohal.com` as a Domain property and verify it with the DNS record it gives you. Then:
   - go to Sitemaps and submit `https://ajaysohal.com/sitemap.xml`;
   - in URL Inspection, request indexing for the home page, about.html and work.html (this also refreshes the favicon Google shows).
2. **Bing Webmaster Tools** (bing.com/webmasters). Import the site from Search Console. ChatGPT search relies heavily on Bing's index, so this one matters for AI discoverability.
3. **LinkedIn.** Add ajaysohal.com as your profile's website. Pin an article in Featured.
4. **Medium.** When you cross-post, use Medium's "Import a story" with your ajaysohal.com URL. Medium then sets the canonical link back to your site, and your site gets the search credit.

## 4. Adding a new article

1. Copy `articles/article-template.html` to `articles/<your-slug>.html`. The body starts with an SEO checklist; follow it, then delete it.
2. Add the article at the top of `js/posts.js`. The homepage, the writing page and "Read next" update automatically.
3. Add one `<url>` line to `sitemap.xml` and one line to `llms.txt`.

Writing tips for search and AI:

- Answer the main question in the first paragraph and in the "In short" box.
- Phrase some H2 headings the way people search ("How does USB-C negotiate power?").
- Use specific terms (3GPP, SEP, FRAND, claim chart) and link to one or two of your other articles.
- Give every image a descriptive alt text, and save images in `assets/images/` rather than linking them from Medium.

## Design notes

- **Colours:** page #F3F3F1, ink #111, muted #5A5A5A.
- **Typeface:** Inter Tight (300/400/500) from Google Fonts.
- **Case-study tiles:** abstract light-trail artwork drawn in SVG, not photos.
- **Book cover:** shown in greyscale.

## Photo credits

The photographs in `assets/images/photos/` come from Unsplash and Pexels (free to use under their licences; credit appreciated, not required). Photographers include Anne Nygård, Maxwell Ingham and Yogesh Phuyal (Unsplash), and contributors on Pexels.
