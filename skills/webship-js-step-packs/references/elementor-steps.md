# @webship-js/elementor-steps

> Source: @webship-js/elementor-steps 2.0.1 (npm, MIT), https://github.com/webship/elementor-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the pages list should offer the builder for "Widgets"
- Then the builder should be refused for the post "Contributor draft"
- Then the role manager should keep "Contributor" out of the builder
- When I open the page "Widgets" in the builder
- Given I am editing a new page "Suite landing" in the builder
- Then I should see the page builder
- When I exit the builder
- When I search the widgets panel for "Counter"
- Then the widgets panel should list "Counter"
- When I add the "Heading" widget to the page
- When I select the "Heading" widget
- Then the panel should edit the "Heading" widget
- When I open the "Style" tab of the panel
- When I open the "Layout" section of the panel
- When I set the "Title" control to "Welcome to the suite"
- Then the "Title" control should be "Welcome to the suite"
- Then the page should have 1 "Heading" widget
- Then the "Heading" widget should show "Welcome to the suite"
- Then the "Heading" widget should have "text-align" set to "center"
- When I duplicate the "Counter" widget
- When I undo the last change in the builder
- Then the builder history should list "Heading Added"
- When I switch the builder to the "Tablet" view
- Then the builder should show the "Tablet" view
- When I open the page settings in the builder
- When I open the site settings in the builder
- Then the global colors should include "Primary"
- When I publish the page in the builder
- When I save the page as a draft in the builder
- Then the builder should have unsaved changes
- Then the page should be "Published" in the builder
- Then I should see the builder message "Your Page is live"
- Then the preview of the changes should show "Welcome to the suite"
- When I view the page from the builder
- Then the page should be made with the page builder
- When I open the "Features" tab of the page
- Then the "Features" tab should be open
- Then the open tab should show "Drag, drop and publish."
- When I open the "Returns" accordion item
- Then the "Returns" accordion item should be open
- Then the counter "Projects finished" should reach "250+"
- Then the progress bar "Design" should be at 75%
- Then I should see the "Planned maintenance" alert box
- When I dismiss the "Planned maintenance" alert box
- Then the icon list item "Read the guide" should link to "/sample-page/"
- When I save the page as a template named "Suite saved page"
- When I open the template library in the builder
- When I open the "Templates" tab of the template library
- Then the template library should list "Call to action"
- When I insert the template "Call to action"
- When I close the template library
- Then the saved templates should list "Call to action"

Cucumber step definitions for sites built with the Elementor page builder on WordPress (the free plugin), a plugin for webship-js (Playwright and Cucumber): opening a page in the builder, the widgets panel (search, add by dragging into the page, select, the Content, Style and Advanced tabs and their controls), duplicate and delete, undo and the history, the responsive modes, the page settings, saving a draft, publishing and the preview, saved templates and the template library, the site settings, the role manager, and the front end of the free widgets (tabs, accordion, counter, progress bar, alert, icon list, image carousel). It brings @webship-js/wordpress-steps along for the login and the administration area.

- Install: `npm install --save-dev @webship-js/elementor-steps`
- npm: https://www.npmjs.com/package/@webship-js/elementor-steps
- Source: https://github.com/webship/elementor-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/elementor-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (52)

### Then the pages list should offer the builder for "Widgets"

Assert the list of pages or posts offers (or does not offer) the link that opens a page in the builder, in the row of the page with that title. The list is opened first.

```gherkin
Then the pages list should offer the builder for "Widgets"
And the posts list should not offer the builder for "Contributor draft"
Then the pages list should offer the builder for "Builder Playground"
Then the posts list should offer the builder for "Author notes"
And the pages list should not offer the builder for "Sample Page"
```

Pattern: `/^the (page|post)s list should( not)* offer the builder for "([^"]*)"$/`

### Then the builder should be refused for the post "Contributor draft"

Try to open a page or post in the builder by its address, and assert the site refuses: the browser does not end in the builder.

```gherkin
Then the builder should be refused for the post "Contributor draft"
And the builder should be refused for the page "Widgets"
Then the page builder should be refused for the post "Contributor draft"
Then the builder should be refused for the post "Author notes"
And the page builder should be refused for the page "Builder Playground"
```

