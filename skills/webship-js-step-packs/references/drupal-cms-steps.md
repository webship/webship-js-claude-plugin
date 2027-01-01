# @webship-js/drupal-cms-steps

> Source: @webship-js/drupal-cms-steps 2.3.0 (npm, MIT), https://github.com/webship/drupal-cms-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I save the "Heading" component as the page builder pattern "Page heading"
- Then the page builder pattern library should list the "Page heading" pattern
- When I delete the "Page heading" page builder pattern
- When I open the "Full content template" template in the page builder
- Then the page builder should be editing "Utility page - Full content template"
- When I open the media library of the page builder component option "Image"
- When I upload "tests/fixtures/sample.png" to the media library with the alternative text "A blue sample image"
- Then the page builder component option "Image" should hold the media "sample.png"
- When I add a builder page from the Pages listing
- When I set the builder page "Title" to "Landing"
- Then the page builder should show the page as "Draft"
- Then the page builder should have no pending changes
- Then publishing the page builder changes through the editor should fail with "is already in use"
- When I discard the pending page builder changes
- When I open the "Layers" panel in the page builder
- Then the page builder "Pages" panel should list "Home"
- When I select the "Heading" component in the page builder Layers
- When I delete the "Heading" component in the page builder Layers
- Then the page builder preview should show "Welcome"
- When I delete the "Landing" page from the page builder page list
- Given a new builder page "Landing" at "/landing"
- When I create a builder page "Welcome" at "/welcome" with the "sdc.mercury.heading" component:
- When I create a builder page "Promo" at "/promo" with the "Hero CTA" component
- When I add the "Heading" component to the bottom of the "Landing" builder page and publish it:
- When I add the "Text" component to the bottom of the "Landing" builder page
- When I publish the page builder changes
- When I delete the "Landing" builder page
- When I visit the "Home" builder page
- Then the "Home" builder page should exist
- Then the page builder component library should list the "Heading" component
- When I open the "Home" builder page in the editor
- Then I should see the page builder
- When I open the "Components" tab in the page builder Library
- Then the page builder Library "Components" tab should list "Heading"
- When I insert the "Heading" component from the page builder Library
- When I set the page builder component option "Heading" to "Welcome"
- When I publish the page builder changes through the editor
- When I filter the page builder Library by "Heading"
- Then the "Landing" builder page should have 1 component
- Given I am on the recommended add-ons page
- Then the recommended add-ons should list "AI Assistant"
- Then the "Forms" add-on should be installed
- Then the installed add-ons should match the recipes of the suite
- Then I should see the cookie consent dialog
- When I accept the cookie consent
- Given the cookie consent is not given yet
- When I open the consent settings
- When I allow the "Matomo" service in the consent settings
- When I save the consent settings
- Then the consent for the "matomo" service should be given
- Then the cookie consent should be stored
- Then the consent dialog mode should be "silent"
- When I set the consent dialog mode to "silent"
- Then the "Drupal CMS" consent service should be enabled
- When I schedule the content to be published on "2031-01-15" at "09:30"
- Then the scheduled content should list "Spring campaign"
- Then the "Basic" workflow should have the "Draft" state
- When I add a redirect from "old-address" to "/home"
- Then the path "/old-address" should redirect to "/home"
- When I delete the redirect from "old-address"
- When I pass the spam protection of the form
- Then I should see the form confirmation
- Then the "Contact" form should have 1 submission
- When I clear the submissions of the "Contact" form
- Given I am on the content trash
- Then the content trash should hold "Old page"
- When I purge "Old page" from the content trash
- When I log in with the email address of "content editor"
- Given I am on the dashboard
- Then I should see the dashboard
- Then I should see the "Recent content" dashboard section
- Given the site template is "drupal_cms_starter"
- Given the "drupal_cms_forms" recipe is applied
- Then the site template should be "drupal_cms_starter"
- Then the site should have at least 1 builder page

Drupal CMS specific Cucumber step definitions plugin for webship-js: email login, the dashboard, the cookie consent dialog, site templates and add-on recipes, and Drupal Canvas (editor and API); it brings @webship-js/drupal-core-steps along, so it is the one Drupal step pack a Drupal CMS project installs.

- Install: `npm install --save-dev @webship-js/drupal-cms-steps`
- npm: https://www.npmjs.com/package/@webship-js/drupal-cms-steps
- Source: https://github.com/webship/drupal-cms-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions
- Load it: add `'node_modules/@webship-js/drupal-cms-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (75)

### When I save the "Heading" component as the page builder pattern "Page heading"

Save a component of the page as a pattern, the way a site builder does: the component's contextual menu in the Layers panel, "Create pattern", a name, "Add to library". The step waits until the Library has the pattern.

```gherkin
When I save the "Heading" component as the page builder pattern "Page heading"
And I save the "Hero CTA" component as the page builder pattern "Campaign hero"
When we save the "Section" component as the page builder pattern "Two columns"
And we save the "Image" component as the page builder pattern "Wide image"
Given I save the "Group" component as the page builder pattern "Team card"
```

Pattern: `/^(?:I |we )*save the "([^"]*)" component as the page builder pattern "([^"]*)"$/`

### Then the page builder pattern library should list the "Page heading" pattern

Assert the page builder's Library holds, or does not hold, a pattern by its name, through the authoring API the editor fills its Patterns tab from, so no page has to be open in the editor.

```gherkin
Then the page builder pattern library should list the "Page heading" pattern
And the page builder pattern library should list the "Campaign hero" pattern
Then the page builder pattern library should not list the "Old banner" pattern
And the page builder pattern library should not list the "Page heading" pattern
Then the page builder pattern library should list the "Two columns" pattern
```

Pattern: `/^the page builder pattern library should( not)* list the "([^"]*)" pattern$/`

### When I delete the "Page heading" page builder pattern

Delete a pattern from the page builder's Library through its contextual menu in the Patterns tab ("Delete pattern"), and wait until the Library no longer has it. Pages that already hold a copy of the pattern keep it.

```gherkin
When I delete the "Page heading" page builder pattern
And I delete the "Campaign hero" page builder pattern
When we delete the "Two columns" page builder pattern
And we delete the "Wide image" page builder pattern
Then I delete the "Team card" page builder pattern
```

Pattern: `/^(?:I |we )*delete the "([^"]*)" page builder pattern$/`

