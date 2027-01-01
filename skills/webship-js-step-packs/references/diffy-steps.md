# @webship-js/diffy-steps

> Source: @webship-js/diffy-steps 2.1.4 (npm, MIT), https://github.com/webship/diffy-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I resize window to "1200"
- Then I take screenshot
- Then I take screenshots for all breakpoints
- Then send the screenshots for visual comparison with name "baseline"
- Then create a visual comparison
- Then create a visual comparison with name "release-2.0"
- Then create a visual screenshot from the "production" environment
- Then create a visual screenshot from the custom environment "https://stage.example.org"
- Then visually compare "prod" with "stage"
- Then upload the folder "./screenshots/baseline" for visual comparison as "baseline"
- Then wait for the visual comparison to complete
- Then wait for the visual screenshots to complete
- Then the visual comparison should have changes
- Then the visual comparison should have at most "0" percent of pages changed
- Then set the last visual screenshots as the baseline
- Given the visual comparison project is reachable

Diffy-specific Cucumber step definitions plugin for webship-js — visual-regression testing for any site via the Diffy REST API (Playwright + Cucumber).

- Install: `npm install --save-dev @webship-js/diffy-steps`
- npm: https://www.npmjs.com/package/@webship-js/diffy-steps
- Source: https://github.com/webship/diffy-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions
- Load it: add `'node_modules/@webship-js/diffy-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (16)

### When I resize window to "1200"

Resize the browser viewport to a breakpoint width, so a page is laid out at that width. The height is DIFFY_WINDOW_HEIGHT.

```gherkin
When I resize window to "1200"
When we resize window to "640"
When I resize window to "320"
When we resize window to "768"
When I resize window to "1024"
When we resize window to "1440"
```

Pattern: `/^(I |we )*resize window to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/when-i-resize-window-to

### Then I take screenshot

Capture a full-page screenshot of the current page at the current viewport width. The page is settled first and animations are stopped. The image is kept in memory (and in DIFFY_SCREENSHOTS_DIR when set) until "send screenshots to diffy with name" uploads the batch. Taking the same page at the same width again replaces the earlier image.

```gherkin
Then I take screenshot
Then we take screenshot
And I take screenshot
And we take screenshot
But I take screenshot
Then take screenshot
```

Pattern: `/^(I |we )*take screenshot$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-i-take-screenshot

### Then I take screenshots for all breakpoints

Resize to each configured breakpoint and capture the current page at each. The breakpoints come from DIFFY_BREAKPOINTS or worldParameters.diffy.breakpoints.

```gherkin
Then I take screenshots for all breakpoints
Then we take screenshots for all breakpoints
And I take screenshots for all breakpoints
And we take screenshots for all breakpoints
Then take screenshots for all breakpoints
And take screenshots for all breakpoints
```

Pattern: `/^(I |we )*take screenshots for all breakpoints$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-i-take-screenshots-for-all-breakpoints

### Then send the screenshots for visual comparison with name "baseline"

Upload the captured screenshots to Diffy as one named screenshot set. The set is marked as a functional-test upload, so the pages need not be in the project URL list (DIFFY_FUNCTIONAL_TEST=false turns that off). More than ten images are sent in batches. On success the captured screenshots, and the files this pack wrote to DIFFY_SCREENSHOTS_DIR, are cleared.

```gherkin
Then send the screenshots for visual comparison with name "baseline"
Then send the screenshots for visual comparison with name "changed"
Then send the screenshots for visual comparison with name "homepage-release-2.0"
Then send the screenshots for visual comparison with name "after-deploy"
Then send the screenshots for visual comparison with name "smoke-run"
Then send the screenshots for visual comparison with name "webship.co-prod"
```

Pattern: `/^(I |we )*send (?:the )?screenshots for visual comparison with name "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-send-the-screenshots-for-visual-comparison-with-name

### Then create a visual comparison

Compare the last two screenshot sets of this scenario in Diffy.

```gherkin
Then create a visual comparison
And create a visual comparison
Then I create a visual comparison
Then we create a visual comparison
And I create a visual comparison
And we create a visual comparison
```

Pattern: `/^(I |we )*create (?:a )?visual comparison$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-create-a-visual-comparison

