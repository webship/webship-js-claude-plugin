# @webship-js/statamic-steps

> Source: @webship-js/statamic-steps 2.0.2 (npm, MIT), https://github.com/webship/statamic-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the "Blog" collection
- Then the collection should list the entry "Field notes"
- When I create the entry "Webship test note" in the "Blog" collection
- When I edit the entry "Field notes"
- When I fill in the rich text field "Intro" with "A note written by the suite."
- Then the rich text field "Intro" should contain "Notes from a walk along the creek"
- When I switch "Published" off
- When I save with "Save & Publish"
- When I publish the entry "Webship draft note"
- Then the field "Sections" should have 2 sets
- Then the field "Sections" should have the set "Text block"
- Given I am a logged in user with the "administrator" user
- When I log in with the "administrator" user
- When I log in as "administrator@example.com" with the password "not-the-right-password"
- Given I am not logged in
- Then I should be logged in with the "administrator" user
- When I sign out of the control panel
- Then I should be signed out of the control panel
- Then the control panel should refuse "administrator" with a wrong password
- Then the control panel should say "Entry published"
- Then the site should show "Field notes" at "/field-notes"
- Then the "Main navigation" menu should link "Topics" to "/topics"
- Then the page should link to the entry "Field notes"
- Then the page title should be "Home — Starter's Creek"
- When I open the "Main" navigation
- Then the navigation should list "Home", "Topics", "The Archive", "About the Creek"
- When I add the link "Webship test link" to "/archive" to the navigation
- When I remove "Webship test link" from the navigation
- When I open the "Topics" taxonomy
- Then the taxonomy should list the term "Design & making"
- When I create the term "Webship test topic" in the "Topics" taxonomy
- When I delete the term "Webship test topic"
- When I open the "Assets" asset container
- Then the assets should list "donut.jpg"
- When I upload the asset "webship-test-image.png"
- When I delete the asset "webship-test-image.png"
- When I open the "Settings" globals
- When I set the global "Site Name" to "Webship creek"
- Then the global "Site Name" should read "Starter's Creek"

Cucumber step definitions for Statamic, the flat-file CMS (its free Solo edition), a pack for webship-js (Playwright and Cucumber): signing in and out of the Control Panel and the refusal, entries with rich text saved as drafts and published, a field of sets read set by set, navigation, taxonomies, assets uploaded and deleted, a global changed and put back, and the front end a visitor reads. What a scenario adds is removed at its end; a setting it changes is put back.

- Install: `npm install --save-dev @webship-js/statamic-steps`
- npm: https://www.npmjs.com/package/@webship-js/statamic-steps
- Source: https://github.com/webship/statamic-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions
- Load it: add `'node_modules/@webship-js/statamic-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (39)

### When I open the "Blog" collection

Open a collection of the Control Panel by its title, from its Collections page; the step waits until its listing has loaded.

```gherkin
When I open the "Blog" collection
When I open the "Pages" collection
And I open the "Blog" collection
When we open the "Blog" collection
Given I open the "Pages" collection
```

Pattern: `/^(?:I|we) open the "([^"]+)" collection$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-open-the-collection

### Then the collection should list the entry "Field notes"

The listing of the collection that is open lists an entry of this title, or not; with a status, the entry has it ("Published" or "Draft"), as the Status column says.

```gherkin
Then the collection should list the entry "Field notes"
Then the collection should list the entry "Webship test note" as "Draft"
And the collection should list the entry "Webship test note" as "Published"
Then the collection should not list the entry "Webship test note"
* the collection should list the entry "Field notes" as "Published"
```

