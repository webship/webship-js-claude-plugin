# Steps: scroll

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/scroll.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- And I scroll down
- And I scroll up
- When I scroll to top
- When I scroll to the bottom
- When I scroll to top of "#off-canvas"
- When I scroll to bottom of "#off-canvas"
- And I scroll right
- And I scroll left
- When I scroll to start
- When I scroll to the end
- When I scroll to start of "#off-canvas"
- When I scroll to end of "#off-canvas"

12 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### And I scroll down

Scrolls the page down by a custom number of pixels (default 350).

```gherkin
And I scroll down
When I scroll down 800
And we scroll down 500
When scrolling down 1200
Then we scroll down 200
```

Pattern: `/^(I scroll|we scroll|scrolling)? down(?: (\d+))?$/`

### And I scroll up

Scrolls the page up by a custom number of pixels (default 350).

```gherkin
And I scroll up
When I scroll up 1000
And we scroll up 300
When scrolling up 750
Then we scroll up 200
```

Pattern: `/^(I scroll|we scroll|scrolling)? up(?: (\d+))?$/`

### When I scroll to top

Scrolls to the very top of the current page.

```gherkin
When I scroll to top
And we scroll to the top
When scrolling to the top of the page
Then we scroll to the top of the page
When I scroll to the top
```

Pattern: `/^(I scroll|we scroll|scrolling)? to( the)* top( of the page)*$/`

### When I scroll to the bottom

Scrolls to the bottom of the current page.

```gherkin
When I scroll to the bottom
And we scroll to bottom
When scrolling to the bottom of the page
Then I scroll to the bottom of the page
When we scroll to the bottom
```

Pattern: `/^(I scroll|we scroll|scrolling)? to( the)* bottom( of the page)*$/`

### When I scroll to top of "#off-canvas"

Scrolls to the top of a specific element identified by a CSS selector.

```gherkin
When I scroll to top of "#off-canvas"
And we scroll to top of "#sidebar"
When scrolling to top of "#main-container"
When I scroll to top of ".chat-history"
And we scroll to top of "#results"
```

Pattern: `/^(I scroll|we scroll|scrolling)? to top of "([^"]*)"$/`

### When I scroll to bottom of "#off-canvas"

Scrolls to the bottom of a specific element identified by a CSS selector.

```gherkin
When I scroll to bottom of "#off-canvas"
And we scroll to bottom of "#sidebar"
When scrolling to bottom of "#main-container"
When I scroll to bottom of ".chat-history"
And we scroll to bottom of "#results"
```

Pattern: `/^(I scroll|we scroll|scrolling)? to bottom of "([^"]*)"$/`

### And I scroll right

Scrolls the page right by a custom number of pixels (default 350).

```gherkin
And I scroll right
When I scroll right 1000
And we scroll right 300
When scrolling right 750
Then we scroll right 200
```

Pattern: `/^(I scroll|we scroll|scrolling)? right(?: (\d+))?$/`

### And I scroll left

Scrolls the page left by a custom number of pixels (default 350).

```gherkin
And I scroll left
When I scroll left 800
And we scroll left 500
When scrolling left 1200
Then we scroll left 200
```

Pattern: `/^(I scroll|we scroll|scrolling)? left(?: (\d+))?$/`

### When I scroll to start

Scrolls to the start (horizontal origin) of the page.

```gherkin
When I scroll to start
And we scroll to the start
When scrolling to the start of the page
Then I scroll to the start of the page
When we scroll to start
```

Pattern: `/^(I scroll|we scroll|scrolling)? to( the)* start( of the page)*$/`

### When I scroll to the end

Scrolls to the end (horizontal maximum) of the page.

```gherkin
When I scroll to the end
And we scroll to end
When scrolling to the end of the page
Then I scroll to the end of the page
When we scroll to the end
```

Pattern: `/^(I scroll|we scroll|scrolling)? to( the)* end( of the page)*$/`

### When I scroll to start of "#off-canvas"

Scrolls to the start of a specific element identified by a CSS selector.

```gherkin
When I scroll to start of "#off-canvas"
And we scroll to start of "#sidebar"
When scrolling to start of "#main-container"
When I scroll to start of ".carousel"
And we scroll to start of "#gallery"
```

Pattern: `/^(I scroll|we scroll|scrolling)? to start of "([^"]*)"$/`

### When I scroll to end of "#off-canvas"

Scrolls to the end of a specific element identified by a CSS selector.

```gherkin
When I scroll to end of "#off-canvas"
And we scroll to end of "#sidebar"
When scrolling to end of "#main-container"
When I scroll to end of ".carousel"
And we scroll to end of "#gallery"
```

Pattern: `/^(I scroll|we scroll|scrolling)? to end of "([^"]*)"$/`
