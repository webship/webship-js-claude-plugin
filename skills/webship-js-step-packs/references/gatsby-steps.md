# @webship-js/gatsby-steps

> Source: @webship-js/gatsby-steps 2.1.6 (npm, MIT), https://github.com/webship/gatsby-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see an optimized image
- Then the optimized image should be loaded
- Then the optimized image should offer the "avif" format
- Then the optimized image should have a placeholder
- Then the page-data for "/" should be available
- Then the 404 page should be available
- Then I should be on a 404 page
- Then I should be on the default 404 page
- Then the page title should be "Home | Gatsby Default Starter"
- When I click the link "Page 2" without a full page reload
- When I go back without a full page reload
- Then the page should have a route announcer
- Then the route announcer should announce "Hi from the second page"
- Then the page "/page-2/" should be prefetched
- Then the scroll position should be restored
- Then the page generator should start with "Gatsby"
- Then the page generator version should start with "5"
- Then the site should be a production build
- Then I should see a hydrated page
- Then there should be no hydration errors
- Then the page should be from the current build
- Then the page head should be set by the Head API
- Then the web app manifest should be valid
- Then I should see "Welcome to Gatsby!" without JavaScript

webship-js step pack for Gatsby sites: production build, hydration, client-side routing, route announcer, prefetching, scroll restoration, optimized images, page-data, the 404 page, the Head API and the web app manifest.

- Install: `npm install --save-dev @webship-js/gatsby-steps`
- npm: https://www.npmjs.com/package/@webship-js/gatsby-steps
- Source: https://github.com/webship/gatsby-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions
- Load it: add `'node_modules/@webship-js/gatsby-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (24)

### Then I should see an optimized image

Assert an optimized responsive image wrapper is (or is not) present on the page (gatsby-plugin-image renders a `<div data-gatsby-image-wrapper>` around every optimized image).

```gherkin
Then I should see an optimized image
Then we should see an optimized image
And I should not see an optimized image
Then should see an optimized image
And we should see an optimized image
```

Pattern: `/^(I |we )*should( not)* see an optimized image$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-i-should-see-an-optimized-image

### Then the optimized image should be loaded

Assert the first optimized image of the page is (or is not) loaded: the main image is decoded and shown (`opacity: 1`) and the placeholder has faded out. A lazy image further down the page is not loaded until the visitor scrolls to it, which the negative form proves.

```gherkin
Then the optimized image should be loaded
And the optimized image should be loaded
But the optimized image should not be loaded
Then optimized image should be loaded
And the optimized image should be loaded
```

Pattern: `/^(?:the )?optimized image should( not)* be loaded$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-optimized-image-should-be-loaded

### Then the optimized image should offer the "avif" format

Assert the first optimized image of the page does (or does not) offer an image format: gatsby-plugin-image lists one `<source type="image/...">` per format in the `formats` option (`avif`, `webp`; `auto` is the main image).

```gherkin
Then the optimized image should offer the "avif" format
And the optimized image should offer the "webp" format
But the optimized image should not offer the "jpeg" format
Then optimized image should offer the "webp" format
And the optimized image should offer the "avif" format
```

Pattern: `/^(?:the )?optimized image should( not)* offer the "([^"]*)?" format$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-optimized-image-should-offer-the-format

### Then the optimized image should have a placeholder

Assert the first optimized image of the page has (or has not) a placeholder: the blurred or dominant-colour image shown until the real one has loaded (`placeholder="blurred"`, `"dominantColor"`; `"none"` has none). gatsby-plugin-image writes a `[data-placeholder-image]` element for `"none"` too, an empty one: a placeholder counts when it shows something, an image (`blurred`, `tracedSVG`) or a background colour (`dominantColor`).

```gherkin
Then the optimized image should have a placeholder
And the optimized image should have a placeholder
But the optimized image should not have a placeholder
Then optimized image should have a placeholder
And the optimized image should have a placeholder
```

Pattern: `/^(?:the )?optimized image should( not)* have a placeholder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-optimized-image-should-have-a-placeholder

### Then the page-data for "/" should be available

Assert the page-data.json for a given path is (or is not) reachable, meaning the build produced page data for that route. The home page's page-data lives under the "index" segment (page-data/index/page-data.json), every other path under its trimmed slug (page-data/page-2/page-data.json). The file must be JSON, name the same path, and name the component of the page.

```gherkin
Then the page-data for "/" should be available
Then the page-data for "/page-2/" should be available
And the page-data for "/using-typescript/" should be available
Then the page-data for "/no-such-page/" should not be available
Then page-data for "/using-ssr/" should be available
```

Pattern: `/^(?:the )?page-data for "([^"]*)?" should( not)* be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-data-for-should-be-available

### Then the 404 page should be available

Assert the 404 page is (or is not) among the pages the build produced: `404.html` is served and its page-data exists.

```gherkin
Then the 404 page should be available
And the 404 page should be available
But the 404 page should not be available
Then 404 page should be available
And the 404 page should be available
```

