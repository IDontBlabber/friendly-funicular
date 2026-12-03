CHARIGAN GROUP WEBSITE
======================

Every page is a separate HTML file (no # navigation):

  index.html                      Home
  about.html                      About Us
  projects.html                   All projects
  gallery.html                    Gallery (video gallery: gallery.html#videos)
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
  sitemap.xml, robots.txt, .nojekyll

All links are relative, so the site also opens straight from the folder (double-click index.html)
and works on any host or sub-folder.

BEFORE GOING LIVE
  1. Copy your videos into the "videos" folder (keep the index.html inside it):
     video1.mov, video2.mp4 ... video18.mp4, video19.mp4,
     shiva-kuteera-drone.mp4/.jpg, shiva-kuteera-walkthrough.mp4/.jpg
  2. The site address used in canonical tags, sitemap.xml and robots.txt is
     https://www.charigangroup.com  - replace it in all files if your domain is different.
  3. Submit https://yourdomain/sitemap.xml in Google Search Console.

NOTE: each page's HTML contains its full content for search engines, and assets/app.js holds the
same content. If you change text or projects later, ask for the pages to be regenerated.