### When I open the "Full content template" template in the page builder

Open a template from the Templates panel of the editor, by the name the panel shows: a content template ("Full content template", under its content type) or a page template ("Mercury theme"). The editor then shows the template instead of a page, with the template's name in the top bar.

```gherkin
When I open the "Full content template" template in the page builder
And I open the "Mercury theme" template in the page builder
When we open the "Full content template" template in the page builder
And we open the "Teaser template" template in the page builder
Given I open the "Full content template" template in the page builder
```

Pattern: `/^(?:I |we )*open the "([^"]*)" template in the page builder$/`

### Then the page builder should be editing "Utility page - Full content template"

Assert what the editor is working on, as its top bar names it: a page by its title ("Home"), or a template ("Utility page - Full content template").

```gherkin
Then the page builder should be editing "Utility page - Full content template"
And the page builder should be editing "Home"
Then the page builder should not be editing "Home"
And the page builder should be editing "Landing"
Then the page builder should not be editing "Untitled page"
```

Pattern: `/^the page builder should( not)* be editing "([^"]*)"$/`

### When I open the media library of the page builder component option "Image"

Open Drupal's media library from a media option of the component selected in the editor (the "Add media" button under the option's label), and wait for the dialog. Continue with "I upload ... to the media library ..." or the core pack's "I select the media ..." and "I insert the selected media".

```gherkin
When I open the media library of the page builder component option "Image"
And I open the media library of the page builder component option "Image"
When we open the media library of the page builder component option "Video"
And we open the media library of the page builder component option "Logo"
Given I open the media library of the page builder component option "Background image"
```

Pattern: `/^(?:I |we )*open the media library of the page builder component option "([^"]*)"$/`

### When I upload "tests/fixtures/sample.png" to the media library with the alternative text "A blue sample image"

Upload a file in the open media library dialog and save it as a media item with its alternative text (required for images): "Add file", the alternative text, "Save". The new item comes back selected in the library, ready for the core pack's "I insert the selected media". The path is relative to the project root. Works in the dialog a content form opens and in the one the page builder opens.

```gherkin
When I upload "tests/fixtures/sample.png" to the media library with the alternative text "A blue sample image"
And I upload "tests/fixtures/team.jpg" to the media library with the alternative text "The team in the office"
When we upload "tests/fixtures/logo.png" to the media library with the alternative text "Company logo"
And we upload "fixtures/banner.webp" to the media library with the alternative text "Spring campaign banner"
Given I upload "tests/fixtures/sample.png" to the media library with the alternative text "Sample"
```

Pattern: `/^(?:I |we )*upload "([^"]*)" to the media library with the alternative text "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-upload-to-the-media-library-with-the-alternative-text

### Then the page builder component option "Image" should hold the media "sample.png"

Assert a media option of the component selected in the editor holds, or does not hold, a media item by its name, as the settings form shows it after "Insert selected".

```gherkin
Then the page builder component option "Image" should hold the media "sample.png"
And the page builder component option "Image" should hold the media "Team photo"
Then the page builder component option "Image" should not hold the media "old.png"
And the page builder component option "Logo" should hold the media "logo.svg"
Then the page builder component option "Video" should not hold the media "intro.mp4"
```

Pattern: `/^the page builder component option "([^"]*)" should( not)* hold the media "([^"]*)"$/`

### When I add a builder page from the Pages listing

Add a builder page the way an editor does: the "Add Page" button of the Pages listing (`/admin/content/pages`), which creates an unpublished "Untitled page" and opens it in the editor. Name it and give it a URL alias with "I set the builder page ... to ...", then publish. Needs a logged in user who may create builder pages.

```gherkin
When I add a builder page from the Pages listing
And I add a builder page from the Pages listing
When we add a builder page from the Pages listing
Given I add a new builder page from the Pages listing
And we add a new builder page from the Pages listing
```

Pattern: `/^(?:I |we )*add a (?:new )?builder page from the Pages listing$/`

### When I set the builder page "Title" to "Landing"

Set a field of the page in the editor's "Page data" form, by its label: "Title", "URL alias", "Meta description", "Page title" (the SEO title). The field is typed into the way an editor types and left; the editor then keeps the value as a pending change, which the step reads back through the authoring API. Where two fields share a label ("Title" is also an Open Graph field) the first one, the page's own, is used.

```gherkin
When I set the builder page "Title" to "Landing"
And I set the builder page "URL alias" to "/landing"
When we set the builder page "Meta description" to "What the page is about."
And I set the builder page "Title" to "About us"
And we set the builder page "URL alias" to "/about-us"
```

Pattern: `/^(?:I |we )*set the builder page "([^"]*)" to "([^"]*)"$/`

### Then the page builder should show the page as "Draft"

Assert the status badge the editor's top bar shows next to the page title: "Draft" for a page that was never published or was unpublished, and "Published" once it is live.

```gherkin
Then the page builder should show the page as "Draft"
And the page builder should show the page as "Published"
Then the page builder should not show the page as "Published"
And the page builder should not show the page as "Draft"
Then the page builder should show the page as "Changed"
```

Pattern: `/^the page builder should( not)* show the page as "([^"]*)"$/`

### Then the page builder should have no pending changes

Assert how many pending changes the editor's top bar reports: "No changes" for none, "Review N changes" otherwise. The count is site-wide, as the review list is.

```gherkin
Then the page builder should have no pending changes
And the page builder should have 1 pending change
Then the page builder should have 2 pending changes
And the page builder should have at least 1 pending change
Then the page builder should have at least 2 pending changes
```

Pattern: `/^the page builder should have (no|at least \d+|\d+) pending changes?$/`

### Then publishing the page builder changes through the editor should fail with "is already in use"

Publish through the editor's Review widget and expect it to be refused: the widget stays open and names the reason, which the step reads. The case a tester meets first is a URL alias that a page in the trash still holds ("The alias /landing is already in use in this language.").

```gherkin
Then publishing the page builder changes through the editor should fail with "is already in use"
And publishing the page builder changes through the editor should fail with "The alias /landing is already in use in this language."
Then publishing the page builder changes through the editor should fail with "already in use"
And publishing the page builder changes through the editor should fail with "1 Error"
Then publishing the page builder changes through the editor should fail with "alias"
```

