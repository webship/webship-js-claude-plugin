# @webship-js/docusaurus-steps

> Source: @webship-js/docusaurus-steps 2.0.3 (npm, MIT), https://github.com/webship/docusaurus-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the blog should list the post "Version 2.0"
- Then the blog should list the posts "What Comes Next, Version 2.0"
- When I open the blog post "Version 2.0"
- Then the blog post should be tagged "Release"
- Then the blog post should be by "Alex Example"
- When I open the tag "Release"
- When I go to the older posts
- Then there should be no older posts
- Then the blog archive should list "Version 2.0"
- Then the RSS feed should list "Version 2.0"
- Then the sitemap should list "/docs/intro"
- Then I should see a "note" admonition
- Then I should see a "tip" admonition titled "Keep it short"
- Then the "danger" admonition should say "Never put a password or a key in a page."
- When I choose the "macOS" tab
- Then the "macOS" tab should be selected
- Then the selected tab should show "brew install example"
- Then the code block "example.config.js" should highlight the lines "2, 4-5"
- Then the code block "example.config.js" should show line numbers
- Then the code block "example.config.js" should be written in "js"
- When I copy the code block "example.config.js"
- Then the clipboard should hold the code of "example.config.js"
- When I expand the "Guides" category in the sidebar
- Then the "Getting Started" category in the sidebar should be expanded
- Then the active page in the sidebar should be "Installation"
- When I scroll to the heading "Links"
- Then the heading "Headings" should be in view
- When I click the anchor link of the heading "Getting help"
- Then the address should point to the heading "Getting help"
- Then the table of contents should highlight "Links"
- Then the next page should be "Configuration"
- Then there should be no previous page
- When I go to the next page
- Then the breadcrumbs should be "Home page, Guides, Writing Content"
- Then the page should have an edit link ending with "docs/intro.mdx"
- Then the page should show a version banner
- Then the version banner should link to "/docs/intro"
- Then the page should belong to the version "2.0"
- When I open the "Community" menu of the navbar
- When I choose "Support" in the "Community" menu of the navbar
- Then the "Community" menu of the navbar should list "Support, Forum"
- Then the version menu should show "2.0"
- When I open the navigation menu
- Then the navigation menu should be open
- When I go back to the main menu
- When I click the link "Installation" without a full page reload
- When I go back without a full page reload
- When I click "Installation" in the sidebar
- Then I should see "Installation" in the sidebar
- Then the navbar link "Blog" should be active
- Then the navbar link "Source" should open "https://example.com/source" in a new tab
- When I wait for the page to be ready
- Then I should see a hydrated page
- Then there should be no hydration errors
- Then the site should be served as a production build
- Then the page generator should contain "v3"
- Then the page generator version should start with "3"
- Then I should be on a 404 page
- Then the keyboard focus should be at the start of the page
- When I search for "firewall"
- Then the search should suggest "Behind a firewall"
- Then the search should find nothing
- When I open the search suggestion "Behind a firewall"
- When I open the page of all the search results
- Then the search results page should list "Behind a firewall"
- When I open the search result "Behind a firewall"
- Then the words "firewall" should be marked on the page
- Given the browser prefers a dark colour scheme
- When I switch the colour mode to "dark"
- Then the colour mode should be "dark"
- Then the colour mode should follow the system
- Then I should see the announcement bar
- When I close the announcement bar

Cucumber step definitions for documentation sites built with Docusaurus, a plugin for webship-js (Playwright and Cucumber): hydration and the production build, pages opened in the same document, the navbar with its menus, the version and language menus and the navigation menu of a narrow screen, the docs sidebar and its categories, the table of contents that follows the scroll, the next and previous pages, the breadcrumbs, the version banner, the edit link and the heading anchors, the colour mode and the announcement bar the browser remembers, the local search, the blog with its tags, archive, feeds and pages, tabs synced and remembered, admonitions and code blocks with their copy button, each step waiting on the site's own signals, never on a clock.

- Install: `npm install --save-dev @webship-js/docusaurus-steps`
- npm: https://www.npmjs.com/package/@webship-js/docusaurus-steps
- Source: https://github.com/webship/docusaurus-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/docusaurus-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (73)

### Then the blog should list the post "Version 2.0"

Assert the list page of the blog shown (the blog, a page of it, a tag, an author) lists (or does not list) a post, by its title.

```gherkin
Then the blog should list the post "Version 2.0"
And the blog should list the post "What Comes Next"
But the blog should not list the post "Version 1.0"
Then blog should list the post "Writing Better Guides"
And the blog should not list the post "Welcome to Example Docs"
```

Pattern: `/^(?:the )?blog should( not)* list the post "([^"]*)?"$/`

### Then the blog should list the posts "What Comes Next, Version 2.0"

Assert the posts of the list page shown, in order (a list: "What Comes Next, Version 2.0"): exactly those posts, newest first.

```gherkin
Then the blog should list the posts "What Comes Next, Version 2.0"
And the blog should list the posts "Writing Better Guides, Version 1.0"
Then blog should list the posts "Welcome to Example Docs"
And the blog should list the posts "What Comes Next and Version 2.0"
Then the blog should list the posts "Version 2.0, Version 1.0"
```