Pattern: `/^the (?:page )?builder should be refused for the (page|post) "([^"]*)"$/`

### Then the role manager should keep "Contributor" out of the builder

Assert the role manager keeps a role out of the builder (its "No access to editor" box ticked), or lets it in. The role manager's screen is opened first.

```gherkin
Then the role manager should keep "Contributor" out of the builder
And the role manager should not keep "Editor" out of the builder
Then the role manager should not keep "Author" out of the builder
Then the role manager should keep "Contributor" out of the page builder
And the role manager should not keep "Subscriber" out of the builder
```

Pattern: `/^the role manager should( not)* keep "([^"]*)" out of the (?:page )?builder$/`

### When I open the page "Widgets" in the builder

Open a page or a post in the page builder by its title, and wait for the builder to load. It goes the way a person goes: to the list of pages or posts, then the row's link that opens the builder; a page that was never built with the builder has no such link, so its builder address is opened.

```gherkin
When I open the page "Widgets" in the builder
And I open the page "Builder Playground" in the builder
When we open the post "Author notes" in the builder
Given I open the page "Builder Playground" in the page builder
When I open the post "Author notes" in the page builder
```

Pattern: `/^(?:I |we )*open the (page|post) "([^"]*)" in the (?:page )?builder$/`

### Given I am editing a new page "Suite landing" in the builder

Make a new draft page with a title (through the REST API, as the account of the session) and open it in the builder. The page is deleted again after the scenario. Use a title with "Suite" in it: the build script's reset removes every such page after a run that stopped half way.

```gherkin
Given I am editing a new page "Suite landing" in the builder
Given we are editing a new page "Suite drafts" in the builder
And I am editing a new page "Suite responsive" in the builder
Given I am editing a new page "Suite templates" in the page builder
Given I am editing a new post "Suite story" in the builder
```

Pattern: `/^(?:I am |we are )*editing a new (page|post) "([^"]*)" in the (?:page )?builder$/`

### Then I should see the page builder

Assert the page builder is (or is not) on the screen, loaded, editing the page with the title when one is given (the document name in the top bar).

```gherkin
Then I should see the page builder
Then I should not see the page builder
Then I should see the page builder editing "Widgets"
And we should see the page builder editing "Builder Playground"
Then I should see the builder
```

Pattern: `/^(?:I |we )*should( not)* see the (?:page )?builder(?: editing "([^"]*)")?$/`

### When I exit the builder

Leave the builder for the administration through its menu ("Exit to WordPress"), and wait for the administration screen.

```gherkin
When I exit the builder
And I exit the page builder
When we exit the builder
Then I exit the builder
When I leave the builder
```

Pattern: `/^(?:I |we )*(?:exit|leave) the (?:page )?builder$/`

### When I search the widgets panel for "Counter"

Type in the search field of the widgets panel.

```gherkin
When I search the widgets panel for "Counter"
And I search the widgets panel for "progress"
When we search the widgets panel for "Icon"
When I search the widgets panel for "Tabs"
When I search the widgets panel for "map"
```

Pattern: `/^(?:I |we )*search the widgets panel for "([^"]*)"$/`

### Then the widgets panel should list "Counter"

Assert the widgets panel lists (or does not list) a widget a person can use. A widget the free plugin only shows with a lock (a paid one) counts as not listed. After a search, the list is the search's result.

```gherkin
Then the widgets panel should list "Counter"
And the widgets panel should not list "Countdown"
Then the widgets panel should list "Progress Bar"
Then the widgets panel should not list "Form"
And the widgets panel should list "Icon List"
```

Pattern: `/^the widgets panel should( not)* list "([^"]*)"$/`

### When I add the "Heading" widget to the page

Add a widget to the page: find it in the widgets panel (by its name, in a group of the panel when one is given) and drag it into the page, onto the "Drag widget here" area at its end, as a person does. The builder puts it in a new container and opens its settings in the panel. Where the panel has two widgets of a name (a plain one and one of the new kind), the plain one is taken; name the group for the other.

