# @webship-js/hugo-steps

> Source: @webship-js/hugo-steps 2.0.2 (npm, MIT), https://github.com/webship/hugo-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the main menu item "Posts"
- Then the main menu should list "Posts", "Tags" and "About"
- Then the list should show "Shortcodes" and "Fifth post"
- Then the list should show 2 pages
- When I go to page 2 of the list
- Then the list should be on page 2 of 3
- Then the page should be tagged "Testing" and "Release"
- When I open the tag "Testing"
- When I switch the language to "fr"
- Then the page should be offered in "fr"
- Then the old address "/old/second-post/" should lead to "/posts/second-post/"
- Then the page "/posts/first-post/" should be published
- Then the page should show the figure "The sample figure"
- Then the page should show highlighted code
- Then the missing page "/no-such-page/" should show the site's not-found page
- Then the 404 page should be available
- Then the sitemap should list "/posts/first-post/"
- Then the RSS feed should be valid
- Then the RSS feed should list "First post"
- Then the robots file should allow crawling

Cucumber step definitions for sites made with Hugo, the static site generator, a pack for webship-js (Playwright and Cucumber): the main menu, sections and their lists with pagination, tags and categories, the feed, the sitemap and the robots file, languages and the language switcher, aliases, drafts and future pages kept out, shortcode output (figure, highlighted code) and the not-found page.

- Install: `npm install --save-dev @webship-js/hugo-steps`
- npm: https://www.npmjs.com/package/@webship-js/hugo-steps
- Source: https://github.com/webship/hugo-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions
- Load it: add `'node_modules/@webship-js/hugo-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (20)

### When I open the main menu item "Posts"

Open an item of the site's main menu by its name, as a person clicks it.

```gherkin
When I open the main menu item "Posts"
When I open the main menu item "Tags"
And I open the main menu item "About"
When we open the main menu item "Articles"
* I open the main menu item "Posts"
```

Pattern: `/^(?:I|we) open the main menu item "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/when-i-open-the-main-menu-item

### Then the main menu should list "Posts", "Tags" and "About"

The site's main menu lists these items (their names, in any order), and every one of them leads to a page of the site.

```gherkin
Then the main menu should list "Posts", "Tags" and "About"
Then the main menu should list "Articles" and "À propos"
And the main menu should list "Posts"
Then the main menu should list "Tags" and "About"
* the main menu should list "Posts", "Tags" and "About"
```

Pattern: `/^the main menu should list ((?:"[^"]+"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-main-menu-should-list-and

### Then the list should show "Shortcodes" and "Fifth post"

The list shown (a section, a tag, a category, a page of results) shows these pages by their titles, or does not.

```gherkin
Then the list should show "Shortcodes" and "Fifth post"
Then the list should not show "Draft post"
And the list should show "First post"
Then the list should not show "Future post"
* the list should show "Fourth post", "Third post" and "Second post"
```

Pattern: `/^the list should( not)? show ((?:"[^"]+"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-list-should-show-and

### Then the list should show 2 pages

The list shown shows this many pages.

```gherkin
Then the list should show 2 pages
Then the list should show 1 page
And the list should show 2 pages
Then the list should show 4 pages
* the list should show 1 page
```

Pattern: `/^the list should show (\d+) pages?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-list-should-show-2-pages

### When I go to page 2 of the list

Go to a page of results of the list shown, with its pager.

```gherkin
When I go to page 2 of the list
When I go to page 1 of the list
And I go to page 3 of the list
When we go to page 2 of the list
* I go to page 2 of the list
```

Pattern: `/^(?:I|we) go to page (\d+) of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/when-i-go-to-page-2-of-the-list

### Then the list should be on page 2 of 3

The list shown is on this page of results, of so many.

```gherkin
Then the list should be on page 2 of 3
Then the list should be on page 1 of 3
And the list should be on page 3 of 3
Then the list should be on page 1 of 2
* the list should be on page 2 of 3
```

Pattern: `/^the list should be on page (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-list-should-be-on-page-2-of-3

### Then the page should be tagged "Testing" and "Release"

The page shown is tagged with these tags (the links to their pages), or filed in this category.

```gherkin
Then the page should be tagged "Testing" and "Release"
Then the page should be in the category "News"
And the page should be tagged "Release"
Then the page should be in the category "Guides"
* the page should be tagged "Testing"
```

Pattern: `/^the page should be (tagged|in the category) ((?:"[^"]+"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-page-should-be-tagged-and

### When I open the tag "Testing"

Open the page of a tag or a category from a page that links to it (its pill), as a person clicks it.

```gherkin
When I open the tag "Testing"
When I open the category "News"
And I open the tag "Release"
When we open the category "Guides"
* I open the tag "Testing"
```

Pattern: `/^(?:I|we) open the (tag|category) "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/when-i-open-the-tag

### When I switch the language to "fr"

Switch the page shown to another language with the site's language switcher (a link named by the language).

```gherkin
When I switch the language to "fr"
When I switch the language to "en"
And I switch the language to "fr"
When we switch the language to "en"
* I switch the language to "fr"
```

Pattern: `/^(?:I|we) switch the language to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/when-i-switch-the-language-to

### Then the page should be offered in "fr"

The page shown is offered in another language (its switcher links to its translation), or it is not.

```gherkin
Then the page should be offered in "fr"
Then the page should not be offered in "fr"
And the page should be offered in "en"
Then the page should not be offered in "de"
* the page should be offered in "fr"
```

Pattern: `/^the page should( not)? be offered in "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-page-should-be-offered-in

### Then the old address "/old/second-post/" should lead to "/posts/second-post/"

An old address of the site (an alias) leads the browser to the page's address now.

```gherkin
Then the old address "/old/second-post/" should lead to "/posts/second-post/"
Then the old address "/old/second-post/" should lead to "/posts/second-post/"
And the old address "/old/second-post/" should lead to "/posts/second-post/"
Then the old address "/old/second-post/" should lead to "/posts/second-post/"
* the old address "/old/second-post/" should lead to "/posts/second-post/"
```

Pattern: `/^the old address "([^"]+)" should lead to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-old-address-should-lead-to

