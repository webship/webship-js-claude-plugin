# @webship-js/astro-steps

> Source: @webship-js/astro-steps 2.1.6 (npm, MIT), https://github.com/webship/astro-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see an optimized image
- Then every optimized image should have a width and a height
- Then every optimized image should load lazily
- Then the optimized image should offer the "avif" format
- Then every optimized image should be loaded
- Then the page should have 4 islands
- Then the "client:load" island should be hydrated
- Then I should see a navigation menu with the following links:
- Then all navigation links should resolve successfully
- Then the page should use view transitions
- When I click the link "About" without a full page reload
- When I go back without a full page reload
- Then the "astro:page-load" event should have fired
- Then the last transition should have gone "forward"
- Then the persistent elements should have been kept
- Then the "main" element should have a view transition
- Then the page should have a route announcer
- Then the route announcer should announce "About | Webship Test Site"
- Then the page "/about/" should be prefetched
- Then the page generator should start with "Astro"
- Then the page generator version should start with "7"
- Then the site should be a production build
- Then the page should not ship JavaScript
- Then the page should have scoped styles
- Then the 404 page should be available
- Then the sitemap should list "/about/"
- Then the RSS feed should be valid
- Then the RSS feed should list "The first post"
- Then the page title should end with "| Webship Test Site"

webship-js step pack for Astro sites: production build, islands, shipped JavaScript, view transitions, optimized images, scoped styles, the 404 page, the sitemap and the RSS feed.

- Install: `npm install --save-dev @webship-js/astro-steps`
- npm: https://www.npmjs.com/package/@webship-js/astro-steps
- Source: https://github.com/webship/astro-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions
- Load it: add `'node_modules/@webship-js/astro-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (29)

### Then I should see an optimized image

Assert the page has (or has not) an optimized image: an `<img>` served from `/_astro/`.

```gherkin
Then I should see an optimized image
Then we should see an optimized image
And I should not see an optimized image
Then should see an optimized image
And we should see an optimized image
```

Pattern: `/^(I |we )*should( not)* see an optimized image$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-i-should-see-an-optimized-image

### Then every optimized image should have a width and a height

Assert every optimized image has a width and a height, so the browser can reserve the space and the page does not jump while the image loads.

```gherkin
Then every optimized image should have a width and a height
And every optimized image should have a width and a height
But every optimized image should have a width and a height
Then all optimized images should have a width and a height
And every optimized image should have a width and a height
```

Pattern: `/^(?:every|all) optimized images? should have a width and a height$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-every-optimized-image-should-have-a-width-and-a-height

### Then every optimized image should load lazily

Assert every optimized image loads lazily (`loading="lazy"` and `decoding="async"`, the defaults of `<Image />` and `<Picture />`), except ones that opt out with `loading="eager"`, which the negative form finds.

```gherkin
Then every optimized image should load lazily
And every optimized image should load lazily
But every optimized image should not load lazily
Then all optimized images should load lazily
And every optimized image should load lazily
```

Pattern: `/^(?:every|all) optimized images? should( not)* load lazily$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-every-optimized-image-should-load-lazily

### Then the optimized image should offer the "avif" format

Assert the optimized images of the page offer (or do not offer) an image format: `<Picture formats={['avif', 'webp']} />` writes one `<source type="image/...">` per format.

```gherkin
Then the optimized image should offer the "avif" format
And the optimized image should offer the "webp" format
But the optimized image should not offer the "jpeg" format
Then optimized image should offer the "webp" format
And the optimized image should offer the "avif" format
```

Pattern: `/^(?:the )?optimized image should( not)* offer the "([^"]*)?" format$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-optimized-image-should-offer-the-format

### Then every optimized image should be loaded

Assert every optimized image has loaded in the browser (it is decoded and has a width). Lazy images load when they near the viewport, so scroll to them first.

```gherkin
Then every optimized image should be loaded
And every optimized image should be loaded
But every optimized image should not be loaded
Then all optimized images should be loaded
And every optimized image should be loaded
```

Pattern: `/^(?:every|all) optimized images? should( not)* be loaded$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-every-optimized-image-should-be-loaded

### Then the page should have 4 islands

Assert the page has a number of islands, or none. Islands are the `<astro-island>` elements of the page.

