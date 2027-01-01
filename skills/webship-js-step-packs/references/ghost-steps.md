# @webship-js/ghost-steps

> Source: @webship-js/ghost-steps 2.0.6 (npm, MIT), https://github.com/webship/ghost-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see the post "Welcome to the test site" in the list
- Then the post "Welcome to the test site" should have the status "Published" in the list
- Then the list should have 3 posts
- Then the first row of the list should be "Welcome to the test site"
- When I filter the list by "Tag" with "News"
- When I clear the list filters
- When I sort the list by "Oldest first"
- When I open the tag "Guides" from the list
- When I set the tag name to "A tag from the suite"
- Then the tag name should be "Guides"
- When I save the tag
- When I delete the tag
- Then the tag "Guides" should have 2 posts
- Given there is no tag named "A tag from the suite"
- When I search the members for "Vera"
- When I set the member name to "Suite Member"
- When I add the label "Reader" to the member
- Then the member should have the label "Reader"
- Then the member should be ready to save
- When I save the member
- When I delete the member
- Given there is no member with the email "suite.member@example.com"
- Then I should see the staff user "Arthur Author" with the role "Author"
- When I open the staff user "Arthur Author"
- Then the staff user email should be "author@example.com"
- When I close the staff user
- Then the staff invitation should offer the role "Contributor"
- When I go to the settings section "Title & description"
- Then the settings section "Title & description" should show "Test site"
- When I press "Edit" in the settings section "Title & description"
- When I set "Site title" to "" in the settings section "Title & description"
- When I open the navigation settings
- When I add the navigation link "Docs" with the address "/docs/"
- When I remove the navigation link "Docs"
- Then the navigation settings should list the link "Home"
- When I save the navigation settings
- Given the navigation has no link "Docs"
- When I announce "A sale from the suite" to "Public visitors"
- When I clear the announcement
- Given there is no announcement
- When I start a new post
- When I open the editor of the post "Welcome to the test site"
- When I leave the editor
- When I set the editor title to "A post from the suite"
- When I write "The first paragraph." in the editor
- When I add a "Divider" card to the editor
- When I add an image card to the editor from the file "tests/fixtures/feature.png"
- Then the editor should have 1 "Divider" card
- Then the editor title should be "Welcome to the test site"
- Then the editor should contain "This is the welcome post."
- When I wait for the editor to save
- Then the editor status should be "Draft"
- Then the editor should offer "Publish"
- When I open the post settings
- Then the post settings should offer "Tags"
- When I set the post URL to "a-post-from-the-suite"
- Then the post URL should be "welcome-to-the-test-site"
- When I add the tag "News" to the post
- When I remove the tag "News" from the post
- Then the post should have the tag "News"
- When I set the post access to "Members only"
- Then the post access should be "Public"
- When I set the excerpt to "A short summary."
- Then the excerpt should be "The first post of the test site."
- When I feature the post
- Then the post should be featured
- When I set the feature image to the file "tests/fixtures/feature.png"
- When I remove the feature image
- Then the post should have a feature image
- When I preview the post
- Then the preview should show "A post from the suite"
- When I close the preview
- When I open the publish dialog
- Then the publish dialog should say "Ready, set, publish."
- When I close the publish dialog
- When I publish the post
- Then the publish confirmation should say "It’s out there"
- When I close the publish confirmation
- When I schedule the post for "2031-05-01" at "09:30"
- When I unpublish the post
- When I update the post
- When I delete the post from the editor
- Given there is no post titled "A post from the suite"
- When I open the membership sign in form
- When I fill in "Email" with "member@example.com" in the membership form
- When I submit the membership form
- Then the membership form should show "Sign in"
- When I close the membership form
- Then I should see a subscribe button
- Then the post should be restricted to members
- Then I should be signed in as a member
- When I sign out as a member
- Given the mailbox is empty
- Then an e-mail with the subject "Sign in to Test site" should have been sent to "member@example.com"
- When I follow the link e-mailed to "member@example.com"
- When I enter the code e-mailed to "member@example.com" in the membership form
- Then the membership notification should say "You've successfully subscribed to"
- Then the page generator should start with "Ghost"
- Then the page should be the home page
- Then the page should be the tag archive of "guides"
- Then the archive should be on page 1
- Then the archive should have a next page
- When I go to the next page of the archive
- Then I should see the post "Welcome to the test site" in the post feed
- Then the post feed should have 2 posts
- Then I should see "Home" in the site navigation
- Then I should see the announcement "A sale from the suite"
- When I open the site search
- When I search the site for "Travel diary 3"
- Then I should see the site search result "Travel diary 3"
- When I open the site search result "Travel diary 3"
- When I close the site search
- Given I am logged in to the admin as "owner"
- When I try to log in to the admin with the email "owner@example.com" and the password "wrong"
- Then I should see the sign in error "Your password is incorrect."
- When I log out of the admin
- Then I should be logged in to the admin
- When I go to the admin screen "Posts"
- Then I should be on the admin screen "Posts"
- Then the admin screen "Settings" should not be available
- Then I should see "Tags" in the admin menu
- When I click "Posts" in the admin menu
- Then the user menu should show "owner@example.com"
- Then I should see the notification "Post updated"
- When I dismiss the notifications
- Then I should see the field error "You must specify a name for the tag."
- Then I should see the dialog "Are you sure you want to delete this post?"
- When I answer the dialog with "Delete"
- When I choose "Delete member" from the "Actions" menu
- When I search the admin for "Travel diary 3"
- Then I should see the admin search result "Travel diary 3"
- When I open the admin search result "Travel diary 3"

Cucumber step definitions for testing Ghost sites with webship-js.

- Install: `npm install --save-dev @webship-js/ghost-steps`
- npm: https://www.npmjs.com/package/@webship-js/ghost-steps
- Source: https://github.com/webship/ghost-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions
- Load it: add `'node_modules/@webship-js/ghost-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (132)

### Then I should see the post "Welcome to the test site" in the list

A row of the list on the screen, by the exact title of the post or page, the name of the tag, or the name or e-mail address of the member.

```gherkin
Then I should see the post "Welcome to the test site" in the list
Then I should not see the post "A post from the suite" in the list
Then I should see the page "Contact" in the list
Then we should see the tag "Guides" in the list
And I should see the member "member@example.com" in the list
```

Pattern: `/^(?:I |we )?should( not)? see the (post|page|tag|member) "([^"]*)" in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-post-in-the-list

### Then the post "Welcome to the test site" should have the status "Published" in the list

The status the list shows for a post or page: "Draft", "Published" or "Scheduled".

```gherkin
Then the post "Welcome to the test site" should have the status "Published" in the list
Then the post "An unfinished draft" should have the status "Draft" in the list
Then the page "Contact" should have the status "Published" in the list
And the post "A post from the suite" should have the status "Scheduled" in the list
Then the page "A page from the suite" should have the status "Draft" in the list
```

Pattern: `/^the (post|page) "([^"]*)" should have the status "([^"]*)" in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-should-have-the-status-in-the-list

### Then the list should have 3 posts

How many rows the list on the screen has, once it has loaded.

```gherkin
Then the list should have 3 posts
Then the list should have 2 pages
Then the list should have 3 tags
Then the list should have 1 member
And the list should have 0 posts
```

Pattern: `/^the list should have (\d+) (?:items?|posts?|pages?|tags?|members?)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-list-should-have-3-posts

### Then the first row of the list should be "Welcome to the test site"

The first row of the list, by its title or name: for checking the sorting.

```gherkin
Then the first row of the list should be "Welcome to the test site"
Then the first row of the list should be "Travel diary 8"
Then the first row of the list should be "Guides"
And the first row of the list should be "Contact"
Then the first row of the list should be "Mary Member"
```

