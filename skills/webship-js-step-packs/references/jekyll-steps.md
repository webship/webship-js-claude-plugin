# @webship-js/jekyll-steps

> Source: @webship-js/jekyll-steps 2.0.3 (npm, MIT), https://github.com/webship/jekyll-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the static site's feed should list the posts "The first gale", "The swifts leave", "A spring tide", "Curlews return" and "The first frost" in this order
- Then the static site's sitemap should list the address "/about/"
- Then the static site's feed and sitemap should use the site's own address
- Then the static site page should have its own canonical address
- Then the static site post should carry structured data of type "BlogPosting"
- Then every internal link of the static site should answer 200, skipping off-site and fragment-only links
- Then the static site should make no outside requests
- Then a missing static site address should answer 404 with the page "Page not found"
- Then the static site should list the posts "The first gale", "The swifts leave" and "A spring tide" in this order
- When I follow the static site's pager to older posts
- Then the static site's pager should say page 1 of 2
- Then the static site should list 5 posts in all
- When I open the static site post "The first frost"
- Then the static site post should be dated "2026-01-14"
- Then the static site should not publish the post "A note kept back"
- Then the static site should publish the post "The first frost" at "/2026/01/14/the-first-frost/"

Cucumber step definitions for static sites built with Jekyll, a plugin for webship-js (Playwright and Cucumber): steps for what a Jekyll site publishes — its post listing and pager, a post opened and its date, the drafts, future posts and unpublished posts it must leave out (not at their address, not listed, not in its feed), its feed and sitemap and the address they carry, its canonical address, description and structured data, a capped crawl that every internal link answers, its not-found page, and no request outside its address.

- Install: `npm install --save-dev @webship-js/jekyll-steps`
- npm: https://www.npmjs.com/package/@webship-js/jekyll-steps
- Source: https://github.com/webship/jekyll-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions
- Load it: add `'node_modules/@webship-js/jekyll-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (16)

### Then the static site's feed should list the posts "The first gale", "The swifts leave", "A spring tide", "Curlews return" and "The first frost" in this order

The feed holds exactly these posts, in this order (newest first).

```gherkin
Then the static site's feed should list the posts "The first gale", "The swifts leave", "A spring tide", "Curlews return" and "The first frost" in this order
And the static site's feed should list the post "The first frost"
Then the static site's feed should list the posts "Curlews return" and "The first frost" in this order
And the static site's feed should list the posts "The first gale" and "The swifts leave"
* the static site's feed should list the posts "A spring tide", "Curlews return" in this order
```

Pattern: `/^the static site's feed should list the posts? ((?:"[^"]*"(?:, | and )?)+)(?: in this order)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-s-feed-should-list-the-posts-and-in-this-order

### Then the static site's sitemap should list the address "/about/"

The sitemap lists (or does not list) an address of the site.

```gherkin
Then the static site's sitemap should list the address "/about/"
And the static site's sitemap should list the address "/2026/01/14/the-first-frost/"
Then the static site's sitemap should not list the address "/404.html"
And the static site's sitemap should not list the address "/2026/11/05/a-note-kept-back/"
* the static site's sitemap should list the address "/"
```

Pattern: `/^the static site's sitemap should( not)? list the address "(\/[^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-s-sitemap-should-list-the-address

### Then the static site's feed and sitemap should use the site's own address

Every address the feed and the sitemap carry is on the site's own address (the launch URL): the url of _config.yml matches where the site is served. A site built with another url sends its readers and search engines elsewhere.

```gherkin
Then the static site's feed and sitemap should use the site's own address
And the static site's feed and sitemap should use the site's own address
Then the static site's feed and sitemap should use the site's own address
And the static site's feed and sitemap should use the site's own address
* the static site's feed and sitemap should use the site's own address
```

Pattern: `/^the static site's feed and sitemap should use the site's own address$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-s-feed-and-sitemap-should-use-the-site-s-own-address

### Then the static site page should have its own canonical address

