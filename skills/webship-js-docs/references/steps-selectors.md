# Steps: selectors

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/selectors.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I add "mobile logo" selector for "header img#logo" css selector
- When I add "page title" selector for "//h1[contains(@class,'page-header')]" xpath selector
- When I add selectors from "selectors.json" file
- Then I print css selectors
- Then I print xpath selectors
- Given I define css selectors:
- Given I define xpath selectors:
- Given I am viewing the site on a xl screen
- Then I see header above footer
- Then I see footer below header
- Then I see logo to the left of nav
- Then I see nav to the right of logo
- Then I see logo inside of header
- Then I see header outside of logo
- Then I see modal over content
- Then I see header not over content
- Then I see visible header
- Then I don't see modal
- Then I see search has focus
- When I move focus to "Title" field
- When I select all text in "Title" field
- When I select from 0 to 5 text in "Title" field
- When I select "title name" text in "Title" field
- When I click nav

24 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I add "mobile logo" selector for "header img#logo" css selector

Register a named CSS selector at runtime.

```gherkin
When I add "mobile logo" selector for "header img#logo" css selector
When I add "breadcrumb" selector for ".breadcrumb" css selector
When I add "breadcrumb first link" selector for ".breadcrumb li:nth-child(1) a" css selector
When I add "cta button" selector for ".cta .btn-primary" css selector
When I add "page header" selector for "header.page-header" css selector
When I add "main nav" selector for "nav[role='navigation']" css selector
```

Pattern: `/^(I |we )*add "([^"]*)" selector for "([^"]*)" css selector$/`

### When I add "page title" selector for "//h1[contains(@class,'page-header')]" xpath selector

Register a named XPath selector at runtime.

```gherkin
When I add "page title" selector for "//h1[contains(@class,'page-header')]" xpath selector
When I add "Dashboard" selector for "//*[@id='navbar-link-admin-dashboard']" xpath selector
When I add "Vertical orientation" selector for "//*[@id='navbar-item--2-tray']/div/div[2]/div/button" xpath selector
When I add "admin menu" selector for "//nav[contains(@class,'admin-menu')]" xpath selector
When I add "first table row" selector for "//table/tbody/tr[1]" xpath selector
When I add "active tab" selector for "//li[contains(@class,'active')]/a" xpath selector
```

Pattern: `/^(I |we )*add "([^"]*)" selector for "([^"]*)" xpath selector$/`

### When I add selectors from "selectors.json" file

Load CSS and XPath selectors from a JSON file. The file is looked for in the folder of worldParameters.selectors.filesPath (default ./tests/selectors/) first, then as written from the project root.

```gherkin
When I add selectors from "selectors.json" file
When I add selectors from "admin-selectors.json" file
When I add selectors from "frontend.json" file
When I add selectors from "theme-selectors.json" file
When I add selectors from "components.json" file
When we add selectors from "shared.json" file
```

Pattern: `/^(I |we )*add selectors from "([^"]*)" file$/`

### Then I print css selectors

Print all registered CSS selectors to console (debug/inspection).

```gherkin
Then I print css selectors
When I print css selectors
Then we print css selectors
When we print css selectors
Then print css selectors
When print css selectors
```

Pattern: `/^(I |we )*print css selectors$/`

### Then I print xpath selectors

Print all registered XPath selectors to console (debug/inspection).

```gherkin
Then I print xpath selectors
When I print xpath selectors
Then we print xpath selectors
When we print xpath selectors
Then print xpath selectors
When print xpath selectors
```

Pattern: `/^(I |we )*print xpath selectors$/`

### Given I define css selectors:

Define named CSS selectors in bulk for the current scenario.

```gherkin
Given I define css selectors:
Given I define css selectors:
Given I define css selectors:
Given I define css selectors:
Given I define css selectors:
Given we define css selectors:
```

Pattern: `/^(I |we )*define css selectors:$/`

### Given I define xpath selectors:

Define named XPath selectors in bulk for the current scenario.

```gherkin
Given I define xpath selectors:
Given we define xpath selectors:
Given define xpath selectors:
And I define xpath selectors:
When I define xpath selectors:
Given I define xpath selectors:
```

Pattern: `/^(I |we )*define xpath selectors:$/`

### Given I am viewing the site on a xl screen

Resize viewport to a named breakpoint. The same registry as "I set the viewport to the "…" breakpoint" and the @mobile / @desktop tags: the built-in names below, replaced or extended by worldParameters.selectors.breakpoints, WEBSHIP_SELECTORS_BREAKPOINTS and "the following responsive breakpoints:". An unknown name fails with the list of the known ones.

```gherkin
Given I am viewing the site on a xl screen
Given I am viewing the site on a xs screen
Given I am viewing the site on a md screen
Given I am viewing the site on a "xl" screen
Given I am viewing the site on a lg device
Given I am viewing the site on a "sm" device
```

Pattern: `/^(I am |we are )?viewing the site on a (?:"([^"]+)"|([a-zA-Z0-9 _,]+)) (?:screen|device)$/`

### Then I see header above footer

Assert a subject locator is above one or more others (absolute page coordinates).

```gherkin
Then I see header above footer
Then I see logo above search
Then I see nav above content, footer
Then I see hero above sidebar and footer
Then I see top bar above nav, content and footer
Then I see heading above subline
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) above ([a-zA-Z0-9 ,\-]+)$/`

### Then I see footer below header

Assert a subject locator is below one or more others.

