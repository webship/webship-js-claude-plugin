# Steps: input

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/input.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I hover over "#nav-products"
- When I move the pointer to "#cta"
- When I double-click on "#row-1"
- When I right-click on "#row-1"
- When I middle-click on "a.external"
- When I click on "#row-1" while holding "Shift"
- When I drag "#card-1" to "#column-done"
- When I set the viewport size to 1280x720
- When I tap on "#cta"

9 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I hover over "#nav-products"

Hover the mouse pointer over a CSS-addressed element.

```gherkin
When I hover over "#nav-products"
When I hover over ".tooltip-trigger"
And we hover over "[data-testid=user-menu]"
When I hover over "button.help"
When I hover over ".chart-bar:nth-child(3)"
```

Pattern: `/^(I |we )*hover over "([^"]*)"$/`

### When I move the pointer to "#cta"

Move the mouse pointer over a CSS-addressed element (alias for hover).

```gherkin
When I move the pointer to "#cta"
When we move the pointer to ".dropdown-trigger"
And I move the pointer to "[data-testid=avatar]"
When I move the pointer to "img.gallery-thumb"
When I move the pointer to ".legend-item"
```

Pattern: `/^(I |we )*move the pointer to "([^"]*)"$/`

### When I double-click on "#row-1"

Double-click on a CSS-addressed element.

```gherkin
When I double-click on "#row-1"
When I double click on ".file-tile"
And we double-click on "[data-testid=cell-A1]"
When I double-click on "img.editable"
When I double click on "td.editable-cell"
```

Pattern: `/^(I |we )*double[- ]click on "([^"]*)"$/`

### When I right-click on "#row-1"

Right-click (context menu) on a CSS-addressed element.

```gherkin
When I right-click on "#row-1"
When I right click on ".tree-node"
And we right-click on "[data-testid=image]"
When I right-click on "li.contact"
When I right click on "td.cell"
```

Pattern: `/^(I |we )*right[- ]click on "([^"]*)"$/`

### When I middle-click on "a.external"

Middle-click on a CSS-addressed element.

```gherkin
When I middle-click on "a.external"
When I middle click on "#tab-2"
And we middle-click on "[data-testid=link]"
When I middle-click on "li.bookmark"
When I middle click on "a.product-link"
```

Pattern: `/^(I |we )*middle[- ]click on "([^"]*)"$/`

### When I click on "#row-1" while holding "Shift"

Click on a CSS-addressed element while holding a modifier key.

```gherkin
When I click on "#row-1" while holding "Shift"
When I click on ".checkbox" while holding "Control"
And we click on "a.external" while holding "Meta"
When I click on ".item" while holding "Alt"
When I click on "#tab-2" while holding "Shift"
```

Pattern: `/^(I |we )*click on "([^"]*)" while holding "([^"]*)"$/`

### When I drag "#card-1" to "#column-done"

Drag a source element onto a target element.

```gherkin
When I drag "#card-1" to "#column-done"
When I drag ".file-tile" to "#trash"
And we drag "[data-testid=task-1]" to "[data-testid=in-progress]"
When I drag "#image" to "#canvas"
When I drag "li.draggable" to "ul.dropzone"
```

Pattern: `/^(I |we )*drag "([^"]*)" to "([^"]*)"$/`

### When I set the viewport size to 1280x720

Resize the browser viewport to a specific WxH.

```gherkin
When I set the viewport size to 1280x720
When I set the viewport size to 375x667
And we set the viewport size to 768x1024
When I set the viewport size to 1920x1080
When I set the viewport size to 320x568
```

Pattern: `/^(I |we )*set the viewport size to (\d+)x(\d+)$/`

### When I tap on "#cta"

Touch-tap a CSS-addressed element. A scenario tagged @touch opens with touch on, so the tap fires the touch events (touchstart, touchend) a mobile control listens to. Without touch the browser context cannot tap: the step clicks instead and says so once per scenario.

```gherkin
When I tap on "#cta"
When I tap on ".bottom-nav-item"
And we tap on "[data-testid=fab]"
When I tap on "button.menu"
When I tap on ".swipe-card"
```

Pattern: `/^(I |we )*tap on "([^"]*)"$/`
