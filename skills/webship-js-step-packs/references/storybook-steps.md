# @webship-js/storybook-steps

> Source: @webship-js/storybook-steps 2.0.1 (npm, MIT), https://github.com/webship/storybook-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the canvas should show "Save changes"
- Then the canvas should not show "Save changes"
- Then the canvas should have the button "Save changes"
- Then the canvas should not have the button "Close the alert"
- When I click the "Sign in" button in the canvas
- When I fill in "User name" with "editor" in the canvas
- Then the "Save changes" button in the canvas should be disabled
- Then the "Save changes" button in the canvas should have the style "background-color" of "rgb(22, 82, 160)"
- When I open the story in isolation
- Then the story "Primary" of "Button" should show in isolation
- Then the canvas should show the error "Couldn't find story matching"
- Then the canvas should show no error
- When I open the story id "components-button--nope"
- When I reload the story
- When I choose the background "dark" in the toolbar
- Then the canvas background should be "rgb(51, 51, 51)"
- Then the canvas should be 320 pixels wide
- When I turn on the "Outline tool" in the toolbar
- Then the "Outline tool" should be on in the toolbar
- Then the address should keep the global "backgrounds.value" as "dark"
- Then the docs page should have the title "Button"
- Then the docs page should show "A button for the one action a person takes next."
- Then the docs page should show the stories "Primary, Secondary, Danger, Disabled"
- Then the args table should list "label, variant, size, disabled, onClick"
- Then the args table should describe "label" as "The text on the button."
- When I show the code of the story "Primary" on the docs page
- Then the code on the docs page should contain "label=\"Delete\""
- Then the story index should hold 14 stories
- Then the story index should hold the story "Primary" of "Components/Button"
- Then the story index should not hold "Components/Modal"
- Then the story index should list the titles "Introduction, Components/Alert, Components/Badge, Components/Button, Forms/Login form"
- Then the workshop should be served from a static build
- Then every story should render without an error
- When I open the "Controls" panel
- Then the addon panel should have the tab "Accessibility"
- When I hide the addon panel
- Then the addon panel should be hidden
- When I set the control "label" to "Publish now"
- Then the control "label" should be "Publish now"
- Then the controls should be "label, variant, size, disabled, onClick"
- Then the control "label" should be required
- Then the control "variant" should offer "primary, secondary, danger"
- When I reset the controls
- Then the address should keep the arg "label" as "Publish now"
- Then the address should keep no args
- Then the actions should log "onClick"
- Then the actions should log nothing
- When I clear the actions
- Then the interactions should pass
- Then the interactions should list the step "Fill in the form"
- When I rerun the interactions
- Then the accessibility checks should find 0 violations
- Then the accessibility checks should report the violation "Color contrast"
- Given I open the component workshop
- When I open the story "Primary" of "Components/Button"
- When I open the docs page of "Components/Button"
- When I open the story "Primary" of "Button" with the args "label:Publish now"
- When I select the story "Secondary" of "Components/Button" in the sidebar
- When I select the docs page of "Components/Button" in the sidebar
- Then the story "Primary" of "Components/Button" should be open
- Then the sidebar should list "Button" under "Components"
- Then the sidebar should not list "Modal"
- Then the sidebar should list the entries "Docs, Primary, Secondary, Danger, Disabled" of "Components/Button"
- When I expand "Components/Alert" in the sidebar
- Then "Components/Alert" should be expanded in the sidebar
- Then "Components/Button" should have 4 stories
- When I search the sidebar for "badge"
- When I clear the sidebar search
- Then the sidebar search should find "Badge"
- Then the sidebar search should find nothing
- When I open the search result "Badge"
- Then the workshop title should be "Components / Button - Primary"

Cucumber step definitions for component workshops built with Storybook, a pack for webship-js (Playwright and Cucumber): the sidebar and its story tree, the search, opening a story or a docs page, the canvas frame and what a story renders in it, the controls that change a story's args, the actions log, the interactions of a play function, the accessibility checks, the toolbar (backgrounds, viewports, tools), the docs page with its args table and its code, and the story index of a static build, all waited on through the workshop's own signals.

- Install: `npm install --save-dev @webship-js/storybook-steps`
- npm: https://www.npmjs.com/package/@webship-js/storybook-steps
- Source: https://github.com/webship/storybook-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/storybook-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (72)

### Then the canvas should show "Save changes"

The canvas shows a text (the rendered story, or the docs page when one is open).

```gherkin
Then the canvas should show "Save changes"
And the canvas should show "Welcome, editor."
Then the canvas should show "The alert is closed."
And the canvas should show "Messages"
Then the canvas should show "Enter your user name and password."
```

