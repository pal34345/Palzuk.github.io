THE SHADOW LEXICON

An educational static blog on recognising and defending against psychological manipulation (dark psychology). Plain HTML, CSS and a little vanilla JavaScript, hosted on GitHub Pages. Built as a live SEO project: structured data, sitemap, GA4 and Search Console tracking, and a documented backlink experiment.

Live site: https://pal34345.github.io
Author: Berry Lab Pal

Structure

index.html        Home: hero with "Click here to Read" button, latest posts
blogs.html        All posts
about.html        About page (ProfilePage schema)
posts/            One full HTML page per article
assets/           Hero image, share images (1200x630), post artwork (SVG)
styles.css        Dark, modernist theme
app.js            Mobile menu + cta_click event for GA4
sitemap.xml       All 9 URLs
robots.txt        Allows all, points to the sitemap

Posts:

• posts/post-1.html: The Architecture of Gaslighting: Epistemic Erosion & Reality Testing
• posts/post-2.html: Intermittent Reinforcement: Why Unpredictable Reward Locks Attention
• posts/post-3.html: Strategic Weaponized Incompetence & Manufactured Urgency
• posts/post-4.html: Triangulation & Reputation Framing in Closed Social Systems
• posts/post-5.html: Guilt Induction, Moral Inversion & Covert Martyrdom
• posts/post-6.html: The Gray Rock Protocol: Tactical Low-Reactivity in High-Conflict Zones

Deploy

1. Create a repo named exactly pal34345.github.io.
2. Upload all files, keeping the assets and posts folders.
3. Settings > Pages > Deploy from branch > main / root.
4. Open https://pal34345.github.io after a minute or two.

Before you go live: replace placeholders

• GA4: in each page's <head>, replace G-XXXXXXXXXX with your Measurement ID and uncomment the block.
• Base URL: if your GitHub username is not pal34345, replace https://pal34345.github.io in every file, including sitemap.xml, robots.txt and the JSON-LD. A wrong canonical URL can stop pages being indexed.

Add a new post

1. Copy posts/post-1.html to posts/post-7.html.
2. Edit the title, meta description, canonical URL, Open Graph URL, headline, dates, image and article text.
3. Add a card for it in blogs.html (and index.html if it is among the latest three).
4. Add its URL to sitemap.xml, then request indexing in Search Console.

Every post needs its own file and URL. Do not link to #anchors inside one page.

SEO setup

• Unique title and meta description, canonical and Open Graph tags on every page
• JSON-LD: WebSite (home), CollectionPage (blogs), ProfilePage (about), Article + BreadcrumbList (posts)
• No content rendered by JavaScript, so pages are readable by crawlers
• Responsive layout, lazy-loaded card images, compressed hero image

Metrics

Record a day-0 baseline, then compare at 14 and 28 days.

Metric
Source
Impressions, clicks, CTR, average position
Google Search Console
Indexed pages, backlinks (Links report)
Google Search Console
Backlink list and link types
Ahrefs Free
Users, engagement rate, referral traffic
GA4
cta_click rate on the hero button
GA4

Backlink log

Keep a log with: date, linking URL, target URL, anchor text, follow/nofollow, method (owned profile or outreach), status. Label owned and earned links separately. Do not buy links, swap them in bulk or spam comments.

Disclaimer

Content is educational editorial analysis, not clinical, legal or therapeutic advice. It is written for recognition and self-defence, not for use against others.