### Then create a visual comparison with name "release-2.0"

Compare the last two screenshot sets of this scenario in Diffy and give the comparison a name, which Diffy shows in its list and in notifications.

```gherkin
Then create a visual comparison with name "release-2.0"
Then create a visual comparison with name "nightly"
Then create a visual comparison with name "smoke-run-42"
Then create a visual comparison with name "webship.co-regression"
Then create a visual comparison with name "before-vs-after"
Then create a visual comparison with name "homepage-baseline-vs-changed"
```

Pattern: `/^(I |we )*create (?:a )?visual comparison with name "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-create-a-visual-comparison-with-name

### Then create a visual screenshot from the "production" environment

Ask Diffy to capture the project's pages from one of the project's environments. Accepts short (prod, stage, dev) or long (production, staging, development) names, and "custom", which captures DIFFY_ENV1_URL.

```gherkin
Then create a visual screenshot from the "production" environment
Then create a visual screenshot from the "prod" environment
Then create a visual screenshot from the "staging" environment
Then create a visual screenshot from the "stage" environment
Then create a visual screenshot from the "development" environment
Then create a visual screenshot from the "dev" environment
```

Pattern: `/^(I |we )*create (?:a )?visual screenshot from (?:the )?"([^"]*)" environment$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-create-a-visual-screenshot-from-the-environment

### Then create a visual screenshot from the custom environment "https://stage.example.org"

Ask Diffy to capture the project's pages from a site at an address you give, the custom environment. The site must be reachable from Diffy.

```gherkin
Then create a visual screenshot from the custom environment "https://stage.example.org"
And create a visual screenshot from the custom environment "https://www.un.org"
Then I create a visual screenshot from the custom environment "https://pr-42.example.org"
Then we create a visual screenshot from the custom environment "https://example.org"
But I create a visual screenshot from the custom environment "https://example.net"
```