Pattern: `/^the first row of the list should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-first-row-of-the-list-should-be

### When I filter the list by "Tag" with "News"

Add a filter to the list of posts, pages or members: the name of the filter ("Post type", "Access", "Author", "Tag", "Label") and the value to pick ("Draft posts", "Members-only", "Arthur Author", "News"). A filter without a value, such as "Featured", takes no value.

```gherkin
When I filter the list by "Tag" with "News"
When I filter the list by "Author" with "Arthur Author"
When I filter the list by "Access" with "Members-only"
When I filter the list by "Post type" with "Draft posts"
When we filter the list by "Featured"
```

Pattern: `/^(?:I |we )?filter the list by "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-filter-the-list-by-with

### When I clear the list filters

Remove every filter of the list with its "Clear" button.

```gherkin
When I clear the list filters
When we clear the list filters
And I clear the list filters
Then I clear the list filters
When clear the list filters
```

Pattern: `/^(?:I |we )?clear the list filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-clear-the-list-filters

### When I sort the list by "Oldest first"

Sort the list of posts or pages: "Newest first", "Oldest first" or "Recently updated".

```gherkin
When I sort the list by "Oldest first"
When I sort the list by "Newest first"
When we sort the list by "Recently updated"
And I sort the list by "Oldest first"
And we sort the list by "Newest first"
```

Pattern: `/^(?:I |we )?sort the list by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-sort-the-list-by

### When I open the tag "Guides" from the list

Open a tag or a member from its list, by the name of the tag or the name or e-mail address of the member.

```gherkin
When I open the tag "Guides" from the list
When I open the member "member@example.com" from the list
When we open the tag "News" from the list
And I open the member "Vera Visitor" from the list
And I open the tag "A tag from the suite" from the list
```

Pattern: `/^(?:I |we )?open the (tag|member) "([^"]*)" from the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-tag-from-the-list

### When I set the tag name to "A tag from the suite"

Fill in a field of the tag that is open: its name, slug or description.

```gherkin
When I set the tag name to "A tag from the suite"
When I set the tag slug to "suite-tag"
When I set the tag description to "Made by the suite."
When we set the tag name to ""
And I set the tag description to "Another description."
```

Pattern: `/^(?:I |we )?set the tag (name|slug|description) to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-the-tag-name-to

### Then the tag name should be "Guides"

A field of the tag that is open: its name, slug or description.

```gherkin
Then the tag name should be "Guides"
Then the tag slug should be "guides"
Then the tag description should be "How to do things."
And the tag slug should be "a-tag-from-the-suite"
Then the tag name should be "A tag from the suite"
```

Pattern: `/^the tag (name|slug|description) should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-tag-name-should-be

### When I save the tag

Save the tag that is open. The step waits for the answer of the site and leaves the outcome (the tag screen, or a field error) to the next step.

```gherkin
When I save the tag
When we save the tag
And I save the tag
Then I save the tag
When save the tag
```

Pattern: `/^(?:I |we )?save the tag$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-save-the-tag

### When I delete the tag

Delete the tag that is open, through its actions menu and the confirmation. The step ends on the list of tags.

```gherkin
When I delete the tag
When we delete the tag
And I delete the tag
Then I delete the tag
When delete the tag
```

Pattern: `/^(?:I |we )?delete the tag$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-delete-the-tag

### Then the tag "Guides" should have 2 posts

How many posts the list of tags reports for a tag.

```gherkin
Then the tag "Guides" should have 2 posts
Then the tag "Travel" should have 10 posts
Then the tag "News" should have 5 posts
And the tag "A tag from the suite" should have 0 posts
Then the tag "Guides" should have 1 post
```

Pattern: `/^the tag "([^"]*)" should have (\d+) posts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-tag-should-have-2-posts

### Given there is no tag named "A tag from the suite"

Make sure no tag with a name exists: for the start of a scenario that creates one and for cleaning up after it. It asks the Admin API with the session of the browser and passes when there is nothing to delete.

```gherkin
Given there is no tag named "A tag from the suite"
Given there is no tag named "Another tag"
And there is no tag named "Suite"
Then there is no tag named "A tag from the suite"
Given there is no tag named "Temporary"
```

Pattern: `/^there is no tag named "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/given-there-is-no-tag-named

### When I search the members for "Vera"

Search the list of members by a name or an e-mail address.

```gherkin
When I search the members for "Vera"
When I search the members for "member@example.com"
When we search the members for "Noel"
And I search the members for "nobody at all"
When I search the members for "example.com"
```

Pattern: `/^(?:I |we )?search the members for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-search-the-members-for

### When I set the member name to "Suite Member"

Fill in a field of the member that is open: the name, the e-mail address or the note.

```gherkin
When I set the member name to "Suite Member"
When I set the member email to "suite.member@example.com"
When I set the member note to "Made by the suite."
When we set the member email to "not-an-address"
And I set the member name to "Another Name"
```

Pattern: `/^(?:I |we )?set the member (name|email|note) to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-the-member-name-to

### When I add the label "Reader" to the member

Add a label to the member that is open: an existing label is picked from the list, a new name creates the label.

```gherkin
When I add the label "Reader" to the member
When I add the label "Friend" to the member
When we add the label "Reader" to the member
And I add the label "Friend" to the member
And we add the label "Supporter" to the member
```

Pattern: `/^(?:I |we )?add the label "([^"]*)" to the member$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-add-the-label-to-the-member

### Then the member should have the label "Reader"

Whether the member that is open has a label.

```gherkin
Then the member should have the label "Reader"
Then the member should have the label "Friend"
Then the member should not have the label "Friend"
And the member should not have the label "Reader"
And the member should have the label "Supporter"
```

Pattern: `/^the member should( not)? have the label "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-member-should-have-the-label

### Then the member should be ready to save

Whether the member that is open can be saved: the "Save" button is disabled until the form has a change and a valid e-mail address.

```gherkin
Then the member should be ready to save
Then the member should not be ready to save
And the member should be ready to save
And the member should not be ready to save
But the member should not be ready to save
```

Pattern: `/^the member should( not)? be ready to save$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-member-should-be-ready-to-save

### When I save the member

Save the member that is open and wait for the site to confirm it.

```gherkin
When I save the member
When we save the member
And I save the member
Then I save the member
When save the member
```

Pattern: `/^(?:I |we )?save the member$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-save-the-member

### When I delete the member

Delete the member that is open, through the actions menu and the confirmation. The step ends on the list of members.

```gherkin
When I delete the member
When we delete the member
And I delete the member
Then I delete the member
When delete the member
```

Pattern: `/^(?:I |we )?delete the member$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-delete-the-member

### Given there is no member with the email "suite.member@example.com"

Make sure no member with an e-mail address exists: for the start of a scenario that creates one and for cleaning up after it. It asks the Admin API with the session of the browser and passes when there is nothing to delete.

```gherkin
Given there is no member with the email "suite.member@example.com"
Given there is no member with the email "newcomer@example.com"
And there is no member with the email "another@example.com"
Then there is no member with the email "suite.member@example.com"
Given there is no member with the email "temporary@example.com"
```

Pattern: `/^there is no member with the email "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/given-there-is-no-member-with-the-email

### Then I should see the staff user "Arthur Author" with the role "Author"

A staff user in the staff settings, under the role the settings list them with: Owner, Administrator, Editor, Author or Contributor.

```gherkin
Then I should see the staff user "Arthur Author" with the role "Author"
Then I should see the staff user "Olivia Owner" with the role "Owner"
Then I should see the staff user "Edith Editor" with the role "Editor"
Then I should not see the staff user "Arthur Author" with the role "Editor"
And I should see the staff user "Connie Contributor" with the role "Contributor"
```

Pattern: `/^(?:I |we )?should( not)? see the staff user "([^"]*)" with the role "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-staff-user-with-the-role

### When I open the staff user "Arthur Author"

Open the profile of a staff user from the staff settings, by their name.