Pattern: `/^(?:the )?404 page should( not)* be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-404-page-should-be-available

### Then I should be on a 404 page

Assert the current page is (or is not) a 404 page of the site: the address answers with the status 404 and the Gatsby 404 page is rendered and hydrated at it. It fails on the development 404 page that `gatsby develop` shows, which a production site never shows.

```gherkin
Then I should be on a 404 page
Then we should be on a 404 page
And I should not be on a 404 page
Then should be on a 404 page
And we should be on a 404 page
```

Pattern: `/^(I |we )*should( not)* be on a 404 page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-i-should-be-on-a-404-page

### Then I should be on the default 404 page

Assert the current page is (or is not) the starter's own 404 page, by its "404: Not Found" copy. It is specific to the copy of gatsby-starter-default; use "I should be on a 404 page" for a site with its own 404 page.

```gherkin
Then I should be on the default 404 page
Then we should be on the default 404 page
And I should not be on the default 404 page
Then should be on the default 404 page
And we should be on the default 404 page
```

Pattern: `/^(I |we )*should( not)* be on the default 404 page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-i-should-be-on-the-default-404-page

### Then the page title should be "Home | Gatsby Default Starter"

Assert the document title does (or does not) match exactly, as set by the `Head` export of the page (or react-helmet).

```gherkin
Then the page title should be "Home | Gatsby Default Starter"
Then the page title should be "404: Not Found | Gatsby Default Starter"
And the page title should not be "Page two"
Then the page title should be "Using TypeScript | Gatsby Default Starter"
Then page title should be "Page two | Gatsby Default Starter"
```

Pattern: `/^(?:the )?page title should( not)* be "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-title-should-be

### When I click the link "Page 2" without a full page reload

Click an internal `<Link>` by its visible text and assert the navigation was a client-side transition (no full page reload). The step waits for Gatsby to hydrate the page, scrolls the link into view and notes the scroll position (for "the scroll position should be restored"), stamps a marker on `window` and clicks. A full page reload clears the marker, a client-side navigation keeps it.

```gherkin
When I click the link "Page 2" without a full page reload
When we click the link "Go back to the homepage" without a full page reload
And I click the link "TypeScript" without a full page reload
When click the link "Continue to page two" without a full page reload
When I click the link "Gatsby Default Starter" without a full page reload
```

Pattern: `/^(I |we )*click the link "([^"]*)?" without a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/when-i-click-the-link-without-a-full-page-reload

### When I go back without a full page reload

Go back in the browser history and assert the previous page came back without a full page reload, as Gatsby's router handles it on `popstate`.

```gherkin
When I go back without a full page reload
When we go back without a full page reload
And I go back without a full page reload
When go back without a full page reload
And we go back without a full page reload
```

Pattern: `/^(I |we )*go back without a full page reload$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/when-i-go-back-without-a-full-page-reload

### Then the page should have a route announcer

Assert the page has (or has not) Gatsby's route announcer: the live region `#gatsby-announcer` that tells screen readers about client-side navigation.

```gherkin
Then the page should have a route announcer
And the page should have a route announcer
But the page should not have a route announcer
Then page should have a route announcer
And the page should have a route announcer
```

Pattern: `/^(?:the )?page should( not)* have a route announcer$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-should-have-a-route-announcer

### Then the route announcer should announce "Hi from the second page"

Assert the route announcer has (or has not) announced a page after a client-side navigation. Gatsby announces "Navigated to <name>", where the name is the text of the first h1 of the page, else the page title; give the name only.

```gherkin
Then the route announcer should announce "Hi from the second page"
And the route announcer should announce "Welcome to Gatsby!"
Then the route announcer should not announce "Page two"
Then route announcer should announce "A long page"
And the route announcer should announce "404: Not Found"
```

Pattern: `/^(?:the )?route announcer should( not)* announce "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-route-announcer-should-announce

### Then the page "/page-2/" should be prefetched

Assert the page-data of a route has (or has not) been prefetched by the current page. Gatsby prefetches the targets of links in the viewport and of links under the mouse, a few seconds after the page loads; the step looks for the `<link rel="prefetch">` tag or the request of the page-data file. Without a prefetch the negative form waits 4 seconds before it passes.

```gherkin
Then the page "/page-2/" should be prefetched
And the page "/using-typescript/" should be prefetched
But the page "/page-2/" should not be prefetched
Then page "/using-dsg/" should be prefetched
And the page "/" should be prefetched
```

Pattern: `/^(?:the )?page "([^"]*)?" should( not)* be prefetched$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-should-be-prefetched

### Then the scroll position should be restored

Assert the scroll position of the page was restored after going back. The position is noted by the last "click the link ... without a full page reload" step, Gatsby stores it in the session storage and puts it back when the visitor returns to the page.

```gherkin
Then the scroll position should be restored
And the scroll position should be restored
Then scroll position should be restored
But the scroll position should not be restored
And the scroll position should be restored
```

Pattern: `/^(?:the )?scroll position should( not)* be restored$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-scroll-position-should-be-restored

### Then the page generator should start with "Gatsby"

Assert what the page's generator meta tag says: the whole content ("be"), its start ("start with") or a part of it ("contain"), without regard to case. The name of the generator is a value of the step, so the same step tells a page of this site from a page another tool made.