Pattern: `/^the collection should( not)? list the entry "([^"]+)"(?: as "(Published|Draft|Scheduled|Expired)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-collection-should-list-the-entry

### When I create the entry "Webship test note" in the "Blog" collection

Start a new entry in a collection: its Create Entry, then its title, typed as a person types it; the step waits until the form has made the slug from the title. The entry is deleted at the end of the scenario, whether it was saved or not.

```gherkin
When I create the entry "Webship test note" in the "Blog" collection
When I create the entry "Webship draft note" in the "Blog" collection
And I create the entry "Webship test page" in the "Pages" collection
When we create the entry "Webship test note" in the "Blog" collection
Given I create the entry "Webship test note" in the "Blog" collection
```

Pattern: `/^(?:I|we) create the entry "([^"]+)" in the "([^"]+)" collection$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-create-the-entry-in-the-collection

### When I edit the entry "Field notes"

Open an entry of the collection that is open, from its listing, to edit it; the step waits until its form shows.

```gherkin
When I edit the entry "Field notes"
When I edit the entry "Webship test note"
And I edit the entry "Field notes"
When we edit the entry "Field notes"
* I edit the entry "Webship draft note"
```

Pattern: `/^(?:I|we) edit the entry "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-edit-the-entry

### When I fill in the rich text field "Intro" with "A note written by the suite."

Type a text into a rich text field of the entry form, by its label, as a person types it: at the end of what it holds.

```gherkin
When I fill in the rich text field "Intro" with "A note written by the suite."
And I fill in the rich text field "Main Content" with "The body of the note."
When we fill in the rich text field "Intro" with "Short and plain."
When I fill in the rich text field "Main Content" with "Second paragraph."
* I fill in the rich text field "Intro" with "Hello."
```

Pattern: `/^(?:I|we) fill in the rich text field "([^"]+)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-fill-in-the-rich-text-field-with

### Then the rich text field "Intro" should contain "Notes from a walk along the creek"

A rich text field of the entry form holds this text (as the editor shows it), or not.

```gherkin
Then the rich text field "Intro" should contain "Notes from a walk along the creek"
And the rich text field "Main Content" should contain "The body of the note."
Then the rich text field "Intro" should not contain "Lorem ipsum"
Then the rich text field "Intro" should contain "written down in blocks"
* the rich text field "Intro" should contain "A note written by the suite."
```

Pattern: `/^the rich text field "([^"]+)" should( not)? contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-rich-text-field-should-contain

### When I switch "Published" off

Turn a switch of the entry form on or off, by its name ("Published"); the step waits until it says so.

```gherkin
When I switch "Published" off
When I switch "Published" on
And I switch "Published" off
When we switch "Published" on
* I switch "Published" off
```

Pattern: `/^(?:I|we) switch "([^"]+)" (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-switch-off

### When I save with "Save & Publish"

Save the form with its save button, by the words it shows ("Save & Publish", "Save Draft", "Save & Unpublish", "Save"); the step waits for the site's answer to the save, and fails with the form's own message when it refuses.

```gherkin
When I save with "Save & Publish"
When I save with "Save Draft"
And I save with "Save & Unpublish"
When we save with "Save"
* I save with "Save & Publish"
```

Pattern: `/^(?:I|we) save with "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-save-with

### When I publish the entry "Webship draft note"

A row action of the collection's listing, confirmed in the Control Panel's own dialog: publish a draft, unpublish a published entry, or delete an entry. The step waits for the site's answer.

```gherkin
When I publish the entry "Webship draft note"
When I unpublish the entry "Webship test note"
When I delete the entry "Webship test note"
And we delete the entry "Webship draft note"
* I publish the entry "Webship test note"
```

Pattern: `/^(?:I|we) (publish|unpublish|delete) the entry "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-publish-the-entry

### Then the field "Sections" should have 2 sets

A field of sets (blocks of fields, each of a kind) on the entry form has this many sets.

```gherkin
Then the field "Sections" should have 2 sets
And the field "Sections" should have 2 sets
Then the field "Sections" should have 0 sets
Then the field "Blocks" should have 3 sets
* the field "Sections" should have 1 set
```