```gherkin
When I open the staff user "Arthur Author"
When I open the staff user "Edith Editor"
When we open the staff user "Connie Contributor"
And I open the staff user "Adam Administrator"
And we open the staff user "Olivia Owner"
```

Pattern: `/^(?:I |we )?open the staff user "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-staff-user

### Then the staff user email should be "author@example.com"

A field of the staff profile that is open: the e-mail address, the role, the full name or the slug.

```gherkin
Then the staff user email should be "author@example.com"
Then the staff user role should be "Author"
Then the staff user full name should be "Arthur Author"
Then the staff user slug should be "arthur"
And the staff user role should be "Editor"
```

Pattern: `/^the staff user (email|role|full name|slug) should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-staff-user-email-should-be

### When I close the staff user

Close the staff profile without saving.

```gherkin
When I close the staff user
When we close the staff user
And I close the staff user
Then I close the staff user
When close the staff user
```

Pattern: `/^(?:I |we )?close the staff user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-close-the-staff-user

### Then the staff invitation should offer the role "Contributor"

The roles the staff invitation offers to the signed-in user. The step opens the invitation dialog and reads it; it sends nothing. Close the dialog with "I answer the dialog with "Close"".

```gherkin
Then the staff invitation should offer the role "Contributor"
Then the staff invitation should offer the role "Author"
Then the staff invitation should offer the role "Editor"
Then the staff invitation should offer the role "Administrator"
And the staff invitation should not offer the role "Administrator"
```

Pattern: `/^the staff invitation should( not)? offer the role "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-staff-invitation-should-offer-the-role

### When I go to the settings section "Title & description"

Go to a section of the settings through the menu of the settings, by the name the menu shows: "Title & description", "Staff", "Navigation", "Announcement bar", "Access".

```gherkin
When I go to the settings section "Title & description"
When I go to the settings section "Navigation"
When we go to the settings section "Announcement bar"
And I go to the settings section "Staff"
And we go to the settings section "Access"
```

Pattern: `/^(?:I |we )?go to the settings section "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-go-to-the-settings-section

### Then the settings section "Title & description" should show "Test site"

A text in (or, with "not", absent from) a section of the settings: the values the section reports, such as the title of the site.

```gherkin
Then the settings section "Title & description" should show "Test site"
Then the settings section "Title & description" should show "A site for automated tests"
Then the settings section "Staff" should show "Olivia Owner"
Then the settings section "Title & description" should not show "Another site"
And the settings section "Navigation" should show "Set up primary and secondary menus"
```

Pattern: `/^the settings section "([^"]*)" should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-settings-section-should-show

### When I press "Edit" in the settings section "Title & description"

Press a button of a section of the settings: "Edit", "Save", "Cancel", "Customize".

```gherkin
When I press "Edit" in the settings section "Title & description"
When I press "Save" in the settings section "Title & description"
When I press "Cancel" in the settings section "Title & description"
When we press "Customize" in the settings section "Navigation"
And I press "Customize" in the settings section "Announcement bar"
```

Pattern: `/^(?:I |we )?press "([^"]*)" in the settings section "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-press-in-the-settings-section

### When I set "Site title" to "" in the settings section "Title & description"

Fill in a field of a section of the settings that is being edited, by the label of the field.

```gherkin
When I set "Site title" to "" in the settings section "Title & description"
When I set "Site title" to "Test site" in the settings section "Title & description"
When I set "Site description" to "A site for automated tests" in the settings section "Title & description"
When we set "Site description" to "Changed by the suite" in the settings section "Title & description"
And I set "Site title" to "Another title" in the settings section "Title & description"
```

Pattern: `/^(?:I |we )?set "([^"]*)" to "([^"]*)" in the settings section "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-to-in-the-settings-section

### When I open the navigation settings

Open the dialog of the settings that edits the navigation links of the site (the primary navigation).

```gherkin
When I open the navigation settings
When we open the navigation settings
And I open the navigation settings
Given I open the navigation settings
When open the navigation settings
```

Pattern: `/^(?:I |we )?open the navigation settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-navigation-settings

### When I add the navigation link "Docs" with the address "/docs/"

Add a link to the primary navigation in the navigation settings: its label and its address (a path of the site or a full URL). Save with "I save the navigation settings".

```gherkin
When I add the navigation link "Docs" with the address "/docs/"
When I add the navigation link "Contact" with the address "/contact/"
When we add the navigation link "Guides" with the address "/tag/guides/"
And I add the navigation link "Elsewhere" with the address "https://example.com/"
And we add the navigation link "News" with the address "/tag/news/"
```

Pattern: `/^(?:I |we )?add the navigation link "([^"]*)" with the address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-add-the-navigation-link-with-the-address

### When I remove the navigation link "Docs"

Remove a link from the primary navigation in the navigation settings, by its label. Save with "I save the navigation settings".

```gherkin
When I remove the navigation link "Docs"
When I remove the navigation link "Contact"
When we remove the navigation link "Guides"
And I remove the navigation link "Elsewhere"
And we remove the navigation link "News"
```

Pattern: `/^(?:I |we )?remove the navigation link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-remove-the-navigation-link

### Then the navigation settings should list the link "Home"

Whether the navigation settings list a link, by its label.

```gherkin
Then the navigation settings should list the link "Home"
Then the navigation settings should list the link "About"
Then the navigation settings should not list the link "Docs"
And the navigation settings should list the link "Docs"
And the navigation settings should not list the link "Elsewhere"
```

Pattern: `/^the navigation settings should( not)? list the link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-navigation-settings-should-list-the-link

### When I save the navigation settings

Save the navigation settings and wait until the site has stored them: the dialog closes.

```gherkin
When I save the navigation settings
When we save the navigation settings
And I save the navigation settings
Then I save the navigation settings
When save the navigation settings
```

Pattern: `/^(?:I |we )?save the navigation settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-save-the-navigation-settings

### Given the navigation has no link "Docs"

Make sure the primary navigation has no link with a label: for the start of a scenario that adds one and for cleaning up after it. It asks the Admin API with the session of the browser and passes when there is no such link.

```gherkin
Given the navigation has no link "Docs"
Given the navigation has no link "Elsewhere"
And the navigation has no link "Guides"
Then the navigation has no link "Docs"
Given the navigation has no link "Temporary"
```

Pattern: `/^the navigation has no link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/given-the-navigation-has-no-link

### When I announce "A sale from the suite" to "Public visitors"

Write the announcement of the announcement bar, show it to a group of visitors ("Public visitors", "Free members", "Paid members") and save. The step opens the announcement bar settings when they are closed.

```gherkin
When I announce "A sale from the suite" to "Public visitors"
When I announce "Members, read this" to "Free members"
When we announce "Back soon" to "Public visitors"
And I announce "New season" to "Public visitors"
And we announce "Thank you" to "Free members"
```

Pattern: `/^(?:I |we )?announce "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-announce-to

### When I clear the announcement

Empty the announcement of the announcement bar, show it to nobody and save.

```gherkin
When I clear the announcement
When we clear the announcement
And I clear the announcement
Then I clear the announcement
When clear the announcement
```

Pattern: `/^(?:I |we )?clear the announcement$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-clear-the-announcement

### Given there is no announcement

Make sure the announcement bar is empty and shown to nobody: for the start of a scenario that announces something and for cleaning up after it. It asks the Admin API with the session of the browser.

```gherkin
Given there is no announcement
And there is no announcement
Then there is no announcement
But there is no announcement
* there is no announcement
```

