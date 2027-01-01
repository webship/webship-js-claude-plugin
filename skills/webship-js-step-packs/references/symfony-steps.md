# @webship-js/symfony-steps

> Source: @webship-js/symfony-steps 2.0.3 (npm, MIT), https://github.com/webship/symfony-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open "Account" from the user menu
- Then the user menu should offer "Account"
- Then the user menu should name "administrator"
- Then the navigation should have the item "Search"
- Then the navigation should show "Homepage" as the current page
- When I choose the language "Español"
- Then the language chooser should offer "Deutsch"
- Then the current language should be "English"
- Then the page should be written from right to left
- Then the page should list 10 posts
- Then I should see the post "Pellentesque vitae velit ex"
- When I open the post "Pellentesque vitae velit ex"
- Then the post "Lorem ipsum dolor sit amet consectetur adipiscing elit" should be written by "Jane Doe"
- Then the post "A post of the webship-js suite" should have the tag "lorem"
- When I filter the posts by the tag "lorem"
- Then every post should have the tag "lorem"
- When I go to page 2 of the list
- When I go to the next page of the list
- Then the list should be on page 2
- Then the list should have 3 pages
- Then the list should have no previous page
- When I publish the comment "A comment of the webship-js suite."
- Then the post should have 5 comments
- Then I should see the comment "A comment of the webship-js suite." by "user"
- When I type "vulputate" in the "Search for..." field
- Then I should see the 404 error page
- Then the page should not show debug information
- When a page of another site sends a form to "/en/login"
- Then I should see the debug toolbar
- Then the debug toolbar should show the status code 200
- Then the debug toolbar should show the route "blog_index"
- Then the debug toolbar should show the account "administrator"
- Then the debug toolbar should show 0 logged errors
- Then the debug toolbar should show at most 10 database queries
- When I open the profiler of the page
- Then the profiler should show the "GET" request to "/en/blog/"
- When I open the "Logs" panel of the profiler
- When I fill in "Password" with the password of "user"
- Then the "Fullname" field should hold the name of "administrator"
- Then the "Content" field should have the error "Post content is too short (10 characters minimum)"
- Then the "Title" field should have no error
- Then the "Title" field should block submission as required
- Then the form should have the error "The CSRF token is invalid. Please try to resubmit the form."
- When I press "Save changes" with a forged token
- Then I should see the success message "Post created successfully!"
- When I close the message "Post created successfully!"
- When I show the value of the "Password" field
- Then the "Password" field should show its value
- When I add the tag "lorem" to the "Tags" field
- When I remove the tag "lorem" from the "Tags" field
- Then the "Tags" field should have the tags "lorem"
- When I set the "Published at" date to "2030-01-01 10:00"
- Then an email with the subject "Your post received a comment!" should be sent to "administrator"
- Then no email should be sent to "user"
- Then the email with the subject "Your post received a comment!" to "administrator" should contain "has received a new comment"
- When I open the "this link" link of the email to "administrator"
- Given I am a logged in user with the "administrator" user
- When I log in as "administrator" with the login form
- When I log in with the username "jane_admin" and the password "wrong-password"
- When I log out
- Then I should be logged in
- Then I should be logged in as "administrator"
- Then I should see the login form

Cucumber step definitions for Symfony apps, a plugin for webship-js (Playwright and Cucumber): the login form and the session, flash messages, the errors under a field, the error pages of a live app, the debug toolbar and the profiler of a development one, a form sent from another site, the language chooser, components that update in place, and the blog, comments, search and back office of the official demo application.

- Install: `npm install --save-dev @webship-js/symfony-steps`
- npm: https://www.npmjs.com/package/@webship-js/symfony-steps
- Source: https://github.com/webship/symfony-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/symfony-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (63)

### When I open "Account" from the user menu

Open an item of the user menu of the header, by its text, as a person does: open the menu, then follow the item.

```gherkin
When I open "Account" from the user menu
When we open "Account" from the user menu
And I open "Logout" from the user menu
When I open "Cuenta" from the user menu
Given I open "Account" from the user menu
```

Pattern: `/^(I |we )*open "([^"]*)" from the user menu$/`