```gherkin
Then the page should have 4 islands
And the page should have 1 island
But the page should not have any islands
Then page should have 4 islands
And the page should not have any islands
```

Pattern: `/^(?:the )?page should (?:have (\d+) islands?|not have any islands)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-should-have-4-islands

### Then the "client:load" island should be hydrated

Assert the islands that use a client directive have (or have not) hydrated. A hydrated island has lost its `ssr` attribute. `client:load` hydrates at once, `client:idle` when the browser is idle, `client:visible` when the island scrolls into view, so the negative form proves the island waits.

```gherkin
Then the "client:load" island should be hydrated
And the "client:idle" island should be hydrated
But the "client:visible" island should not be hydrated
Then the "client:only" island should be hydrated
And the "client:visible" island should be hydrated
```

Pattern: `/^the "client:([a-z]+)" island should( not)* be hydrated$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-island-should-be-hydrated

### Then I should see a navigation menu with the following links:

Assert that the page's <nav> element contains (or does not contain) links with the given text. Optionally assert each link's href contains a given substring. A link whose whole text is the given text is preferred to one that only contains it, so "Blog" is the "Blog" link and not the site title "My Blog". The table has a `text` column and an optional `path` (or `href`) column; the examples below show the step line, the table follows it in the feature file.

```gherkin
Then I should see a navigation menu with the following links:
And we should see a navigation menu with the following links:
Then should see a navigation menu with the following links:
But I should not see a navigation menu with the following links:
And I should see a navigation menu with the following links:
```

Pattern: `/^(I |we )*should( not)* see a navigation menu with the following links:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-i-should-see-a-navigation-menu-with-the-following-links

### Then all navigation links should resolve successfully

Crawl every link inside the page's <nav> element and assert each one resolves with a non-error HTTP status. Skips mailto:, tel:, and fragment-only (#...) links, which aren't page navigations.

```gherkin
Then all navigation links should resolve successfully
And all navigation links should resolve successfully
But all navigation links should resolve successfully
Then all the navigation links should resolve successfully
And all navigation links should resolve
```

Pattern: `/^all (?:the )?navigation links should resolve(?: successfully)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-all-navigation-links-should-resolve-successfully

### Then the page should use view transitions

Assert the page uses (or does not use) view transitions: its layout has `<ClientRouter />`, which writes `<meta name="astro-view-transitions-enabled">`.

```gherkin
Then the page should use view transitions
And the page should use view transitions
But the page should not use view transitions
Then page should use view transitions
And the page should not use view transitions
```

Pattern: `/^(?:the )?page should( not)* use view transitions$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-should-use-view-transitions

### When I click the link "About" without a full page reload

Click an internal link by its visible text and assert the navigation was a client-side transition: the page is not loaded again and Astro fires `astro:page-load` for the new page. The step waits until the router has started, stamps a marker on `window` and on the elements that persist, and clicks.

```gherkin
When I click the link "About" without a full page reload
When we click the link "Blog" without a full page reload
And I click the link "Back to home" without a full page reload
When click the link "Contact" without a full page reload
When I click the link "Islands" without a full page reload
```

Pattern: `/^(I |we )*click the link "([^"]*)?" without a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/when-i-click-the-link-without-a-full-page-reload

### When I go back without a full page reload

Go back in the browser history and assert the previous page came back through the client router, not as a page load.

```gherkin
When I go back without a full page reload
When we go back without a full page reload
And I go back without a full page reload
When go back without a full page reload
And we go back without a full page reload
```

Pattern: `/^(I |we )*go back without a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/when-i-go-back-without-a-full-page-reload

### Then the "astro:page-load" event should have fired

Assert an event of Astro's client router has (or has not) fired in the current document. A client-side navigation keeps the record, a page load starts it again. `astro:page-load` fires on the first load and after every navigation, so a page without `<ClientRouter />` never fires it.

```gherkin
Then the "astro:page-load" event should have fired
And the "astro:after-swap" event should have fired
But the "astro:after-swap" event should not have fired
Then the "astro:before-swap" event should have fired
And the "astro:page-load" event should not have fired
```

Pattern: `/^the "([^"]+)" event should( not)* have fired$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-event-should-have-fired