Pattern: `/^publishing the page builder changes through the editor should fail with "([^"]*)"$/`

### When I discard the pending page builder changes

Discard every pending page builder change (the auto-saves of the editor and of the API steps) through the authoring API, which is what "Discard changes" in the Review widget does for one item. Use it to leave the site as it was after a scenario that changed a page without publishing. An open editor is loaded again.

```gherkin
When I discard the pending page builder changes
And I discard the pending page builder changes
When we discard the pending page builder changes
And we discard the page builder changes
Then I discard the page builder changes
```

Pattern: `/^(?:I |we )*discard the (?:pending )?page builder changes$/`

### When I open the "Layers" panel in the page builder

Open a panel of the editor's side menu: Library, Layers, Code, Pages, Templates or Brand kit. A panel that is already open stays open.

```gherkin
When I open the "Layers" panel in the page builder
And I open the "Pages" panel in the page builder
When we open the "Templates" panel in the page builder
And I open the "Brand kit" panel in the page builder
When I open the "Code" panel in the page builder
```

Pattern: `/^(?:I |we )*open the "(Library|Layers|Code|Pages|Templates|Brand kit)" panel in the page builder$/`

### Then the page builder "Pages" panel should list "Home"

Assert the open panel of the editor lists, or does not list, an entry by its visible text: a page in "Pages" ("Home"), a template in "Templates" ("Full content template", "Mercury theme"), a component in "Layers" ("Heading"). The whole text of an entry is matched. The panel is opened first when another one is showing.

```gherkin
Then the page builder "Pages" panel should list "Home"
And the page builder "Templates" panel should list "Full content template"
Then the page builder "Layers" panel should list "Heading"
And the page builder "Layers" panel should not list "Image"
Then the page builder "Pages" panel should not list "Old landing"
```

Pattern: `/^the page builder "(Layers|Code|Pages|Templates|Brand kit)" panel should( not)* list "([^"]*)"$/`

### When I select the "Heading" component in the page builder Layers

Select a component of the page through the Layers panel, which opens its settings form on the right, ready for "I set the page builder component option ...". Use the name the Layers panel shows.

```gherkin
When I select the "Heading" component in the page builder Layers
And I select the "Image" component in the page builder Layers
When we select the "Text" component in the page builder Layers
And we select the "Hero CTA" component in the page builder Layers
Given I select the "Button" component in the page builder Layers
```

Pattern: `/^(?:I |we )*select the "([^"]*)" component in the page builder Layers$/`

### When I delete the "Heading" component in the page builder Layers

Delete, or duplicate, a component of the page through the contextual menu of its row in the Layers panel, and wait until the panel shows the result. The change is pending until it is published.

```gherkin
When I delete the "Heading" component in the page builder Layers
And I duplicate the "Heading" component in the page builder Layers
When we delete the "Image" component in the page builder Layers
And we duplicate the "Text" component in the page builder Layers
Then I delete the "Button" component in the page builder Layers
```

Pattern: `/^(?:I |we )*(delete|duplicate) the "([^"]*)" component in the page builder Layers$/`

### Then the page builder preview should show "Welcome"

Assert the editor's preview shows, or does not show, a text: what the page will look like with the pending changes, before anything is published. The text is read inside the preview frame.

```gherkin
Then the page builder preview should show "Welcome"
And the page builder preview should show "Your heading goes here"
Then the page builder preview should not show "Old heading"
And the page builder preview should not show "Lorem ipsum"
Then the page builder preview should show "Heading from the editor"
```

Pattern: `/^the page builder preview should( not)* show "([^"]*)"$/`

### When I delete the "Landing" page from the page builder page list

Delete a builder page the way an editor does: the "Pages" panel of the editor, the page's contextual menu, "Delete page", then the confirmation. The page leaves the list and its address answers 404. With the Trash module (Drupal CMS ships it) the page is kept in the trash together with its URL alias, until it is purged or restored.

```gherkin
When I delete the "Landing" page from the page builder page list
And I delete the "Pricing" page from the page builder page list
When we delete the "Team" page from the page builder page list
And we delete the "Events" page from the page builder page list
Then I delete the "Support" page from the page builder page list
```

Pattern: `/^(?:I |we )*delete the "([^"]*)" page from the page builder page list$/`

### Given a new builder page "Landing" at "/landing"

Create a published, empty builder page at a path, or reset the page that already has that path (or title) to an empty, published state. Reusing the existing entity keeps one stable alias: a deleted page goes to the trash with its alias, so a recreate would collide with it. Needs a logged in user who may create builder pages.

```gherkin
Given a new builder page "Landing" at "/landing"
Given there is a new builder page "Team" at "/about/team"
Given I have a new builder page "Pricing" at "/pricing"
And we have a new builder page "Events" at "/events"
And there is a new builder page "Support" at "/support"
```

Pattern: `/^(?:there is |I have |we have )?a new builder page "([^"]*)" at "([^"]*)"$/`

### When I create a builder page "Welcome" at "/welcome" with the "sdc.mercury.heading" component:

Create a published builder page holding one component, configured from a data table of `| prop | value |` rows (prop names as in the component's definition; "true"/"false" and numbers are coerced to the declared type). The page is created empty, the component appended with the library defaults plus the given values, and the result published, all through the authoring API. Pass the component's machine id or its visible name. Without a table (no trailing colon) the component keeps its library defaults.

```gherkin
When I create a builder page "Welcome" at "/welcome" with the "sdc.mercury.heading" component:
And I create a builder page "Intro" at "/intro" with the "Heading" component:
When we create a builder page "Quote" at "/quote" with the "Blockquote" component:
And I create a builder page "Cards" at "/cards" with the "Card" component:
When I create a builder page "Promo" at "/promo" with the "Hero CTA" component:
```

Pattern: `/^(?:I |we )*create a builder page "([^"]*)" at "([^"]*)" with the "([^"]*)" component:$/`

### When I create a builder page "Promo" at "/promo" with the "Hero CTA" component

Create a published builder page holding one component with its library defaults (the table-less form of the step above).

```gherkin
When I create a builder page "Promo" at "/promo" with the "Hero CTA" component
And I create a builder page "Buttons" at "/buttons" with the "Button" component
When we create a builder page "Intro" at "/intro" with the "sdc.mercury.heading" component
And we create a builder page "Quote" at "/quote" with the "Blockquote" component
Given I create a builder page "Cards" at "/cards" with the "Card" component
```

Pattern: `/^(?:I |we )*create a builder page "([^"]*)" at "([^"]*)" with the "([^"]*)" component$/`

### When I add the "Heading" component to the bottom of the "Landing" builder page and publish it:

Append a component to the bottom of an existing builder page's content, configured from a data table of `| prop | value |` rows, and publish the page when the step says so. This performs through the authoring API the same change the editor's drag and drop makes.

```gherkin
When I add the "Heading" component to the bottom of the "Landing" builder page and publish it:
And I add the "sdc.mercury.text" component to the bottom of the "Landing" builder page:
When we add the "Button" component to the bottom of the "Pricing" builder page and publish:
And I add the "Blockquote" component to the bottom of the "Quote" builder page:
When I add the "Hero CTA" component to the bottom of the "Home" builder page and publish it:
```

Pattern: `/^(?:I |we )*add the "([^"]*)" component to the bottom of the "([^"]*)" builder page( and publish(?: it)?)?:$/`

### When I add the "Text" component to the bottom of the "Landing" builder page

Append a component with its library defaults to the bottom of an existing builder page (the table-less form of the step above), publishing when asked.

```gherkin
When I add the "Text" component to the bottom of the "Landing" builder page
And I add the "Heading" component to the bottom of the "Landing" builder page and publish it
When we add the "Button" component to the bottom of the "Pricing" builder page and publish
And we add the "Blockquote" component to the bottom of the "Quote" builder page
Given I add the "Hero CTA" component to the bottom of the "Home" builder page and publish it
```

Pattern: `/^(?:I |we )*add the "([^"]*)" component to the bottom of the "([^"]*)" builder page( and publish(?: it)?)?$/`

### When I publish the page builder changes

Publish every pending page builder change (the auto-saves the editor or the API steps created) through the authoring API: deterministic and fast, with no editor timing involved. When a page is open in the editor its auto-saved layout is posted again first, so a change the editor is still holding back is included.

```gherkin
When I publish the page builder changes
And I publish the pending page builder changes
When we publish the page builder changes
And we publish the pending page builder changes
Then I publish the page builder changes
```

Pattern: `/^(?:I |we )*publish the (?:pending )?page builder changes$/`

### When I delete the "Landing" builder page

Delete a builder page by its title through the authoring API (the page goes to the trash when the Trash module is enabled). Keeps a scenario that creates pages repeatable.

```gherkin
When I delete the "Landing" builder page
And I delete the "Pricing" builder page
When we delete the "Team" builder page
And we delete the "Events" builder page
Then I delete the "Support" builder page
```

Pattern: `/^(?:I |we )*delete the "([^"]*)" builder page$/`

### When I visit the "Home" builder page

Open a builder page on the public site by its title, resolving its path through the authoring API, so a scenario does not have to repeat the alias.

```gherkin
When I visit the "Home" builder page
And I go to the "Landing" builder page
When we visit the "Pricing" builder page
And we go to the "Team" builder page
Then I visit the "Events" builder page
```

Pattern: `/^(?:I |we )*(?:visit|go to) the "([^"]*)" builder page$/`

### Then the "Home" builder page should exist

Assert a builder page with the given title exists, or does not, in the authoring API's page list.

```gherkin
Then the "Home" builder page should exist
And the "Landing" builder page should exist
Then the "Old landing" builder page should not exist
And the "Pricing" builder page should not exist
Then the "Team" builder page should exist
```

Pattern: `/^the "([^"]*)" builder page should( not)* exist$/`

### Then the page builder component library should list the "Heading" component

Assert a component is, or is not, offered in the page builder's component library, by machine id or visible name. The editor fills its Library from the same endpoint queried here, so this checks what a site builder can place without driving the editor.

```gherkin
Then the page builder component library should list the "Heading" component
And the page builder component library should list the "sdc.mercury.text" component
Then the page builder component library should not list the "Legacy slider" component
And the page builder component library should list the "block.system_branding_block" component
Then the page builder component library should not list the "sdc.old.banner" component
```

Pattern: `/^the page builder component library should( not)* list the "([^"]*)" component$/`

### When I open the "Home" builder page in the editor

Open a builder page in the page builder (`/canvas/editor/canvas_page/<id>`) and wait until the editor can be driven, which is when its side menu's "Library" button is on screen. The editor is a heavy React application: it gets `editorWait` to boot (`DRUPAL_EDITOR_WAIT`, 90 seconds by default). Resolves the page by title; log in first as a user who may edit builder pages.

```gherkin
When I open the "Home" builder page in the editor
And I open the "Landing" builder page in the editor
When we open the "Pricing" builder page in the editor
Given I open the "Team" builder page in the editor
And we open the "Events" builder page in the editor
```

Pattern: `/^(?:I |we )*open the "([^"]*)" builder page in the editor$/`

### Then I should see the page builder

Assert the page builder is, or is not, on screen, through its preview frame.

```gherkin
Then I should see the page builder
And we should see the page builder
Then should see the page builder
And I should not see the page builder
Then we should not see the page builder
```

Pattern: `/^(?:I |we )*should( not)* see the page builder$/`

### When I open the "Components" tab in the page builder Library

Open the "Components" or "Patterns" tab of the page builder's Library panel, opening the panel first when it is closed (never toggling an open panel shut), and wait for the tab's content to render. Open a page in the editor first.

```gherkin
When I open the "Components" tab in the page builder Library
And I open the "Patterns" tab in the page builder Library
When we open the "Components" tab in the page builder Library
Given I open the "Patterns" tab in the page builder Library
And we open the "Patterns" tab in the page builder Library
```

Pattern: `/^(?:I |we )*open the "(Patterns|Components)" tab in the page builder Library$/`

### Then the page builder Library "Components" tab should list "Heading"

Assert the Library's "Components" or "Patterns" tab lists, or does not list, an item by its visible label, read from the panel on screen (what the site builder sees, not the API). Matches a whole line item exactly. Open the tab first.

```gherkin
Then the page builder Library "Components" tab should list "Heading"
And the page builder Library "Components" tab should list "Hero CTA"
Then the page builder Library "Components" tab should not list "Legacy slider"
And the page builder Library "Patterns" tab should list "Site header"
Then the page builder Library "Patterns" tab should not list "Old footer"
```

Pattern: `/^the page builder Library "(Patterns|Components)" tab should( not)* list "([^"]*)"$/`

### When I insert the "Heading" component from the page builder Library

Insert a component or pattern from the open Library tab into the page in the editor, the way a site builder does: right-click its row and choose "Insert". The inserted item becomes selected, so the editor URL gains a new `/component/<uuid>`, which the step waits for to confirm the insert. Inserting twice lands two independent copies. Open the matching Library tab first and use the item's visible label.

```gherkin
When I insert the "Heading" component from the page builder Library
And I insert the "Text" component from the page builder Library
When we insert the "Hero CTA" component from the page builder Library
And I insert the "Site header" pattern from the page builder Library
When we insert the "Counters" pattern from the page builder Library
```

Pattern: `/^(?:I |we )*insert the "([^"]*)" (component|pattern) from the page builder Library$/`

### When I set the page builder component option "Heading" to "Welcome"

Set an option of the component selected in the editor, by the visible label of its settings field, the way a site builder does: type into a text field (key by key, then leave it, so the editor auto-saves), choose the option of a list by its text or value, tick a checkbox ("true", "on", "yes", "1") or a radio button. Scoped to the component settings form, so a same-named page field is never hit.

```gherkin
When I set the page builder component option "Heading" to "Welcome"
And I set the page builder component option "Heading level" to "3"
When we set the page builder component option "Text alignment" to "Center"
And I set the page builder component option "Background color" to "Primary"
When I set the page builder component option "Text" to "Read on"
```

Pattern: `/^(?:I |we )*set the page builder component option "([^"]*)" to "([^"]*)"$/`

### When I publish the page builder changes through the editor

Publish the pending changes through the editor's own Review widget, the way a site builder ships a page: open the top bar's "Review N change(s)" button, "Select all", then "Publish N selected", and wait until the widget reads "No changes" again. The review list is site-wide, so drive this right after changing the page under test. Make at least one change first.

```gherkin
When I publish the page builder changes through the editor
And I publish the page builder changes through the editor
When we publish the page builder changes through the editor
And we publish the page builder changes through the editor
Then I publish the page builder changes through the editor
```

Pattern: `/^(?:I |we )*publish the page builder changes through the editor$/`

### When I filter the page builder Library by "Heading"

Narrow the open Library tab with its search box, the way a site builder finds a component in a long list; the list then shows only the matching items, which "the page builder Library ... tab should list" reads. Clear it with an empty text.

```gherkin
When I filter the page builder Library by "Heading"
And I filter the page builder Library by "Hero"
When we filter the page builder Library by "Text"
And I search the page builder Library for "Card"
When I filter the page builder Library by ""
```

Pattern: `/^(?:I |we )*(?:filter|search) the page builder Library (?:by|for) "([^"]*)"$/`

### Then the "Landing" builder page should have 1 component

Assert how many components a builder page holds in its content region, through the layout API (the published layout plus any pending change), which is the cheap check after an insert or a publish.

```gherkin
Then the "Landing" builder page should have 1 component
And the "Landing" builder page should have 2 components
Then the "Home" builder page should have at least 1 component
And the "API page" builder page should have at least 2 components
Then the "Empty page" builder page should have 0 components
```

Pattern: `/^the "([^"]*)" builder page should have (at least )?(\d+) components?$/`

### Given I am on the recommended add-ons page

Open "Extend, Recommended add-ons" (`/admin/modules/browse/recommended`), the Project Browser screen that lists the add-on recipes of Drupal CMS.

```gherkin
Given I am on the recommended add-ons page
Given we are on the recommended add-ons page
And I am on the recommended add-ons
Given I am on the recommended add-ons
And we are on the recommended add-ons
```

Pattern: `/^(?:I am |we are )*on the recommended add-ons(?: page)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/given-i-am-on-the-recommended-add-ons-page

### Then the recommended add-ons should list "AI Assistant"

Assert the recommended add-ons offer, or do not offer, an add-on, by its name or its recipe's machine name, whatever its state.

```gherkin
Then the recommended add-ons should list "AI Assistant"
And the recommended add-ons should list "Forms"
Then the recommended add-ons should list "drupal_cms_search"
And the recommended add-ons should not list "Commerce"
Then the recommended add-ons should not list "drupal_cms_events"
```

Pattern: `/^the recommended add-ons should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-recommended-add-ons-should-list

### Then the "Forms" add-on should be installed

Assert an add-on is, or is not, installed on the site, by its name or its recipe's machine name, as the recommended add-ons show it ("Forms is Installed", or an "Install" button). This is the site's own record of an applied recipe.

```gherkin
Then the "Forms" add-on should be installed
And the "Search" add-on should be installed
Then the "AI Assistant" add-on should not be installed
And the "drupal_cms_forms" add-on should be installed
Then the "drupal_cms_multilingual" add-on should not be installed
```

Pattern: `/^the "([^"]*)" add-on should( not)* be installed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-add-on-should-be-installed

### Then the installed add-ons should match the recipes of the suite

Assert the site agrees with the suite's configuration: every recipe named in `worldParameters.recipes` (`DRUPAL_CMS_RECIPES`) that the recommended add-ons know is shown as installed there, and no other recommended add-on is. It fails when the suite was told about a recipe the site does not have, or the site has one the suite was not told about, either of which makes the `the "..." recipe is applied` scenarios run or skip wrongly.

```gherkin
Then the installed add-ons should match the recipes of the suite
And the installed add-ons should match the recipes of the suite
Then the installed add-ons should match the suite recipes
And the installed add-ons should match the suite recipes
Then the installed add-ons should match the recipes of the suite configuration
```

Pattern: `/^the installed add-ons should match (?:the recipes of the suite(?: configuration)?|the suite recipes)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-installed-add-ons-should-match-the-recipes-of-the-suite

### Then I should see the cookie consent dialog

Assert the cookie consent dialog (Klaro) is, or is not, shown on the page. The suite accepts the consent before every scenario by default; set `worldParameters.acceptCookieConsent` to false (KEEP_COOKIE_CONSENT=1) to see the dialog and test it.

```gherkin
Then I should see the cookie consent dialog
And I should see the cookie consent dialog
Then I should not see the cookie consent dialog
And we should not see the cookie consent dialog
Then I should see the cookie consent banner
```

Pattern: `/^(?:I |we )*should( not)* see the cookie consent (?:dialog|banner|notice)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-i-should-see-the-cookie-consent-dialog

### When I accept the cookie consent

Accept, or decline, the cookie consent dialog through its own buttons, which stores the choice the way a visitor's click would.

```gherkin
When I accept the cookie consent
And I accept the cookie consent
When I decline the cookie consent
And we decline the cookie consent
When I accept all cookies
```

Pattern: `/^(?:I |we )*(accept|decline) (?:the cookie consent|all cookies)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-accept-the-cookie-consent

### Given the cookie consent is not given yet

Forget the stored cookie consent and load the page again, so the dialog shows again for the scenarios about it (the suite pre-accepts it otherwise).

```gherkin
Given the cookie consent is not given yet
Given the cookie consent was not given yet
Given the cookie consent is reset
And the cookie consent is not given yet
Given the cookie consent has been reset
```

Pattern: `/^the cookie consent (?:is|was|has been) (?:not given yet|reset)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/given-the-cookie-consent-is-not-given-yet

### When I open the consent settings

Open the consent settings, the dialog that lists the services by purpose with a switch each: through "Customize" while the notice is on screen, or through the "My privacy settings" link (`rel="open-consent-manager"`) once the visitor has answered.

```gherkin
When I open the consent settings
And I open the consent settings
When we open the consent settings
And we open the privacy settings
When I open my privacy settings
```

Pattern: `/^(?:I |we )*open (?:the consent settings|the privacy settings|my privacy settings|our privacy settings)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-open-the-consent-settings

### When I allow the "Matomo" service in the consent settings

In the open consent settings, allow or refuse a service, by the name the dialog shows ("Matomo") or its machine name ("matomo"). Services are grouped by purpose and the groups start folded, so the step unfolds the group first. A required service cannot be refused. Save afterwards with "I save the consent settings".

```gherkin
When I allow the "Matomo" service in the consent settings
And I refuse the "Matomo" service in the consent settings
When we allow the "YouTube" service in the consent settings
And we refuse the "Google Analytics" service in the consent settings
When I allow the "matomo" service in the consent settings
```

Pattern: `/^(?:I |we )*(allow|refuse) the "([^"]*)" service in the consent settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-allow-the-service-in-the-consent-settings

### When I save the consent settings

Save the choices made in the consent settings ("Accept selected"), which stores them and closes the dialog.

```gherkin
When I save the consent settings
And I save the consent settings
When we save the consent settings
And we save the privacy settings
When I save my privacy settings
```

Pattern: `/^(?:I |we )*save (?:the consent settings|the privacy settings|my privacy settings|our privacy settings)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-save-the-consent-settings

### Then the consent for the "matomo" service should be given

Assert what the consent manager stored for a service, by its machine name ("matomo", "ga", "youtube"): given, or not. "Not given" holds both when the visitor refused the service and when nothing is stored yet. This reads the stored consent itself, which is what makes "Accept", "Decline" and a saved selection tell apart.

```gherkin
Then the consent for the "matomo" service should be given
And the consent for the "matomo" service should not be given
Then the consent for the "klaro" service should be given
And the consent for the "youtube" service should not be given
Then the consent for the "cms" service should be given
```

Pattern: `/^the consent for the "([^"]*)" service should( not)* be given$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-consent-for-the-service-should-be-given

### Then the cookie consent should be stored

Assert the consent manager stored, or did not store, an answer for the visitor at all: after "Accept", "Decline" or a saved selection one is stored and the notice stays away; before that, none is.

```gherkin
Then the cookie consent should be stored
And the cookie consent should be stored
Then the cookie consent should not be stored
And the cookie consent should not be stored
Then the visitor's cookie consent should be stored
```

Pattern: `/^the (?:visitor's )?cookie consent should( not)* be stored$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-cookie-consent-should-be-stored

### Then the consent dialog mode should be "silent"

Assert the dialog mode of the consent manager (Configuration, User interface, Klaro!): "silent" shows the visitor nothing and only blocks what needs a consent, "notice" shows the notice, "notice_modal" shows it as a modal, "manager" opens the consent settings at once. Drupal CMS installs it silent. Give the machine name or the start of the label.

```gherkin
Then the consent dialog mode should be "silent"
And the consent dialog mode should be "notice"
Then the consent dialog mode should not be "silent"
And the consent dialog mode should be "Notice dialog"
Then the consent dialog mode should not be "manager"
```

Pattern: `/^the consent dialog mode should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-consent-dialog-mode-should-be

### When I set the consent dialog mode to "silent"

Set the dialog mode of the consent manager and save its settings. This changes the site's configuration: set it back at the end of the scenario.

```gherkin
When I set the consent dialog mode to "silent"
And I set the consent dialog mode to "notice"
When we set the consent dialog mode to "notice_modal"
And we set the consent dialog mode to "manager"
When I set the consent dialog mode to "Notice dialog"
```

Pattern: `/^(?:I |we )*set the consent dialog mode to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-set-the-consent-dialog-mode-to

### Then the "Drupal CMS" consent service should be enabled

Assert a service of the consent manager is enabled or disabled, by its name, as the "Manage" tab lists it (Configuration, User interface, Klaro!, Manage). A fresh Drupal CMS enables only its two required services, "Drupal CMS" and "Consent manager"; nothing that tracks a visitor is on until the site owner enables it.

```gherkin
Then the "Drupal CMS" consent service should be enabled
And the "Consent manager" consent service should be enabled
Then the "Matomo" consent service should be disabled
And the "YouTube" consent service should be disabled
Then the "Google Analytics" consent service should be enabled
```

Pattern: `/^the "([^"]*)" consent service should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-consent-service-should-be-enabled

### When I schedule the content to be published on "2031-01-15" at "09:30"

On a content form, schedule the item to be published, or unpublished, on a date at a time: the step opens "Scheduling options", fills the date and the time, and, on a moderated content type, chooses the state the scheduler moves the item to. The date is `YYYY-MM-DD`, the time `HH:MM`, in the site's time zone. Save the form afterwards. Scheduler publishes when cron runs after that moment.

```gherkin
When I schedule the content to be published on "2031-01-15" at "09:30"
And I schedule the content to be unpublished on "2031-02-01" at "18:00"
When we schedule the content to be published on "2030-12-24" at "08:00"
And we schedule the content to be unpublished on "2031-06-30" at "23:59"
Given I schedule the content to be published on "2032-03-01" at "00:05"
```

Pattern: `/^(?:I |we )*schedule the content to be (published|unpublished) on "(\d{4}-\d{2}-\d{2})" at "(\d{2}:\d{2})"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-schedule-the-content-to-be-published-on-at

### Then the scheduled content should list "Spring campaign"

Assert the "Scheduled content" listing (`/admin/content/scheduled`) lists, or does not list, a content item by its title. The step opens the listing itself. Needs a user who may view scheduled content.

```gherkin
Then the scheduled content should list "Spring campaign"
And the scheduled content should list "Opening hours"
Then the scheduled content should not list "Spring campaign"
And the scheduled content should not list "Old news"
Then the scheduled content should list "Privacy policy"
```

Pattern: `/^the scheduled content should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-scheduled-content-should-list

### Then the "Basic" workflow should have the "Draft" state

Assert a workflow has, or does not have, a state or a transition, by the labels its edit page shows (Configuration, Workflow, Workflows). Drupal CMS ships the "Basic" workflow with the states Draft, Published and Unpublished and the transitions Create new draft, Publish and Unpublish. Needs a user who may administer workflows.

```gherkin
Then the "Basic" workflow should have the "Draft" state
And the "Basic" workflow should have the "Published" state
Then the "Basic" workflow should have the "Publish" transition
And the "Basic" workflow should not have the "Archived" state
Then the "Basic" workflow should not have the "Archive" transition
```

Pattern: `/^the "([^"]*)" workflow should( not)* have the "([^"]*)" (state|transition)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-workflow-should-have-the-state

### When I add a redirect from "old-address" to "/home"

Add a URL redirect through Configuration, Search and metadata, URL redirects (`/admin/config/search/redirect/add`): from a path of the site to another path or an absolute URL, with the default status (301). Needs a user who may administer redirects.

```gherkin
When I add a redirect from "old-address" to "/home"
And I add a redirect from "/old-address" to "/privacy-policy"
When we add a redirect from "summer-2025" to "/campaigns"
And we add a redirect from "press" to "https://example.com/press"
Given I add a redirect from "legal" to "/privacy-policy"
```

Pattern: `/^(?:I |we )*add a redirect from "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-add-a-redirect-from-to

### Then the path "/old-address" should redirect to "/home"

Assert a path of the site answers with a redirect to a target, or does not: the path is requested without following redirects, and the `Location` of the answer is compared with the target (a path, or an absolute URL). The request is anonymous, so it sees what a visitor and a search engine see.

```gherkin
Then the path "/old-address" should redirect to "/home"
And the path "/summer-2025" should redirect to "/campaigns"
Then the path "/press" should redirect to "https://example.com/press"
And the path "/old-address" should not redirect to "/home"
Then the path "/legal" should not redirect to "/privacy-policy"
```

Pattern: `/^the path "([^"]*)" should( not)* redirect to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-path-should-redirect-to