### Then the user menu should offer "Account"

Assert that the user menu offers, or does not offer, an item.

```gherkin
Then the user menu should offer "Account"
Then the user menu should offer "Logout"
And the user menu should not offer "Backend"
Then the user menu should offer "Cuenta"
But the user menu should not offer "Settings"
```

Pattern: `/^the user menu should( not)* offer "([^"]*)"$/`

### Then the user menu should name "administrator"

Assert the account the user menu names: the button that opens it carries the name of the signed-in account (a handle of the users registry stands for its name).

```gherkin
Then the user menu should name "administrator"
Then the user menu should name "user"
And the user menu should name "Jane Doe"
Then the user menu should name "John Doe"
And the user menu should name "administrator"
```

Pattern: `/^the user menu should name "([^"]*)"$/`

### Then the navigation should have the item "Search"

Assert that the navigation of the page has, or does not have, an item: a link of a navigation landmark (the menu of the header), by its text.

```gherkin
Then the navigation should have the item "Search"
Then the navigation should have the item "Backend"
And the navigation should not have the item "Backend"
Then the navigation should have the item "Post list"
Then the navigation should have the item "Back to blog"
```

Pattern: `/^the navigation should( not)* have the item "([^"]*)"$/`

### Then the navigation should show "Homepage" as the current page

Assert which item of the navigation the page marks as the current one (`aria-current`, or the `active` class the menu of the header uses).

```gherkin
Then the navigation should show "Homepage" as the current page
Then the navigation should show "Search" as the current page
And the navigation should show "Post list" as the current page
Then the navigation should not show "Search" as the current page
Then the navigation should show "Buscar" as the current page
```

Pattern: `/^the navigation should( not)* show "([^"]*)" as the current page$/`

### When I choose the language "Español"