### Then the last transition should have gone "forward"

Assert the view transition went in a direction: Astro sets `data-astro-transition` on the document while it swaps, "forward" for a link and "back" for the back button.

```gherkin
Then the last transition should have gone "forward"
And the last transition should have gone "back"
Then last transition should have gone "forward"
And the last transition should have gone "forward"
Then the last transition should have gone "back"
```

Pattern: `/^(?:the )?last transition should have gone "(forward|back)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-last-transition-should-have-gone

### Then the persistent elements should have been kept

Assert the elements that persist across navigation (`transition:persist`) were kept: after the last client-side navigation they are the same elements that were on the page before, not new copies, so their state (a playing video, an island's counter) is kept.

```gherkin
Then the persistent elements should have been kept
And the persistent elements should have been kept
But the persistent elements should not have been kept
Then persistent elements should have been kept
And the persistent elements should have been kept
```

Pattern: `/^(?:the )?persistent elements should( not)* have been kept$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-persistent-elements-should-have-been-kept

### Then the "main" element should have a view transition

Assert an element has (or has not) a view transition: `transition:animate` or `transition:name` puts `data-astro-transition-scope` on it.

```gherkin
Then the "main" element should have a view transition
And the "main" element should have a view transition
But the "footer" element should not have a view transition
Then the "header" element should not have a view transition
And the "main" element should have a view transition
```

Pattern: `/^the "([^"]*)?" element should( not)* have a view transition$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-element-should-have-a-view-transition

### Then the page should have a route announcer

Assert the page has (or has not) Astro's route announcer: the live region (`.astro-route-announcer`, `aria-live`) that tells screen readers about a navigation. Astro adds it after the first client-side navigation.

```gherkin
Then the page should have a route announcer
And the page should have a route announcer
But the page should not have a route announcer
Then page should have a route announcer
And the page should have a route announcer
```

Pattern: `/^(?:the )?page should( not)* have a route announcer$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-should-have-a-route-announcer

### Then the route announcer should announce "About | Webship Test Site"

Assert the route announcer has (or has not) announced a text after a navigation. Astro announces the title of the new page (else its h1, else its path).

```gherkin
Then the route announcer should announce "About | Webship Test Site"
And the route announcer should announce "Blog | Webship Test Site"
But the route announcer should not announce "Home | Webship Test Site"
Then route announcer should announce "Contact | Webship Test Site"
And the route announcer should announce "Islands | Webship Test Site"
```

Pattern: `/^(?:the )?route announcer should( not)* announce "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-route-announcer-should-announce

### Then the page "/about/" should be prefetched

Assert a page has (or has not) been prefetched by the current page. Astro prefetches a link on hover (and, with `data-astro-prefetch="viewport"`, when it is in the viewport) with `<link rel="prefetch" href="...">`, or with a `speculationrules` script where the browser supports it.

```gherkin
Then the page "/about/" should be prefetched
And the page "/blog/" should be prefetched
But the page "/contact/" should not be prefetched
Then page "/about/" should be prefetched
And the page "/about/" should not be prefetched
```

Pattern: `/^(?:the )?page "([^"]*)?" should( not)* be prefetched$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-should-be-prefetched

### Then the page generator should start with "Astro"

Assert what the page's generator meta tag says: the whole content ("be"), its start ("start with") or a part of it ("contain"), without regard to case. The name of the generator is a value of the step, so the same step tells a page of this site from a page another tool made.

```gherkin
Then the page generator should start with "Astro"
And the page generator should be "Astro v7.4.12"
And the page generator should contain "v7"
But the page generator should not start with "Hugo"
Then page generator should start with "Astro v7"
```

Pattern: `/^(?:the )?page generator should( not)* (be|start with|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-generator-should-start-with

### Then the page generator version should start with "7"

Assert the version the page was (or was not) generated by: the first number of the generator meta tag ("7.4.12" in "Astro v7.4.12"). "start with" matches whole parts from the start, so "7" and "7.4" match "7.4.12", but "4" and "7.1" do not. "be" wants the whole version.

```gherkin
Then the page generator version should start with "7"
Then the page generator version should be "7.4.12"
And the page generator version should start with "7.4"
But the page generator version should not start with "4"
Then page generator version should start with "7.4"
```

Pattern: `/^(?:the )?page generator version should( not)* (be|start with) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-generator-version-should-start-with

