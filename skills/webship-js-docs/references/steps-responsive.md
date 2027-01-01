# Steps: responsive

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/responsive.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the following responsive breakpoints:
- When I set the viewport to the "mobile" breakpoint
- When I set the viewport width to 1200
- When I set the viewport height to 800
- When I set the viewport to 1200 by 800
- Given I emulate "prefers-color-scheme: dark"
- When I stop emulating media

7 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given the following responsive breakpoints:

Add named breakpoints for the current scenario from a data table: one row per name, `| name | width | height |`. The names replace the sizes of the same names; every other breakpoint (built in or configured) stays.

```gherkin
Given the following responsive breakpoints:
Given the following responsive breakpoints:
And the following responsive breakpoints:
Given the following responsive breakpoints:
Given the following responsive breakpoints:
```

Pattern: `'the following responsive breakpoints:'`

### When I set the viewport to the "mobile" breakpoint

Resize the viewport to a named breakpoint.

```gherkin
When I set the viewport to the "mobile" breakpoint
When I set the viewport to the "tablet" breakpoint
And we set the viewport to the "desktop" breakpoint
When I set the viewport to the "xl" breakpoint
When I set the viewport to the "xxxl" breakpoint
```

Pattern: `/^(I |we )*set the viewport to the "([^"]*)" breakpoint$/`

### When I set the viewport width to 1200

Resize the viewport width while keeping the current height.

```gherkin
When I set the viewport width to 1200
When I set the viewport width to 375
And we set the viewport width to 1920
When I set the viewport width to 768
When I set the viewport width to 1024
```

Pattern: `/^(I |we )*set the viewport width to (\d+)$/`

### When I set the viewport height to 800

Resize the viewport height while keeping the current width.

```gherkin
When I set the viewport height to 800
When I set the viewport height to 1024
And we set the viewport height to 1080
When I set the viewport height to 667
When I set the viewport height to 900
```

Pattern: `/^(I |we )*set the viewport height to (\d+)$/`

### When I set the viewport to 1200 by 800

Resize the viewport to an explicit width-by-height pair.

```gherkin
When I set the viewport to 1200 by 800
When I set the viewport to 375 by 667
And we set the viewport to 1920 by 1080
When I set the viewport to 768 by 1024
When I set the viewport to 1024 by 768
```

Pattern: `/^(I |we )*set the viewport to (\d+) by (\d+)$/`

### Given I emulate "prefers-color-scheme: dark"

Emulate a media type or a media feature of the system of a visitor: the page then matches the CSS media queries (and `window.matchMedia()`) as if the visitor's system asked for it. "print" or "screen" set the media type; "prefers-color-scheme: dark|light|no-preference", "prefers-reduced-motion: reduce|no-preference", "prefers-contrast: more|no-preference" and "forced-colors: active|none" set a media feature. The parentheses of a media query may be kept: "(prefers-color-scheme: dark)".

```gherkin
Given I emulate "prefers-color-scheme: dark"
When I emulate "prefers-reduced-motion: reduce"
When I emulate "prefers-contrast: more"
Given I am on "/articles/sample-title"
And we emulate "forced-colors: active"
When I emulate "(prefers-color-scheme: light)"
```

Pattern: `/^(I |we )*emulate "([^"]*)"$/`

### When I stop emulating media

Stop every media emulation of the scenario: the page matches the media queries of the browser's own settings again (the screen media type, the colour scheme the browser was opened with).

```gherkin
When I stop emulating media
Given I emulate "print"
And we stop emulating media
When I emulate "prefers-color-scheme: dark"
Then I stop emulating media
```

Pattern: `/^(I |we )*stop emulating media$/`
