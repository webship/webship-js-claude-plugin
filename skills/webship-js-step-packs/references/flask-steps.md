# @webship-js/flask-steps

> Source: @webship-js/flask-steps 2.0.2 (npm, MIT), https://github.com/webship/flask-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the web app has the account "tester"
- When I register on the web app as "tester"
- Given I am signed in to the web app as "tester"
- When I try to sign in to the web app as "webship-tester" with the password "not-the-password"
- When I sign out of the web app
- Then the web app should say "Incorrect password."
- Then I should be signed in to the web app as "tester"
- Then the web app should answer 404 "Not Found"
- Then the web app should explain "Post id 999 doesn't exist."
- Then the web app should send me to its sign-in form
- Then the web app should show no debugger
- Then the web app should have answered 401 with the error "Sign in first."
- Then the web app's answer should list 0 "posts"
- When I write the post "Webship test post" saying "Written by the step pack."
- When I edit the post "Webship test post" to "Webship test post, edited"
- When I delete the post "Webship test post"
- Then the post "Webship test post" should be listed
- Then I should be able to edit the post "Webship test post"
- Then the web app's session cookie should be HttpOnly
- Then the web app's session cookie should have SameSite "Lax"

Cucumber step definitions for Flask web apps, a plugin for webship-js (Playwright and Cucumber): steps that register and sign in and out through the app's own forms, read its flash messages, write, edit and delete through its pages, read Werkzeug's refusal pages and the session cookie as the app sets it, and read its JSON answers, waiting on the page that answers each form, never on a fixed time.

- Install: `npm install --save-dev @webship-js/flask-steps`
- npm: https://www.npmjs.com/package/@webship-js/flask-steps
- Source: https://github.com/webship/flask-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions
- Load it: add `'node_modules/@webship-js/flask-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (20)

### Given the web app has the account "tester"

The app has an account of the users registry (`worldParameters.users`): registered through its register form when it is not there yet. An answer that says the name is taken counts as there.

```gherkin
Given the web app has the account "tester"
And the web app has the account "other"
Given the web app has the account "editor"
And the web app has the account "tester"
* the web app has the account "admin"
```

Pattern: `/^the web app has the account "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/given-the-web-app-has-the-account

### When I register on the web app as "tester"

Register an account of the users registry through the app's register form, and wait for its answer (the sign-in form, or the register form again with a flash message).

```gherkin
When I register on the web app as "tester"
When we register on the web app as "other"
And I register on the web app as "tester"
Given I register on the web app as "editor"
And we register on the web app as "admin"
```

Pattern: `/^(?:I|we) register on the web app as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/when-i-register-on-the-web-app-as

### Given I am signed in to the web app as "tester"

Sign an account of the users registry in through the app's sign-in form, after signing out whoever is signed in (the session's cookies cleared). Waits for the app's answer; a refusal says the app's flash message.

```gherkin
Given I am signed in to the web app as "tester"
Given we are signed in to the web app as "other"
And I am signed in to the web app as "tester"
Given I am signed in to the web app as "editor"
And we are signed in to the web app as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the web app as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/given-i-am-signed-in-to-the-web-app-as

### When I try to sign in to the web app as "webship-tester" with the password "not-the-password"

Sign in through the app's sign-in form with a user name and a password the scenario gives (a wrong one, to see the refusal): the form sent, its answer waited for, nothing checked.

```gherkin
When I try to sign in to the web app as "webship-tester" with the password "not-the-password"
When we try to sign in to the web app as "nobody-here" with the password "whatever"
And I try to sign in to the web app as "webship-tester" with the password "wrong"
Given I try to sign in to the web app as "someone" with the password "x"
And we try to sign in to the web app as "webship-other" with the password "wrong"
```