### When I delete the redirect from "old-address"

Delete a URL redirect by its source path, through the redirects listing (`/admin/config/search/redirect`) and the confirmation. Keeps a scenario that adds a redirect repeatable.

```gherkin
When I delete the redirect from "old-address"
And I delete the redirect from "/old-address"
When we delete the redirect from "summer-2025"
And we delete the redirect from "press"
Then I delete the redirect from "legal"
```

Pattern: `/^(?:I |we )*delete the redirect from "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-delete-the-redirect-from

### When I pass the spam protection of the form

Pass the spam protection of the form on screen, the way a visitor does: tick the "I'm not a robot" box of the ALTCHA widget and wait until it reports "verified". The browser solves a proof of work against the site; no outside service is called. It needs the HTTPS address of the site, because browsers offer the Web Crypto API only in a secure context. The step then waits out the minimum time Honeypot wants between the page load and the submission (`worldParameters.formTimeLimit` in seconds, 5 on Drupal CMS, 0 for a site without Honeypot's time limit): the one delay the site itself requires. A form without the widget only gets the time limit.

```gherkin
When I pass the spam protection of the form
And I pass the spam protection of the form
When we pass the spam protection of the form
And we pass the spam protection of the form
Given I pass the spam protection of the form
```

Pattern: `/^(?:I |we )*pass the spam protection of the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-pass-the-spam-protection-of-the-form