### Then the site should be a production build

Assert the page was (or was not) served by a production build. `astro dev` adds the dev toolbar (`astro-dev-toolbar`), the Vite client (`/@vite/client`) and `data-astro-source-file` attributes; `astro build` adds none of them.

```gherkin
Then the site should be a production build
And the site should be a production build
But the site should not be a production build
Then site should be a production build
Then the site should be served as a production build
```

Pattern: `/^(?:the )?site should( not)* be (?:served as )?a production build$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-site-should-be-a-production-build

### Then the page should not ship JavaScript

Assert the page does (or does not) ship JavaScript. Astro sends plain HTML unless the page uses a client directive, `<ClientRouter />` or a script, so a content page that ships none is as fast as static HTML. The step reads the HTML that the server sent, not the DOM after the scripts ran.

```gherkin
Then the page should not ship JavaScript
And the page should not ship JavaScript
But the page should ship JavaScript
Then page should not ship JavaScript
And the page should not ship any JavaScript
```

Pattern: `/^(?:the )?page should( not)* ship (?:any )?JavaScript$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-should-not-ship-javascript

### Then the page should have scoped styles

Assert the page has (or has not) scoped styles: Astro marks the elements of a component that has a `<style>` with `data-astro-cid-<hash>` and writes the rules against the same attribute.

```gherkin
Then the page should have scoped styles
And the page should have scoped styles
But the page should not have scoped styles
Then page should have scoped styles
And the page should have scoped styles
```

Pattern: `/^(?:the )?page should( not)* have scoped styles$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-should-have-scoped-styles

### Then the 404 page should be available

Assert the build has (or has not) a 404 page: `404.html` is served as HTML. Astro builds it from `src/pages/404.astro`.

```gherkin
Then the 404 page should be available
And the 404 page should be available
But the 404 page should not be available
Then 404 page should be available
And the 404 page should be available
```

Pattern: `/^(?:the )?404 page should( not)* be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-404-page-should-be-available

### Then the sitemap should list "/about/"

Assert the sitemap lists (or does not list) a path of the site. The step reads `sitemap-index.xml` and the sitemaps it points at, and compares the path of every address, so the `site` of the build does not matter.

```gherkin
Then the sitemap should list "/about/"
And the sitemap should list "/posts/first-post/"
But the sitemap should not list "/404/"
Then sitemap should list "/blog/"
And the sitemap should not list "/posts/draft-post/"
```

Pattern: `/^(?:the )?sitemap should( not)* list "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-sitemap-should-list

### Then the RSS feed should be valid

Assert an RSS feed is valid RSS 2.0: it answers 200, has a channel title and at least one item. The feed is `/rss.xml` unless a path is given.

```gherkin
Then the RSS feed should be valid
And the RSS feed should be valid
Then the RSS feed at "/blog/rss.xml" should be valid
Then RSS feed should be valid
And the RSS feed at "/rss.xml" should be valid
```

Pattern: `/^(?:the )?RSS feed(?: at "([^"]*)")? should be valid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-rss-feed-should-be-valid

### Then the RSS feed should list "The first post"

Assert an RSS feed lists (or does not list) an item by its title. The feed is `/rss.xml` unless a path is given.

```gherkin
Then the RSS feed should list "The first post"
And the RSS feed should list "The second post"
But the RSS feed should not list "A draft post"
Then the RSS feed at "/blog/rss.xml" should list "Hello"
Then RSS feed should list "The first post"
```

Pattern: `/^(?:the )?RSS feed(?: at "([^"]*)")? should( not)* list "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-rss-feed-should-list

### Then the page title should end with "| Webship Test Site"

Assert the document title does (or does not) end with a given suffix. Useful for Astro sites that append a site name to every page title (e.g. "Home | My Site").

```gherkin
Then the page title should end with "| Webship Test Site"
Then the page title should end with "| My Site"
And the page title should end with "Blog"
But the page title should not end with "| Draft"
Then page title should end with "Docs"
```

Pattern: `/^(?:the )?page title should( not)* end with "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/astro-step-definitions/then-the-page-title-should-end-with