```gherkin
When I add the "Heading" widget to the page
And I add the "Counter" widget to the page
When we add the "Text Editor" widget to the page
When I add the "Heading" widget from the "Atomic Elements" group to the page
And I add the "Button" widget from the "Basic" group to the page
```

Pattern: `/^(?:I |we )*add the "([^"]*)" widget(?: from the "([^"]*)" group)? to the page$/`

### When I select the "Heading" widget

Select a widget of the page in the builder, so the panel shows its settings: the first of its kind, or the one that shows a text. It goes through the widget's own "Edit <name>" handle, which the builder shows when the pointer is over the widget.

```gherkin
When I select the "Heading" widget
And I select the "Counter" widget
When I select the "Heading" widget with "Playground heading"
When we select the "Button" widget with "Playground button"
And I select the "Text Editor" widget
```

Pattern: `/^(?:I |we )*select the "([^"]*)" widget(?: with "([^"]*)")?$/`

### Then the panel should edit the "Heading" widget

Assert the panel edits a widget (its title "Edit <name>"), or shows one of its other views ("Elements", "Page Settings", "History", "Site Settings").

```gherkin
Then the panel should edit the "Heading" widget
And the panel should edit the "Counter" widget
Then the panel should show "Page Settings"
Then the panel should show "History"
And the panel should show "Elements"
```

Pattern: `/^the panel should (?:edit the "([^"]*)" widget|show "([^"]*)")$/`

### When I open the "Style" tab of the panel

Open a tab of the panel: "Content", "Style" or "Advanced" for a widget, "Actions" or "Revisions" in the history.

```gherkin
When I open the "Style" tab of the panel
And I open the "Content" tab of the panel
When we open the "Advanced" tab of the panel
When I open the "Revisions" tab of the panel
And I open the "Actions" tab of the panel
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab of the panel$/`

### When I open the "Layout" section of the panel

Open a section of the panel's open tab ("Text Shadow", "Motion Effects"), so its controls show. A section that is open stays open.

```gherkin
When I open the "Layout" section of the panel
And I open the "Motion Effects" section of the panel
When we open the "Background" section of the panel
When I open the "Border" section of the panel
And I open the "Responsive" section of the panel
```

Pattern: `/^(?:I |we )*open the "([^"]*)" section of the panel$/`

### When I set the "Title" control to "Welcome to the suite"

Set a control of the panel by its label: a text, a text area, a number or a link is typed in; a select chooses the option with that text; a set of buttons (an alignment) presses the one with that name; a switch is turned "on" or "off". The builder shows the change in the page at once.

```gherkin
When I set the "Title" control to "Welcome to the suite"
And I set the "HTML Tag" control to "H1"
When I set the "Alignment" control to "Center"
When I set the "Hide Title" control to "on"
And I set the "Ending Number" control to "42"
```

Pattern: `/^(?:I |we )*set the "([^"]*)" control to "([^"]*)"$/`

### Then the "Title" control should be "Welcome to the suite"

Assert the value a control of the panel holds: the text of a field, the option a select shows, the pressed button of a set, "on" or "off" for a switch.

```gherkin
Then the "Title" control should be "Welcome to the suite"
And the "HTML Tag" control should be "H1"
Then the "Alignment" control should be "Center"
Then the "Hide Title" control should be "on"
And the "Ending Number" control should be "42"
```

Pattern: `/^the "([^"]*)" control should be "([^"]*)"$/`

### Then the page should have 1 "Heading" widget

Assert how many widgets of a kind the page holds, in the builder or on the page a visitor sees.

```gherkin
Then the page should have 1 "Heading" widget
And the page should have 2 "Counter" widgets
Then the page should have 0 "Alert" widgets
Then the page should have 1 "Tabs" widget
And the page should have 3 "Text Editor" widgets
```

Pattern: `/^the page should have (\d+) "([^"]*)" widgets?$/`

### Then the "Heading" widget should show "Welcome to the suite"

Assert a widget of the page (the first of its kind) shows, or does not show, a text: in the builder's preview, or on the page a visitor sees.