### Then I should see the form confirmation

Assert the confirmation a webform shows after a submission is, or is not, on screen, optionally with its text.

```gherkin
Then I should see the form confirmation
And I should see the form confirmation "Thanks for contacting us!"
Then I should not see the form confirmation
And we should see the form confirmation "We have received your message"
Then we should not see the form confirmation "Thanks"
```

Pattern: `/^(?:I |we )*should( not)* see the form confirmation(?: "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-i-should-see-the-form-confirmation

### Then the "Contact" form should have 1 submission

Assert how many submissions a webform has, by the form's title, as the Webforms overview (`/admin/structure/webform`) counts them in its "Results" column. Needs a user who may administer webforms.

```gherkin
Then the "Contact" form should have 1 submission
And the "Contact" form should have 0 submissions
Then the "Contact" form should have at least 1 submission
And the "Newsletter" form should have 3 submissions
Then the "Feedback" form should have at least 2 submissions
```

Pattern: `/^the "([^"]*)" form should have (at least )?(\d+) submissions?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-form-should-have-1-submission

### When I clear the submissions of the "Contact" form

Clear every submission of a webform, by the form's title, through the form's "Results, Clear" page and its confirmation. Keeps a suite that submits a form from filling the site.

```gherkin
When I clear the submissions of the "Contact" form
And I clear the submissions of the "Contact" form
When we clear the submissions of the "Newsletter" form
And we clear the submissions of the "Feedback" form
Then I clear the submissions of the "Contact" form
```