Pattern: `/^(?:I|we) try to sign in to the web app as "([^"]+)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/when-i-try-to-sign-in-to-the-web-app-as-with-the-password

### When I sign out of the web app

Sign out through the app's own link ("Log Out"), and wait for the page it leads to.

```gherkin
When I sign out of the web app
When we sign out of the web app
And I sign out of the web app
Then I sign out of the web app
And we sign out of the web app
```

Pattern: `/^(?:I|we) sign out of the web app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/when-i-sign-out-of-the-web-app

### Then the web app should say "Incorrect password."

The app's flash message says a text, as a whole (letter case and white space aside), among the messages the page shows.

```gherkin
Then the web app should say "Incorrect password."
Then the web app should say "Incorrect username."
And the web app should say "User webship-tester is already registered."
Then the web app should say "Title is required."
But the web app should say "Incorrect password."
```

Pattern: `/^the web app should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-should-say

### Then I should be signed in to the web app as "tester"

The page says who is signed in: the account's user name and the sign-out link (or that none is: the sign-out link is not there).

```gherkin
Then I should be signed in to the web app as "tester"
Then we should be signed in to the web app as "other"
And I should be signed in to the web app as "tester"
Then I should not be signed in to the web app
And we should not be signed in to the web app
```

Pattern: `/^(?:I|we) should (?:be signed in to the web app as "([^"]+)"|not be signed in to the web app)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-i-should-be-signed-in-to-the-web-app-as

### Then the web app should answer 404 "Not Found"

The page the browser loaded last is Werkzeug's page of a status: its HTTP status, and its title "<status> <reason>" with the reason in its h1.

```gherkin
Then the web app should answer 404 "Not Found"
Then the web app should answer 403 "Forbidden"
And the web app should answer 405 "Method Not Allowed"
Then the web app should answer 400 "Bad Request"
But the web app should answer 404 "Not Found"
```

Pattern: `/^the web app should answer (\d{3}) "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-should-answer-404

### Then the web app should explain "Post id 999 doesn't exist."

The error page explains itself with a text (its paragraph: "Post id 999 doesn't exist.", or Werkzeug's own wording), as a part of it, letter case aside.

```gherkin
Then the web app should explain "Post id 999 doesn't exist."
And the web app should explain "The requested URL was not found on the server."
Then the web app should explain "The method is not allowed for the requested URL."
And the web app should explain "You don't have the permission to access the requested resource."
But the web app should explain "Post id 1 doesn't exist."
```

Pattern: `/^the web app should explain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-should-explain

### Then the web app should send me to its sign-in form

The page the browser loaded last is the app's sign-in form: a page that needs an account sent it there.

```gherkin
Then the web app should send me to its sign-in form
Then the web app should send us to its sign-in form
And the web app should send me to its sign-in form
But the web app should send me to its sign-in form
* the web app should send us to its sign-in form
```

Pattern: `/^the web app should send (?:me|us) to its sign-in form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-should-send-me-to-its-sign-in-form

### Then the web app should show no debugger

The page shows no debugger: none of Werkzeug's interactive debugger, its traceback or its console, which a visitor must never get (the app run with debug on).

```gherkin
Then the web app should show no debugger
And the web app should show no debugger
But the web app should show no debugger
Then the web app should show no debugger
* the web app should show no debugger
```

Pattern: `/^the web app should show no debugger$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-should-show-no-debugger

### Then the web app should have answered 401 with the error "Sign in first."

The app's last JSON answer had a status, and its error (`error`, worldParameters.flask.errorKey) says a text, as a whole, letter case aside.

```gherkin
Then the web app should have answered 401 with the error "Sign in first."
Then the web app should have answered 404 with the error "Post 999 not found."
And the web app should have answered 400 with the error "title is required."
But the web app should have answered 403 with the error "Only its author may delete it."
Then the web app should have answered 404 with the error "Post 1 not found."
```

Pattern: `/^the web app should have answered (\d{3}) with the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-should-have-answered-401-with-the-error

### Then the web app's answer should list 0 "posts"

The app's last JSON answer lists a number of items in a property ("posts"), an array.

```gherkin
Then the web app's answer should list 0 "posts"
Then the web app's answer should list 2 "posts"
And the web app's answer should list 1 "posts"
But the web app's answer should list 3 "items"
Then the web app's answer should list 1 "users"
```

Pattern: `/^the web app's answer should list (\d+) "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-s-answer-should-list-0