Pattern: `/^(?:the )?blog should list the posts "([^"]*)?"$/`

### When I open the blog post "Version 2.0"

Open a post from the list page shown, by its title: the post opens in the same document.

```gherkin
When I open the blog post "Version 2.0"
And I open the blog post "What Comes Next"
When we open the blog post "Writing Better Guides"
When open the blog post "Version 1.0"
And I open the blog post "Welcome to Example Docs"
```

Pattern: `/^(I |we )*open the blog post "([^"]*)?"$/`

### Then the blog post should be tagged "Release"

Assert the blog post shown carries (or does not carry) a tag.

```gherkin
Then the blog post should be tagged "Release"
And the blog post should be tagged "Community"
But the blog post should not be tagged "Guide"
Then blog post should be tagged "Release"
And the blog post should not be tagged "Community"
```

Pattern: `/^(?:the )?blog post should( not)* be tagged "([^"]*)?"$/`

### Then the blog post should be by "Alex Example"

Assert who wrote the blog post shown: one of its authors has the name.

```gherkin
Then the blog post should be by "Alex Example"
And the blog post should be by "Sam Example"
Then blog post should be by "Alex Example"
And the blog post should be written by "Sam Example"
Then the blog post should be written by "Alex Example"
```

Pattern: `/^(?:the )?blog post should be (?:written )?by "([^"]*)?"$/`

### When I open the tag "Release"

Open the page of a tag of the blog: from a post, from a list of posts or from the page of all the tags (whose links also show how many posts carry the tag). The page opens in the same document.

```gherkin
When I open the tag "Release"
And I open the tag "Community"
When we open the tag "Guide"
When open the tag "Release"
And I open the tag "Guide"
```

Pattern: `/^(I |we )*open the tag "([^"]*)?"$/`

### When I go to the older posts

Go to the older or the newer posts of a list page of the blog ("Older entries", "Newer entries"), or from a post to the older or the newer post ("Older post", "Newer post"). The page opens in the same document.

```gherkin
When I go to the older posts
And I go to the newer posts
When I go to the older post
When we go to the newer post
And I go to the older posts
```

Pattern: `/^(I |we )*go to the (older|newer) posts?$/`

### Then there should be no older posts

Assert the page of the blog has no link to older (or newer) posts: the last (or the first) page of a list, the oldest (or the newest) post.

```gherkin
Then there should be no older posts
And there should be no newer posts
Then there should be no newer post
And there should be no older post
But there should be no newer posts
```

Pattern: `/^there should be no (older|newer) posts?$/`

### Then the blog archive should list "Version 2.0"

Assert the archive of the blog (/blog/archive) lists a post, under a year when one is given: its links read "<date> - <title>".

```gherkin
Then the blog archive should list "Version 2.0"
And the blog archive should list "Welcome to Example Docs" under "2026"
Then blog archive should list "Writing Better Guides" under "2026"
And the blog archive should list "What Comes Next"
Then the blog archive should list "Version 1.0" under "2026"
```

Pattern: `/^(?:the )?blog archive should list "([^"]*)?"(?: under "([^"]*)?")?$/`

### Then the RSS feed should list "Version 2.0"

Assert the RSS or the Atom feed of the blog lists (or does not list) a post, by its title. The feed is the one the page links to (`<link rel="alternate">`), or the path given.

```gherkin
Then the RSS feed should list "Version 2.0"
And the Atom feed should list "What Comes Next"
Then the RSS feed at "/blog/rss.xml" should list "Welcome to Example Docs"
But the Atom feed at "/blog/atom.xml" should not list "Version 3.0"
And RSS feed should not list "Version 3.0"
```

Pattern: `/^(?:the )?(RSS|Atom) feed(?: at "([^"]*)")? should( not)* list "([^"]*)?"$/`

### Then the sitemap should list "/docs/intro"

Assert the sitemap of the site (/sitemap.xml, or the one given: each language writes its own, /fr/sitemap.xml) lists (or does not list) a page, by its path. The sitemap names each page by the site's url in the configuration, so only the path is compared.

```gherkin
Then the sitemap should list "/docs/intro"
And the sitemap should list "/blog/version-2-0"
But the sitemap should not list "/docs/no-such-page"
Then the sitemap at "/fr/sitemap.xml" should list "/fr/docs/intro"
And sitemap should list "/docs/1.0/intro"
```

Pattern: `/^(?:the )?sitemap(?: at "([^"]*)")? should( not)* list "([^"]*)?"$/`

### Then I should see a "note" admonition

Assert the page shows (or does not show) an admonition of a type: note, tip, info, warning, danger (or caution, the older name of a warning).

```gherkin
Then I should see a "note" admonition
And I should see a "danger" admonition
But I should not see a "caution" admonition
Then we should see an "info" admonition
And I should see a "warning" admonition
```

Pattern: `/^(I |we )*should( not)* see an? "(note|tip|info|warning|danger|caution)" admonition$/`

### Then I should see a "tip" admonition titled "Keep it short"

Assert the page shows an admonition of a type with a title: the word of its type ("note") unless the page gives it one ("Keep it short").