Pattern: `/^the field "([^"]+)" should have (\d+) sets?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-field-should-have-2-sets

### Then the field "Sections" should have the set "Text block"

A field of sets on the entry form holds a set of this kind (the heading the set shows: "Text block"), and with a field and a value, that set's field holds that value.

```gherkin
Then the field "Sections" should have the set "Text block"
Then the field "Sections" should have the set "Text block" with "Heading" reading "What the water said"
And the field "Sections" should have the set "Call to action" with "Link" reading "/archive"
Then the field "Sections" should not have the set "Gallery"
* the field "Sections" should have the set "Call to action" with "Label" reading "Read the archive"
```

Pattern: `/^the field "([^"]+)" should( not)? have the set "([^"]+)"(?: with "([^"]+)" reading "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-field-should-have-the-set

### Given I am a logged in user with the "administrator" user

Sign in to the Control Panel with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "administrator" user
And I am a logged in user with the "administrator" user
When I am a logged in user with the "administrator" user
Given I am a logged in user with the "editor" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "administrator" user

Sign in through the form with the e-mail address and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "administrator" user
When we log in with the "administrator" user
And I log in with the "administrator" user
When log in with the "administrator" user
When I log in with the "editor" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-log-in-with-the-user

### When I log in as "administrator@example.com" with the password "not-the-right-password"

Fill in the sign-in form with an e-mail address and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in as "administrator@example.com" with the password "not-the-right-password"
When I log in as "nobody@example.com" with the password "whatever"
When we log in as "administrator@example.com" with the password "wrong"
And I log in as "editor@example.org" with the password "x"
When log in as "administrator@example.com" with the password "wrong-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Forget the browser's session for the site: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/given-i-am-not-logged-in

### Then I should be logged in with the "administrator" user

The Control Panel is signed in as this account of the users registry: its own configuration names it as the user.

```gherkin
Then I should be logged in with the "administrator" user
And I should be logged in with the "administrator" user
Then we should be logged in with the "administrator" user
And we should be logged in with the "administrator" user
Then I should be logged in with the "editor" user
```

Pattern: `/^(I|we) should be logged in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-i-should-be-logged-in-with-the-user

### When I sign out of the control panel

Sign out of the Control Panel: "Sign out" in its user menu; the step waits until the sign-in form shows.

```gherkin
When I sign out of the control panel
And I sign out of the control panel
When we sign out of the control panel
Then I sign out of the control panel
* we sign out of the control panel
```

Pattern: `/^(?:I|we) sign out of the control panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-sign-out-of-the-control-panel

### Then I should be signed out of the control panel

The browser is signed out: the Control Panel sends it to its sign-in form, and names no user.

```gherkin
Then I should be signed out of the control panel
And I should be signed out of the control panel
Then we should be signed out of the control panel
And we should be signed out of the control panel
* I should be signed out of the control panel
```

Pattern: `/^(?:I|we) should be signed out of the control panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-i-should-be-signed-out-of-the-control-panel

### Then the control panel should refuse "administrator" with a wrong password

The Control Panel refuses to sign in an account with a wrong password: its sign-in form stays, says so, and names no user. The wrong password is made by the step (never a real one). The account is a handle of the users registry or an e-mail address.

```gherkin
Then the control panel should refuse "administrator" with a wrong password
And the control panel should refuse "administrator" with a wrong password
Then the control panel should refuse "nobody@example.com" with a wrong password
And the control panel should refuse "editor@example.org" with a wrong password
* the control panel should refuse "administrator" with a wrong password
```

Pattern: `/^the control panel should refuse "([^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-control-panel-should-refuse-with-a-wrong-password

### Then the control panel should say "Entry published"

The Control Panel showed this message (a toast) since the scenario began: its own word that an action was done ("Entry published", "Item deleted"). The toasts leave after two seconds, so every page of the scenario notes them.

```gherkin
Then the control panel should say "Entry published"
And the control panel should say "Item deleted"
Then the control panel should say "Saved"
And the control panel should say "Entry published"
* the control panel should say "Item deleted"
```

Pattern: `/^the control panel should say "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-control-panel-should-say

### Then the site should show "Field notes" at "/field-notes"

The site shows a page at this address to a visitor, with this title as its main heading: a published entry, a term, a page. With "not", the address answers "not found" (404): a draft, a deleted entry.

```gherkin
Then the site should show "Field notes" at "/field-notes"
Then the site should not show "Webship draft note" at "/webship-draft-note"
And the site should show "Webship test topic" at "/topics/webship-test-topic"
Then the site should show "Everyday curiosities" at "/topics/everyday"
* the site should not show "Webship test note" at "/webship-test-note"
```

Pattern: `/^the site should( not)? show "([^"]+)" at "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-site-should-show-at

### Then the "Main navigation" menu should link "Topics" to "/topics"

A menu of the page, by its accessible name, links this text to this address (a path of the site or a whole address); with "not", it has no link of that text.

```gherkin
Then the "Main navigation" menu should link "Topics" to "/topics"
And the "Footer navigation" menu should link "About the Creek" to "/about"
Then the "Main navigation" menu should link "Webship test link" to "/archive"
Then the "Main navigation" menu should not link "Webship test link"
* the "Main navigation" menu should link "Home" to "/"
```