Pattern: `/^there is no announcement$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/given-there-is-no-announcement

### When I start a new post

Open the editor for a new post or a new page and wait for its title field.

```gherkin
When I start a new post
When I start a new page
When we start a new post
Given I start a new post
And we start a new page
```

Pattern: `/^(?:I |we )?start a new (post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-start-a-new-post

### When I open the editor of the post "Welcome to the test site"

Open the editor of an existing post or page from its list, by its exact title, the way a person does.

```gherkin
When I open the editor of the post "Welcome to the test site"
When I open the editor of the page "Contact"
When we open the editor of the post "An unfinished draft"
Given I open the editor of the post "Travel diary 1"
And I open the editor of the page "About"
```

Pattern: `/^(?:I |we )?open the editor of the (post|page) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-editor-of-the-post

### When I leave the editor

Leave the editor for the list it belongs to, with the link at its top left.

```gherkin
When I leave the editor
When we leave the editor
And I leave the editor
Then I leave the editor
When leave the editor
```

Pattern: `/^(?:I |we )?leave the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-leave-the-editor

### When I set the editor title to "A post from the suite"

Type the title of the post or page in the editor.

```gherkin
When I set the editor title to "A post from the suite"
When I set the editor title to "Another title"
When we set the editor title to "A page from the suite"
And I set the editor title to "Changed title"
When I set the editor title to ""
```

Pattern: `/^(?:I |we )?set the editor title to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-the-editor-title-to

### When I write "The first paragraph." in the editor

Type a paragraph at the end of the text of the post or page.

```gherkin
When I write "The first paragraph." in the editor
When I write "Another paragraph." in the editor
When we write "Text from the suite." in the editor
And I write "More text." in the editor
When I write "Last words." in the editor
```

Pattern: `/^(?:I |we )?write "([^"]*)" in the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-write-in-the-editor

### When I add a "Divider" card to the editor

Add a card at the end of the text through the card menu (type "/" and pick the card): Divider, Callout, Toggle, Button, HTML, Markdown and the others the menu lists. With a text, the text is typed into the new card (a Callout or a Toggle heading).

```gherkin
When I add a "Divider" card to the editor
When I add a "Callout" card to the editor
When I add a "Callout" card with the text "Mind the gap." to the editor
When we add a "Toggle" card with the text "A question" to the editor
And I add a "Button" card to the editor
```

Pattern: `/^(?:I |we )?add an? "([^"]*)" card(?: with the text "([^"]*)")? to the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-add-a-card-to-the-editor

### When I add an image card to the editor from the file "tests/fixtures/feature.png"

Add an image card at the end of the text and upload a file of the project into it. The step waits until the site has stored the image.

```gherkin
When I add an image card to the editor from the file "tests/fixtures/feature.png"
When we add an image card to the editor from the file "tests/fixtures/feature.png"
And I add an image card to the editor from the file "tests/fixtures/photo.jpg"
When I add an image card to the editor from the file "fixtures/logo.png"
When add an image card to the editor from the file "tests/fixtures/feature.png"
```

Pattern: `/^(?:I |we )?add an image card to the editor from the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-add-an-image-card-to-the-editor-from-the-file

### Then the editor should have 1 "Divider" card

How many cards of a kind the text of the editor has. The kind is the name of the card menu ("Divider", "Callout", "Image").

```gherkin
Then the editor should have 1 "Divider" card
Then the editor should have 2 "Callout" cards
Then the editor should have 1 "Image" card
And the editor should have 0 "Toggle" cards
Then the editor should have 3 "Divider" cards
```

Pattern: `/^the editor should have (\d+) "([^"]*)" cards?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-editor-should-have-1-card

### Then the editor title should be "Welcome to the test site"

The title the editor shows.

```gherkin
Then the editor title should be "Welcome to the test site"
Then the editor title should be "A post from the suite"
Then the editor title should be "Contact"
And the editor title should be "Changed title"
Then the editor title should be ""
```

Pattern: `/^the editor title should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-editor-title-should-be

### Then the editor should contain "This is the welcome post."

A text in (or, with "not", absent from) the body of the post or page in the editor.

```gherkin
Then the editor should contain "This is the welcome post."
Then the editor should contain "The first paragraph."
Then the editor should not contain "Lorem ipsum"
And the editor should contain "A second heading"
Then the editor should not contain "deleted words"
```

Pattern: `/^the editor should( not)? contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-editor-should-contain

### When I wait for the editor to save

Wait until the editor has saved the post or page: its status no longer says "Saving" and the post has an address of its own.

```gherkin
When I wait for the editor to save
When we wait for the editor to save
And I wait for the editor to save
Then I wait for the editor to save
When wait for the editor to save
```

Pattern: `/^(?:I |we )?wait for the editor to save$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-wait-for-the-editor-to-save

### Then the editor status should be "Draft"

The status in the header of the editor: "Draft - Saved", "Published", "Scheduled". A part of the status is enough ("Draft").

```gherkin
Then the editor status should be "Draft"
Then the editor status should be "Draft - Saved"
Then the editor status should be "Published"
And the editor status should be "Scheduled"
Then the editor status should be "Saved"
```

Pattern: `/^the editor status should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-editor-status-should-be

### Then the editor should offer "Publish"

Whether the header of the editor offers a button: "Publish", "Preview", "Update", "Unpublish" or, for a Contributor, "Save".

```gherkin
Then the editor should offer "Publish"
Then the editor should offer "Preview"
Then the editor should not offer "Publish"
And the editor should offer "Save"
Then the editor should offer "Unpublish"
```

Pattern: `/^the editor should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-editor-should-offer

### When I open the post settings

Open or close the settings panel of the editor (the "Settings" button at its top right).

```gherkin
When I open the post settings
When I close the post settings
When we open the post settings
And I open the page settings
And I close the page settings
```

Pattern: `/^(?:I |we )?(open|close) the (?:post|page) settings$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-post-settings

### Then the post settings should offer "Tags"

Whether the settings panel offers a setting, by its label: "Tags", "Post access", "Authors", "Feature this post", "Excerpt". What it offers depends on the role of the user.

```gherkin
Then the post settings should offer "Tags"
Then the post settings should offer "Post access"
Then the post settings should not offer "Post access"
And the post settings should not offer "Authors"
Then the page settings should offer "Excerpt"
```

Pattern: `/^the (?:post|page) settings should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-settings-should-offer

### When I set the post URL to "a-post-from-the-suite"

Set the last part of the address of the post or page (its slug) in the settings panel.

```gherkin
When I set the post URL to "a-post-from-the-suite"
When I set the page URL to "a-page-from-the-suite"
When we set the post URL to "suite-post"
And I set the post URL to "another-address"
When I set the post URL to "news-2026"
```

Pattern: `/^(?:I |we )?set the (?:post|page) URL to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-the-post-url-to

### Then the post URL should be "welcome-to-the-test-site"

The last part of the address of the post or page, as the settings panel shows it.

```gherkin
Then the post URL should be "welcome-to-the-test-site"
Then the page URL should be "contact"
Then the post URL should be "a-post-from-the-suite"
And the post URL should be "suite-post"
Then the page URL should be "about"
```

Pattern: `/^the (?:post|page) URL should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-url-should-be

### When I add the tag "News" to the post

Add a tag to the post or page in the settings panel: an existing tag is picked from the list, a new name creates the tag.

```gherkin
When I add the tag "News" to the post
When I add the tag "Guides" to the post
When we add the tag "Travel" to the post
And I add the tag "A tag from the suite" to the post
When I add the tag "News" to the page
```

Pattern: `/^(?:I |we )?add the tag "([^"]*)" to the (?:post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-add-the-tag-to-the-post

### When I remove the tag "News" from the post

Remove a tag from the post or page in the settings panel.

```gherkin
When I remove the tag "News" from the post
When I remove the tag "Guides" from the post
When we remove the tag "Travel" from the post
And I remove the tag "A tag from the suite" from the post
When I remove the tag "News" from the page
```

Pattern: `/^(?:I |we )?remove the tag "([^"]*)" from the (?:post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-remove-the-tag-from-the-post

### Then the post should have the tag "News"

Whether the post or page has a tag, as the settings panel shows it.