Pattern: `/^the canvas should show "([^"]*)"$/`

### Then the canvas should not show "Save changes"

The canvas does not show a text (any more).

```gherkin
Then the canvas should not show "Save changes"
And the canvas should not show "Unsaved changes"
Then the canvas should not show "Welcome, editor."
But the canvas should not show "Enter your user name and password."
Then the canvas should not show "3"
```

Pattern: `/^the canvas should not show "([^"]*)"$/`

### Then the canvas should have the button "Save changes"

An element of the canvas with a role and a name (a button, a link, a heading, a text box, an alert…), visible.

```gherkin
Then the canvas should have the button "Save changes"
And the canvas should have the heading "Sign in"
Then the canvas should have the button "Close the alert"
And the canvas should have the textbox "User name"
Then the canvas should have the heading "Changes saved"
```

Pattern: `/^the canvas should have the (button|link|heading|textbox|checkbox|alert|status|img) "([^"]*)"$/`

### Then the canvas should not have the button "Close the alert"

No element of the canvas has this role and name.

```gherkin
Then the canvas should not have the button "Close the alert"
And the canvas should not have the heading "Changes saved"
Then the canvas should not have the button "Delete"
But the canvas should not have the link "Sign out"
Then the canvas should not have the heading "Unsaved changes"
```

Pattern: `/^the canvas should not have the (button|link|heading|textbox|checkbox|alert|status|img) "([^"]*)"$/`

### When I click the "Sign in" button in the canvas

Click a button (or a link) of the story in the canvas.

```gherkin
When I click the "Sign in" button in the canvas
And I click the "Close the alert" button in the canvas
When we click the "Save changes" button in the canvas
And I click the "Delete" button in the canvas
When I click the "Cancel" button in the canvas
```

Pattern: `/^(I |we )*click the "([^"]*)" (button|link) in the canvas$/`

### When I fill in "User name" with "editor" in the canvas

Type in a field of the story in the canvas, found by its label.

```gherkin
When I fill in "User name" with "editor" in the canvas
And I fill in "Password" with "a password" in the canvas
When we fill in "User name" with "administrator" in the canvas
And I fill in "Password" with "" in the canvas
When I fill in "User name" with "viewer" in the canvas
```

Pattern: `/^(I |we )*fill in "([^"]*)" with "([^"]*)" in the canvas$/`

### Then the "Save changes" button in the canvas should be disabled

Whether a button of the canvas can be pressed.

```gherkin
Then the "Save changes" button in the canvas should be disabled
And the "Save changes" button in the canvas should be enabled
Then the "Delete" button in the canvas should be enabled
And the "Sign in" button in the canvas should be enabled
Then the "Cancel" button in the canvas should be disabled
```

Pattern: `/^the "([^"]*)" button in the canvas should be (enabled|disabled)$/`

### Then the "Save changes" button in the canvas should have the style "background-color" of "rgb(22, 82, 160)"

A computed style of a button, a heading or a text of the canvas, as the browser reports it ("rgb(22, 82, 160)", "16px").

```gherkin
Then the "Save changes" button in the canvas should have the style "background-color" of "rgb(22, 82, 160)"
And the "Delete" button in the canvas should have the style "background-color" of "rgb(176, 32, 32)"
Then the "Save changes" button in the canvas should have the style "font-size" of "16px"
And the "Messages" text in the canvas should have the style "color" of "rgb(255, 255, 255)"
Then the "Sign in" heading in the canvas should have the style "font-weight" of "700"
```

Pattern: `/^the "([^"]*)" (button|heading|text) in the canvas should have the style "([^"]*)" of "([^"]*)"$/`

### When I open the story in isolation

Open the story that is open, in isolation: its own page (iframe.html) without the sidebar, the toolbar or the panel, as the "Open in isolation mode" tool does.

```gherkin
When I open the story in isolation
And I open the story in isolation
When we open the story in isolation
Then I open the story in isolation
And we open the story in isolation
```

Pattern: `/^(I |we )*open the story in isolation$/`

### Then the story "Primary" of "Button" should show in isolation

The story shows on its own page, without the manager.

```gherkin
Then the story "Primary" of "Button" should show in isolation
And the story "Signed In" of "Login form" should show in isolation
Then the story "Default" of "Badge" should show in isolation
And the story "Info" of "Alert" should show in isolation
Then the story "Danger" of "Components/Button" should show in isolation
```

Pattern: `/^the story "([^"]*)" of "([^"]*)" should show in isolation$/`