Choose a language in the language chooser, by the name it shows (the language's own name, "Español") or its code ("es"), as a person does: open the chooser, follow the link. The page comes back in that language.

```gherkin
When I choose the language "Español"
When we choose the language "Deutsch"
And I choose the language "English"
When I choose the language "العربية"
When I choose the language "fr"
```

Pattern: `/^(I |we )*choose the language "([^"]*)"$/`

### Then the language chooser should offer "Deutsch"

Assert that the language chooser offers, or does not offer, a language, by the name it shows or its code.

```gherkin
Then the language chooser should offer "Deutsch"
Then the language chooser should offer "Español"
And the language chooser should offer "ja"
Then the language chooser should not offer "Klingon"
And the language chooser should offer "العربية"
```

Pattern: `/^the language chooser should( not)* offer "([^"]*)"$/`

### Then the current language should be "English"

Assert the language the chooser marks as the current one, and that the page is in it (`<html lang>`).

```gherkin
Then the current language should be "English"
Then the current language should be "Español"
And the current language should be "de"
Then the current language should be "Français"
And the current language should be "العربية"
```

Pattern: `/^the current language should be "([^"]*)"$/`

### Then the page should be written from right to left

Assert the direction the text of the page runs in, as a person sees it: right to left for Arabic and Hebrew, left to right for the others (the computed direction of the body).

```gherkin
Then the page should be written from right to left
Then the page should be written from left to right
And the page should be written from right to left
But the page should be written from left to right
Then the page should be written from left to right
```

Pattern: `/^the page should be written from (right to left|left to right)$/`

### Then the page should list 10 posts

Assert how many posts the page lists (its articles).

```gherkin
Then the page should list 10 posts
Then the page should list 3 posts
And the page should list 1 post
Then the page should list 0 posts
Then the page should list 10 posts
```

Pattern: `/^the page should list (\d+) posts?$/`

### Then I should see the post "Pellentesque vitae velit ex"

Assert that the page lists, or does not list, a post, by its title.

```gherkin
Then I should see the post "Pellentesque vitae velit ex"
Then I should not see the post "Lorem ipsum dolor sit amet consectetur adipiscing elit"
And we should see the post "Ut suscipit posuere justo at vulputate"
Then I should see the post "Mauris dapibus risus quis suscipit vulputate"
But I should not see the post "A post of the webship-js suite"
```

Pattern: `/^(I |we )*should( not)* see the post "([^"]*)"$/`

### When I open the post "Pellentesque vitae velit ex"

Open a post of the list by its title, as a person does: follow the link of its heading. The page of the post shows its title as its main heading.

```gherkin
When I open the post "Pellentesque vitae velit ex"
When we open the post "Lorem ipsum dolor sit amet consectetur adipiscing elit"
And I open the post "Mauris dapibus risus quis suscipit vulputate"
When I open the post "A post of the webship-js suite"
Given I open the post "Eros diam egestas libero eu vulputate risus"
```

Pattern: `/^(I |we )*open the post "([^"]*)"$/`

### Then the post "Lorem ipsum dolor sit amet consectetur adipiscing elit" should be written by "Jane Doe"

Assert who wrote a post: its author line names the person (a handle of the users registry stands for its name). On the page of the post, or for a post of a list.

```gherkin
Then the post "Lorem ipsum dolor sit amet consectetur adipiscing elit" should be written by "Jane Doe"
Then the post "A post of the webship-js suite" should be written by "administrator"
And the post "Lorem ipsum dolor sit amet consectetur adipiscing elit" should not be written by "John Doe"
Then the post "A post of the webship-js suite" should be written by "Jane Doe"
And the post "Pellentesque vitae velit ex" should not be written by "user"
```

Pattern: `/^the post "([^"]*)" should( not)* be written by "([^"]*)"$/`

### Then the post "A post of the webship-js suite" should have the tag "lorem"

Assert that a post carries, or does not carry, a tag.

```gherkin
Then the post "A post of the webship-js suite" should have the tag "lorem"
Then the post "A post of the webship-js suite" should not have the tag "ipsum"
And the post "Lorem ipsum dolor sit amet consectetur adipiscing elit" should have the tag "lorem"
Then the post "A post of the webship-js suite" should have the tag "dolore"
But the post "A post of the webship-js suite" should not have the tag "pariatur"
```

Pattern: `/^the post "([^"]*)" should( not)* have the tag "([^"]*)"$/`

### When I filter the posts by the tag "lorem"

Filter the list by a tag, as a person does: follow the link of that tag under a post. The list then shows only the posts with that tag.

```gherkin
When I filter the posts by the tag "lorem"
When we filter the posts by the tag "ipsum"
And I filter the posts by the tag "dolore"
When I filter the posts by the tag "labore"
Given I filter the posts by the tag "pariatur"
```

Pattern: `/^(I |we )*filter the posts by the tag "([^"]*)"$/`

### Then every post should have the tag "lorem"

Assert that every post the page lists has a tag (and that it lists one at least): what a list filtered by that tag shows.

```gherkin
Then every post should have the tag "lorem"
Then every post should have the tag "ipsum"
And every post should have the tag "dolore"
Then every post should have the tag "labore"
Then every post should have the tag "pariatur"
```

Pattern: `/^every post should have the tag "([^"]*)"$/`

### When I go to page 2 of the list

Go to a page of a long list by its number, with the pager under it.

```gherkin
When I go to page 2 of the list
When we go to page 3 of the list
And I go to page 1 of the list
When I go to page 2 of the list
Given we go to page 3 of the list
```

Pattern: `/^(I |we )*go to page (\d+) of the list$/`

### When I go to the next page of the list

Go to the next or the previous page of a long list, with the first or the last link of its pager.

```gherkin
When I go to the next page of the list
When I go to the previous page of the list
And we go to the next page of the list
When we go to the previous page of the list
Given I go to the next page of the list
```

Pattern: `/^(I |we )*go to the (next|previous) page of the list$/`

### Then the list should be on page 2

Assert the page of a long list the browser shows: the item its pager marks as the current one.

```gherkin
Then the list should be on page 2
Then the list should be on page 1
And the list should be on page 3
Then the list should be on page 2
But the list should be on page 1
```

Pattern: `/^the list should be on page (\d+)$/`

### Then the list should have 3 pages

Assert how many pages a long list has: the numbered items of its pager.

```gherkin
Then the list should have 3 pages
Then the list should have 2 pages
And the list should have 1 page
Then the list should have 3 pages
Then the list should have 4 pages
```

Pattern: `/^the list should have (\d+) pages?$/`

### Then the list should have no previous page

Assert that a long list has no next page (on its last page) or no previous page (on its first one): that link of the pager is disabled.

```gherkin
Then the list should have no previous page
Then the list should have no next page
And the list should have no previous page
But the list should have no next page
Then the list should have no previous page
```

Pattern: `/^the list should have no (next|previous) page$/`

### When I publish the comment "A comment of the webship-js suite."

Publish a comment on the post the page shows, as a person does: write it in the comment form and press its button. The page of the post comes back with the comment, or the form comes back with what it refused.

```gherkin
When I publish the comment "A comment of the webship-js suite."
When we publish the comment "Thanks for this post."
And I publish the comment "abc"
When I publish the comment "Another comment of the suite."
Given I publish the comment "A comment of the webship-js suite."
```

Pattern: `/^(I |we )*publish the comment "([^"]*)"$/`

### Then the post should have 5 comments

Assert how many comments the post the page shows has: its comment rows.

```gherkin
Then the post should have 5 comments
Then the post should have 6 comments
And the post should have 1 comment
Then the post should have 0 comments
Then the post should have 5 comments
```

Pattern: `/^the post should have (\d+) comments?$/`

### Then I should see the comment "A comment of the webship-js suite." by "user"

Assert a comment under the post the page shows: its text, and the person who wrote it (a handle of the users registry stands for its name).

```gherkin
Then I should see the comment "A comment of the webship-js suite." by "user"
Then I should see the comment "A comment of the webship-js suite." by "John Doe"
And we should see the comment "Thanks for this post." by "administrator"
Then I should not see the comment "abc" by "user"
But I should not see the comment "A comment of the webship-js suite." by "administrator"
```

Pattern: `/^(I |we )*should( not)* see the comment "([^"]*)" by "([^"]*)"$/`

### When I type "vulputate" in the "Search for..." field

Type into a field key by key, as a person does, and wait for the page to update: a field of a component that re-renders on the server waits until the component is no longer busy and was rendered with what was typed; any other field until the page's requests are done.

```gherkin
When I type "vulputate" in the "Search for..." field
When we type "lorem" in the "Search for..." field
And I type "no such words anywhere" in the "Search for..." field
When I type "Ubi est" in the "Search for..." field
When I type "" in the "Search for..." field
```

Pattern: `/^(I |we )*type "([^"]*)" in the "([^"]*)" field$/`

### Then I should see the 404 error page

Assert that the browser shows the error page of a status: the page answered with that status, and it prints the code (the error pages of the app, or the framework's own "Oops! An Error Occurred" page). The debug page of a development app is no error page: see "the page should show debug information".

```gherkin
Then I should see the 404 error page
Then I should see the 403 error page
And I should see the 405 error page
Then we should see the 500 error page
Then I should not see the 404 error page
```

Pattern: `/^(I |we )*should( not)* see the (\d{3}) error page$/`

### Then the page should not show debug information

Assert that the page shows no debug information: no exception page, no exception class or trace, no source file and line, no debug toolbar. A live app answers an error with a plain error page; the debug page and the toolbar show how the app is built to anybody.

```gherkin
Then the page should not show debug information
And the page should not show debug information
Then the page should show debug information
But the page should not show debug information
Then the page should show debug information
```

Pattern: `/^the page should( not)* show debug information$/`

### When a page of another site sends a form to "/en/login"

Send a form to an address of the app from a page of another site, as a forged form on somebody else's page does: the browser posts it with a token the app never gave, and says it comes from another site. The app must refuse it: the login form answers "Invalid CSRF token.", a form of the app prints that its token is invalid. Assert that with the next step.

```gherkin
When a page of another site sends a form to "/en/login"
When a page of another site sends a form to "/en/profile/edit"
And a page of another site sends a form to "/en/admin/post/new"
When a page of another site sends a form to "/logout"
When a page of another site sends a form to "/en/profile/change-password"
```

Pattern: `/^a page of another site sends a form to "([^"]*)"$/`

### Then I should see the debug toolbar

Assert that the page shows the debug toolbar of a development app (and that it finished loading its blocks), or that it shows none, as a live app must.

```gherkin
Then I should see the debug toolbar
Then I should not see the debug toolbar
And we should see the debug toolbar
But I should not see the debug toolbar
Then we should not see the debug toolbar
```

Pattern: `/^(I |we )*should( not)* see the debug toolbar$/`

### Then the debug toolbar should show the status code 200

Assert the status code the debug toolbar reports for the request of the page.

```gherkin
Then the debug toolbar should show the status code 200
Then the debug toolbar should show the status code 404
And the debug toolbar should show the status code 403
Then the debug toolbar should show the status code 422
Then the debug toolbar should show the status code 200
```

Pattern: `/^the debug toolbar should show the status code (\d{3})$/`

### Then the debug toolbar should show the route "blog_index"

Assert the name of the route the debug toolbar reports for the request of the page.

```gherkin
Then the debug toolbar should show the route "blog_index"
Then the debug toolbar should show the route "blog_post"
And the debug toolbar should show the route "admin_post_index"
Then the debug toolbar should show the route "security_login"
Then the debug toolbar should show the route "user_edit"
```

Pattern: `/^the debug toolbar should show the route "([^"]*)"$/`

### Then the debug toolbar should show the account "administrator"

Assert the account the debug toolbar reports as signed in (a handle of the users registry stands for its username), or that nobody is.

```gherkin
Then the debug toolbar should show the account "administrator"
Then the debug toolbar should show the account "user"
And the debug toolbar should show the account "jane_admin"
Then the debug toolbar should show no account
But the debug toolbar should show no account
```

Pattern: `/^the debug toolbar should show (?:the account "([^"]*)"|no account)$/`

### Then the debug toolbar should show 0 logged errors

Assert how many errors the log of the request of the page holds, as the debug toolbar counts them.

```gherkin
Then the debug toolbar should show 0 logged errors
Then the debug toolbar should show 1 logged error
And the debug toolbar should show 0 logged errors
Then the debug toolbar should show 2 logged errors
Then the debug toolbar should show 0 logged errors
```

Pattern: `/^the debug toolbar should show (\d+) logged errors?$/`

### Then the debug toolbar should show at most 10 database queries

Assert that the request of the page ran no more database queries than a limit, as the debug toolbar counts them: a list that runs one query per row shows here first.

```gherkin
Then the debug toolbar should show at most 10 database queries
Then the debug toolbar should show at most 5 database queries
And the debug toolbar should show at most 1 database query
Then the debug toolbar should show at most 20 database queries
Then the debug toolbar should show at most 10 database queries
```

Pattern: `/^the debug toolbar should show at most (\d+) database quer(?:y|ies)$/`

### When I open the profiler of the page

Open the profiler of the request of the page, as a person does: follow the request block of the debug toolbar. The profiler shows the method and the address of the request it profiled.

```gherkin
When I open the profiler of the page
When we open the profiler of the page
And I open the profiler of the page
Given I open the profiler of the page
Then I open the profiler of the page
```

Pattern: `/^(I |we )*open the profiler of the page$/`

### Then the profiler should show the "GET" request to "/en/blog/"

Assert the request the profiler shows: its method and its path (the address of the app the request was sent to), and its status.

```gherkin
Then the profiler should show the "GET" request to "/en/blog/"
Then the profiler should show the "POST" request to "/en/login"
And the profiler should show the "GET" request to "/en/blog/" with the status 200
Then the profiler should show the "GET" request to "/en/no-such-page" with the status 404
Then the profiler should show the "GET" request to "/en/admin/post/" with the status 403
```

Pattern: `/^the profiler should show the "([A-Z]+)" request to "([^"]*)"(?: with the status (\d{3}))?$/`

### When I open the "Logs" panel of the profiler

Open a panel of the profiler by the name its menu gives it.

```gherkin
When I open the "Logs" panel of the profiler
When we open the "Performance" panel of the profiler
And I open the "Routing" panel of the profiler
When I open the "Security" panel of the profiler
When I open the "Request / Response" panel of the profiler
```

Pattern: `/^(I |we )*open the "([^"]*)" panel of the profiler$/`

### When I fill in "Password" with the password of "user"

Fill a field with a value of an account of the users registry: its username, name, email address or password. The field is found by its label (or its name attribute); the value never has to be written into a feature.

```gherkin
When I fill in "Password" with the password of "user"
When I fill in "Username" with the username of "administrator"
And I fill in "Current password" with the password of "administrator"
When we fill in "Fullname" with the name of "user"
When I fill in "Email" with the email address of "administrator"
```

Pattern: `/^(I |we )*fill in "([^"]*)" with the (username|name|email address|password) of "([^"]*)"$/`

### Then the "Fullname" field should hold the name of "administrator"

Assert that a field holds a value of an account of the users registry: the profile form shows the account's name, the login form keeps the username that was refused.

```gherkin
Then the "Fullname" field should hold the name of "administrator"
Then the "Username" field should hold the username of "user"
And the "Email" field should hold the email address of "administrator"
Then the "Fullname" field should not hold the name of "user"
And the "Username" field should hold the username of "administrator"
```

Pattern: `/^the "([^"]*)" field should( not)* hold the (username|name|email address|password) of "([^"]*)"$/`

### Then the "Content" field should have the error "Post content is too short (10 characters minimum)"

Assert the error the form prints for a field after it was sent: the message the field's aria-describedby names, or the error line in the field's own group (`.invalid-feedback`, `.form-error-message`, the list next to it).

```gherkin
Then the "Content" field should have the error "Post content is too short (10 characters minimum)"
Then the "Current password" field should have the error "This value should be the user's current password."
And the "New password" field should have the error "The values do not match."
Then the "Summary" field should have the error "Give your post a summary!"
Then the "Title" field should have the error "This title was already used in another blog post, but they must be unique."
```

Pattern: `/^the "([^"]*)" field should have the error "([^"]*)"$/`

### Then the "Title" field should have no error

Assert that the form prints no error for a field.

```gherkin
Then the "Title" field should have no error
Then the "Summary" field should have no error
And the "Content" field should have no error
Then the "Fullname" field should have no error
But the "Email" field should have no error
```

Pattern: `/^the "([^"]*)" field should have no error$/`

### Then the "Title" field should block submission as required

Assert that the browser keeps a form from being sent while a required field is empty: the field is required, it is empty, and the browser says it is not valid. The form's own errors come only once the browser lets it through.

```gherkin
Then the "Title" field should block submission as required
Then the "Content" field should block submission as required
And the "Username" field should block submission as required
Then the "Password" field should block submission as required
Then the "Summary" field should block submission as required
```

Pattern: `/^the "([^"]*)" field should block submission as required$/`

### Then the form should have the error "The CSRF token is invalid. Please try to resubmit the form."

Assert an error of the whole form, the one no field owns (a form sent with a token that is no longer valid, a rule on the whole object): the form theme prints it at the top of the form.

```gherkin
Then the form should have the error "The CSRF token is invalid. Please try to resubmit the form."
Then the form should have the error "This form should not contain extra fields."
And the form should have the error "The uploaded file was too large. Please try to upload a smaller file."
Then the form should have the error "The CSRF token is invalid. Please try to resubmit the form."
Then the form should have the error "This form should not contain extra fields."
```

Pattern: `/^the form should have the error "([^"]*)"$/`

### When I press "Save changes" with a forged token

Press a button of a form after replacing the token of its CSRF protection with one the app never gave (what a forged request carries), as an attacker who copies a form does. The app must refuse it: assert the error of the form with the next step, and that nothing changed.

```gherkin
When I press "Save changes" with a forged token
When we press "Create post" with a forged token
And I press "Sign in" with a forged token
When I press "Publish comment" with a forged token
And I press "Delete post" with a forged token
```

Pattern: `/^(I |we )*press "([^"]*)" with a forged token$/`

### Then I should see the success message "Post created successfully!"

Assert a message the page shows after an action: a flash message the app set before the redirect, or an alert of the page. With a kind, the message must be of that kind (success, error, warning, info), read from its class (`alert-success`, `alert-danger`, `alert-warning`, `alert-info`).

```gherkin
Then I should see the success message "Post created successfully!"
Then I should see the error message "Invalid credentials."
And I should see the message "Post deleted successfully!"
Then I should not see the success message "Post created successfully!"
Then we should see the info message "After changing your password, you will be logged out of the application."
```

Pattern: `/^(I |we )*should( not)* see the (?:(success|error|warning|info) )?message "([^"]*)"$/`

### When I close the message "Post created successfully!"

Close a message of the page with its close button, as a person does, and wait for it to go: a dismissible alert fades out, then leaves the page.

```gherkin
When I close the message "Post created successfully!"
When we close the message "Post deleted successfully!"
And I close the message "User updated successfully!"
When I close the message "Post updated successfully!"
Then I close the message "Post created successfully!"
```

Pattern: `/^(I |we )*close the message "([^"]*)"$/`

### When I show the value of the "Password" field

Show the value of a password field with the button next to it, as a person does to check what they typed.

```gherkin
When I show the value of the "Password" field
When we show the value of the "Password" field
And I show the value of the "Password" field
When I show the value of the "Password" field
Then I show the value of the "Password" field
```

Pattern: `/^(I |we )*show the value of the "([^"]*)" field$/`

### Then the "Password" field should show its value

Assert that a password field shows its value (its type is text), or keeps it hidden (its type is password).

```gherkin
Then the "Password" field should show its value
Then the "Password" field should not show its value
And the "Password" field should show its value
But the "Password" field should not show its value
Then the "Password" field should show its value
```

Pattern: `/^the "([^"]*)" field should( not)* show its value$/`

### When I add the tag "lorem" to the "Tags" field

Add a tag to a tags field as a person does: type it in the field's input and press Enter; the widget turns it into a chip. Use a tag the app already has: a new one is saved with the form and stays.

```gherkin
When I add the tag "lorem" to the "Tags" field
When we add the tag "ipsum" to the "Tags" field
And I add the tag "dolore" to the "Tags" field
When I add the tag "pariatur" to the "Tags" field
And we add the tag "labore" to the "Tags" field
```

Pattern: `/^(I |we )*add the tag "([^"]*)" to the "([^"]*)" field$/`

### When I remove the tag "lorem" from the "Tags" field

Remove a tag from a tags field with the cross of its chip.

```gherkin
When I remove the tag "lorem" from the "Tags" field
When we remove the tag "ipsum" from the "Tags" field
And I remove the tag "dolore" from the "Tags" field
When I remove the tag "pariatur" from the "Tags" field
And we remove the tag "labore" from the "Tags" field
```

Pattern: `/^(I |we )*remove the tag "([^"]*)" from the "([^"]*)" field$/`

### Then the "Tags" field should have the tags "lorem"

Assert the tags of a tags field: the chips it shows, in any order, and the value the form sends with them.

```gherkin
Then the "Tags" field should have the tags "lorem"
Then the "Tags" field should have the tags "lorem, ipsum"
And the "Tags" field should have the tags ""
Then the "Tags" field should have the tags "dolore, labore, pariatur"
And the "Tags" field should have the tags "ipsum"
```

Pattern: `/^the "([^"]*)" field should have the tags "([^"]*)"$/`

### When I set the "Published at" date to "2030-01-01 10:00"

Set a date picker field to a date and a time, the way its picker does (the picker of the field takes the value and closes, the field shows it), so a scheduled date can be chosen without walking through the calendar.

```gherkin
When I set the "Published at" date to "2030-01-01 10:00"
When we set the "Published at" date to "2026-01-01 08:30"
And I set the "Published at" date to "2031-06-15 12:00"
When I set the "Published at" date to "2029-12-31 23:59"
And we set the "Published at" date to "2030-01-01 10:00"
```

Pattern: `/^(I |we )*set the "([^"]*)" date to "([^"]*)"$/`

### Then an email with the subject "Your post received a comment!" should be sent to "administrator"

Assert that the app sent an e-mail with a subject to an address (a handle of the users registry stands for its address) since the scenario started.

```gherkin
Then an email with the subject "Your post received a comment!" should be sent to "administrator"
Then an email with the subject "Your post received a comment!" should be sent to "jane_admin@example.com"
And an email with the subject "Your post received a comment!" should be sent to "user"
Then an email with the subject "Your post received a comment!" should be sent to "administrator"
And an email with the subject "Your post received a comment!" should be sent to "john_user@example.com"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

### Then no email should be sent to "user"

Assert that the app sent no e-mail to an address since the scenario started. The step gives the app a moment to send one first.

```gherkin
Then no email should be sent to "user"
Then no email should be sent to "administrator"
And no email should be sent to "nobody@example.com"
Then no email should be sent to "john_user@example.com"
But no email should be sent to "user"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

### Then the email with the subject "Your post received a comment!" to "administrator" should contain "has received a new comment"

Assert that an e-mail with a subject to an address holds a text (in its text version, or in its HTML version without the tags).

```gherkin
Then the email with the subject "Your post received a comment!" to "administrator" should contain "has received a new comment"
Then the email with the subject "Your post received a comment!" to "administrator" should contain "A post of the webship-js suite"
And the email with the subject "Your post received a comment!" to "jane_admin@example.com" should contain "this link"
Then the email with the subject "Your post received a comment!" to "user" should contain "has received a new comment"
And the email with the subject "Your post received a comment!" to "administrator" should contain "this link"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

### When I open the "this link" link of the email to "administrator"

Open a link of an e-mail the app sent, by the text a person clicks, as a person does: the newest e-mail to the address (a handle of the users registry stands for its address) since the scenario started that holds such a link.

```gherkin
When I open the "this link" link of the email to "administrator"
When we open the "this link" link of the email to "jane_admin@example.com"
And I open the "this link" link of the email to "user"
When I open the "this link" link of the email to "administrator"
Given we open the "this link" link of the email to "administrator"
```

Pattern: `/^(I |we )*open the "([^"]*)" link of the email to "([^"]*)"$/`

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form, asking the app to send it to `homePath` (/en/blog/ on the demo) afterwards.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "user" user
Given I am a logged in user with "administrator"
And I am a logged in user with the "user" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "administrator" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over, and the page the app chooses afterwards. For the scenarios that test the form itself; the step fails when the app refuses the login. A checkbox of the form ("Keep me logged in", "Remember me") can be ticked or unticked on the way.

```gherkin
When I log in as "administrator" with the login form
When we log in as "user" with the login form
When I log in as "user" with the login form and "Keep me logged in" unchecked
And I log in as "administrator" with the login form and "Keep me logged in" checked
When we log in as "administrator" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form(?: and "([^"]*)" (checked|unchecked))?$/`

### When I log in with the username "jane_admin" and the password "wrong-password"

Submit the login form with a username (or an email address) and a password. The step does not expect the login to succeed: assert the outcome with the next step (the error message of the login page, the page it sends to).

```gherkin
When I log in with the username "jane_admin" and the password "wrong-password"
When we log in with the username "nobody" and the password "Whatever-123!"
When I log in with the email address "nobody@example.com" and the password "not-a-password"
And I log in with the username "john_user" and the password "wrong-password"
When we log in with the username "no_such_account" and the password "kitten"
```

Pattern: `/^(I |we )*log in with the (?:username|email address) "([^"]*)" and the password "([^"]*)"$/`

### When I log out

Log out as a person does: through the logout link of the user menu, or a logout link of the page. The session ends on the server, so no later scenario takes it over.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Assert that somebody is, or nobody is, logged in. The step opens a page only a signed-in account may open (`accountPath`, /en/profile/edit on the demo): a visitor is sent to the login form instead.

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "administrator"

Assert who is logged in, by a handle of the users registry: the user menu of the header names the account (its `name` in the registry, else its username).

```gherkin
Then I should be logged in as "administrator"
Then we should be logged in as "user"
And I should be logged in as "user"
Then I should be logged in as "administrator"
And we should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should see the login form

Assert that the page shows, or does not show, the login form (a password field and a submit button), on the login page, for instance after a page that needs a session sent a visitor to it.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`