```gherkin
Then the post should have the tag "News"
Then the post should have the tag "Guides"
Then the post should not have the tag "Travel"
And the page should not have the tag "News"
Then the post should have the tag "A tag from the suite"
```

Pattern: `/^the (?:post|page) should( not)? have the tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-should-have-the-tag

### When I set the post access to "Members only"

Choose who may read the post or page in the settings panel: "Public", "Members only", "Paid-members only" or "Specific tier(s)".

```gherkin
When I set the post access to "Members only"
When I set the post access to "Public"
When we set the post access to "Paid-members only"
And I set the page access to "Members only"
When I set the page access to "Public"
```

Pattern: `/^(?:I |we )?set the (?:post|page) access to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-the-post-access-to

### Then the post access should be "Public"

Who may read the post or page, as the settings panel shows it.

```gherkin
Then the post access should be "Public"
Then the post access should be "Members only"
Then the page access should be "Public"
And the post access should be "Paid-members only"
Then the page access should be "Members only"
```

Pattern: `/^the (?:post|page) access should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-access-should-be

### When I set the excerpt to "A short summary."

Type the excerpt of the post or page in the settings panel.

```gherkin
When I set the excerpt to "A short summary."
When I set the excerpt to "What this post is about."
When we set the excerpt to "From the suite."
And I set the excerpt to ""
When I set the excerpt to "Another summary."
```

Pattern: `/^(?:I |we )?set the excerpt to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-the-excerpt-to

### Then the excerpt should be "The first post of the test site."

The excerpt of the post or page, as the settings panel shows it.

```gherkin
Then the excerpt should be "The first post of the test site."
Then the excerpt should be "A short summary."
Then the excerpt should be ""
And the excerpt should be "From the suite."
Then the excerpt should be "Another summary."
```

