/* ==========================================================================
   POSTS: the one list that drives the writing on the whole site.

   To publish a new article:
     1. Copy articles/article-template.html to articles/<your-slug>.html and write it
        (the template has an SEO checklist at the top of the body).
     2. Add an entry at the TOP of this list (newest first). Then:
        - the homepage shows the latest 2 automatically,
        - articles/index.html lists them all,
        - each article page suggests two others under "Read next".
     3. Add the URL to sitemap.xml and a line to llms.txt.

   Fields:
     slug      the file name in articles/, without ".html"
     title     full title, sentence case
     short     short title (about 30 characters)
     category  one or two words, e.g. "Telecom", "Patent strategy"
     date      "YYYY-MM-DD", or "" to hide the date
     minutes   reading time (about 200 words a minute)
     summary   one or two sentences
     image     a photo for the writing list, e.g. "assets/images/photos/name.jpg"
   ========================================================================== */

window.POSTS = [
  {
    "slug": "one-word-through",
    "title": "It looked like a match. One word said otherwise.",
    "short": "One word said otherwise",
    "category": "Claim reading",
    "date": "2026-11-14",
    "minutes": 2,
    "summary": "On a quick read, every element was there. Then we read the requirement out loud, and one small word changed the answer.",
    "image": "assets/images/photos/walls-and-sky.jpg"
  },
  {
    "slug": "how-usb-works",
    "title": "How USB works: one cable, two jobs, and what is USB-IF?",
    "short": "How USB works",
    "category": "Standards",
    "date": "2026-07-27",
    "minutes": 8,
    "summary": "USB power is a conversation, not a fixed voltage. Power, data and the negotiation each get their own path, and the IP lives in the negotiation.",
    "image": "assets/images/photos/cable-connector.jpg"
  },
  {
    "slug": "piezoresistive-fabric-sensors",
    "title": "We all know piezoelectric. But what are piezoresistive materials, and can you weave them into fabric?",
    "short": "Piezoresistive fabrics",
    "category": "Materials",
    "date": "2026-07-24",
    "minutes": 8,
    "summary": "Piezoelectric materials make a voltage under stress; piezoresistive ones change resistance. What the patents show about weaving that into fabric.",
    "image": "assets/images/photos/perforated-curved-facade.jpg"
  },
  {
    "slug": "black-frame-insertion-motion-clarity",
    "title": "Artificial motion clarity: black frame insertion (BFI)",
    "short": "Black frame insertion",
    "category": "Display tech",
    "date": "2026-06-19",
    "minutes": 9,
    "summary": "Why two 60 Hz displays can look completely different in motion, and what persistence has to do with it.",
    "image": "assets/images/photos/spectrum-display.jpg"
  },
  {
    "slug": "3gpp-standards-intellectual-property",
    "title": "Inside 3GPP: how telecom standards become intellectual property",
    "short": "Inside 3GPP: standards as IP",
    "category": "Telecom",
    "date": "2026-05-22",
    "minutes": 3,
    "summary": "Every 3GPP release is a negotiated technical consensus between hundreds of companies. Embedded within those specifications are thousands of patent claims.",
    "image": "assets/images/photos/cell-tower-antennas.jpg"
  },
  {
    "slug": "engineering-knowledge-intellectual-property",
    "title": "Why engineering knowledge matters in intellectual property",
    "short": "Why engineering matters in IP",
    "category": "Engineering × Law",
    "date": "2026-04-24",
    "minutes": 4,
    "summary": "A claim that reads “a processor configured to…” can only be properly evaluated by someone who understands what a processor actually does at the instruction level.",
    "image": "assets/images/photos/oscilloscope.jpg"
  },
  {
    "slug": "patents-reveal-technology-trends",
    "title": "Patents reveal technology trends before products launch",
    "short": "Patents reveal trends early",
    "category": "Patent strategy",
    "date": "2026-03-27",
    "minutes": 3,
    "summary": "Patent filings are technical disclosure that precedes commercialisation by years. The most important signals are often already filed, waiting to be read correctly.",
    "image": "assets/images/photos/triangular-skylight.jpg"
  },
  {
    "slug": "ai-standardization-in-ip",
    "title": "The need for AI standardization in IP",
    "short": "AI standardization in IP",
    "category": "IP law",
    "date": "2024-06-25",
    "minutes": 5,
    "summary": "The surge of AI in intellectual property is not new. DABUS, inventorship and the question of who owns what an AI creates.",
    "image": "assets/images/photos/window-grid-sunset.jpg"
  }
];