```gherkin
Then I should see a "tip" admonition titled "Keep it short"
And I should see a "danger" admonition titled "Do not publish secrets"
Then we should see a "note" admonition titled "note"
And I should see an "info" admonition titled "info"
Then I should see a "warning" admonition titled "warning"
```

Pattern: `/^(I |we )*should see an? "(note|tip|info|warning|danger|caution)" admonition titled "([^"]*)?"$/`

### Then the "danger" admonition should say "Never put a password or a key in a page."

Assert an admonition of a type says a text (a part of its content, case and spacing aside).

```gherkin
Then the "danger" admonition should say "Never put a password or a key in a page."
And the "note" admonition should say "Edit this page"
Then "tip" admonition should say "Short sentences"
And the "warning" admonition should say "gets the name of its file"
Then the "info" admonition should say "written in Markdown"
```

Pattern: `/^(?:the )?"(note|tip|info|warning|danger|caution)" admonition should say "([^"]*)?"$/`

### When I choose the "macOS" tab

Choose a tab, the way a person does, once the page has hydrated (a click on a tab before that is lost), and wait until the tab is selected in every group of tabs of the page that has it: tabs that share a group choose together, and the site remembers the choice of a group in this browser.

```gherkin
When I choose the "macOS" tab
And I choose the "TypeScript" tab
When we choose the "Windows" tab
When choose the "Linux" tab
And I choose the "JavaScript" tab
```

Pattern: `/^(I |we )*choose the "([^"]*)?" tab$/`

### Then the "macOS" tab should be selected

Assert a tab is (or is not) the selected one (`aria-selected="true"`): in the first group of tabs that has it, or in every group that has it (tabs of one group choose together; after a reload the site gives back the tab chosen last, once the page has hydrated).

```gherkin
Then the "macOS" tab should be selected
And the "macOS" tab should be selected in every group
But the "Linux" tab should not be selected
Then "TypeScript" tab should be selected
And the "Windows" tab should not be selected in every group
```

Pattern: `/^(?:the )?"([^"]*)?" tab should( not)* be selected( in every group)?$/`

### Then the selected tab should show "brew install example"

Assert the panel of the selected tab (in any group of tabs of the page) shows a text.

```gherkin
Then the selected tab should show "brew install example"
And the selected tab should show "const port: number = config.port;"
Then selected tab should show "winget install Example.Cli"
And the selected tab should show "Open Terminal"
Then the selected tab should show "curl -fsSL"
```

Pattern: `/^(?:the )?selected tab should show "([^"]*)?"$/`

### Then the code block "example.config.js" should highlight the lines "2, 4-5"