```gherkin
Then the "Heading" widget should show "Welcome to the suite"
And the "Button" widget should show "Playground button"
Then the "Heading" widget should not show "Playground heading"
Then the "Counter" widget should show "Projects finished"
And the "Alert" widget should show "Planned maintenance"
```

Pattern: `/^the "([^"]*)" widget should( not)* show "([^"]*)"$/`

### Then the "Heading" widget should have "text-align" set to "center"

Assert a CSS property of the text of a widget (the first of its kind), as the browser computes it: what a style control changed.

```gherkin
Then the "Heading" widget should have "text-align" set to "center"
And the "Heading" widget should have "text-transform" set to "uppercase"
Then the "Button" widget should have "text-align" set to "center"
Then the "Text Editor" widget should have "text-align" set to "start"
And the "Heading" widget should have "font-style" set to "normal"
```

Pattern: `/^the "([^"]*)" widget should have "([^"]*)" set to "([^"]*)"$/`

### When I duplicate the "Counter" widget

Duplicate or delete a widget through the menu its right click opens (the first of its kind, or the one that shows a text).

```gherkin
When I duplicate the "Counter" widget
And I delete the "Counter" widget
When I delete the "Heading" widget with "Playground heading"
When we duplicate the "Button" widget with "Playground button"
And I delete the "Text Editor" widget
```

Pattern: `/^(?:I |we )*(duplicate|delete) the "([^"]*)" widget(?: with "([^"]*)")?$/`

### When I undo the last change in the builder

Undo or redo the last change in the builder, with its keyboard shortcuts.

```gherkin
When I undo the last change in the builder
And I undo the last change in the builder
When we undo the last change in the page builder
When I redo the last change in the builder
And I redo the last change in the page builder
```

Pattern: `/^(?:I |we )*(undo|redo) the last change in the (?:page )?builder$/`

### Then the builder history should list "Heading Added"

Open the history of the builder (its "History" button) and assert it lists, or does not list, an action ("Heading Added", "Counter Duplicate"). Only actions still applied count: an undone action is greyed out and not listed.

```gherkin
Then the builder history should list "Heading Added"
And the builder history should list "Heading Title Edited"
Then the builder history should not list "Counter Removed"
Then the builder history should list "Counter Duplicate"
And the builder history should not list "Heading Added"
```

Pattern: `/^the builder history should( not)* list "([^"]*)"$/`

### When I switch the builder to the "Tablet" view

Show the page as a screen of another size: "Desktop", "Tablet" or "Mobile" (the buttons of the top bar, "Tablet Portrait (up to 1024px)"...).

```gherkin
When I switch the builder to the "Tablet" view
And I switch the builder to the "Mobile" view
When we switch the builder to the "Desktop" view
When I switch the page builder to the "Mobile Portrait" view
And I switch the builder to the "Tablet Portrait" view
```

Pattern: `/^(?:I |we )*switch the (?:page )?builder to the "([^"]*)" view$/`

### Then the builder should show the "Tablet" view

Assert the view the builder shows ("Desktop", "Tablet", "Mobile"): its button pressed in the top bar, and the preview at most as wide as that screen (a tablet up to 1024 pixels, a mobile up to 767).

```gherkin
Then the builder should show the "Tablet" view
And the builder should show the "Mobile" view
Then the builder should show the "Desktop" view
Then the page builder should show the "Mobile" view
And the builder should show the "Tablet" view
```

Pattern: `/^the (?:page )?builder should show the "([^"]*)" view$/`

### When I open the page settings in the builder

Open the page settings in the panel (the "Page Settings" button of the top bar): the title, the status, "Hide Title" and the layout of the page.

```gherkin
When I open the page settings in the builder
And I open the page settings in the builder
When we open the page settings in the page builder
When I open the page settings in the builder
Given I open the page settings in the builder
```

Pattern: `/^(?:I |we )*open the page settings in the (?:page )?builder$/`

### When I open the site settings in the builder

Open the site settings of the builder (from the menu of its logo), and one of their parts when it is named ("Global Colors", "Global Fonts", "Site Identity", "Layout").