### Then the canvas should show the error "Couldn't find story matching"

The canvas shows the error display of the workshop: a story that does not exist, or one that threw while rendering.

```gherkin
Then the canvas should show the error "Couldn't find story matching"
And the canvas should show the error "components-button--nope"
Then the canvas should show the error "Couldn't find story"
And the canvas should show the error "failed to render"
Then the canvas should show the error "matching 'forms-login-form--gone'"
```

Pattern: `/^the canvas should show the error "([^"]*)"$/`

### Then the canvas should show no error

The canvas renders the story without the error display.

```gherkin
Then the canvas should show no error
And the canvas should show no error
Then the canvas should show no error
But the canvas should show no error
And the canvas should show no error
```

Pattern: `/^the canvas should show no error$/`

### When I open the story id "components-button--nope"

Open a story by an id that may not exist, to check the error display ("components-button--nope").

```gherkin
When I open the story id "components-button--nope"
And I open the story id "forms-login-form--gone"
When we open the story id "components-badge--default"
Given I open the story id "components-alert--info"
When I open the story id "nothing--here"
```

Pattern: `/^(I |we )*open the story id "([^"]*)"$/`

### When I reload the story

Reload the story with the toolbar's "Reload story" tool: it renders again, with its args kept and its play function run again.

```gherkin
When I reload the story
And I reload the story
When we reload the story
Then I reload the story
And we reload the story
```

Pattern: `/^(I |we )*reload the story$/`

### When I choose the background "dark" in the toolbar

Choose an option of a toolbar menu: a background of the canvas, a viewport size.

```gherkin
When I choose the background "dark" in the toolbar
And I choose the viewport "Small mobile" in the toolbar
When we choose the viewport "Tablet" in the toolbar
And I choose the background "light" in the toolbar
When I choose the viewport "Reset viewport" in the toolbar
```

Pattern: `/^(I |we )*choose the (background|viewport) "([^"]*)" in the toolbar$/`

### Then the canvas background should be "rgb(51, 51, 51)"

The background of the canvas, as the browser reports it.

```gherkin
Then the canvas background should be "rgb(51, 51, 51)"
And the canvas background should be "rgb(255, 255, 255)"
Then the canvas background should be "rgba(0, 0, 0, 0)"
And the canvas background should be "rgb(248, 248, 248)"
Then the canvas background should be "rgb(51, 51, 51)"
```

Pattern: `/^the canvas background should be "([^"]*)"$/`

### Then the canvas should be 320 pixels wide

The width (and height) of the canvas frame in CSS pixels, as a viewport sets it.

```gherkin
Then the canvas should be 320 pixels wide
And the canvas should be 320 by 568 pixels
Then the canvas should be 834 pixels wide
And the canvas should be 414 by 896 pixels
Then the canvas should be 1024 pixels wide
```

Pattern: `/^the canvas should be (\d+)(?: by (\d+))? pixels(?: wide)?$/`

### When I turn on the "Outline tool" in the toolbar

Turn a switch of the toolbar on or off: the grid, the outline, the measure.

```gherkin
When I turn on the "Outline tool" in the toolbar
And I turn off the "Outline tool" in the toolbar
When we turn on the "Grid visibility" in the toolbar
And I turn on the "Measure tool" in the toolbar
When I turn off the "Grid visibility" in the toolbar
```

Pattern: `/^(I |we )*turn (on|off) the "([^"]*)" in the toolbar$/`

### Then the "Outline tool" should be on in the toolbar

Whether a switch of the toolbar is on, or what a menu of the toolbar shows as chosen ("Preview background" shows "dark").

```gherkin
Then the "Outline tool" should be on in the toolbar
And the "Grid visibility" should be off in the toolbar
Then the "Preview background" should show "dark" in the toolbar
And the "Viewport size" should show "Small mobile" in the toolbar
Then the "Measure tool" should be off in the toolbar
```

Pattern: `/^the "([^"]*)" should (?:be (on|off)|show "([^"]*)") in the toolbar$/`

### Then the address should keep the global "backgrounds.value" as "dark"

The address of the workshop keeps a tool's choice in its globals ("backgrounds.value:dark", "outline:!true").

```gherkin
Then the address should keep the global "backgrounds.value" as "dark"
And the address should keep the global "viewport.value" as "mobile1"
Then the address should keep the global "outline" as "!true"
And the address should keep the global "grid" as "!true"
Then the address should keep the global "measureEnabled" as "!true"
```

Pattern: `/^the address should keep the global "([^"]*)" as "([^"]*)"$/`

