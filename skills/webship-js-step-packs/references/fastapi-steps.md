# @webship-js/fastapi-steps

> Source: @webship-js/fastapi-steps 2.0.4 (npm, MIT), https://github.com/webship/fastapi-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am signed in to the API as "admin"
- Then the API should have refused "password" with "at least 8 characters"
- Then the API should have said "Incorrect email or password"
- Then the API's answer should match its documented schema
- Then the API should document "POST /api/v1/users/signup"
- Given I am signed in to the app as "admin"
- When I wait for the app's API calls to finish
- Then the app should have called "POST /api/v1/items/"
- Then the app's call should have been accepted
- Then the app's call should have been refused with "The user with this email already exists"
- Then the app should show the message "Item created successfully"
- When I wait for the app's messages to go
- Then the app should have sent me to "/login" with a whole page load
- Then the app should show its not-found page
- Then the "Title" field should say "Title is required"
- When I open the API docs
- Then the API docs should list "POST /api/v1/login/access-token"
- When I authorize the API docs as "admin"
- When I try out "GET /api/v1/users/me" in the API docs
- When I try out "POST /api/v1/users/signup" in the API docs with:
- Then the API docs should show the answer 200

Cucumber step definitions for FastAPI apps, a plugin for webship-js (Playwright and Cucumber): steps that sign in through the API's own token address, read its refusals field by field, check its answers against the schema it documents, use its interactive docs, and wait on the calls its front end sends, never on a fixed time.

- Install: `npm install --save-dev @webship-js/fastapi-steps`
- npm: https://www.npmjs.com/package/@webship-js/fastapi-steps
- Source: https://github.com/webship/fastapi-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions
- Load it: add `'node_modules/@webship-js/fastapi-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (21)

### Given I am signed in to the API as "admin"

Sign an account of the users registry (`worldParameters.users`) in through the API's token address (the OAuth2 password flow its schema declares), and sign every request webship-js's API steps send after it with the bearer token. The token is also the placeholder `{{access_token}}`. The API base URL is the scenario's: `Given the API base URL is "/"` sends the requests to the app.

```gherkin
Given I am signed in to the API as "admin"
Given we are signed in to the API as "user"
And I am signed in to the API as "editor"
Given I am signed in to the API as "manager"
Given we are signed in to the API as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the API as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/given-i-am-signed-in-to-the-api-as

### Then the API should have refused "password" with "at least 8 characters"

The API's last answer refused a field: a 422 whose `detail` has an entry for that field (its `loc`, without where the value was: "password", "address.city") with a reason containing the text. Letter case and white space do not count.

```gherkin
Then the API should have refused "password" with "at least 8 characters"
Then the API should have refused "email" with "not a valid email address"
And the API should have refused "title" with "at least 1 character"
Then the API should have refused "skip" with "valid integer"
But the API should have refused "full_name" with "at most 255 characters"
```

Pattern: `/^the API should have refused "([^"]+)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-api-should-have-refused-with

### Then the API should have said "Incorrect email or password"

The API's last answer said a text: its `detail` (a refusal's reason, "Incorrect email or password"), or the text of the answer when it has no `detail`. Letter case and white space do not count.

```gherkin
Then the API should have said "Incorrect email or password"
Then the API should have said "Not authenticated"
And the API should have said "Item not found"
Then the API should have said "The user with this email already exists in the system"
But the API should have said "Could not validate credentials"
```

Pattern: `/^the API should have said "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-api-should-have-said

### Then the API's answer should match its documented schema

The API's last answer has the shape the schema documents for its operation and its status: the body is checked against the response schema of the documented operation (JSON Schema 2020-12, OpenAPI 3.1's dialect, with its formats: uuid, date-time, email).

```gherkin
Then the API's answer should match its documented schema
And the API's answer should match its documented schema
But the API's answer should match its documented schema
Then the API's answer should match its documented schema
And the API's answer should match its documented schema
```

Pattern: `/^the API's answer should match its documented schema$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-api-s-answer-should-match-its-documented-schema

### Then the API should document "POST /api/v1/users/signup"

The API's schema documents an operation: a method and a path as the schema writes it ("/api/v1/items/{id}").

```gherkin
Then the API should document "POST /api/v1/users/signup"
Then the API should document "GET /api/v1/items/{id}"
And the API should document "POST /api/v1/login/access-token"
Then the API should document "DELETE /api/v1/users/{user_id}"
And the API should document "PATCH /api/v1/users/me/password"
```

Pattern: `/^the API should document "([A-Z]+) ([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-api-should-document