```gherkin
When I open the site settings in the builder
When I open the "Global Colors" site settings in the builder
And I open the "Global Fonts" site settings in the builder
When we open the "Layout" site settings in the page builder
When I open the "Site Identity" site settings in the builder
```

Pattern: `/^(?:I |we )*open the (?:"([^"]*)" )?site settings in the (?:page )?builder$/`

### Then the global colors should include "Primary"

Assert the global colours of the site settings hold a colour by its name, and with a value when one is given ("#6EC1E4"). Open the "Global Colors" site settings first.

```gherkin
Then the global colors should include "Primary"
And the global colors should include "Accent" with the value "#61CE70"
Then the global colors should not include "Brand"
Then the global colors should include "Primary" with the value "#6EC1E4"
And the global colors should include "Text"
```

Pattern: `/^the global colors should( not)* include "([^"]*)"(?: with the value "([^"]*)")?$/`

### When I publish the page in the builder

Publish the page, or save its changes when it is published already, with the main button of the top bar, and wait for the builder's save to succeed.

```gherkin
When I publish the page in the builder
And I publish the page in the builder
When I save the changes in the builder
When we publish the post in the page builder
And I save the changes in the page builder
```

Pattern: `/^(?:I |we )*(?:publish the (?:page|post)|save the changes) in the (?:page )?builder$/`

### When I save the page as a draft in the builder

Save the page as a draft ("Save Draft" in the save options), and wait for the builder's save to succeed.

```gherkin
When I save the page as a draft in the builder
And I save the page as a draft in the builder
When we save the post as a draft in the builder
When I save the page as a draft in the page builder
And I save the post as a draft in the page builder
```

Pattern: `/^(?:I |we )*save the (?:page|post) as a draft in the (?:page )?builder$/`

### Then the builder should have unsaved changes

Assert whether the page in the builder has changes it has not saved: the builder's own record of a change since the last save (the one behind its question when the window closes).

```gherkin
Then the builder should have unsaved changes
Then the builder should not have unsaved changes
And the page builder should have unsaved changes
And the builder should not have unsaved changes
Then the page builder should not have unsaved changes
```

Pattern: `/^the (?:page )?builder should( not)* have unsaved changes$/`

### Then the page should be "Published" in the builder

Assert the status of the page in the builder, as its page settings show it ("Published", "Draft", "Pending Review", "Private").

```gherkin
Then the page should be "Published" in the builder
And the page should be "Draft" in the builder
Then the post should be "Pending Review" in the builder
Then the page should be "Private" in the page builder
And the post should be "Published" in the builder
```

Pattern: `/^the (?:page|post) should be "([^"]*)" in the (?:page )?builder$/`

### Then I should see the builder message "Your Page is live"

Assert the message the builder shows after an action, at the bottom of the screen ("Hurray! Your Page is live.", "Your changes have been saved.").

```gherkin
Then I should see the builder message "Your Page is live"
And I should see the builder message "Hurray! Your Page is live."
Then we should see the builder message "Your Page is live"
Then I should see the page builder message "saved"
And I should see the builder message "live"
```

Pattern: `/^(?:I |we )*should see the (?:page )?builder message "([^"]*)"$/`

### Then the preview of the changes should show "Welcome to the suite"

Open the preview of the changes (the eye of the top bar), which the builder opens in a new tab, and assert it shows, or does not show, a text. The tab is closed again; the builder stays.

```gherkin
Then the preview of the changes should show "Welcome to the suite"
And the preview of the changes should not show "Playground heading"
Then the preview of the changes should show "Projects finished"
Then the preview of the changes should show "Draft heading"
And the preview of the changes should not show "Lorem"
```

Pattern: `/^the preview of the changes should( not)* show "([^"]*)"$/`

### When I view the page from the builder

Leave the builder for the page as a visitor sees it ("View Page" in the save options), in the same tab.

```gherkin
When I view the page from the builder
And I view the page from the builder
When we view the post from the builder
When I view the page from the page builder
And I view the post from the page builder
```