### Then the page "/posts/first-post/" should be published

A page of the site is published (it answers with its page), or it is not (a draft, a page dated in the future, a page that was removed: the server answers 404).

```gherkin
Then the page "/posts/first-post/" should be published
Then the page "/posts/draft-post/" should not be published
And the page "/posts/future-post/" should not be published
Then the page "/about/" should be published
* the page "/fr/about/" should be published
```

Pattern: `/^the page "([^"]+)" should( not)? be published$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-page-should-be-published

### Then the page should show the figure "The sample figure"

The page shown has a figure with this caption, and its image loaded.

```gherkin
Then the page should show the figure "The sample figure"
Then the page should show the figure "The sample figure"
And the page should show the figure "The sample figure"
Then the page should show the figure "The sample figure"
* the page should show the figure "The sample figure"
```

Pattern: `/^the page should show the figure "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-page-should-show-the-figure

### Then the page should show highlighted code

The page shown has code highlighted in colour (the generator's highlighter wraps its words in styled spans).

```gherkin
Then the page should show highlighted code
And the page should show highlighted code
Then the page should show highlighted code
And the page should show highlighted code
* the page should show highlighted code
```

Pattern: `/^the page should show highlighted code$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-page-should-show-highlighted-code

### Then the missing page "/no-such-page/" should show the site's not-found page

A missing page of the site answers 404 with the site's own not-found page: its header and menu, and its message.

```gherkin
Then the missing page "/no-such-page/" should show the site's not-found page
Then the missing page "/posts/draft-post/" should show the site's not-found page
And the missing page "/fr/no-such-page/" should show the site's not-found page
Then the missing page "/old/" should show the site's not-found page
* the missing page "/no-such-page/" should show the site's not-found page
```

Pattern: `/^the missing page "([^"]+)" should show the site's not-found page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-missing-page-should-show-the-site-s-not-found-page

### Then the 404 page should be available

Assert the build has (or has not) a 404 page: `404.html` is served as HTML.

```gherkin
Then the 404 page should be available
Then 404 page should be available
And the 404 page should be available
Then the 404 page should not be available
* the 404 page should be available
```

Pattern: `/^(?:the )?404 page should( not)* be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-404-page-should-be-available

### Then the sitemap should list "/posts/first-post/"

Assert the sitemap lists (or does not list) a path of the site. The step reads `sitemap.xml` and, for a sitemap index, the sitemaps it points at, and compares the path of every address.

```gherkin
Then the sitemap should list "/posts/first-post/"
Then the sitemap should not list "/posts/draft-post/"
And sitemap should list "/fr/about/"
Then the sitemap should not list "/posts/future-post/"
* the sitemap should list "/about/"
```

Pattern: `/^(?:the )?sitemap should( not)* list "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-sitemap-should-list

### Then the RSS feed should be valid

The site's RSS feed (`/index.xml`, or the feed at the path given) is an RSS 2.0 feed with a channel.

```gherkin
Then the RSS feed should be valid
Then the RSS feed at "/posts/index.xml" should be valid
And RSS feed should be valid
Then the RSS feed at "/fr/index.xml" should be valid
* the RSS feed at "/tags/testing/index.xml" should be valid
```

Pattern: `/^(?:the )?RSS feed(?: at "([^"]*)")? should be valid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-rss-feed-should-be-valid

### Then the RSS feed should list "First post"

The site's RSS feed (`/index.xml`, or the feed at the path given) lists an item of this title, or does not.

```gherkin
Then the RSS feed should list "First post"
Then the RSS feed should not list "Draft post"
And the RSS feed at "/tags/release/index.xml" should list "Third post"
Then the RSS feed at "/fr/index.xml" should list "Premier article"
* the RSS feed should not list "Future post"
```

Pattern: `/^(?:the )?RSS feed(?: at "([^"]*)")? should( not)* list "([^"]*)?"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-rss-feed-should-list

### Then the robots file should allow crawling

The site's robots file (`/robots.txt`) lets crawlers in (or keeps them out), and points them to the sitemap.

```gherkin
Then the robots file should allow crawling
Then the robots file should not allow crawling
And the robots file should point to the sitemap
Then the robots file should point to the sitemap
* the robots file should allow crawling
```

Pattern: `/^the robots file should( not)? (allow crawling|point to the sitemap)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hugo-step-definitions/then-the-robots-file-should-allow-crawling