The current page names itself as its canonical address (<link rel="canonical">, jekyll-seo-tag's), on the site's own address: "/index.html" and "/" count as one.

```gherkin
Then the static site page should have its own canonical address
And the static site page should have its own canonical address
Then the static site page should have its own canonical address
And the static site page should have its own canonical address
* the static site page should have its own canonical address
```

Pattern: `/^the static site page should have its own canonical address$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-page-should-have-its-own-canonical-address

### Then the static site post should carry structured data of type "BlogPosting"

The current page carries structured data (JSON-LD, jekyll-seo-tag's) of this type.

```gherkin
Then the static site post should carry structured data of type "BlogPosting"
And the static site page should carry structured data of type "WebPage"
Then the static site page should carry structured data of type "WebSite"
And the static site post should carry structured data of type "BlogPosting"
* the static site page should carry structured data of type "WebPage"
```

Pattern: `/^the static site (?:page|post) should carry structured data of type "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-post-should-carry-structured-data-of-type

### Then every internal link of the static site should answer 200, skipping off-site and fragment-only links

Crawl the site from its home page and the current page, through its pages, its feed and its sitemap (when it has them), and request every internal link and asset they carry (a, link, script, img, source, iframe: href, src, srcset): each must answer 200 (after redirects). Not followed, and counted in the report: links to another address (the outside-request step's job), fragment-only links ("#top"), and mailto:, tel:, javascript: and data: links. The crawl reads at most worldParameters.staticSite.crawl.maxPages pages (200) in at most .seconds (120): what is left when a cap is reached is reported, not failed.

```gherkin
Then every internal link of the static site should answer 200, skipping off-site and fragment-only links
And every internal link of the static site should answer 200, skipping off-site and fragment-only links
Then every internal link of the static site should answer 200, skipping off-site and fragment-only links
And every internal link of the static site should answer 200, skipping off-site and fragment-only links
* every internal link of the static site should answer 200, skipping off-site and fragment-only links
```

Pattern: `/^every internal link of the static site should answer 200, skipping off-site and fragment-only links$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-every-internal-link-of-the-static-site-should-answer-200-skipping-off-site-

### Then the static site should make no outside requests

The pages the browser opened in this scenario sent no request outside the site's own address: no web font, script, picture or tracker from another site (data:, blob: and about: aside).

```gherkin
Then the static site should make no outside requests
And the static site should make no outside requests
Then the static site should make no outside requests
And the static site should make no outside requests
* the static site should make no outside requests
```

Pattern: `/^the static site should make no outside requests$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-should-make-no-outside-requests

### Then a missing static site address should answer 404 with the page "Page not found"

An address the site does not have answers 404 with the site's own not-found page (404.html), whose heading or title holds this text. The address is made up for the step.

```gherkin
Then a missing static site address should answer 404 with the page "Page not found"
And a missing static site address should answer 404 with the page "Page not found"
Then a missing static site address should answer 404 with the page "404"
And a missing static site address should answer 404 with the page "Not found"
* a missing static site address should answer 404 with the page "Page not found"
```

Pattern: `/^a missing static site address should answer 404 with the page "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-a-missing-static-site-address-should-answer-404-with-the-page

### Then the static site should list the posts "The first gale", "The swifts leave" and "A spring tide" in this order

The current page lists exactly these posts, in this order (newest first, as Jekyll sorts them): the titles of its post links (worldParameters.staticSite.selectors.postLink; minima's by default).

```gherkin
Then the static site should list the posts "The first gale", "The swifts leave" and "A spring tide" in this order
And the static site should list the posts "Curlews return" and "The first frost" in this order
Then the static site should list the post "The first frost"
And the static site should list the posts "A spring tide", "Curlews return" in this order
* the static site should list the posts "The swifts leave" and "A spring tide"
```

Pattern: `/^the static site should list the posts? ((?:"[^"]*"(?:, | and )?)+)(?: in this order)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-should-list-the-posts-and-in-this-order

### When I follow the static site's pager to older posts

Follow the pager to the next page of older posts (its rel="next" link) or back to newer ones (rel="prev"), and wait for that page.

```gherkin
When I follow the static site's pager to older posts
And I follow the static site's pager to newer posts
When we follow the static site's pager to older posts
And we follow the static site's pager to newer posts
* I follow the static site's pager to older posts
```

Pattern: `/^(?:I|we) follow the static site's pager to (older|newer) posts$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/when-i-follow-the-static-site-s-pager-to-older-posts

### Then the static site's pager should say page 1 of 2

The pager says which page of the listing this is: "Page 2 of 2", "2 / 2" or "2 of 2" in its text.

```gherkin
Then the static site's pager should say page 1 of 2
And the static site's pager should say page 2 of 2
Then the static site's pager should say page 3 of 7
And the static site's pager should say page 1 of 1
* the static site's pager should say page 2 of 3
```

Pattern: `/^the static site's pager should say page (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-s-pager-should-say-page-1-of-2

### Then the static site should list 5 posts in all

The whole listing, from the home page along its pager, lists this many posts (each page read in a page of its own; the scenario's page stays where it is).

```gherkin
Then the static site should list 5 posts in all
And the static site should list 1 post in all
Then the static site should list 12 posts in all
And the static site should list 3 posts in all
* the static site should list 0 posts in all
```

Pattern: `/^the static site should list (\d+) posts? in all$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-should-list-5-posts-in-all

### When I open the static site post "The first frost"

Open a post from the listing on the current page, by its title, and wait for its page.

```gherkin
When I open the static site post "The first frost"
And I open the static site post "Curlews return"
When we open the static site post "A spring tide"
And we open the static site post "The first gale"
* I open the static site post "The swifts leave"
```

Pattern: `/^(?:I|we) open the static site post "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/when-i-open-the-static-site-post

### Then the static site post should be dated "2026-01-14"

The post on the current page is dated this day: its published time (jekyll-seo-tag's article:published_time, or the theme's <time datetime>), the date of its front matter or of its file name.

```gherkin
Then the static site post should be dated "2026-01-14"
And the static site post should be dated "2026-03-02"
Then the static site post should be dated "2026-10-23"
And the static site post should be dated "2026-05-19"
* the static site post should be dated "2026-08-07"
```

Pattern: `/^the static site post should be dated "(\d{4}-\d{2}-\d{2})"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-post-should-be-dated

### Then the static site should not publish the post "A note kept back"

A draft (_drafts/), a post dated in the future, or a post with published: false is nowhere on the site: not in any page of the listing, not in the feed, and (with its address) not answering there (404) and not in the sitemap.

```gherkin
Then the static site should not publish the post "A note kept back"
And the static site should not publish the draft "A draft about the heron"
Then the static site should not publish the future post "A note from the future" at "/2099/01/01/a-note-from-the-future/"
And the static site should not publish the post "A note kept back" at "/2026/11/05/a-note-kept-back/"
* the static site should not publish the draft "A draft about the heron" at "/2026/12/01/a-draft-about-the-heron/"
```

Pattern: `/^the static site should not publish the (post|draft|future post) "([^"]+)"(?: at "(\/[^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-should-not-publish-the-post

### Then the static site should publish the post "The first frost" at "/2026/01/14/the-first-frost/"

A post is published: its address answers 200, a page of the listing lists it and the feed holds it.

```gherkin
Then the static site should publish the post "The first frost" at "/2026/01/14/the-first-frost/"
And the static site should publish the post "Curlews return" at "/2026/03/02/curlews-return/"
Then the static site should publish the post "A spring tide" at "/2026/05/19/spring-tide/"
And the static site should publish the post "The swifts leave" at "/2026/08/07/swifts-leave/"
* the static site should publish the post "The first gale" at "/2026/10/23/first-gale/"
```

Pattern: `/^the static site should publish the post "([^"]+)" at "(\/[^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/jekyll-step-definitions/then-the-static-site-should-publish-the-post-at