Pattern: `/^(?:I |we )*view the (?:page|post) from the (?:page )?builder$/`

### Then the page should be made with the page builder

Assert the page on the screen is (or is not) made with the page builder: it holds the builder's content area (data-elementor-type) with at least one element.

```gherkin
Then the page should be made with the page builder
Then the page should not be made with the page builder
And the page should be made with the page builder
Then the page should be made with the builder
And the page should not be made with the builder
```

Pattern: `/^the page should( not)* be made with the (?:page )?builder$/`

### When I open the "Features" tab of the page

Open a tab of a tabs widget by its title, and wait for it to be selected.

```gherkin
When I open the "Features" tab of the page
And I open the "Pricing" tab of the page
When we open the "Overview" tab of the page
When I open the "Features" tab of the page
And I open the "Pricing" tab of the page
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab of the page$/`

### Then the "Features" tab should be open

Assert a tab is (or is not) the open one: selected in the tab list, its panel shown.

```gherkin
Then the "Features" tab should be open
And the "Overview" tab should not be open
Then the "Pricing" tab should be open
Then the "Features" tab should not be open
And the "Overview" tab should be open
```

Pattern: `/^the "([^"]*)" tab should( not)* be open$/`

### Then the open tab should show "Drag, drop and publish."

Assert the open tab's panel shows a text.

```gherkin
Then the open tab should show "Drag, drop and publish."
And the open tab should show "Free for every site."
Then the open tab should show "Everything a small team needs."
Then the open tab should not show "Free for every site."
And the open tab should not show "Drag, drop and publish."
```

Pattern: `/^the open tab should( not)* show "([^"]*)"$/`

### When I open the "Returns" accordion item

Open or close an item of an accordion by its title, and wait for its state (the accordion animates it).

```gherkin
When I open the "Returns" accordion item
And I close the "Returns" accordion item
When we open the "Shipping" accordion item
When I open the "Support" accordion item
And I close the "Shipping" accordion item
```

Pattern: `/^(?:I |we )*(open|close) the "([^"]*)" accordion item$/`

### Then the "Returns" accordion item should be open

Assert an accordion item is (or is not) open, and shows a text when one is given.

```gherkin
Then the "Returns" accordion item should be open
And the "Shipping" accordion item should not be open
Then the "Returns" accordion item should be open with "Returns are free for thirty days."
Then the "Support" accordion item should not be open
And the "Shipping" accordion item should be open with "Orders leave within two days."
```

Pattern: `/^the "([^"]*)" accordion item should( not)* be open(?: with "([^"]*)")?$/`

### Then the counter "Projects finished" should reach "250+"

Assert a counter, by its title, counts up to a number (with its prefix and suffix, as the visitor reads it: "250+"). The counter starts counting when it comes into view, so it is scrolled into view and the step waits for it to reach its end.

```gherkin
Then the counter "Projects finished" should reach "250+"
And the counter "Projects finished" should reach "250+"
Then the counter "Happy customers" should reach "1,200"
Then the counter "Projects finished" should reach "250+"
And the counter "Downloads" should reach "10k"
```

Pattern: `/^the counter "([^"]*)" should reach "([^"]*)"$/`

### Then the progress bar "Design" should be at 75%

Assert a progress bar, by its title, is at a percentage (its aria-valuenow, what a screen reader announces).

```gherkin
Then the progress bar "Design" should be at 75%
And the progress bar "Design" should be at 75%
Then the progress bar "Development" should be at 40%
Then the progress bar "Design" should be at 75 percent
And the progress bar "Testing" should be at 100%
```

Pattern: `/^the progress bar "([^"]*)" should be at (\d+)(?:%| percent)$/`

### Then I should see the "Planned maintenance" alert box

Assert the page shows (or does not show) an alert, by its title.

```gherkin
Then I should see the "Planned maintenance" alert box
And I should not see the "Planned maintenance" alert box
Then we should see the "Planned maintenance" alert box
Then I should not see the "Sale ends today" alert box
And we should not see the "Planned maintenance" alert box
```

Pattern: `/^(?:I |we )*should( not)* see the "([^"]*)" alert box$/`