### Given I am signed in to the app as "admin"

Sign an account of the users registry in for the front end: its token from the API's token address, kept where the front end keeps it (`worldParameters.fastapi.tokenStorage`: localStorage "access_token", the official template's), then the app's start page, and its calls to the API answered.

```gherkin
Given I am signed in to the app as "admin"
Given we are signed in to the app as "user"
And I am signed in to the app as "editor"
Given I am signed in to the app as "manager"
Given we are signed in to the app as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the app as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/given-i-am-signed-in-to-the-app-as

### When I wait for the app's API calls to finish

Wait for the app's calls to its API to be answered, and for a quiet moment with none started (the official template asks for a list again a moment after each change): the page then shows what the API said.

```gherkin
When I wait for the app's API calls to finish
And we wait for the app's API calls to finish
Then I wait for the app's API calls to finish
When wait for the app's API calls to finish
But I wait for the app's API calls to finish
```

Pattern: `/^(?:I |we )?wait for the app's API calls to finish$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/when-i-wait-for-the-app-s-api-calls-to-finish

### Then the app should have called "POST /api/v1/items/"

The page called the API: a method and a path (with a query, when the step names one). The step waits for the call and its answer; the steps after it read that call. The latest call of the page that fits is the one.

```gherkin
Then the app should have called "POST /api/v1/items/"
Then the app should have called "GET /api/v1/users/me"
And the app should have called "DELETE /api/v1/items/{id}"
Then the app should have called "GET /api/v1/items/?skip=0&limit=100"
But the app should have called "PATCH /api/v1/users/me"
```

Pattern: `/^the app should have called "([A-Z]+) ([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-app-should-have-called

### Then the app's call should have been accepted

The app's call (the one named by "the app should have called", else its latest write) was accepted: answered under 400.

```gherkin
Then the app's call should have been accepted
And the app's call should have been accepted
But the app's call should have been accepted
Then the app's call should have been accepted
And the app's call should have been accepted
```

Pattern: `/^the app's call should have been accepted$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-app-s-call-should-have-been-accepted

### Then the app's call should have been refused with "The user with this email already exists"

The app's call (the one named by "the app should have called", else its latest write) was refused: answered 400 or more, its detail containing the text (a reason, or a refused field's). Letter case and white space do not count.

```gherkin
Then the app's call should have been refused with "The user with this email already exists"
Then the app's call should have been refused with "Incorrect email or password"
And the app's call should have been refused with "Invalid token"
Then the app's call should have been refused with "at least 8 characters"
But the app's call should have been refused with "Not enough permissions"
```

Pattern: `/^the app's call should have been refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-app-s-call-should-have-been-refused-with

### Then the app should show the message "Item created successfully"

The app shows a message: one of its toasts (the region "Notifications …" of Sonner, the official template's), or anything with the role status or alert, containing the text. The step waits for it to show.

```gherkin
Then the app should show the message "Item created successfully"
Then the app should show the message "Incorrect email or password"
And the app should show the message "Password recovery email sent successfully"
Then the app should show the message "Something went wrong!"
But the app should show the message "User created successfully"
```

Pattern: `/^the app should show the message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-app-should-show-the-message

### When I wait for the app's messages to go

Wait for the app's messages to go: its toasts leave a few seconds after they show, and they cover the controls under them (the official template's show at the bottom right).

```gherkin
When I wait for the app's messages to go
And we wait for the app's messages to go
Then I wait for the app's messages to go
When wait for the app's messages to go
But I wait for the app's messages to go
```

Pattern: `/^(?:I |we )?wait for the app's messages to go$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/when-i-wait-for-the-app-s-messages-to-go

### Then the app should have sent me to "/login" with a whole page load

The app loaded a page itself: the browser is at the address, with a whole page load (a new document), not a change of address inside the page. The official template does that when the API refuses its token: it retries the refused call a few times first, so the step waits on purpose, and the log says so.

```gherkin
Then the app should have sent me to "/login" with a whole page load
Then the app should have sent me to "/" with a whole page load
And the app should have sent me to "/signup" with a whole page load
Then the app should have sent me to "/login?expired=1" with a whole page load
But the app should have sent me to "/login" with a whole page load
```

Pattern: `/^the app should have sent me to "([^"]+)" with a whole page load$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-app-should-have-sent-me-to-with-a-whole-page-load

### Then the app should show its not-found page