### Then the docs page should have the title "Button"

The title (the first heading) of the open docs page.

```gherkin
Then the docs page should have the title "Button"
And the docs page should have the title "Component workshop"
Then the docs page should have the title "Login form"
And the docs page should have the title "Alert"
Then the docs page should have the title "Badge"
```

Pattern: `/^the docs page should have the title "([^"]*)"$/`

### Then the docs page should show "A button for the one action a person takes next."

The open docs page shows a text (a description, a paragraph of a docs file).

```gherkin
Then the docs page should show "A button for the one action a person takes next."
And the docs page should show "Open a story in the sidebar"
Then the docs page should show "A sign-in form that checks its own fields."
And the docs page should show "Stories"
Then the docs page should show "The text on the button."
```

Pattern: `/^the docs page should show "([^"]*)"$/`

### Then the docs page should show the stories "Primary, Secondary, Danger, Disabled"

The stories the docs page shows under "Stories", in their order (the first story shows on top without a heading).

```gherkin
Then the docs page should show the stories "Primary, Secondary, Danger, Disabled"
And the docs page should show the stories "Empty, Signed In, Missing Password"
Then the docs page should show the stories "Default, Empty, Low Contrast"
And the docs page should show the stories "Info, Success, Error, Dismissed"
Then the docs page should show the stories "Primary, Secondary, Danger, Disabled"
```

Pattern: `/^the docs page should show the stories "([^"]*)"$/`

### Then the args table should list "label, variant, size, disabled, onClick"

The props the args table of the docs page documents, in their order.

```gherkin
Then the args table should list "label, variant, size, disabled, onClick"
And the args table should list "heading, onLogin"
Then the args table should list "label, count, backgroundColor, color"
And the args table should list "tone, title, message, dismissible, onDismiss"
Then the args table should list "label, variant, size, disabled, onClick"
```

Pattern: `/^the args table should list "([^"]*)"$/`

### Then the args table should describe "label" as "The text on the button."

A row of the args table: its description, its default, or that it is required.

```gherkin
Then the args table should describe "label" as "The text on the button."
And the args table should show the default "'medium'" for "size"
Then the args table should mark "label" as required
And the args table should show the default "false" for "disabled"
Then the args table should describe "onLogin" as "Called with the user name"
```

Pattern: `/^the args table should (?:describe "([^"]*)" as "([^"]*)"|show the default "([^"]*)" for "([^"]*)"|mark "([^"]*)" as required)$/`

### When I show the code of the story "Primary" on the docs page

Show the code of a story on the docs page ("Show code"); the first story is the one on top.

```gherkin
When I show the code of the story "Primary" on the docs page
And I show the code of the story "Danger" on the docs page
When we show the code of the story "Signed In" on the docs page
And I show the code of the story "Default" on the docs page
When I show the code of the story "Info" on the docs page
```

Pattern: `/^(I |we )*show the code of the story "([^"]*)" on the docs page$/`

### Then the code on the docs page should contain "label=\"Delete\""

The code a docs page shows holds a text.

```gherkin
Then the code on the docs page should contain "label=\"Delete\""
And the code on the docs page should contain "<Button"
Then the code on the docs page should contain "variant=\"danger\""
And the code on the docs page should contain "<LoginForm"
Then the code on the docs page should contain "count={3}"
```

Pattern: `/^the code on the docs page should contain "((?:[^"\\]|\\.)*)"$/`

### Then the story index should hold 14 stories

How many stories (or docs pages) the story index of the workshop holds.

```gherkin
Then the story index should hold 14 stories
And the story index should hold 5 docs pages
Then the story index should hold 14 stories
And the story index should hold 1 docs page
Then the story index should hold 5 docs pages
```

Pattern: `/^the story index should hold (\d+) (stor(?:y|ies)|docs pages?)$/`

### Then the story index should hold the story "Primary" of "Components/Button"

The story index holds a story of a component, optionally with a tag.

```gherkin
Then the story index should hold the story "Primary" of "Components/Button"
And the story index should hold the story "Signed In" of "Login form" with the tag "play-fn"
Then the story index should hold the story "Low Contrast" of "Badge"
And the story index should hold the story "Default" of "Badge" with the tag "autodocs"
Then the story index should hold the story "Dismissed" of "Alert" with the tag "play-fn"
```

Pattern: `/^the story index should hold the story "([^"]*)" of "([^"]*)"(?: with the tag "([^"]*)")?$/`

### Then the story index should not hold "Components/Modal"

The story index does not hold a component or a story.