Pattern: `/^(?:I |we )*clear the submissions of the "([^"]*)" form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-clear-the-submissions-of-the-form

### Given I am on the content trash

Open the trash: the listing of deleted content items (`/admin/content/trash`), or the listing of deleted builder pages (`/admin/content/trash/canvas_page`).

```gherkin
Given I am on the content trash
Given I am on the builder pages trash
And we are on the content trash page
Given I am on the builder page trash
And we are on the builder pages trash page
```

Pattern: `/^(?:I am |we are )*on the (content|builder pages?) trash(?: page)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/given-i-am-on-the-content-trash

### Then the content trash should hold "Old page"

Assert the trash holds, or does not hold, a deleted item by its title. The step opens the listing itself, so it can follow a delete directly.

```gherkin
Then the content trash should hold "Old page"
And the builder pages trash should hold "Landing"
Then the content trash should not hold "Old page"
And the builder pages trash should not hold "Landing"
Then the builder page trash should hold "Pricing"
```

Pattern: `/^the (content|builder pages?) trash should( not)* hold "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-content-trash-should-hold

### When I purge "Old page" from the content trash

Restore an item from the trash, or purge it (delete it for good, which also frees its URL alias): the step opens the listing, follows the "Restore" or "Purge" operation of the item's row, confirms, and waits for the confirmation form to send the browser back. When several deleted items share the title, "purge" removes every one of them and "restore" brings back the most recently deleted.

```gherkin
When I purge "Old page" from the content trash
And I purge "Landing" from the builder pages trash
When I restore "Old page" from the content trash
And we restore "Landing" from the builder pages trash
When we purge "Pricing" from the builder page trash
```

Pattern: `/^(?:I |we )*(restore|purge) "([^"]*)" from the (content|builder pages?) trash$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-purge-from-the-content-trash