Assert the lines a code block highlights, by their numbers ("2, 4-5"): exactly those, from the lines given in its first line (```js {2,4-5}) or with `// highlight-next-line` comments.

```gherkin
Then the code block "example.config.js" should highlight the lines "2, 4-5"
And the code block "server.js" should highlight the line "2"
Then code block "example.config.js" should highlight the lines "2, 4 and 5"
And the code block "server.ts" should highlight the line "2"
Then the code block "example.config.js" should highlight the lines "2,4,5"
```

Pattern: `/^(?:the )?code block "([^"]*)?" should highlight the lines? "([^"]*)?"$/`

### Then the code block "example.config.js" should show line numbers

Assert a code block does (or does not) number its lines (`showLineNumbers` after the language).

```gherkin
Then the code block "example.config.js" should show line numbers
But the code block "server.js" should not show line numbers
Then code block "example.config.js" should show line numbers
And the code block "brew install example" should not show line numbers
And the code block "example.config.js" should show line numbers
```

Pattern: `/^(?:the )?code block "([^"]*)?" should( not)* show line numbers$/`

### Then the code block "example.config.js" should be written in "js"

Assert the language a code block is highlighted as (its class `language-<name>`).

```gherkin
Then the code block "example.config.js" should be written in "js"
And the code block "server.ts" should be written in "ts"
Then code block "brew install example" should be written in "bash"
And the code block "winget install" should be written in "powershell"
Then the code block "server.js" should be written in "js"
```

Pattern: `/^(?:the )?code block "([^"]*)?" should be written in "([^"]*)?"$/`

### When I copy the code block "example.config.js"

Copy the code of a code block with its copy button ("Copy code to clipboard"), and wait until the button says the code was copied. The browser is allowed to write to the clipboard first (Chromium).

```gherkin
When I copy the code block "example.config.js"
And I copy the code block "server.js"
When we copy the code block "brew install example"
When copy the code block "example.config.js"
And I copy the code block "curl -fsSL"
```

Pattern: `/^(I |we )*copy the code block "([^"]*)?"$/`

### Then the clipboard should hold the code of "example.config.js"

Assert what the page last wrote to the clipboard: the code of a code block (all its lines, as they are, without line numbers), or a text it contains. The copy is read from what the page handed the clipboard, which the pack records in every page of the run.

```gherkin
Then the clipboard should hold the code of "example.config.js"
And the clipboard should contain "module.exports = {"
Then clipboard should hold the code of "server.js"
And the clipboard should contain "port: 8080"
Then the clipboard should hold the code of "brew install example"
```

Pattern: `/^(?:the )?clipboard should (hold the code of|contain) "([^"]*)?"$/`

### When I expand the "Guides" category in the sidebar

Expand or collapse a category of the sidebar with its arrow button (its accessible name is "Expand sidebar category '<label>'" or "Collapse …"), and wait until the category has finished opening or closing (the sidebar animates the height of the list).

```gherkin
When I expand the "Guides" category in the sidebar
And I collapse the "Getting Started" category in the sidebar
When we expand the "Reference" category in the sidebar
When expand the "Guides" category in the sidebar
And I collapse the "Guides" category in the sidebar
```

Pattern: `/^(I |we )*(expand|collapse) the "([^"]*)?" category in the sidebar$/`

### Then the "Getting Started" category in the sidebar should be expanded

Assert a category of the sidebar is expanded (its pages shown) or collapsed. A category that holds the page shown is expanded when the page opens; the others follow `collapsed` in their _category_.json.

```gherkin
Then the "Getting Started" category in the sidebar should be expanded
And the "Guides" category in the sidebar should be collapsed
Then "Reference" category in the sidebar should be collapsed
But the "Guides" category in the sidebar should be expanded
And the "Getting Started" category in the sidebar should be collapsed
```

Pattern: `/^(?:the )?"([^"]*)?" category in the sidebar should be (expanded|collapsed)$/`

### Then the active page in the sidebar should be "Installation"

Assert which page the sidebar marks as the one shown: its link has `aria-current="page"` (and the class `menu__link--active`).

```gherkin
Then the active page in the sidebar should be "Installation"
And the active page in the sidebar should be "Writing Content"
Then active page in the sidebar should be "Introduction"
And the active page in the sidebar should be "Configuration"
Then the active page in the sidebar should be "Deployment"
```

Pattern: `/^(?:the )?active page in the sidebar should be "([^"]*)?"$/`

### When I scroll to the heading "Links"

Scroll down (or up) to a heading of the page, as a reader does, until the heading is at the top of the window, below the navbar. The table of contents follows the scroll.

```gherkin
When I scroll to the heading "Links"
And I scroll to the heading "Tables"
When we scroll to the heading "Long pages"
When scroll to the heading "Headings"
And I scroll to the heading "Notes and warnings"
```

Pattern: `/^(I |we )*scroll to the heading "([^"]*)?"$/`

### Then the heading "Headings" should be in view

Assert a heading of the page is in the window, not hidden under the navbar that stays at the top.

```gherkin
Then the heading "Headings" should be in view
And the heading "Behind a firewall" should be in view
Then heading "Getting help" should be in view
But the heading "Links" should not be in view
And the heading "Tables" should be in view
```

Pattern: `/^(?:the )?heading "([^"]*)?" should( not)* be in view$/`

### When I click the anchor link of the heading "Getting help"

Click the anchor link of a heading (the "#" that shows when the pointer is on the heading; its accessible name is "Direct link to <heading>"), which puts the heading's address in the address bar and scrolls to it.

```gherkin
When I click the anchor link of the heading "Getting help"
And I click the anchor link of the heading "Download"
When we click the anchor link of the heading "Links"
When click the anchor link of the heading "Tables"
And I click the anchor link of the heading "Behind a firewall"
```

Pattern: `/^(I |we )*click the anchor link of the heading "([^"]*)?"$/`

### Then the address should point to the heading "Getting help"

Assert the address of the page points to a heading: its fragment is the heading's id (`#getting-help`), as after its anchor link was clicked or a link to it was opened.

```gherkin
Then the address should point to the heading "Getting help"
And the address should point to the heading "Behind a firewall"
Then address should point to the heading "Headings"
And the address should point to the heading "Download"
Then the address should point to the heading "Links"
```

Pattern: `/^(?:the )?address should point to the heading "([^"]*)?"$/`

### Then the table of contents should highlight "Links"

Assert which heading the table of contents marks as the one being read (`table-of-contents__link--active`); it follows the scroll of the page.

```gherkin
Then the table of contents should highlight "Links"
And the table of contents should highlight "Notes and warnings"
Then table of contents should highlight "Tables"
And the table of contents should highlight "Long pages"
Then the table of contents should highlight "Headings"
```

Pattern: `/^(?:the )?table of contents should highlight "([^"]*)?"$/`

### Then the next page should be "Configuration"

Assert the title the pager at the foot of a page of the docs gives the next or the previous page.

```gherkin
Then the next page should be "Configuration"
And the previous page should be "Getting Started"
Then next page should be "Installation"
And the previous page should be "Introduction"
Then the next page should be "Deployment"
```

Pattern: `/^(?:the )?(next|previous) page should be "([^"]*)?"$/`

### Then there should be no previous page

Assert the pager at the foot of a page of the docs has no link to the next (or the previous) page: the first and the last pages of a sidebar.

```gherkin
Then there should be no previous page
And there should be no next page
Then there should be no next page
But there should be no previous page
And there should be no previous page
```

Pattern: `/^there should be no (next|previous) page$/`

### When I go to the next page

Go to the next or the previous page with the pager at the foot of a page of the docs; the page opens in the same document.

```gherkin
When I go to the next page
And I go to the previous page
When we go to the next page
When go to the previous page
Then I go to the next page
```

Pattern: `/^(I |we )*go to the (next|previous) page$/`

### Then the breadcrumbs should be "Home page, Guides, Writing Content"

Assert the breadcrumbs above the title of a page of the docs, as a list read from the first crumb (the link to the home page, read by its accessible name, "Home page") to the page itself.

```gherkin
Then the breadcrumbs should be "Home page, Guides, Writing Content"
And the breadcrumbs should be "Home page, Introduction"
Then breadcrumbs should be "Home page, Getting Started, Installation"
And the breadcrumbs should be "Home page, Getting Started"
Then the breadcrumbs should be "Home page, Reference, FAQ"
```

Pattern: `/^(?:the )?breadcrumbs should be "([^"]*)?"$/`

### Then the page should have an edit link ending with "docs/intro.mdx"

Assert the page has an "Edit this page" link to an address, the whole of it ("to") or its end ("ending with"), or that it has none. The address is the editUrl of the site's configuration followed by the file of the page.

```gherkin
Then the page should have an edit link ending with "docs/intro.mdx"
And the page should have an edit link to "https://example.com/docs/edit/main/docs/intro.mdx"
Then page should have an edit link ending with "version-1.0/intro.mdx"
But the page should not have an edit link
And the page should have an edit link ending with "blog/2026-07-08-version-2-0.mdx"
```

Pattern: `/^(?:the )?page should (?:have an edit link (to|ending with) "([^"]*)?"|(not) have an edit link)$/`

### Then the page should show a version banner

Assert the page does (or does not) show a version banner: a page of an old version ("…which is no longer actively maintained.") or of the unreleased one ("This is unreleased documentation…") shows one above its title; a page of the latest version shows none.

```gherkin
Then the page should show a version banner
But the page should not show a version banner
Then page should show a version banner
And the page should not show a version banner
And the page should show a version banner
```

Pattern: `/^(?:the )?page should( not)* show a version banner$/`

### Then the version banner should link to "/docs/intro"

Assert the link of the version banner (to the same page in the latest version) leads to a path.

```gherkin
Then the version banner should link to "/docs/intro"
And the version banner should link to "/docs/getting-started/installation"
Then version banner should link to "/docs/intro"
And the version banner should link to "/fr/docs/intro"
Then the version banner should link to "/docs/guides/writing-content"
```

Pattern: `/^(?:the )?version banner should link to "([^"]*)?"$/`

### Then the page should belong to the version "2.0"

Assert which version of the docs the page belongs to, by its label: the badge above the title ("Version: 2.0"), or the version the page's metadata names ("current" for the unreleased version).

```gherkin
Then the page should belong to the version "2.0"
And the page should belong to the version "Next"
Then page should belong to the version "1.0"
And the page should belong to the version "2.0"
Then the page should belong to the version "1.0"
```

Pattern: `/^(?:the )?page should belong to the version "([^"]*)?"$/`

### When I open the "Community" menu of the navbar

Open a menu of the navbar, the way a person with a mouse does: the pointer on its label. The menu is named by its label, or is the version menu or the language menu. The step waits until its items are shown.

```gherkin
When I open the "Community" menu of the navbar
And I open the version menu
When we open the language menu
When open the "Community" menu of the navbar
And I open the "Community" menu of the navbar
```

Pattern: `/^(I |we )*open the (?:"([^"]*)?" menu of the navbar|(version|language) menu)$/`

### When I choose "Support" in the "Community" menu of the navbar

Open a menu of the navbar and choose one of its items: a page of the site opens in the same document; a version opens the same page in that version (or the first page of that version when the page is not in it); a language loads the same page of that language's site from the server.

```gherkin
When I choose "Support" in the "Community" menu of the navbar
And I choose "1.0" in the version menu
When I choose "Français" in the language menu
When we choose "Next" in the version menu
And I choose "English" in the language menu
```

Pattern: `/^(I |we )*choose "([^"]*)?" in the (?:"([^"]*)?" menu of the navbar|(version|language) menu)$/`

### Then the "Community" menu of the navbar should list "Support, Forum"

Assert a menu of the navbar lists (or does not list) one or more items, given as a list ("Next, 2.0 and 1.0"): each must be there, in that order; with "not", none of them may be there.

```gherkin
Then the "Community" menu of the navbar should list "Support, Forum"
And the version menu should list "Next, 2.0 and 1.0"
Then the language menu should list "English, Français"
But the version menu should not list "3.0"
And the "Community" menu of the navbar should not list "Docs"
```

Pattern: `/^(?:the )?(?:"([^"]*)?" menu of the navbar|(version|language) menu) should( not)* list "([^"]*)?"$/`

### Then the version menu should show "2.0"

Assert what the version menu or the language menu shows as its label: the version of the page (on a page of the docs; elsewhere the version last chosen) or the language of the page.

```gherkin
Then the version menu should show "2.0"
And the language menu should show "Français"
Then the version menu should show "1.0"
And version menu should show "Next"
Then the language menu should show "English"
```

Pattern: `/^(?:the )?(version|language) menu should show "([^"]*)?"$/`

### When I open the navigation menu

Open or close the navigation menu, the navbar folded into a panel at a narrow width (its button "Toggle navigation bar"; "Close navigation bar" inside the panel). On a page of the docs the panel opens on the sidebar of the docs, with "← Back to main menu" above it.

```gherkin
When I open the navigation menu
And I close the navigation menu
When we open the navigation menu
When open the navigation menu
Then I close the navigation menu
```

Pattern: `/^(I |we )*(open|close) the navigation menu$/`

### Then the navigation menu should be open

Assert the navigation menu (the navbar at a narrow width) is open or closed.

```gherkin
Then the navigation menu should be open
And the navigation menu should be closed
Then navigation menu should be open
But the navigation menu should be closed
And the navigation menu should be open
```

Pattern: `/^(?:the )?navigation menu should be (open|closed)$/`

### When I go back to the main menu

In the open navigation menu of a page of the docs, go from the sidebar of the docs back to the main menu (the links of the navbar), with its button "← Back to main menu".

```gherkin
When I go back to the main menu
And I go back to the main menu
When we go back to the main menu
When go back to the main menu
Then I go back to the main menu
```

Pattern: `/^(I |we )*go back to the main menu$/`

### When I click the link "Installation" without a full page reload

Click a link and assert the site opened its page in the same document, the way its router does once the page has hydrated: the address changes, the page is not loaded again from the server, and the step waits until the new page is shown and ready. The link is found by what a person reads (its text or its accessible name); the first visible one is clicked.

```gherkin
When I click the link "Installation" without a full page reload
And I click the link "Blog" without a full page reload
When we click the link "Older entries" without a full page reload
When click the link "Configuration" without a full page reload
And I click the link "Writing content" without a full page reload
```

Pattern: `/^(I |we )*click the link "([^"]*)?" without a full page reload$/`

### When I go back without a full page reload

Go back or forward in the browser's history, and assert the page came from the same document (the router keeps the earlier pages), then wait until it is shown and ready.

```gherkin
When I go back without a full page reload
And I go forward without a full page reload
When we go back without a full page reload
When go forward without a full page reload
Then I go back without a full page reload
```

Pattern: `/^(I |we )*go (back|forward) without a full page reload$/`

### When I click "Installation" in the sidebar

Click a link (or a button) in a named part of the page, and wait for what it does: another page, shown in the same document when it is the site's own, or a change on the page. The parts: the navbar, the navigation menu (the navbar at a narrow width), the sidebar, the table of contents, the breadcrumbs, the version banner, the announcement bar, the footer, the blog sidebar, the search results and the content.

```gherkin
When I click "Installation" in the sidebar
And I click "Blog" in the navbar
When I click "Links" in the table of contents
When we click "latest version" in the version banner
And I click "Support" in the footer
```

Pattern: `/^(I |we )*click "([^"]*)?" in the (navbar|navigation menu|sidebar|table of contents|breadcrumbs|version banner|announcement bar|footer|blog sidebar|search results|content)$/`

### Then I should see "Installation" in the sidebar

Assert a text is (or is not) shown in a named part of the page: the navbar, the navigation menu, the sidebar, the table of contents, the breadcrumbs, the version banner, the announcement bar, the footer, the blog sidebar, the search results or the content. Only what is visible counts: the items of a collapsed category are in the page but not shown.

```gherkin
Then I should see "Installation" in the sidebar
And I should see "Headings" in the table of contents
But I should not see "Deployment" in the sidebar
Then we should see "Version 2.0 is out." in the announcement bar
And I should see "no longer actively maintained" in the version banner
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)?" in the (navbar|navigation menu|sidebar|table of contents|breadcrumbs|version banner|announcement bar|footer|blog sidebar|search results|content)$/`

### Then the navbar link "Blog" should be active

Assert a link of the navbar is (or is not) marked as the active one: the site marks the item of the part of the site the page belongs to ("Docs" on a page of the docs, "Blog" on the blog) with `navbar__link--active` and `aria-current="page"`.

```gherkin
Then the navbar link "Blog" should be active
And the navbar link "Docs" should not be active
Then navbar link "Docs" should be active
But the navbar link "Blog" should not be active
And the navbar link "Docs" should be active
```

Pattern: `/^(?:the )?navbar link "([^"]*)?" should( not)* be active$/`

### Then the navbar link "Source" should open "https://example.com/source" in a new tab

Assert a link of the navbar (an item of the navbar or of one of its menus) leads to an address on another site and opens it in a new tab (`target="_blank"`), without following it.

```gherkin
Then the navbar link "Source" should open "https://example.com/source" in a new tab
And the navbar link "Forum" should open "https://example.com/forum" in a new tab
Then navbar link "Source" should open "https://example.com/source" in a new tab
And the navbar link "Source" should open "https://example.com/source" in a new tab
Then the navbar link "Forum" should open "https://example.com/forum" in a new tab
```

Pattern: `/^(?:the )?navbar link "([^"]*)?" should open "([^"]*)?" in a new tab$/`

### When I wait for the page to be ready

Wait until the page is ready, by the site's own signals: the document is loaded, the site has hydrated (`<html data-has-hydrated="true">`), no script of a page is still loading, the progress bar of a page change is gone and no request of the page is running, for a moment. Fails, saying what the page was still doing, when that takes too long. The steps of this pack already wait for it; this is the wait for a project's own steps.

```gherkin
When I wait for the page to be ready
And I wait for the page to be ready
When we wait for the page to be ready
Then I wait for the page to be ready
When wait for the page to be ready
```

Pattern: `/^(I |we )*wait for the page to be ready$/`

### Then I should see a hydrated page

Assert the site has (or has not) hydrated the page: its runtime sets `<html data-has-hydrated="true">` once React has taken the page over, and only then do the links open pages in the same document, the tabs answer and the stored choices (the colour mode, a tab) apply. The server's HTML says "false".

```gherkin
Then I should see a hydrated page
And we should see a hydrated page
But I should not see a hydrated page
Then should see a hydrated page
And I should see a hydrated page
```

Pattern: `/^(I |we )*should( not)* see a hydrated page$/`

### Then there should be no hydration errors

Assert the page hydrated without (or, to prove the check, with) hydration errors: React reports a mismatch between the server's HTML and the first render in the browser as an error (#418, #423, #425 in production), which the site's runtime writes to the console. The step waits for the page to be ready, then reads the errors recorded since the page opened.

```gherkin
Then there should be no hydration errors
And there should be no hydration errors
But there should be hydration errors
Then there should be hydration errors
And there should be hydration errors
```

Pattern: `/^there should be (no )?hydration errors$/`

### Then the site should be served as a production build

Assert the page is (or is not) served by a production build. A production build loads its code from /assets/js/ with a content hash in each name (`main.53b8df17.js`); the development server (`start`) loads `/main.js` with no hash, keeps a hot-reload connection open and sets a `webpackHotUpdate…` global.

```gherkin
Then the site should be served as a production build
And the site should be a production build
But the site should not be served as a production build
Then site should be a production build
And the site should be served as a production build
```

Pattern: `/^(?:the )?site should( not)* be (?:served as )?a production build$/`

### Then the page generator should contain "v3"

Assert what the page's generator meta tag says: the whole content ("be"), its start ("start with") or a part of it ("contain"), without regard to case. Its value names the tool that built the page, with its version.

```gherkin
Then the page generator should contain "v3"
And the page generator should contain "3.10"
But the page generator should not contain "v2"
Then page generator should contain "v3.10"
And the page generator should not start with "v"
```

Pattern: `/^(?:the )?page generator should( not)* (be|start with|contain) "([^"]*)"$/`

### Then the page generator version should start with "3"

Assert the version the page was (or was not) generated by: the first number of the generator meta tag ("3.10.2" in "<name> v3.10.2"). "start with" matches whole parts from the start, so "3" and "3.10" match "3.10.2", but "10" and "3.1" do not; "be" wants the whole version.

```gherkin
Then the page generator version should start with "3"
And the page generator version should start with "3.10"
But the page generator version should not start with "2"
Then page generator version should start with "3"
And the page generator version should be "3.10.2"
```

Pattern: `/^(?:the )?page generator version should( not)* (be|start with) "([^"]*)"$/`

### Then I should be on a 404 page

Assert the page is (or is not) the not-found page: the server answered its address with 404, or the router shows its not-found page for an address it has no route for (an `h1.hero__title` in <main>). The browser logs "Failed to load resource: … 404" for a page the server answers with 404: a scenario that opens one carries @js-off.

```gherkin
Then I should be on a 404 page
And we should be on a 404 page
But I should not be on a 404 page
Then should be on a 404 page
And I should be on a 404 page
```

Pattern: `/^(I |we )*should( not)* be on a 404 page$/`

### Then the keyboard focus should be at the start of the page

Assert where the keyboard focus is after a page change in the same document: the site moves it back to the start of the page (the region of the "Skip to main content" link), so a screen reader starts reading the new page from its top. On a page loaded from the server the focus is on the page itself.

```gherkin
Then the keyboard focus should be at the start of the page
And the keyboard focus should be at the start of the page
But the keyboard focus should not be at the start of the page
Then keyboard focus should be at the start of the page
And keyboard focus should not be at the start of the page
```

Pattern: `/^(?:the )?keyboard focus should( not)* be at the start of the page$/`

### When I search for "firewall"

Search the site: focus the search box of the navbar (which loads the index), wait until the index is in, type the words, and wait until the suggestions (or "No results") are shown under the box.

```gherkin
When I search for "firewall"
And I search for "version"
When we search for "installation"
When search for "nothing like this"
And I search for "port"
```

Pattern: `/^(I |we )*search for "([^"]*)?"$/`

### Then the search should suggest "Behind a firewall"

Assert the suggestions under the search box list (or do not list) a page or a heading: a suggestion whose title contains the text, case and spacing aside.

```gherkin
Then the search should suggest "Behind a firewall"
And the search should suggest "Version 2.0"
But the search should not suggest "Installation"
Then search should suggest "Check the installation"
And the search should not suggest "Version 3.0"
```

Pattern: `/^(?:the )?search should( not)* suggest "([^"]*)?"$/`

### Then the search should find nothing

Assert the search found nothing: the box shows "No results" under it.

```gherkin
Then the search should find nothing
And the search should find nothing
Then search should find nothing
But the search should find nothing
Then the search should find nothing
```

Pattern: `/^(?:the )?search should find nothing$/`

### When I open the search suggestion "Behind a firewall"

Open one of the suggestions under the search box (by a part of its title): its page opens in the same document, at the heading found, with the words of the search marked on it.

```gherkin
When I open the search suggestion "Behind a firewall"
And I open the search suggestion "Version 2.0"
When we open the search suggestion "Check the installation"
When open the search suggestion "Behind a firewall"
And I open the search suggestion "What Comes Next"
```

Pattern: `/^(I |we )*open the search suggestion "([^"]*)?"$/`

### When I open the page of all the search results

Open the page of all the results of the search ("See all results" under the suggestions), at /search?q=<words>.

```gherkin
When I open the page of all the search results
And I open the page of all the search results
When we open the page of all the search results
When open the page of all the search results
Then I open the page of all the search results
```

Pattern: `/^(I |we )*open the page of all the search results$/`

### Then the search results page should list "Behind a firewall"

Assert the page of all the search results (/search?q=…) lists (or does not list) a result whose title contains the text. The page loads the index itself; the step waits for its results.

```gherkin
Then the search results page should list "Behind a firewall"
And the search results page should list "Version 2.0"
But the search results page should not list "Installation"
Then search results page should list "Check the installation"
And the search results page should not list "FAQ"
```

Pattern: `/^(?:the )?search results page should( not)* list "([^"]*)?"$/`

### When I open the search result "Behind a firewall"

Open one of the results of the page of all the search results, by a part of its title: its page opens in the same document.

```gherkin
When I open the search result "Behind a firewall"
And I open the search result "Version 2.0"
When we open the search result "Check the installation"
When open the search result "Behind a firewall"
And I open the search result "What Comes Next"
```

Pattern: `/^(I |we )*open the search result "([^"]*)?"$/`

### Then the words "firewall" should be marked on the page

Assert the words of a search are (or are not) marked on the page a result opened (`<mark>` in the content), as the site does for a page opened from the search.

```gherkin
Then the words "firewall" should be marked on the page
And the words "version" should be marked on the page
But the words "firewall" should not be marked on the page
Then words "installation" should be marked on the page
And the words "port" should be marked on the page
```

Pattern: `/^(?:the )?words "([^"]*)?" should( not)* be marked on the page$/`

### Given the browser prefers a dark colour scheme

Tell the browser to prefer a light or a dark colour scheme, as an operating system set to it does: a site that follows the system's choice shows that one.

```gherkin
Given the browser prefers a dark colour scheme
And the browser prefers a light colour scheme
Given browser prefers a dark color scheme
When the browser prefers a light color scheme
Given the browser prefers a dark colour scheme
```

Pattern: `/^(?:the )?browser prefers a (light|dark) colou?r scheme$/`

### When I switch the colour mode to "dark"

Switch the colour mode with the colour button of the navbar to light, dark, or the system's ("system"): the button goes round the three, so the step clicks it until the page has the choice asked for.

```gherkin
When I switch the colour mode to "dark"
And I switch the colour mode to "light"
When we switch the color mode to "system"
When switch the colour mode to "dark"
And I switch the color mode to "light"
```

Pattern: `/^(I |we )*switch the colou?r mode to "(light|dark|system)"$/`

### Then the colour mode should be "dark"

Assert the colours the page shows: light or dark (`<html data-theme>`), whatever was chosen to get there.

```gherkin
Then the colour mode should be "dark"
And the colour mode should be "light"
Then color mode should be "dark"
And the color mode should be "light"
Then the colour mode should be "light"
```

Pattern: `/^(?:the )?colou?r mode should be "(light|dark)"$/`

### Then the colour mode should follow the system

Assert the colour mode follows (or does not follow) the system's choice: the page was given no choice of its own (`<html data-theme-choice="system">`).

```gherkin
Then the colour mode should follow the system
But the colour mode should not follow the system
Then color mode should follow the system
And the colour mode should follow the system
And the color mode should not follow the system
```

Pattern: `/^(?:the )?colou?r mode should( not)* follow the system$/`

### Then I should see the announcement bar

Assert the announcement bar at the top of the page is (or is not) shown. A closed bar stays closed in that browser, across pages and reloads.

```gherkin
Then I should see the announcement bar
But I should not see the announcement bar
Then we should see the announcement bar
And I should not see the announcement bar
Then should see the announcement bar
```

Pattern: `/^(I |we )*should( not)* see the announcement bar$/`

### When I close the announcement bar

Close the announcement bar with its close button, and wait until it is gone.

```gherkin
When I close the announcement bar
And I close the announcement bar
When we close the announcement bar
When close the announcement bar
Then I close the announcement bar
```

Pattern: `/^(I |we )*close the announcement bar$/`