Pattern: `/^(I |we )*create (?:a )?visual screenshot from the custom environment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-create-a-visual-screenshot-from-the-custom-environment

### Then visually compare "prod" with "stage"

Let Diffy capture two environments of the project and compare them. The environments are prod, stage, dev, baseline and custom (long names work as well). For "custom" the address comes from DIFFY_ENV1_URL or DIFFY_ENV2_URL, with DIFFY_ENV1_USER and DIFFY_ENV1_PASS (or ENV2) for basic authentication. DIFFY_COMMIT_SHA is sent along for a GitHub check. An optional name labels the comparison.

```gherkin
Then visually compare "prod" with "stage"
Then visually compare "production" with "staging"
Then visually compare "prod" with "dev"
Then visually compare "stage" with "dev" with name "release-2.0"
Then visually compare "prod" with "baseline"
Then visually compare "baseline" with "custom"
```

Pattern: `/^(I |we )*visually compare "([^"]*)" with "([^"]*)"(?: with name "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-visually-compare-with

### Then upload the folder "./screenshots/baseline" for visual comparison as "baseline"

Upload every PNG and WebP image under a local folder as one named screenshot set, the way Diffy's own CLI does. The breakpoint is the width of the image, and the URL Diffy files it under comes from its path: "home/Page One.png" becomes "/home-page-one". The set is a functional-test upload.

```gherkin
Then upload the folder "./screenshots/baseline" for visual comparison as "baseline"
Then upload the folder "./screenshots/changed" for visual comparison as "changed"
Then upload the folder "./reports/screenshots" for visual comparison as "nightly"
Then upload the folder "/tmp/webship-shots" for visual comparison as "webship.co-snapshot"
Then upload the folder "./out/homepage" for visual comparison as "homepage-release-2.0"
Then upload the folder "./visual/before" for visual comparison as "before-deploy"
```

Pattern: `/^(I |we )*upload (?:the )?folder "([^"]*)" for visual comparison as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-upload-the-folder-for-visual-comparison-as

### Then wait for the visual comparison to complete

Wait until the last comparison created in this scenario is complete in Diffy. It polls every DIFFY_POLL_INTERVAL seconds, for at most DIFFY_MAX_WAIT seconds, and fails at once when Diffy stops the comparison. The result and the report link are added to the test report.

```gherkin
Then wait for the visual comparison to complete
And wait for the visual comparison to complete
Then I wait for the visual comparison to complete
Then we wait for the visual comparison to complete
And I wait for the visual comparison to complete
And we wait for the visual comparison to complete
```

Pattern: `/^(I |we )*wait for (?:the )?visual comparison to complete$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-wait-for-the-visual-comparison-to-complete

### Then wait for the visual screenshots to complete

Wait until the last screenshot set of this scenario is complete in Diffy. Needed after "create a visual screenshot from the ... environment", which only starts the capture; an uploaded set needs no waiting for. It polls every DIFFY_POLL_INTERVAL seconds, for at most DIFFY_MAX_WAIT seconds.

```gherkin
Then wait for the visual screenshots to complete
And wait for the visual screenshots to complete
Then I wait for the visual screenshots to complete
Then we wait for the visual screenshots to complete
And I wait for the visual screenshots to complete
But we wait for the visual screenshots to complete
```

Pattern: `/^(I |we )*wait for (?:the )?visual screenshots to complete$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-wait-for-the-visual-screenshots-to-complete

### Then the visual comparison should have changes

Assert that the last comparison found changes, or found none. "Changes" means Diffy reports a percentage of changed pages above zero, or any page with changed pixels. The comparison is waited for when no step has waited for it. A failure lists the changed pages and the report link.

```gherkin
Then the visual comparison should have changes
And the visual comparison should have changes
Then the visual comparison should not have changes
And the visual comparison should not have changes
But the visual comparison should not have changes
```

Pattern: `/^the visual comparison should( not)* have changes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-the-visual-comparison-should-have-changes

### Then the visual comparison should have at most "0" percent of pages changed

Assert that the share of pages that changed in the last comparison, as Diffy reports it in percent, is at most a number. Use "0" for no change at all. The comparison is waited for when no step has waited for it.

```gherkin
Then the visual comparison should have at most "0" percent of pages changed
And the visual comparison should have at most "5" percent of pages changed
Then the visual comparison should have at most "10" percent of pages changed
And the visual comparison should have at most "25" percent of pages changed
Then the visual comparison should have at most "100" percent of pages changed
```

Pattern: `/^the visual comparison should have at most "([^"]*)" percent of pages changed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-the-visual-comparison-should-have-at-most-percent-of-pages-changed

### Then set the last visual screenshots as the baseline

Make the last screenshot set of this scenario the baseline of the Diffy project, which "visually compare ... with "baseline"" compares against. This replaces the baseline the project had.

```gherkin
Then set the last visual screenshots as the baseline
And set the last visual screenshots as the baseline
Then I set the last visual screenshots as the baseline
Then we set the last visual screenshots as the baseline
And I set the last visual screenshots as the baseline
But we set the last visual screenshots as the baseline
```

Pattern: `/^(I |we )*set the last visual screenshots as the baseline$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/then-set-the-last-visual-screenshots-as-the-baseline

### Given the visual comparison project is reachable

Check that the Diffy API key, the account's API access and the project id work together, by reading the project. Put it first in a feature so a wrong key or project id fails with a hint before any capture is made.

```gherkin
Given the visual comparison project is reachable
Then the visual comparison project should be reachable
And the visual comparison project is reachable
And the visual comparison project should be reachable
But the visual comparison project is reachable
```

Pattern: `/^the visual comparison project (?:is|should be) reachable$/`

Docs: https://webship.co/docs/webship-js/2.0.x/diffy-step-definitions/given-the-visual-comparison-project-is-reachable
