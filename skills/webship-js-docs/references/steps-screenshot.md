# Steps: screenshot

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/screenshot.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

6 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then I save screenshot

Save a screenshot at the current viewport size.

```gherkin
Then I save screenshot
When I save screenshot
Then save screenshot
Given I am on "/about-us"
When I go to homepage
Given I am on "/news"
```

Pattern: `/^(I |we )*save screenshot$/`

### Then I save fullscreen screenshot

Save a full-page screenshot (entire scrollable area).

```gherkin
Then I save fullscreen screenshot
When I save fullscreen screenshot
Then save fullscreen screenshot
Given I am on "/news"
Given I am on "/about-us"
Given I am on homepage
```

Pattern: `/^(I |we )*save fullscreen screenshot$/`

### Then I save 1440 x 900 screenshot

Resize the viewport to <width> x <height> then save a screenshot.

```gherkin
Then I save 1440 x 900 screenshot
Then I save 1200 x 800 screenshot
Then I save 375 x 667 screenshot
Then I save 768 x 1024 screenshot
Then I save 1920 x 1080 screenshot
Given I am on "/about-us"
```

Pattern: `/^(I |we )*save (\d+) x (\d+) screenshot$/`

### Then I save fullscreen 1440 x 900 screenshot

Resize the viewport to <width> x <height> then save a full-page screenshot.

```gherkin
Then I save fullscreen 1440 x 900 screenshot
Then I save fullscreen 1200 x 800 screenshot
Then I save fullscreen 375 x 667 screenshot
Then I save fullscreen 768 x 1024 screenshot
Then I save fullscreen 1920 x 1080 screenshot
Given I am on "/about-us"
```

Pattern: `/^(I |we )*save fullscreen (\d+) x (\d+) screenshot$/`

### Then I save screenshot with name "homepage.png"

Save a screenshot using an explicit filename (tokens supported). The step writes `<name>.png` and `<name>.html`; a name that already ends with `.png`, `.jpg`, `.jpeg` or `.html` keeps that one extension.

```gherkin
Then I save screenshot with name "homepage.png"
Then I save screenshot with name "webship-home"
Then I save screenshot with name "un-landing-{datetime}.png"
Then I save screenshot with name "about-us.png"
Then I save screenshot with name "{feature_file}_{step_line}"
Then I save screenshot with name "{url_path}.png"
```

Pattern: `/^(I |we )*save screenshot with name "([^"]*)"$/`

### Then I save fullscreen screenshot with name "homepage-full.png"

Save a full-page screenshot using an explicit filename (tokens supported). A name that already ends with `.png`, `.jpg`, `.jpeg` or `.html` keeps that one extension.

```gherkin
Then I save fullscreen screenshot with name "homepage-full.png"
Then I save fullscreen screenshot with name "webship-home-full"
Then I save fullscreen screenshot with name "news-{datetime}.png"
Then I save fullscreen screenshot with name "about-us-full.png"
Then I save fullscreen screenshot with name "{feature_file}_full.png"
Then I save fullscreen screenshot with name "{url_path}-full.png"
```

Pattern: `/^(I |we )*save fullscreen screenshot with name "([^"]*)"$/`