```gherkin
Then the page generator should start with "Gatsby"
And the page generator should be "Gatsby 5.16.1"
And the page generator should contain "5.16"
But the page generator should not start with "Hugo"
Then page generator should start with "Gatsby 5"
```

Pattern: `/^(?:the )?page generator should( not)* (be|start with|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-generator-should-start-with

### Then the page generator version should start with "5"

Assert the version the page was (or was not) generated by: the first number of the generator meta tag ("5.16.1" in "Gatsby 5.16.1"). "start with" matches whole parts from the start, so "5" and "5.16" match "5.16.1", but "16" and "5.1" do not. "be" wants the whole version.

```gherkin
Then the page generator version should start with "5"
Then the page generator version should start with "5.16"
And the page generator version should be "5.16.1"
But the page generator version should not start with "4"
Then page generator version should start with "5"
```

Pattern: `/^(?:the )?page generator version should( not)* (be|start with) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-generator-version-should-start-with

### Then the site should be a production build

Assert the page was (or was not) served by a production build. A production build sets the build hash (`window.___webpackCompilationHash`) and loads hashed scripts; `gatsby develop` sets no hash and loads `socket.io.js` and unhashed bundles for hot reloading, which also keeps the page from going network-idle.

```gherkin
Then the site should be a production build
And the site should be a production build
But the site should not be a production build
Then site should be a production build
Then the site should be served as a production build
```

Pattern: `/^(?:the )?site should( not)* be (?:served as )?a production build$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-site-should-be-a-production-build

### Then I should see a hydrated page

Assert React has (or has not) hydrated the current page: it has attached to `#___gatsby` and to the page elements, so the links and the page scripts work. The server HTML alone does not count: it carries `#___gatsby` before any script has run.

```gherkin
Then I should see a hydrated page
Then we should see a hydrated page
And I should not see a hydrated page
Then should see a hydrated page
And we should see a hydrated page
```

Pattern: `/^(I |we )*should( not)* see a hydrated page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-i-should-see-a-hydrated-page

### Then there should be no hydration errors

Assert the page was hydrated without (or, to prove the check, with) hydration errors. React reports a mismatch between the HTML of the server and the first browser render as an error (#418, #423, #425 in production); the step waits for hydration, then reads the errors recorded since the scenario started.

```gherkin
Then there should be no hydration errors
And there should be no hydration errors
But there should be hydration errors
Then there should be no hydration errors
And there should be hydration errors
```

Pattern: `/^there should be (no )?hydration errors$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-there-should-be-no-hydration-errors

### Then the page should be from the current build

Assert the page does (or does not) come from the current build. Gatsby inlines the build hash in every page (`window.___webpackCompilationHash`) and publishes it as `page-data/app-data.json`; when the two differ, the page was served from an older deploy (a stale cache or a half-uploaded site) and Gatsby reloads it once.

```gherkin
Then the page should be from the current build
And the page should be from the current build
But the page should not be from the current build
Then page should be from the current build
And the page should be from the current build
```

Pattern: `/^(?:the )?page should( not)* be from the current build$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-should-be-from-the-current-build

### Then the page head should be set by the Head API

Assert the page head is (or is not) written by Gatsby's Head API: the tags that the `Head` export renders carry `data-gatsby-head="true"`, and Gatsby replaces them on every client-side navigation. Tags from react-helmet or a hand-written `<head>` do not carry it.

```gherkin
Then the page head should be set by the Head API
And the page head should be set by the Head API
But the page head should not be set by the Head API
Then page head should be set by the Head API
And the head should be set by the Head API
```

Pattern: `/^(?:the )?(?:page )?head should( not)* be set by the Head API$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-page-head-should-be-set-by-the-head-api

### Then the web app manifest should be valid

Assert the page links a valid web app manifest (gatsby-plugin-manifest): it is JSON, it has a name and a start URL, and every icon it lists is served as an image.

```gherkin
Then the web app manifest should be valid
And the web app manifest should be valid
Then web app manifest should be valid
And the manifest should be valid
Then we should see a valid web app manifest
```

Pattern: `/^(?:(?:I |we )*should see a valid web app manifest|(?:the )?(?:web app )?manifest should be valid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-the-web-app-manifest-should-be-valid

### Then I should see "Welcome to Gatsby!" without JavaScript

Assert a text is (or is not) in the page when JavaScript is turned off. The page is loaded again in a separate browser context without JavaScript, so the step sees what a search engine, a feed reader or a visitor whose scripts failed gets: the static HTML Gatsby rendered at build time (or on the server, for server-side rendered pages).

```gherkin
Then I should see "Welcome to Gatsby!" without JavaScript
Then we should see "Hi from the second page" without JavaScript
And I should not see "Rendered in the browser" without JavaScript
Then should see "Page two" without JavaScript
And we should see "A long page" without JavaScript
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" without JavaScript$/`

Docs: https://webship.co/docs/webship-js/2.0.x/gatsby-step-definitions/then-i-should-see-without-javascript