Pattern: `/^the excerpt should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-excerpt-should-be

### When I feature the post

Turn the "Feature this post" switch of the settings panel on or off.

```gherkin
When I feature the post
When I stop featuring the post
When we feature the post
And I feature the page
And we stop featuring the page
```

Pattern: `/^(?:I |we )?(feature|stop featuring) the (?:post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-feature-the-post

### Then the post should be featured

Whether the post or page is featured, as the switch of the settings panel shows it.

```gherkin
Then the post should be featured
Then the post should not be featured
Then the page should be featured
And the page should not be featured
And the post should be featured
```

Pattern: `/^the (?:post|page) should( not)? be featured$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-should-be-featured

### When I set the feature image to the file "tests/fixtures/feature.png"

Upload the feature image of the post or page (the image above the title) from a file of the project.

```gherkin
When I set the feature image to the file "tests/fixtures/feature.png"
When we set the feature image to the file "tests/fixtures/feature.png"
And I set the feature image to the file "tests/fixtures/photo.jpg"
When I set the feature image to the file "fixtures/cover.png"
When set the feature image to the file "tests/fixtures/feature.png"
```

Pattern: `/^(?:I |we )?set the feature image to the file "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-set-the-feature-image-to-the-file

### When I remove the feature image

Remove the feature image of the post or page in the editor.

```gherkin
When I remove the feature image
When we remove the feature image
And I remove the feature image
Then I remove the feature image
When remove the feature image
```

Pattern: `/^(?:I |we )?remove the feature image$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-remove-the-feature-image

### Then the post should have a feature image

Whether the post or page in the editor has a feature image.

```gherkin
Then the post should have a feature image
Then the post should not have a feature image
Then the page should have a feature image
And the page should not have a feature image
And the post should have a feature image
```

Pattern: `/^the (?:post|page) should( not)? have a feature image$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-should-have-a-feature-image

### When I preview the post

Open the preview of the post or page from the editor and wait for the preview frame.

```gherkin
When I preview the post
When I preview the page
When we preview the post
And I preview the post
And we preview the page
```

Pattern: `/^(?:I |we )?preview the (?:post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-preview-the-post

### Then the preview should show "A post from the suite"

A text in the preview of the post or page: the preview shows the post as the theme of the site renders it.

```gherkin
Then the preview should show "A post from the suite"
Then the preview should show "The first paragraph."
Then the preview should not show "Lorem ipsum"
And the preview should show "Test site"
Then the preview should show "Mind the gap."
```

Pattern: `/^the preview should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-preview-should-show

### When I close the preview

Close the preview and return to the editor.

```gherkin
When I close the preview
When we close the preview
And I close the preview
Then I close the preview
When close the preview
```

Pattern: `/^(?:I |we )?close the preview$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-close-the-preview

### When I open the publish dialog

Open the publish dialog of the editor (the "Publish" button) without confirming, to read what it is about to do.

```gherkin
When I open the publish dialog
When we open the publish dialog
And I open the publish dialog
Then I open the publish dialog
When open the publish dialog
```

Pattern: `/^(?:I |we )?open the publish dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-publish-dialog

### Then the publish dialog should say "Ready, set, publish."

What the publish dialog reports: its settings ("Publish", "Right now", "Not sent as newsletter") and, after "Continue", the summary of what will happen. The step moves on to the final review when the text is only there.

```gherkin
Then the publish dialog should say "Ready, set, publish."
Then the publish dialog should say "Right now"
Then the publish dialog should say "Your post will be published on your site."
And the publish dialog should say "Not sent as newsletter"
Then the publish dialog should say "Your page will be published on your site."
```

Pattern: `/^the publish dialog should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-publish-dialog-should-say

### When I close the publish dialog

Close the publish dialog without publishing.

```gherkin
When I close the publish dialog
When we close the publish dialog
And I close the publish dialog
Then I close the publish dialog
When close the publish dialog
```

Pattern: `/^(?:I |we )?close the publish dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-close-the-publish-dialog

### When I publish the post

Publish the post or page that is open in the editor, right now: the publish dialog, its final review and the confirmation. The step ends on the dialog that reports the publication.

```gherkin
When I publish the post
When I publish the page
When we publish the post
And I publish the post
And we publish the page
```

Pattern: `/^(?:I |we )?publish the (?:post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-publish-the-post

### Then the publish confirmation should say "It’s out there"

What the dialog after a publication reports: its headline and the post it links to.

```gherkin
Then the publish confirmation should say "It’s out there"
Then the publish confirmation should say "A post from the suite"
Then the publish confirmation should say "posts published"
And the publish confirmation should say "Test site"
Then the publish confirmation should say "A page from the suite"
```

Pattern: `/^the publish confirmation should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-publish-confirmation-should-say

### When I close the publish confirmation

Close the dialog that reports a publication.

```gherkin
When I close the publish confirmation
When we close the publish confirmation
And I close the publish confirmation
Then I close the publish confirmation
When close the publish confirmation
```

Pattern: `/^(?:I |we )?close the publish confirmation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-close-the-publish-confirmation

### When I schedule the post for "2031-05-01" at "09:30"

Schedule the post or page that is open in the editor for a date (YYYY-MM-DD) and a time (HH:mm, in the time zone of the site), through the publish dialog.

```gherkin
When I schedule the post for "2031-05-01" at "09:30"
When I schedule the page for "2031-05-01" at "09:30"
When we schedule the post for "2032-01-15" at "18:00"
And I schedule the post for "2031-12-31" at "23:45"
When I schedule the post for "2033-03-03" at "03:33"
```

Pattern: `/^(?:I |we )?schedule the (?:post|page) for "(\d{4}-\d{2}-\d{2})" at "(\d{2}:\d{2})"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-schedule-the-post-for-at

### When I unpublish the post

Take a published or scheduled post or page back to a draft, through the "Unpublish" (or "Unschedule") button of the editor and its confirmation.

```gherkin
When I unpublish the post
When I unpublish the page
When we unpublish the post
And I unpublish the post
And we unpublish the page
```

Pattern: `/^(?:I |we )?unpublish the (?:post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-unpublish-the-post

### When I update the post

Save the changes of a published post or page with the "Update" button of the editor (or, for a Contributor's draft, the "Save" button).

```gherkin
When I update the post
When I update the page
When we update the post
And I update the post
And we update the page
```

Pattern: `/^(?:I |we )?update the (?:post|page)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-update-the-post

### When I delete the post from the editor

Delete the post or page that is open in the editor: the "Delete" button of the settings panel and its confirmation. The step ends on the list.

```gherkin
When I delete the post from the editor
When I delete the page from the editor
When we delete the post from the editor
And I delete the post from the editor
And we delete the page from the editor
```

Pattern: `/^(?:I |we )?delete the (?:post|page) from the editor$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-delete-the-post-from-the-editor

### Given there is no post titled "A post from the suite"

Make sure no post or page with a title exists, whatever its status: for the start of a scenario that creates one and for cleaning up after it. It asks the Admin API with the session of the browser, so somebody who may delete the post must be signed in. It passes when there is nothing to delete.

```gherkin
Given there is no post titled "A post from the suite"
Given there is no page titled "A page from the suite"
And there is no post titled "Changed title"
Then there is no post titled "A scheduled post from the suite"
Given there is no page titled "Another page"
```

Pattern: `/^there is no (post|page) titled "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/given-there-is-no-post-titled

### When I open the membership sign in form

Open the membership form of the site: the sign in form, the sign up form or the account of the signed-in member. The step presses the button the theme offers for it (`data-portal`), or asks for the form by its address when the theme has none.

```gherkin
When I open the membership sign in form
When I open the membership sign up form
When I open the membership account form
When we open the membership sign in form
And I open the membership sign up form
```

Pattern: `/^(?:I |we )?open the membership (sign in|sign up|account) form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-membership-sign-in-form

### When I fill in "Email" with "member@example.com" in the membership form

Fill in a field of the membership form, by its label ("Name", "Email").

```gherkin
When I fill in "Email" with "member@example.com" in the membership form
When I fill in "Name" with "Nora Newcomer" in the membership form
When we fill in "Email" with "newcomer@example.com" in the membership form
And I fill in "Email" with "not-an-address" in the membership form
And I fill in "Name" with "" in the membership form
```

Pattern: `/^(?:I |we )?fill in "([^"]*)" with "([^"]*)" in the membership form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-fill-in-with-in-the-membership-form

### When I submit the membership form

Submit the membership form with its main button ("Continue", "Sign up").

```gherkin
When I submit the membership form
When we submit the membership form
And I submit the membership form
Then I submit the membership form
When submit the membership form
```

Pattern: `/^(?:I |we )?submit the membership form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-submit-the-membership-form

### Then the membership form should show "Sign in"

A text in (or, with "not", absent from) the membership form: its heading, a validation message, or what it reports after it was submitted.

```gherkin
Then the membership form should show "Sign in"
Then the membership form should show "Enter your email address"
Then the membership form should show "Now check your email!"
Then the membership form should not show "Now check your email!"
And the membership form should show "Your account"
```

Pattern: `/^the membership form should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-membership-form-should-show

### When I close the membership form

Close the membership form.

```gherkin
When I close the membership form
When we close the membership form
And I close the membership form
Then I close the membership form
When close the membership form
```

Pattern: `/^(?:I |we )?close the membership form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-close-the-membership-form

### Then I should see a subscribe button

Whether the front end offers to subscribe: a visible button or link that opens the sign up form (`data-portal="signup"`).

```gherkin
Then I should see a subscribe button
Then I should not see a subscribe button
Then we should see a subscribe button
And I should see a subscribe button
And we should not see a subscribe button
```

Pattern: `/^(?:I |we )?should( not)? see a subscribe button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-a-subscribe-button

### Then the post should be restricted to members

Whether the post on the page is held back for members: the platform prints a call to subscribe in place of the text a visitor may not read.

```gherkin
Then the post should be restricted to members
Then the post should not be restricted to members
And the post should be restricted to members
And the post should not be restricted to members
But the post should not be restricted to members
```

Pattern: `/^the post should( not)? be restricted to members$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-should-be-restricted-to-members

### Then I should be signed in as a member

Whether the visitor is signed in as a member, asked from the site with the session of the browser. With an address, the signed-in member is compared with it.

```gherkin
Then I should be signed in as a member
Then I should not be signed in as a member
Then I should be signed in as the member "member@example.com"
And we should not be signed in as a member
And I should be signed in as the member "vera@example.com"
```

Pattern: `/^(?:I |we )?should( not)? be signed in as (?:a member|the member "([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-be-signed-in-as-a-member

### When I sign out as a member

Sign out as a member, from the account of the membership form.

```gherkin
When I sign out as a member
When we sign out as a member
And I sign out as a member
Then I sign out as a member
When sign out as a member
```

Pattern: `/^(?:I |we )?sign out as a member$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-sign-out-as-a-member

### Given the mailbox is empty

Empty the mailbox that catches the mail of the test site (`worldParameters.mailUrl`, a Mailpit), so the next e-mail is the one the scenario caused.

```gherkin
Given the mailbox is empty
And the mailbox is empty
When the mailbox is empty
But the mailbox is empty
* the mailbox is empty
```

Pattern: `/^the mailbox is empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/given-the-mailbox-is-empty

### Then an e-mail with the subject "Sign in to Test site" should have been sent to "member@example.com"

An e-mail the site sent to an address, by a part of its subject. The step waits for the e-mail to arrive in the mailbox of the test site.

```gherkin
Then an e-mail with the subject "Sign in to Test site" should have been sent to "member@example.com"
Then an e-mail with the subject "Complete your sign up" should have been sent to "newcomer@example.com"
Then an e-mail with the subject "Sign in" should have been sent to "vera@example.com"
And an e-mail with the subject "Test site" should have been sent to "member@example.com"
And an e-mail with the subject "sign up" should have been sent to "nora@example.com"
```

Pattern: `/^an e-mail with the subject "([^"]*)" should have been sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-an-e-mail-with-the-subject-should-have-been-sent-to

### When I follow the link e-mailed to "member@example.com"

Follow the link of the newest e-mail the site sent to an address: the sign in link of a member, or the link that completes a sign up. The e-mail is read from the mailbox of the test site, never from a real one.

```gherkin
When I follow the link e-mailed to "member@example.com"
When I follow the link e-mailed to "newcomer@example.com"
When we follow the link e-mailed to "vera@example.com"
And I follow the link e-mailed to "member@example.com"
And we follow the link e-mailed to "nora@example.com"
```

Pattern: `/^(?:I |we )?follow the link e-mailed to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-follow-the-link-e-mailed-to

### When I enter the code e-mailed to "member@example.com" in the membership form

Sign in as a member with the code of the sign in e-mail instead of its link: the step reads the six digits from the newest e-mail to the address, types them in the "Code" field of the membership form and submits it. The form closes once the code is accepted.

```gherkin
When I enter the code e-mailed to "member@example.com" in the membership form
When I enter the code e-mailed to "vera@example.com" in the membership form
When we enter the code e-mailed to "noel@example.com" in the membership form
And I enter the code e-mailed to "member@example.com" in the membership form
When I enter the code e-mailed to "suite.member@example.com" in the membership form
```

Pattern: `/^(?:I |we )?enter the code e-mailed to "([^"]*)" in the membership form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-enter-the-code-e-mailed-to-in-the-membership-form

### Then the membership notification should say "You've successfully subscribed to"

The short notification the membership script shows at the top of the page after a sign up or sign in link was followed. It renders in a frame of its own and disappears after a few seconds.

```gherkin
Then the membership notification should say "You've successfully subscribed to"
Then the membership notification should say "successfully subscribed"
Then the membership notification should say "Test site"
And the membership notification should say "You've successfully signed in"
Then the membership notification should say "subscribed"
```

Pattern: `/^the membership notification should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-membership-notification-should-say

### Then the page generator should start with "Ghost"

The beginning of the generator the page declares in its `<meta name="generator">`: the platform and its version.

```gherkin
Then the page generator should start with "Ghost"
Then the page generator should start with "Ghost 6"
Then the page generator should start with "Ghost 6.78"
And the page generator should start with "Ghost 6."
But the page generator should start with "Ghost "
```

Pattern: `/^the page generator should start with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-page-generator-should-start-with

### Then the page should be the home page

The kind of page the front end rendered: the home page, a post, a page, a tag archive or an author archive. Read from the classes the platform puts on `<body>` for every theme.

```gherkin
Then the page should be the home page
Then the page should be a post
Then the page should be a page
Then the page should be a tag archive
Then the page should not be an author archive
```

Pattern: `/^the page should( not)? be (the home page|a post|a page|a tag archive|an author archive)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-page-should-be-the-home-page

### Then the page should be the tag archive of "guides"

The archive the front end rendered: the tag archive or the author archive of a slug.

```gherkin
Then the page should be the tag archive of "guides"
Then the page should be the author archive of "arthur"
Then the page should be the tag archive of "news"
And the page should be the author archive of "edith"
And the page should be the tag archive of "travel"
```

Pattern: `/^the page should be the (tag|author) archive of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-page-should-be-the-tag-archive-of

### Then the archive should be on page 1

The page of the archive (the home page, a tag or an author archive) the visitor is on: page 1 is the archive itself, the later pages are at `/page/N/`.

```gherkin
Then the archive should be on page 1
Then the archive should be on page 2
Then the archive should be on page 3
And the archive should be on page 2
And the archive should be on page 1
```

Pattern: `/^the archive should be on page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-archive-should-be-on-page-1

### Then the archive should have a next page

Whether the archive has a next or a previous page, as the page declares it in `<head>` (`<link rel="next">`, `<link rel="prev">`).

```gherkin
Then the archive should have a next page
Then the archive should have a previous page
Then the archive should not have a next page
Then the archive should not have a previous page
And the archive should have a next page
```

Pattern: `/^the archive should( not)? have a (next|previous) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-archive-should-have-a-next-page

### When I go to the next page of the archive

Go to the next or the previous page of the archive, by the address the page declares in `<head>`.

```gherkin
When I go to the next page of the archive
When I go to the previous page of the archive
When we go to the next page of the archive
And I go to the previous page of the archive
And we go to the next page of the archive
```

Pattern: `/^(?:I |we )?go to the (next|previous) page of the archive$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-go-to-the-next-page-of-the-archive

### Then I should see the post "Welcome to the test site" in the post feed

A post in the post feed of the page (the home page or an archive), by its exact title. A post of the feed is an `<article>` with a heading.

```gherkin
Then I should see the post "Welcome to the test site" in the post feed
Then I should see the post "A guide to writing" in the post feed
Then I should not see the post "An unfinished draft" in the post feed
And we should see the post "Travel diary 8" in the post feed
And I should not see the post "News from the north" in the post feed
```

Pattern: `/^(?:I |we )?should( not)? see the post "([^"]*)" in the post feed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-post-in-the-post-feed

### Then the post feed should have 2 posts

How many posts the post feed of the page lists.

```gherkin
Then the post feed should have 2 posts
Then the post feed should have 10 posts
Then the post feed should have 1 post
And the post feed should have 5 posts
And the post feed should have 0 posts
```

Pattern: `/^the post feed should have (\d+) posts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-post-feed-should-have-2-posts

### Then I should see "Home" in the site navigation

A link of the navigation of the site, by its exact label. The navigation is what the theme prints inside `<nav>` or the page header.

```gherkin
Then I should see "Home" in the site navigation
Then I should see "About" in the site navigation
Then I should not see "Docs" in the site navigation
And we should see "Docs" in the site navigation
And I should not see "Elsewhere" in the site navigation
```

Pattern: `/^(?:I |we )?should( not)? see "([^"]*)" in the site navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-in-the-site-navigation

### Then I should see the announcement "A sale from the suite"

The announcement bar at the top of the front end, by a part of its text.

```gherkin
Then I should see the announcement "A sale from the suite"
Then I should not see the announcement "A sale from the suite"
Then we should see the announcement "Back soon"
And I should see the announcement "New season"
And I should not see the announcement "Thank you"
```

Pattern: `/^(?:I |we )?should( not)? see the announcement "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-announcement

### When I open the site search

Open the search of the site with the search button of the theme (`data-ghost-search`).

```gherkin
When I open the site search
When we open the site search
And I open the site search
Given I open the site search
When open the site search
```

Pattern: `/^(?:I |we )?open the site search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-site-search

### When I search the site for "Travel diary 3"

Type a query in the search of the site; the step opens the search when it is closed. The results are posts, tags and authors.

```gherkin
When I search the site for "Travel diary 3"
When I search the site for "Guides"
When we search the site for "Arthur"
And I search the site for "nothing like this"
And we search the site for "welcome"
```

Pattern: `/^(?:I |we )?search the site for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-search-the-site-for

### Then I should see the site search result "Travel diary 3"

A result of the search of the site, by its exact title or name.

```gherkin
Then I should see the site search result "Travel diary 3"
Then I should see the site search result "Guides"
Then I should not see the site search result "An unfinished draft"
And we should see the site search result "Arthur Author"
And I should not see the site search result "Travel diary 4"
```

Pattern: `/^(?:I |we )?should( not)? see the site search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-site-search-result

### When I open the site search result "Travel diary 3"

Open a result of the search of the site, by its exact title or name.

```gherkin
When I open the site search result "Travel diary 3"
When I open the site search result "Guides"
When we open the site search result "Arthur Author"
And I open the site search result "Welcome to the test site"
And we open the site search result "News"
```

Pattern: `/^(?:I |we )?open the site search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-site-search-result

### When I close the site search

Close the search of the site.

```gherkin
When I close the site search
When we close the site search
And I close the site search
Then I close the site search
When close the site search
```

Pattern: `/^(?:I |we )?close the site search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-close-the-site-search

### Given I am logged in to the admin as "owner"

Sign in to the admin as a user of the users registry in cucumber.js, through the sign in form. A session that is already open is ended first, so a scenario can change users.

```gherkin
Given I am logged in to the admin as "owner"
Given I am logged in to the admin as "editor"
Given we are logged in to the admin as "author"
When I log in to the admin as "contributor"
When we log in to the admin as "administrator"
```

Pattern: `/^(?:I |we )?(?:am |are )?log(?:ged)? in to the admin as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/given-i-am-logged-in-to-the-admin-as

### When I try to log in to the admin with the email "owner@example.com" and the password "wrong"

Submit the sign in form of the admin with an e-mail address and a password, without expecting it to succeed: for the scenarios about a wrong password or an unknown address.

```gherkin
When I try to log in to the admin with the email "owner@example.com" and the password "wrong"
When I try to log in to the admin with the email "nobody@example.com" and the password "Some-Test-Key-1"
When we try to log in to the admin with the email "editor@example.com" and the password "x"
And I try to log in to the admin with the email "author@example.com" and the password "not the one"
When I try to log in to the admin with the email "" and the password ""
```

Pattern: `/^(?:I |we )?try to log in to the admin with the email "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-try-to-log-in-to-the-admin-with-the-email-and-the-password

### Then I should see the sign in error "Your password is incorrect."

The message the sign in form shows after a refused attempt.

```gherkin
Then I should see the sign in error "Your password is incorrect."
Then I should see the sign in error "There is no user with that email address."
Then we should see the sign in error "Please fill out the form to sign in."
And I should see the sign in error "incorrect"
Then I should see the sign in error "no user"
```

Pattern: `/^(?:I |we )?should see the sign in error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-sign-in-error

### When I log out of the admin

Sign out of the admin through the user menu, the way a person does, and wait for the sign in form.

```gherkin
When I log out of the admin
When we log out of the admin
And I log out of the admin
Then I log out of the admin
When log out of the admin
```

Pattern: `/^(?:I |we )?log out of the admin$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-log-out-of-the-admin

### Then I should be logged in to the admin

Whether somebody is signed in to the admin: asked from the Admin API with the session of the browser, and, with a handle, compared with the account of the users registry.

```gherkin
Then I should be logged in to the admin
Then I should be logged in to the admin as "owner"
Then we should be logged in to the admin as "editor"
Then I should not be logged in to the admin
And we should not be logged in to the admin
```

Pattern: `/^(?:I |we )?should( not)? be logged in to the admin(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-be-logged-in-to-the-admin

### When I go to the admin screen "Posts"

Open a screen of the admin by its name (Analytics, Posts, Drafts, Scheduled, Published, Pages, Tags, Members, Comments, Settings, Staff, New post, New page, New tag, New member) or by its route after `/ghost/#/`.

```gherkin
When I go to the admin screen "Posts"
When I go to the admin screen "Tags"
When we go to the admin screen "Members"
Given I am on the admin screen "Drafts"
Given we are on the admin screen "settings/staff"
```

Pattern: `/^(?:I |we )?(?:go to|am on|are on) the admin screen "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-go-to-the-admin-screen

### Then I should be on the admin screen "Posts"

The screen of the admin that is open, by the same names as "I go to the admin screen". The route after `/ghost/#/` is compared; with "not", the step passes when the admin is anywhere else.

```gherkin
Then I should be on the admin screen "Posts"
Then I should be on the admin screen "Tags"
Then we should be on the admin screen "Drafts"
Then I should not be on the admin screen "Settings"
And I should be on the admin screen "sign in"
```

Pattern: `/^(?:I |we )?should( not)? be on the admin screen "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-be-on-the-admin-screen

### Then the admin screen "Settings" should not be available

A screen of the admin that the signed-in user may not open: the step asks for it by name or route and passes when the admin sends the user somewhere else instead.

```gherkin
Then the admin screen "Settings" should not be available
Then the admin screen "Tags" should not be available
Then the admin screen "Members" should not be available
And the admin screen "settings/staff" should not be available
Then the admin screen "Staff" should not be available
```

Pattern: `/^the admin screen "([^"]*)" should not be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-admin-screen-should-not-be-available

### Then I should see "Tags" in the admin menu

The links of the admin menu (the navigation on the left), by their name.

```gherkin
Then I should see "Tags" in the admin menu
Then I should see "Members" in the admin menu
Then we should see "Settings" in the admin menu
Then I should not see "Settings" in the admin menu
And I should not see "Members" in the admin menu
```

Pattern: `/^(?:I |we )?should( not)? see "([^"]*)" in the admin menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-in-the-admin-menu

### When I click "Posts" in the admin menu

Click a link of the admin menu by its name and wait for the screen.

```gherkin
When I click "Posts" in the admin menu
When I click "Tags" in the admin menu
When we click "Members" in the admin menu
And I click "Pages" in the admin menu
When I click "Drafts" in the admin menu
```

Pattern: `/^(?:I |we )?click "([^"]*)" in the admin menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-click-in-the-admin-menu