### When I dismiss the "Planned maintenance" alert box

Dismiss an alert by its title, with its "Dismiss this alert." button, and wait for it to go.

```gherkin
When I dismiss the "Planned maintenance" alert box
And I dismiss the "Planned maintenance" alert box
When we dismiss the "Planned maintenance" alert box
When I dismiss the "Sale ends today" alert box
And we dismiss the "Planned maintenance" alert box
```

Pattern: `/^(?:I |we )*dismiss the "([^"]*)" alert box$/`

### Then the icon list item "Read the guide" should link to "/sample-page/"

Assert an item of an icon list links (or does not link) somewhere, by its text: to an address when one is given.

```gherkin
Then the icon list item "Read the guide" should link to "/sample-page/"
And the icon list item "Free updates" should not be a link
Then the icon list item "Read the guide" should be a link
Then the icon list item "Contact us" should link to "/contact/"
And the icon list item "Read the guide" should be a link
```

Pattern: `/^the icon list item "([^"]*)" should (?:(not )?be a link|link to "([^"]*)")$/`

### When I save the page as a template named "Suite saved page"

Save the page in the builder as a template of the site ("Save as Template" in the save options, "Site Templates"), with a name. The template is deleted again after the scenario. Use a name with "Suite" in it: the build script's reset removes every such template after a run that stopped half way.

```gherkin
When I save the page as a template named "Suite saved page"
And I save the page as a template named "Suite landing"
When we save the page as a template named "Suite copy"
When I save the post as a template named "Suite story"
And I save the page as a template named "Suite template"
```

Pattern: `/^(?:I |we )*save the (?:page|post) as a template named "([^"]*)"$/`

### When I open the template library in the builder

Open the template library of the builder: the folder button of the "Drag widget here" area at the end of the page.

```gherkin
When I open the template library in the builder
And I open the template library in the builder
When we open the template library in the page builder
When I open the template library in the page builder
Given I open the template library in the builder
```

Pattern: `/^(?:I |we )*open the template library in the (?:page )?builder$/`

### When I open the "Templates" tab of the template library

Open a tab of the template library ("Blocks", "Pages", "Templates"). The "Templates" tab lists the site's saved templates.

```gherkin
When I open the "Templates" tab of the template library
And I open the "Templates" tab of the template library
When we open the "Templates" tab of the template library
When I open the "Templates" tab of the template library
Given I open the "Templates" tab of the template library
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab of the template library$/`

### Then the template library should list "Call to action"

Assert the "Templates" tab of the library lists, or does not list, a saved template of the site by its name.

```gherkin
Then the template library should list "Call to action"
And the template library should list "Suite saved page"
Then the template library should not list "Suite removed"
Then the template library should list "Suite landing"
And the template library should not list "Pricing table"
```

Pattern: `/^the template library should( not)* list "([^"]*)"$/`

### When I insert the template "Call to action"

Insert a saved template of the site into the page (its "Insert" button in the "Templates" tab). The library closes and the page holds the template's widgets; a question about the template's page settings is answered "No".

```gherkin
When I insert the template "Call to action"
And I insert the template "Suite saved page"
When we insert the template "Call to action"
When I insert the template "Suite landing"
And I insert the template "Call to action"
```

Pattern: `/^(?:I |we )*insert the template "([^"]*)"$/`

### When I close the template library

Close the template library.

```gherkin
When I close the template library
And I close the template library
When we close the template library
Then I close the template library
Given I close the template library
```

Pattern: `/^(?:I |we )*close the template library$/`

### Then the saved templates should list "Call to action"

Assert the list of saved templates in the administration ("Saved templates" admin screen) lists, or does not list, a template, of a type when one is given ("Page", "Section", "Container").

```gherkin
Then the saved templates should list "Call to action"
And the saved templates should list "Call to action" as a "Section"
Then the saved templates should not list "Suite removed"
Then the saved templates should list "Suite saved page" as a "Page"
And the saved templates should not list "Pricing table"
```

Pattern: `/^the saved templates should( not)* list "([^"]*)"(?: as an? "([^"]*)")?$/`