```gherkin
Then the story index should not hold "Components/Modal"
And the story index should not hold the story "Huge" of "Button"
Then the story index should not hold "Tooltip"
And the story index should not hold the story "Loading" of "Login form"
Then the story index should not hold "Forms/Search"
```

Pattern: `/^the story index should not hold (?:the story "([^"]*)" of )?"([^"]*)"$/`

### Then the story index should list the titles "Introduction, Components/Alert, Components/Badge, Components/Button, Forms/Login form"

The components (titles) of the story index, in their order.

```gherkin
Then the story index should list the titles "Introduction, Components/Alert, Components/Badge, Components/Button, Forms/Login form"
And the story index should list the titles "Introduction, Components/Alert, Components/Badge, Components/Button, Forms/Login form"
Then the story index should list the titles "Components/Button"
And the story index should list the titles "Introduction, Components/Button"
Then the story index should list the titles "Introduction, Components/Alert, Components/Badge, Components/Button, Forms/Login form"
```

Pattern: `/^the story index should list the titles "([^"]*)"$/`

### Then the workshop should be served from a static build

The workshop is served from a static build (the files a build writes) or from its development server.

```gherkin
Then the workshop should be served from a static build
And the workshop should be served from its development server
Then the workshop should be served from a static build
But the workshop should be served from its development server
And the workshop should be served from a static build
```

Pattern: `/^the workshop should be served from (a static build|its development server)$/`

### Then every story should render without an error

Open every story of the index on its own page, one by one, and check that each renders without the error display: a smoke test of the whole workshop.

```gherkin
Then every story should render without an error
And every story should render without an error
Then every story should render without an error
But every story should render without an error
And every story should render without an error
```

Pattern: `/^every story should render without an error$/`

### When I open the "Controls" panel

Open a tab of the addon panel.

```gherkin
When I open the "Controls" panel
And I open the "Actions" panel
When we open the "Interactions" panel
And I open the "Accessibility" panel
When I open the "Code" panel
```

Pattern: `/^(I |we )*open the "([^"]*)" panel$/`

### Then the addon panel should have the tab "Accessibility"

The addon panel has a tab, open or not, optionally with a count beside its name (the number of controls, of actions, of interactions, of violations).

```gherkin
Then the addon panel should have the tab "Accessibility"
And the addon panel should have the tab "Controls" with the count 4
Then the addon panel should have the tab "Interactions" with the count 5
And the addon panel should have the tab "Actions" with the count 1
Then the addon panel should have the tab "Code"
```

Pattern: `/^the addon panel should have the tab "([^"]*)"(?: with the count (\d+))?$/`

### When I hide the addon panel

Hide or show the addon panel (the "Hide addon panel" button, or the keyboard shortcut A, which also brings it back).

```gherkin
When I hide the addon panel
And I show the addon panel
When we hide the addon panel
And we show the addon panel
When I hide the addon panel
```

Pattern: `/^(I |we )*(hide|show) the addon panel$/`

### Then the addon panel should be hidden

Whether the addon panel shows.

```gherkin
Then the addon panel should be hidden
And the addon panel should be shown
Then the addon panel should be shown
But the addon panel should be hidden
And the addon panel should be hidden
```

Pattern: `/^the addon panel should be (hidden|shown)$/`

### When I set the control "label" to "Publish now"

Set a control of the open story: type in a text, number or colour field, choose an option, slide a range, or turn a boolean on with "true". The story renders again with the new arg.

```gherkin
When I set the control "label" to "Publish now"
And I set the control "variant" to "danger"
When we set the control "size" to "large"
And I set the control "disabled" to "true"
When I set the control "count" to "12"
```

Pattern: `/^(I |we )*set the control "([^"]*)" to "([^"]*)"$/`

### Then the control "label" should be "Publish now"

The value a control shows ("true" or "false" for a boolean).

```gherkin
Then the control "label" should be "Publish now"
And the control "variant" should be "primary"
Then the control "size" should be "medium"
And the control "disabled" should be "true"
Then the control "count" should be "3"
```

Pattern: `/^the control "([^"]*)" should be "([^"]*)"$/`

### Then the controls should be "label, variant, size, disabled, onClick"

The controls the panel lists for the open story, in their order; or one of them is marked required.

```gherkin
Then the controls should be "label, variant, size, disabled, onClick"
And the controls should be "label, count, backgroundColor, color"
Then the controls should be "heading, onLogin"
And the controls should be "tone, title, message, dismissible, onDismiss"
Then the controls should be "label, variant, size, disabled, onClick"
```

Pattern: `/^the controls should be "([^"]*)"$/`

### Then the control "label" should be required