The app shows its not-found page, judged by the page, never by the status: a browser that opens an address the app does not know gets the front end's page (200) and the front end says it was not found (FastAPI's front-end fallback). The page shows "not found" or 404 in its content, or an element with the test id "not-found".

```gherkin
Then the app should show its not-found page
And the app should show its not-found page
But the app should show its not-found page
Then the app should show its not-found page
And the app should show its not-found page
```

Pattern: `/^the app should show its not-found page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-app-should-show-its-not-found-page

### Then the "Title" field should say "Title is required"

A field of a form says why it was refused: the field found by its label, marked invalid (aria-invalid="true"), its description (aria-describedby, aria-errormessage) containing the text. The official template's forms say it before they send anything. Letter case and white space do not count.

```gherkin
Then the "Title" field should say "Title is required"
Then the "Email" field should say "Invalid email address"
And the "Password" field should say "Password must be at least 8 characters"
Then the "Confirm Password" field should say "The passwords don't match"
But the "Email" field should say "Invalid email address"
```

Pattern: `/^the "([^"]+)" field should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-field-should-say

### When I open the API docs

Open the API docs (Swagger UI, `worldParameters.fastapi.docs`: /docs) and wait for them to draw the operations of the schema. When their script did not load, the step says which host the browser could not reach.

```gherkin
When I open the API docs
Given I open the API docs
And we open the API docs
When open the API docs
Then I open the API docs
```

Pattern: `/^(?:I |we )?open the API docs$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/when-i-open-the-api-docs

### Then the API docs should list "POST /api/v1/login/access-token"

The API docs list an operation: a method and a path as the schema writes it.

```gherkin
Then the API docs should list "POST /api/v1/login/access-token"
Then the API docs should list "GET /api/v1/items/{id}"
And the API docs should list "GET /api/v1/utils/health-check/"
Then the API docs should list "PATCH /api/v1/users/me"
But the API docs should list "DELETE /api/v1/items/{id}"
```

Pattern: `/^the API docs should list "([A-Z]+) ([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-api-docs-should-list

### When I authorize the API docs as "admin"

Authorize the API docs as an account of the users registry: their Authorize dialog's OAuth2 password flow, the account's user name and password. Every operation tried out after it is sent with the account's token.

```gherkin
When I authorize the API docs as "admin"
Given I authorize the API docs as "user"
And we authorize the API docs as "editor"
When authorize the API docs as "manager"
And I authorize the API docs as "admin"
```

Pattern: `/^(?:I |we )?authorize the API docs as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/when-i-authorize-the-api-docs-as

### When I try out "GET /api/v1/users/me" in the API docs

Try an operation out in the API docs: open it, press "Try it out", press "Execute", and wait for the answer the docs show. An operation with parameters in its path needs them in the docs' own fields first.

```gherkin
When I try out "GET /api/v1/users/me" in the API docs
And we try out "GET /api/v1/utils/health-check/" in the API docs
Then I try out "GET /api/v1/items/" in the API docs
When we try out "POST /api/v1/login/test-token" in the API docs
When try out "DELETE /api/v1/users/me" in the API docs
```

Pattern: `/^(?:I |we )?try out "([A-Z]+) ([^"]+)" in the API docs$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/when-i-try-out-in-the-api-docs

### When I try out "POST /api/v1/users/signup" in the API docs with:

Try an operation out in the API docs with a body: the JSON doc string after "with:" goes into the docs' body field before "Execute".

```gherkin
When I try out "POST /api/v1/users/signup" in the API docs with:
When I try out "POST /api/v1/items/" in the API docs with:
And we try out "PATCH /api/v1/users/me" in the API docs with:
When we try out "POST /api/v1/reset-password/" in the API docs with:
Then I try out "PUT /api/v1/items/{id}" in the API docs with:
```

Pattern: `/^(?:I |we )?try out "([A-Z]+) ([^"]+)" in the API docs with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/when-i-try-out-in-the-api-docs-with

### Then the API docs should show the answer 200

The answer the API docs show for the operation tried out last: its status, and a text inside its body when the step names one. Letter case and white space do not count.

```gherkin
Then the API docs should show the answer 200
Then the API docs should show the answer 422 saying "String should have at least 8 characters"
And the API docs should show the answer 401 saying "Not authenticated"
Then the API docs should show the answer 400 saying "Incorrect email or password"
And the API docs should show the answer 404
```

Pattern: `/^the API docs should show the answer (\d{3})(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/fastapi-step-definitions/then-the-api-docs-should-show-the-answer-200