Pattern: `/^the "([^"]+)" menu should( not)? link "([^"]+)"(?: to "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-menu-should-link-to

### Then the page should link to the entry "Field notes"

The page that is open links to the entry of this title (a link whose text is the title), as the home page and a term's page list their entries; with "not", it has no such link.

```gherkin
Then the page should link to the entry "Field notes"
Then the page should not link to the entry "Webship draft note"
And the page should link to the entry "In praise of the very small notebook"
Then the page should link to the entry "Webship test note"
* the page should not link to the entry "Webship test note"
```

Pattern: `/^the page should( not)? link to the entry "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-page-should-link-to-the-entry

### Then the page title should be "Home — Starter's Creek"

The title of the page that is open (its document title, the browser's tab) is this text: on this site, the page's own title and the site name a global gives.

```gherkin
Then the page title should be "Home — Starter's Creek"
Then the page title should be "Home — Webship creek"
And the page title should be "Field notes — Starter's Creek"
Then the page title should be "Page not found — Starter's Creek"
* the page title should be "Everyday curiosities — Starter's Creek"
```

Pattern: `/^the page title should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-page-title-should-be

### When I open the "Main" navigation

Open a navigation of the Control Panel by its title ("Main"); the step waits until its tree shows.

```gherkin
When I open the "Main" navigation
And I open the "Main" navigation
When we open the "Main" navigation
Given I open the "Footer" navigation
* I open the "Main" navigation
```

Pattern: `/^(?:I|we) open the "([^"]+)" navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-open-the-navigation

### Then the navigation should list "Home", "Topics", "The Archive", "About the Creek"

The navigation that is open lists these items, in this order, and no others at its top level.

```gherkin
Then the navigation should list "Home", "Topics", "The Archive", "About the Creek"
Then the navigation should list "Home", "Topics"
And the navigation should list "Home", "Topics", "The Archive", "About the Creek", "Webship test link"
Then the navigation should list "Home"
* the navigation should list "Home", "Topics", "The Archive", "About the Creek"
```

Pattern: `/^the navigation should list ((?:"[^"]+"(?:, )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-navigation-should-list

### When I add the link "Webship test link" to "/archive" to the navigation

Add a link to the navigation that is open (Add Nav Item, its title and its address, Apply) and save the navigation; the step waits for the site's answer. The link is removed at the end of the scenario.

```gherkin
When I add the link "Webship test link" to "/archive" to the navigation
When I add the link "Webship docs" to "https://webship.co/docs" to the navigation
And I add the link "Webship test link" to "/about" to the navigation
When we add the link "Webship test link" to "/archive" to the navigation
* I add the link "Webship test link" to "/topics" to the navigation
```

Pattern: `/^(?:I|we) add the link "([^"]+)" to "([^"]+)" to the navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-add-the-link-to-to-the-navigation

### When I remove "Webship test link" from the navigation

Remove an item from the navigation that is open (its menu, Remove, confirmed) and save the navigation; only the item goes, an entry it points to stays.

```gherkin
When I remove "Webship test link" from the navigation
And I remove "Webship test link" from the navigation
When we remove "Webship docs" from the navigation
When I remove "Webship test link" from the navigation
* I remove "Webship test link" from the navigation
```

Pattern: `/^(?:I|we) remove "([^"]+)" from the navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-remove-from-the-navigation

### When I open the "Topics" taxonomy

Open a taxonomy of the Control Panel by its title ("Topics"); the step waits until its terms are listed.

```gherkin
When I open the "Topics" taxonomy
And I open the "Topics" taxonomy
When we open the "Tags" taxonomy
Given I open the "Topics" taxonomy
* I open the "Topics" taxonomy
```

Pattern: `/^(?:I|we) open the "([^"]+)" taxonomy$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-open-the-taxonomy

### Then the taxonomy should list the term "Design & making"

The taxonomy that is open lists a term of this title, or not.

```gherkin
Then the taxonomy should list the term "Design & making"
Then the taxonomy should list the term "Webship test topic"
Then the taxonomy should not list the term "Webship test topic"
And the taxonomy should list the term "Everyday curiosities"
* the taxonomy should not list the term "Gardening"
```