```gherkin
Then I see footer below header
Then I see content below nav
Then I see footer below header, nav and content
Then I see results below search
Then I see sidebar below hero
Then I see list below heading
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) below ([a-zA-Z0-9 ,\-]+)$/`

### Then I see logo to the left of nav

Assert a subject locator is to the left of one or more others.

```gherkin
Then I see logo to the left of nav
Then I see sidebar to left of content
Then I see search to the left of search button
Then I see menu to the left of cta
Then I see label to left of input
Then I see icon to the left of title
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) to (?:the )?left of ([a-zA-Z0-9 ,\-]+)$/`

### Then I see nav to the right of logo

Assert a subject locator is to the right of one or more others.

```gherkin
Then I see nav to the right of logo
Then I see content to right of sidebar
Then I see search button to the right of search
Then I see cta to the right of menu
Then I see input to right of label
Then I see title to the right of icon
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) to (?:the )?right of ([a-zA-Z0-9 ,\-]+)$/`

### Then I see logo inside of header

Assert a subject locator's bounding box is fully inside another's.

```gherkin
Then I see logo inside of header
Then I see nav inside of header
Then I see search inside of header
Then I see cta inside of hero
Then I see label inside of form
Then I see icon inside of button
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) inside of ([a-zA-Z0-9 ,\-]+)$/`

### Then I see header outside of logo

Assert a subject locator's bounding box fully contains another's.

```gherkin
Then I see header outside of logo
Then I see header outside of nav
Then I see hero outside of cta
Then I see form outside of label
Then I see button outside of icon
Then I see banner outside of title
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) outside of ([a-zA-Z0-9 ,\-]+)$/`

### Then I see modal over content

Assert a subject locator overlaps another via intersection and z-index: the two bounding boxes intersect and the z-index of the subject is not lower than the z-index of the other.

```gherkin
Then I see modal over content
Then I see dropdown over nav
Then I see tooltip over label
Then I see overlay over page
Then I see popup over hero
Then I see sticky header over content
```

Pattern: `/^(I |we )*see ((?:[a-zA-Z0-9 ,\-](?!not))+) over ([a-zA-Z0-9 ,\-]+)$/`

### Then I see header not over content

Assert a subject locator does NOT overlap another element.

```gherkin
Then I see header not over content
Then I see nav not over sidebar
Then I see footer not over content
Then I see logo not over search
Then I see sidebar not over footer
Then I see menu not over hero
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) not over ([a-zA-Z0-9 ,\-]+)$/`

### Then I see visible header

Assert one or more named locators are visible.

```gherkin
Then I see visible header
Then I see visible nav, footer
Then I see visible logo and search
Then I see visible cta
Then I see visible hero, content and sidebar
Then I see visible menu
```

Pattern: `/^(I |we )*see visible ([a-zA-Z0-9 ,\-]+)$/`

### Then I don't see modal

Assert one or more named locators are hidden.

```gherkin
Then I don't see modal
Then I don't see dropdown, tooltip
Then I don't see overlay
Then I don't see cookie banner
Then I don't see popup
Then I don't see notification
```

Pattern: `/^(I |we )*(don't|do not) see ([a-zA-Z0-9 ,\-]+)$/`

### Then I see search has focus

Assert a named locator has keyboard focus.

```gherkin
Then I see search has focus
Then I see email input has focus
Then we see submit button has focus
Then I see username has focus
Then I see password has focus
Then we see search button has focus
```

Pattern: `/^(I |we )*see ([a-zA-Z0-9 ,\-]+) has focus$/`

### When I move focus to "Title" field

Move keyboard focus to a field by label, name, or id.

```gherkin
When I move focus to "Title" field
When I move focus to "Body" field
When I move focus to "Email" field
When I move focus to "Search" field
When I move focus to "Username" field
When I move focus to "Password" field
```

Pattern: `/^(I |we )*move focus to "([^"]*)" field$/`

### When I select all text in "Title" field

Select all text inside a field by label, name, or id.

```gherkin
When I select all text in "Title" field
When I select all text in "Description" field
When I select all text in "Body" field
When I select all text in "Email" field
When I select all text in "Username" field
When I select all text in "Search" field
```

Pattern: `/^(I |we )*select all text in "([^"]*)" field$/`

### When I select from 0 to 5 text in "Title" field

Select a character range (from..to) inside a field.

```gherkin
When I select from 0 to 5 text in "Title" field
When I select from 0 to 10 text in "Body" field
When I select from 3 to 8 text in "Description" field
When I select from 0 to 5 text in "Email" field
When I select from 2 to 6 text in "Username" field
When we select from 0 to 4 text in "Name" field
```

Pattern: `/^(I |we )*select from (\d+) to (\d+) text in "([^"]*)" field$/`

### When I select "title name" text in "Title" field

Select a specific substring of text inside a field.

```gherkin
When I select "title name" text in "Title" field
When I select "some content" text in "Description" field
When I select "hello" text in "Body" field
When I select "admin" text in "Username" field
When I select "example" text in "Email" field
When we select "webship" text in "Search" field
```

Pattern: `/^(I |we )*select "([^"]*)" text in "([^"]*)" field$/`

### When I click nav

Click one or more named components — uses locator.click() which auto-scrolls.

```gherkin
When I click nav
When I click search button
When click cta
When I click on logo
When I click menu
When I click on submit button
```

Pattern: `/^(I |we )*click (?:on |a )?([a-zA-Z0-9 ,\-]+)$/`