### When I log in with the email address of "content editor"

Log in with a user's email address instead of the username, which Drupal CMS accepts through the Login Email or Username module. The user comes from `worldParameters.users` and needs an `email` key next to its password.

```gherkin
When I log in with the email address of "content editor"
And I log in with the email address of the "admin" user
When we log in with the email address of "content editor"
Given I log in with the email address of the "content editor" user
And we log in with the email address of "admin"
```

Pattern: `/^(?:I |we )*log in with the email address of (?:the )?"([^"]*)"(?: user)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/when-i-log-in-with-the-email-address-of

### Given I am on the dashboard

Open the administrative dashboard (`/admin/dashboard`), the page Drupal CMS lands on after login.

```gherkin
Given I am on the dashboard
Given I am on the admin dashboard
Given we are on the dashboard page
And I am on the admin dashboard page
Given on the dashboard
```

Pattern: `/^(?:I am |we are )*on the (?:admin )?dashboard(?: page)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/given-i-am-on-the-dashboard

### Then I should see the dashboard

Assert the dashboard is, or is not, on screen: the Dashboard module's `.dashboard` layout, which only the dashboard page renders. A page that merely carries a "Dashboard" title, or the login form a visitor gets in its place, does not count.

```gherkin
Then I should see the dashboard
And I should see the admin dashboard
Then we should see the dashboard
And I should not see the dashboard
Then we should not see the admin dashboard
```

Pattern: `/^(?:I |we )*should( not)* see the (?:admin )?dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-i-should-see-the-dashboard

### Then I should see the "Recent content" dashboard section

Assert a dashboard section (a block placed on the dashboard, such as "Recent content", "Top tasks" or "Announcements") is, or is not, shown. The section is found by its heading, so a section a role may not see stays absent even when its name appears elsewhere on the page.

```gherkin
Then I should see the "Recent content" dashboard section
And I should see the "Top tasks" dashboard section
Then we should see the "Announcements" dashboard section
And I should not see the "Announcements" dashboard section
Then I should not see the "Site status" dashboard section
```

Pattern: `/^(?:I |we )*should( not)* see the "([^"]*)" dashboard section$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-i-should-see-the-dashboard-section

### Given the site template is "drupal_cms_starter"

Run the rest of the scenario only on a site installed with the named site template; on any other template the scenario is skipped (reported as skipped, not failed), so one suite serves every template a project tests. The template the site has comes from `worldParameters.siteTemplate` (`DRUPAL_SITE_TEMPLATE`, default `drupal_cms_starter`).

```gherkin
Given the site template is "drupal_cms_starter"
Given the site template is "Starter"
Given the site was installed with the "drupal_cms_blank" site template
Given the "drupal_cms_starter" site template is installed
Given the site template is "drupal/drupal_cms_starter"
```

Pattern: `/^(?:the site template is "([^"]*)"|the site was installed with the "([^"]*)" site template|the "([^"]*)" site template is installed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/given-the-site-template-is

### Given the "drupal_cms_forms" recipe is applied

Run the rest of the scenario only when an add-on recipe was applied to the site (Drupal CMS's Forms, Search, SEO tools, Accessibility tools, ..., or any recipe by machine name); otherwise the scenario is skipped. The recipes the site has come from `worldParameters.recipes` (`DRUPAL_CMS_RECIPES`, comma separated).

```gherkin
Given the "drupal_cms_forms" recipe is applied
Given the "drupal_cms_search" recipe is applied
Given the "drupal_cms_seo_tools" recipe is applied
Given the "drupal_cms_accessibility_tools" recipe was applied
Given the "my_site_blog" recipe is applied
```

Pattern: `/^the "([^"]*)" recipe (?:is|was) applied$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/given-the-recipe-is-applied

### Then the site template should be "drupal_cms_starter"

Assert what the suite was told about the site template, as a plain statement for a report: fails when the template on record is another one. Pair it with the core pack's site structure steps to assert what the template actually put in place (content types, roles, menus, the front page, the default theme, the builder pages).

```gherkin
Then the site template should be "drupal_cms_starter"
Then the site template should be "Starter"
Then the site template should not be "drupal_cms_blank"
And the site template should be "drupal_cms_starter"
Then the site template should not be "Blank"
```

Pattern: `/^the site template should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/drupal-cms-step-definitions/then-the-site-template-should-be

### Then the site should have at least 1 builder page

Assert the site answers the page builder's content listing with at least a number of builder pages, which is the quickest proof that a site template with page builder default content applied: the listing of the authoring API is read with the current session.

```gherkin
Then the site should have at least 1 builder page
Then the site should have at least 2 builder pages
And the site should have at least 5 builder pages
Then the site should have at least 1 builder pages
And the site should have at least 3 builder pages
```

Pattern: `/^the site should have at least (\d+) builder pages?$/`