Pattern: `/^the taxonomy should( not)? list the term "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-taxonomy-should-list-the-term

### When I create the term "Webship test topic" in the "Topics" taxonomy

Make a term in a taxonomy (its Create Term, the title, the slug the form makes from it, Save & Publish); the step waits for the site's answer. The term is deleted at the end of the scenario.

```gherkin
When I create the term "Webship test topic" in the "Topics" taxonomy
And I create the term "Webship second topic" in the "Topics" taxonomy
When we create the term "Webship test topic" in the "Topics" taxonomy
When I create the term "Webship test tag" in the "Tags" taxonomy
* I create the term "Webship test topic" in the "Topics" taxonomy
```

Pattern: `/^(?:I|we) create the term "([^"]+)" in the "([^"]+)" taxonomy$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-create-the-term-in-the-taxonomy

### When I delete the term "Webship test topic"

Delete a term of the taxonomy that is open: its row's Delete, confirmed in the Control Panel's own dialog.

```gherkin
When I delete the term "Webship test topic"
And I delete the term "Webship second topic"
When we delete the term "Webship test topic"
When I delete the term "Webship test tag"
* I delete the term "Webship test topic"
```

Pattern: `/^(?:I|we) delete the term "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-delete-the-term

### When I open the "Assets" asset container

Open an asset container of the Control Panel by its title ("Assets"); the step waits until its files are listed. A site with one container opens it at once.

```gherkin
When I open the "Assets" asset container
And I open the "Assets" asset container
When we open the "Assets" asset container
Given I open the "Images" asset container
* I open the "Assets" asset container
```

Pattern: `/^(?:I|we) open the "([^"]+)" asset container$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-open-the-asset-container

### Then the assets should list "donut.jpg"

The asset container that is open lists a file of this name, or not.

```gherkin
Then the assets should list "donut.jpg"
Then the assets should list "webship-test-image.png"
Then the assets should not list "webship-test-image.png"
And the assets should list "idea.jpg"
* the assets should not list "missing.png"
```

Pattern: `/^the assets should( not)? list "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-assets-should-list

### When I upload the asset "webship-test-image.png"

Upload a file into the asset container that is open, as its Upload does; the step waits for the site's answer. The file comes from the fixtures folder (worldParameters.fixturesPath, then the pack's own), and is deleted at the end of the scenario.

```gherkin
When I upload the asset "webship-test-image.png"
And I upload the asset "webship-test-image.png"
When we upload the asset "webship-test-image.png"
When I upload the asset "logo.svg"
* I upload the asset "webship-test-image.png"
```

Pattern: `/^(?:I|we) upload the asset "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-upload-the-asset

### When I delete the asset "webship-test-image.png"

Delete a file of the asset container that is open: its row's Delete, confirmed in the Control Panel's own dialog.

```gherkin
When I delete the asset "webship-test-image.png"
And I delete the asset "webship-test-image.png"
When we delete the asset "webship-test-image.png"
When I delete the asset "logo.svg"
* I delete the asset "webship-test-image.png"
```

Pattern: `/^(?:I|we) delete the asset "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-delete-the-asset

### When I open the "Settings" globals

Open a global set of the Control Panel by its title ("Settings"); the step waits until its form shows.

```gherkin
When I open the "Settings" globals
And I open the "Settings" globals
When we open the "Personality Strings" globals
Given I open the "Settings" globals
* I open the "Settings" globals
```

Pattern: `/^(?:I|we) open the "([^"]+)" globals$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-open-the-globals

### When I set the global "Site Name" to "Webship creek"

Change a text field of the global set that is open, by its label, and save the set; the step waits for the site's answer. The value it held is put back at the end of the scenario.

```gherkin
When I set the global "Site Name" to "Webship creek"
And I set the global "Site description" to "A site the suite changed."
When we set the global "Site Name" to "Webship creek"
When I set the global "Newsletter signup URL" to "https://example.com/signup"
* I set the global "Site Name" to "Webship creek"
```

Pattern: `/^(?:I|we) set the global "([^"]+)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/when-i-set-the-global-to

### Then the global "Site Name" should read "Starter's Creek"

A text field of the global set that is open holds this value (the set read again from the site).

```gherkin
Then the global "Site Name" should read "Starter's Creek"
Then the global "Site Name" should read "Webship creek"
And the global "Newsletter signup URL" should read ""
Then the global "Site description" should read "A site the suite changed."
* the global "Site Name" should read "Starter's Creek"
```

Pattern: `/^the global "([^"]+)" should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/statamic-step-definitions/then-the-global-should-read