### Then the user menu should show "owner@example.com"

What the user menu (bottom of the admin menu) shows once it is open: the name and the e-mail address of the signed-in user and its items. The step opens the menu when it is closed.

```gherkin
Then the user menu should show "owner@example.com"
Then the user menu should show "Olivia Owner"
Then the user menu should show "Sign out"
And the user menu should show "Your profile"
Then the user menu should show "editor@example.com"
```

Pattern: `/^the user menu should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-the-user-menu-should-show

### Then I should see the notification "Post updated"

A notification of the admin (the short message that appears at the bottom after saving, deleting or a failure), by a part of its text.

```gherkin
Then I should see the notification "Post updated"
Then I should see the notification "Member created"
Then we should see the notification "Post reverted to a draft."
Then I should not see the notification "Post updated"
And I should see the notification "was deleted"
```

Pattern: `/^(?:I |we )?should( not)? see the notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-notification

### When I dismiss the notifications

Close the notifications that are showing, so the next assertion does not read an old one.

```gherkin
When I dismiss the notifications
When we dismiss the notifications
And I dismiss the notifications
Then I dismiss the notifications
When dismiss the notifications
```

Pattern: `/^(?:I |we )?dismiss the notifications$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-dismiss-the-notifications

### Then I should see the field error "You must specify a name for the tag."

The error a form of the admin shows next to a field after a refused save.

```gherkin
Then I should see the field error "You must specify a name for the tag."
Then I should see the field error "Please enter a site title."
Then we should see the field error "site title"
Then I should not see the field error "Please enter a site title."
And I should see the field error "name for the tag"
```

Pattern: `/^(?:I |we )?should( not)? see the field error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-field-error