A control is marked required (a star after its name).

```gherkin
Then the control "label" should be required
And the control "title" should be required
Then the control "message" should be required
And the control "label" should be required
Then the control "title" should be required
```

Pattern: `/^the control "([^"]*)" should be required$/`

### Then the control "variant" should offer "primary, secondary, danger"

The options a select or radio control offers.

```gherkin
Then the control "variant" should offer "primary, secondary, danger"
And the control "size" should offer "small, medium, large"
Then the control "tone" should offer "info, success, warning, error"
And the control "size" should offer "small, medium, large"
Then the control "variant" should offer "primary, secondary, danger"
```

Pattern: `/^the control "([^"]*)" should offer "([^"]*)"$/`

### When I reset the controls

Reset the controls to the args of the story ("Reset controls").

```gherkin
When I reset the controls
And I reset the controls
When we reset the controls
Then I reset the controls
And we reset the controls
```

Pattern: `/^(I |we )*reset the controls$/`

### Then the address should keep the arg "label" as "Publish now"

The address of the workshop carries an arg set by a control ("args=label:Publish+now").

```gherkin
Then the address should keep the arg "label" as "Publish now"
And the address should keep the arg "variant" as "danger"
Then the address should keep the arg "disabled" as "!true"
And the address should keep the arg "count" as "12"
Then the address should keep the arg "size" as "large"
```

Pattern: `/^the address should keep the arg "([^"]*)" as "([^"]*)"$/`

### Then the address should keep no args

