CHARIGAN GROUP WEBSITE
======================

Every page is a separate HTML file (no # navigation):

  index.html                      Home
  about.html                      About Us
  projects.html                   All projects
  gallery.html                    Gallery (video gallery: gallery#videos)
  contact.html                    Contact
  privacy-policy.html             Privacy Policy
  sri-krishna-kuteera.html        one page per project:
  sri-rama-kuteera.html           sri-ranga-kuteera, sri-ranga-kuteera-phase-2,
  ...                             sri-vishnu-kuteera, sri-shiva-kuteera,
                                  sri-shankara-kuteera
  404.html                        Not-found page
  videos/index.html               Private video page (opens at yourdomain/videos),
                                  plays videos/video19.mp4. Not linked, noindex.

FILES
  assets/styles.css    all site styling (linked from every page)
  assets/app.js        site scripts (linked from every page)
  assets/videos.css    styling for videos/index.html
  assets/images/       logo, favicon and photos
  assets/brochures/    Sri-Shiva-Kuteera-Brochure.pdf (download) and shiva/page-01..16.jpg
                       (page images used by the on-page brochure viewer). To replace the
                       brochure, swap the PDF and re-export the page images at 1240px wide.
  sitemap.xml, robots.txt, vercel.json

vercel.json turns on clean URLs: on Vercel the address bar shows /about, /projects,
/sri-shiva-kuteera (never .html), and /videos opens the video page. The sitemap and canonical
tags already use these clean addresses. The links inside the pages keep .html so the files
also work when opened locally (double-click index.html or VS Code Live Server).

BEFORE GOING LIVE
  1. Copy your videos into the "videos" folder (keep the index.html inside it):
     video1.mov, video2.mp4 ... video18.mp4, video19.mp4,
     shiva-kuteera-drone.mp4/.jpg, shiva-kuteera-walkthrough.mp4/.jpg
  2. The site address used in canonical tags, sitemap.xml and robots.txt is
     https://www.charigangroup.com  - replace it in all files if your domain is different.
  3. Submit https://yourdomain/sitemap.xml in Google Search Console.

NOTE: each page's HTML contains its full content for search engines, and assets/app.js holds the
same content. If you change text or projects later, ask for the pages to be regenerated.