### Then I should see the dialog "Are you sure you want to delete this post?"

The dialog the admin has open (a confirmation, the publish dialog, a settings dialog), by its title or a part of its text.

```gherkin
Then I should see the dialog "Are you sure you want to delete this post?"
Then I should see the dialog "Delete member account"
Then we should see the dialog "Invite a new staff user"
Then I should not see the dialog "Are you sure you want to delete this post?"
And I should see the dialog "This is permanent"
```

Pattern: `/^(?:I |we )?should( not)? see the dialog "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-dialog

### When I answer the dialog with "Delete"

Press a button of the open dialog by its name and wait for the admin to settle: "Delete" to confirm, "Cancel" or "Close" to leave.

```gherkin
When I answer the dialog with "Delete"
When I answer the dialog with "Cancel"
When we answer the dialog with "Close"
And I answer the dialog with "Delete member"
When I answer the dialog with "Send invitation"
```

Pattern: `/^(?:I |we )?answer the dialog with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-answer-the-dialog-with

### When I choose "Delete member" from the "Actions" menu

Open a menu of the admin by the name of its button ("Actions" on a member, "Tag actions" on a tag, "Member actions" above the members, "User menu") and choose one of its items. The items are menu items, not buttons or links, so the click steps of webship-js do not reach them.

```gherkin
When I choose "Delete member" from the "Actions" menu
When I choose "Delete tag" from the "Tag actions" menu
When we choose "View posts" from the "Tag actions" menu
And I choose "Your profile" from the "User menu" menu
When I choose "Export all members" from the "Member actions" menu
```

Pattern: `/^(?:I |we )?choose "([^"]*)" from the "([^"]*)" menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-choose-from-the-menu

### When I search the admin for "Travel diary 3"

Open the search of the admin (the "Search site" button of the admin menu) and type a query. The results are posts, pages, tags and staff users.

```gherkin
When I search the admin for "Travel diary 3"
When I search the admin for "Guides"
When we search the admin for "Contact"
And I search the admin for "Arthur"
When I search the admin for "nothing like this"
```

Pattern: `/^(?:I |we )?search the admin for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-search-the-admin-for

### Then I should see the admin search result "Travel diary 3"

A result of the admin search, by its exact title.

```gherkin
Then I should see the admin search result "Travel diary 3"
Then I should see the admin search result "Guides"
Then we should see the admin search result "Contact"
Then I should not see the admin search result "Travel diary 4"
And I should not see the admin search result "An unfinished draft"
```

Pattern: `/^(?:I |we )?should( not)? see the admin search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/then-i-should-see-the-admin-search-result

### When I open the admin search result "Travel diary 3"

Open a result of the admin search by its exact title.

```gherkin
When I open the admin search result "Travel diary 3"
When I open the admin search result "Guides"
When we open the admin search result "Contact"
And I open the admin search result "Welcome to the test site"
When I open the admin search result "News"
```

Pattern: `/^(?:I |we )?open the admin search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/ghost-step-definitions/when-i-open-the-admin-search-result