The address of the workshop carries no args (the story's own args show).

```gherkin
Then the address should keep no args
And the address should keep no args
Then the address should keep no args
But the address should keep no args
And the address should keep no args
```

Pattern: `/^the address should keep no args$/`

### Then the actions should log "onClick"

The Actions panel logged a call of a callback of the story, optionally a number of times.

```gherkin
Then the actions should log "onClick"
And the actions should log "onDismiss"
Then the actions should log "onLogin"
And the actions should log "onClick" 2 times
Then the actions should log "onClick" 1 time
```

Pattern: `/^the actions should log "([^"]*)"(?: (\d+) times?)?$/`

### Then the actions should log nothing

The Actions panel logged nothing (since the story opened or the log was cleared).

```gherkin
Then the actions should log nothing
And the actions should log nothing
Then the actions should log nothing
But the actions should log nothing
And the actions should log nothing
```

Pattern: `/^the actions should log nothing$/`

### When I clear the actions

Empty the actions log ("Clear").

```gherkin
When I clear the actions
And I clear the actions
When we clear the actions
Then I clear the actions
And we clear the actions
```

Pattern: `/^(I |we )*clear the actions$/`

### Then the interactions should pass

The play function of the story finished with a status: passed, or failed.

```gherkin
Then the interactions should pass
And the interactions should pass
Then the interactions should fail
But the interactions should pass
And the interactions should fail
```

Pattern: `/^the interactions should (pass|fail)$/`

### Then the interactions should list the step "Fill in the form"

A step of the play function (a named step, or an interaction such as "click" or "toHaveTextContent"), optionally with its status.

```gherkin
Then the interactions should list the step "Fill in the form"
And the interactions should list the step "Sign in" as passed
Then the interactions should list the step "Close the alert"
And the interactions should list the step "toHaveTextContent" as passed
Then the interactions should list the step "The alert is gone" as passed
```

Pattern: `/^the interactions should list the step "([^"]*)"(?: as (passed|failed))?$/`

### When I rerun the interactions

Run the play function of the story again ("Rerun").

```gherkin
When I rerun the interactions
And I rerun the interactions
When we rerun the interactions
Then I rerun the interactions
And we rerun the interactions
```

Pattern: `/^(I |we )*rerun the interactions$/`

### Then the accessibility checks should find 0 violations

The number of violations, passes or inconclusive results of the accessibility checks of the story.

```gherkin
Then the accessibility checks should find 0 violations
And the accessibility checks should find 1 violation
Then the accessibility checks should find 6 passes
And the accessibility checks should find 1 inconclusive
Then the accessibility checks should find 3 passes
```

Pattern: `/^the accessibility checks should find (\d+) (violations?|pass(?:es)?|inconclusive)$/`

### Then the accessibility checks should report the violation "Color contrast"

A rule the accessibility checks report as a violation (or a pass, or an inconclusive result), by its title ("Color contrast").

```gherkin
Then the accessibility checks should report the violation "Color contrast"
And the accessibility checks should report the pass "Button name"
Then the accessibility checks should report the violation "Color contrast"
And the accessibility checks should report the inconclusive "Color contrast"
Then the accessibility checks should report the pass "Nested interactive controls"
```

Pattern: `/^the accessibility checks should report the (violation|pass|inconclusive) "([^"]*)"$/`

### Given I open the component workshop

Open the home of the workshop (the address of cucumber.js) and wait until its first entry has rendered in the canvas.

```gherkin
Given I open the component workshop
When I open the component workshop
Given we open the component workshop
And I open the component workshop
When we open the component workshop
```

Pattern: `/^(I |we )*open the component workshop$/`

### When I open the story "Primary" of "Components/Button"

Open a story of a component by its address (the story's id in the index), and wait until it has rendered in the canvas. The component is named by its title ("Components/Button") or the last part of it ("Button").

```gherkin
When I open the story "Primary" of "Components/Button"
Given I open the story "Signed In" of "Login form"
When we open the story "Low Contrast" of "Badge"
And I open the story "Dismissed" of "Components/Alert"
Given we open the story "Danger" of "Button"
```

Pattern: `/^(I |we )*open the story "([^"]*)" of "([^"]*)"$/`

### When I open the docs page of "Components/Button"

Open the docs page of a component, or a docs page of its own ("Introduction"), by its address.

```gherkin
When I open the docs page of "Components/Button"
Given I open the docs page of "Introduction"
When we open the docs page of "Login form"
And I open the docs page of "Alert"
Given we open the docs page of "Badge"
```

Pattern: `/^(I |we )*open the docs page of "([^"]*)"$/`

### When I open the story "Primary" of "Button" with the args "label:Publish now"

Open a story with args set in its address (`name:value` pairs, separated by ";"), the way a shared link carries them.

```gherkin
When I open the story "Primary" of "Button" with the args "label:Publish now"
Given I open the story "Default" of "Badge" with the args "label:Inbox;count:7"
When we open the story "Info" of "Alert" with the args "title:Read only"
And I open the story "Primary" of "Components/Button" with the args "variant:danger"
Given we open the story "Secondary" of "Button" with the args "size:small"
```

Pattern: `/^(I |we )*open the story "([^"]*)" of "([^"]*)" with the args "([^"]*)"$/`

### When I select the story "Secondary" of "Components/Button" in the sidebar

Choose a story in the sidebar the way a person does: expand its groups and its component, then click its row.

```gherkin
When I select the story "Secondary" of "Components/Button" in the sidebar
And I select the story "Signed In" of "Login form" in the sidebar
When we select the story "Empty" of "Badge" in the sidebar
Then I select the story "Error" of "Alert" in the sidebar
When I select the story "Danger" of "Button" in the sidebar
```

Pattern: `/^(I |we )*select the story "([^"]*)" of "([^"]*)" in the sidebar$/`

### When I select the docs page of "Components/Button" in the sidebar

Choose a docs page in the sidebar: the "Docs" row of a component, or a page of its own ("Introduction").

```gherkin
When I select the docs page of "Components/Button" in the sidebar
And I select the docs page of "Introduction" in the sidebar
When we select the docs page of "Alert" in the sidebar
Then I select the docs page of "Login form" in the sidebar
When I select the docs page of "Badge" in the sidebar
```

Pattern: `/^(I |we )*select the docs page of "([^"]*)" in the sidebar$/`

### Then the story "Primary" of "Components/Button" should be open

The story (or docs page) open in the workshop: its address, its selected row in the sidebar and its rendered canvas.

```gherkin
Then the story "Primary" of "Components/Button" should be open
And the story "Signed In" of "Login form" should be open
Then the docs page of "Button" should be open
And the docs page of "Introduction" should be open
Then the story "Default" of "Badge" should be open
```

Pattern: `/^the (?:story "([^"]*)"|docs page) of "([^"]*)" should be open$/`

### Then the sidebar should list "Button" under "Components"

The sidebar lists a component, a group or a docs page at the top or under a group.

```gherkin
Then the sidebar should list "Button" under "Components"
And the sidebar should list "Login form" under "Forms"
Then the sidebar should list "Introduction"
And the sidebar should list "Components"
Then the sidebar should list "Alert" under "Components"
```

Pattern: `/^the sidebar should list "([^"]*)"(?: under "([^"]*)")?$/`

### Then the sidebar should not list "Modal"

The sidebar does not list a component or a page (at all, or under a group).

```gherkin
Then the sidebar should not list "Modal"
And the sidebar should not list "Button" under "Forms"
Then the sidebar should not list "Changelog"
And the sidebar should not list "Login form" under "Components"
Then the sidebar should not list "Tooltip" under "Components"
```

Pattern: `/^the sidebar should not list "([^"]*)"(?: under "([^"]*)")?$/`

### Then the sidebar should list the entries "Docs, Primary, Secondary, Danger, Disabled" of "Components/Button"

The stories (and the docs page) a component lists in the sidebar, in their order. The component is expanded first.

```gherkin
Then the sidebar should list the entries "Docs, Primary, Secondary, Danger, Disabled" of "Components/Button"
And the sidebar should list the entries "Docs, Empty, Signed In, Missing Password" of "Login form"
Then the sidebar should list the entries "Docs, Default, Empty, Low Contrast" of "Badge"
And the sidebar should list the entries "Docs, Info, Success, Error, Dismissed" of "Alert"
Then the sidebar should list the entries "Docs, Primary, Secondary, Danger, Disabled" of "Button"
```

Pattern: `/^the sidebar should list the entries "([^"]*)" of "([^"]*)"$/`

### When I expand "Components/Alert" in the sidebar

Expand or collapse a group or a component of the sidebar.

```gherkin
When I expand "Components/Alert" in the sidebar
And I collapse "Components/Button" in the sidebar
When we expand "Login form" in the sidebar
And I collapse "Forms" in the sidebar
When I expand "Badge" in the sidebar
```

Pattern: `/^(I |we )*(expand|collapse) "([^"]*)" in the sidebar$/`

### Then "Components/Alert" should be expanded in the sidebar

Whether a group or a component of the sidebar is expanded.

```gherkin
Then "Components/Alert" should be expanded in the sidebar
And "Components/Button" should be collapsed in the sidebar
Then "Forms" should be expanded in the sidebar
And "Login form" should be collapsed in the sidebar
Then "Badge" should be collapsed in the sidebar
```

Pattern: `/^"([^"]*)" should be (expanded|collapsed) in the sidebar$/`

### Then "Components/Button" should have 4 stories

How many stories a component has (its docs page aside), read in the index.

```gherkin
Then "Components/Button" should have 4 stories
And "Login form" should have 3 stories
Then "Badge" should have 3 stories
And "Alert" should have 4 stories
Then "Components/Alert" should have 4 stories
```

Pattern: `/^"([^"]*)" should have (\d+) stor(?:y|ies)$/`

### When I search the sidebar for "badge"

Type in the search box of the sidebar ("Find components").

```gherkin
When I search the sidebar for "badge"
And I search the sidebar for "login"
When we search the sidebar for "primary"
And I search the sidebar for "nothing like this"
When I search the sidebar for "alert"
```

Pattern: `/^(I |we )*search the sidebar for "([^"]*)"$/`

### When I clear the sidebar search

Clear the search box of the sidebar, which shows the tree again.

```gherkin
When I clear the sidebar search
And I clear the sidebar search
When we clear the sidebar search
Then I clear the sidebar search
And we clear the sidebar search
```

Pattern: `/^(I |we )*clear the sidebar search$/`

### Then the sidebar search should find "Badge"

A result of the sidebar's search, by its label, and optionally its path.

```gherkin
Then the sidebar search should find "Badge"
And the sidebar search should find "Login form" in "Forms"
Then the sidebar search should find "Primary" in "Components / Button"
And the sidebar search should find "Alert" in "Components"
Then the sidebar search should find "Signed In"
```

Pattern: `/^the sidebar search should find "([^"]*)"(?: in "([^"]*)")?$/`

### Then the sidebar search should find nothing

The sidebar's search found nothing ("No components found").

```gherkin
Then the sidebar search should find nothing
And the sidebar search should find nothing
Then the sidebar search should find nothing
But the sidebar search should find nothing
And the sidebar search should find nothing
```

Pattern: `/^the sidebar search should find nothing$/`

### When I open the search result "Badge"

Open a result of the sidebar's search by its label.

```gherkin
When I open the search result "Badge"
And I open the search result "Login form"
When we open the search result "Primary"
And I open the search result "Alert"
When I open the search result "Signed In"
```

Pattern: `/^(I |we )*open the search result "([^"]*)"$/`

### Then the workshop title should be "Components / Button - Primary"

The title of the browser tab: the open story's title and name.

```gherkin
Then the workshop title should be "Components / Button - Primary"
And the workshop title should be "Forms / Login form - Signed In"
Then the workshop title should be "Introduction - Introduction"
And the workshop title should be "Components / Button - Docs"
Then the workshop title should be "Components / Badge - Default"
```

Pattern: `/^the workshop title should be "([^"]*)"$/`