### When I write the post "Webship test post" saying "Written by the step pack."

Write a post: the index's "New" link, its Title and Body, then the form's submit; waits for the app's answer.

```gherkin
When I write the post "Webship test post" saying "Written by the step pack."
When we write the post "Hello" saying "A first post."
And I write the post "Webship test post" saying ""
Given I write the post "Release notes" saying "What changed."
And we write the post "Webship test post" saying "Again."
```

Pattern: `/^(?:I|we) write the post "([^"]*)" saying "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/when-i-write-the-post-saying

### When I edit the post "Webship test post" to "Webship test post, edited"

Edit a post's title: its "Edit" link on the index (the author's only), the new title, then "Save".

```gherkin
When I edit the post "Webship test post" to "Webship test post, edited"
When we edit the post "Hello" to "Hello again"
And I edit the post "Webship test post" to "Renamed"
Given I edit the post "Release notes" to "Release notes 2"
And we edit the post "Renamed" to "Webship test post"
```

Pattern: `/^(?:I|we) edit the post "([^"]+)" to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/when-i-edit-the-post-to

### When I delete the post "Webship test post"

Delete a post: its "Edit" link, then "Delete", the browser's confirm ("Are you sure?") accepted; waits for the app's answer.

```gherkin
When I delete the post "Webship test post"
When we delete the post "Hello"
And I delete the post "Webship test post, edited"
Then I delete the post "Release notes"
And we delete the post "Renamed"
```

Pattern: `/^(?:I|we) delete the post "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/when-i-delete-the-post

### Then the post "Webship test post" should be listed

The index lists (or does not list) a post by its title, as a whole; with "by", by that account.

```gherkin
Then the post "Webship test post" should be listed
Then the post "Webship test post" should be listed by "tester"
And the post "Webship test post, edited" should not be listed
But the post "Hello" should not be listed
And the post "Hello" should be listed by "other"
```

Pattern: `/^the post "([^"]+)" should (not )?be listed(?: by "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-post-should-be-listed

### Then I should be able to edit the post "Webship test post"

The account signed in may (or may not) edit a post: its "Edit" link on the index, which the app shows its author only.

```gherkin
Then I should be able to edit the post "Webship test post"
Then I should not be able to edit the post "Webship test post"
And we should be able to edit the post "Hello"
But we should not be able to edit the post "Hello"
And I should not be able to edit the post "Release notes"
```

Pattern: `/^(?:I|we) should (not )?be able to edit the post "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-i-should-be-able-to-edit-the-post

### Then the web app's session cookie should be HttpOnly

The session cookie the app set carries (or does not carry) a flag: HttpOnly (out of the page's scripts' reach) or Secure (sent over HTTPS only).

```gherkin
Then the web app's session cookie should be HttpOnly
And the web app's session cookie should not be Secure
Then the web app's session cookie should be Secure
But the web app's session cookie should not be HttpOnly
And the web app's session cookie should be HttpOnly
```

Pattern: `/^the web app's session cookie should (not )?be (HttpOnly|Secure)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-s-session-cookie-should-be-httponly

### Then the web app's session cookie should have SameSite "Lax"

The session cookie the app set has a SameSite attribute of a value ("Lax", "Strict", "None"), or none at all (Flask's default: the browser then treats it as Lax).

```gherkin
Then the web app's session cookie should have SameSite "Lax"
Then the web app's session cookie should have no SameSite
And the web app's session cookie should have SameSite "Strict"
But the web app's session cookie should have no SameSite
And the web app's session cookie should have SameSite "None"
```

Pattern: `/^the web app's session cookie should have (?:SameSite "(Lax|Strict|None)"|no SameSite)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/flask-step-definitions/then-the-web-app-s-session-cookie-should-have-samesite
