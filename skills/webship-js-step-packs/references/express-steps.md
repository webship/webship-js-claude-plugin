# @webship-js/express-steps

> Source: @webship-js/express-steps 2.0.2 (npm, MIT), https://github.com/webship/express-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the HTTP app has the account "tester"
- Given I am signed in to the HTTP app as "tester"
- When I try to sign in to the HTTP app as "tester" with a wrong password
- When I sign out of the HTTP app
- Then the HTTP app should say "Wrong user name or password."
- Then I should be signed in to the HTTP app as "tester"
- Then the HTTP app should answer 404 "Cannot GET /webship-no-such-page"
- Then the HTTP app should show no stack trace
- Then the HTTP app should redirect "/account" to "/login"
- When I send the HTTP app the JSON "{bad" at "/api/echo"
- When I send the HTTP app a JSON body of 2000 bytes at "/api/echo"
- When I ask the HTTP app for "/api/greeting" as "text/plain"
- Then the HTTP app should send the header "X-Powered-By" with "Express"
- Then the HTTP app's session cookie should be HttpOnly
- Then the HTTP app's session cookie should have SameSite "Lax"
- Then the HTTP app's session cookie should be Secure when it is served over HTTPS
- Then the HTTP app should cache "/app.css" for 3600 seconds
- Then the HTTP app should answer "/app.css" again with 304
- Then the HTTP app should not serve "/.webship-hidden"

Cucumber step definitions for web apps built with Express, a plugin for webship-js (Playwright and Cucumber): steps that register and sign in and out through the app's forms, read its flash messages, read Express's own answers (its 404 page, its error handler with no stack trace, its redirects), express.static's caching (Cache-Control, ETag and 304, dotfiles), the body parsers' refusals (400, 413), content negotiation (406), its headers and the session cookie as it is set.

- Install: `npm install --save-dev @webship-js/express-steps`
- npm: https://www.npmjs.com/package/@webship-js/express-steps
- Source: https://github.com/webship/express-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions
- Load it: add `'node_modules/@webship-js/express-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (19)

### Given the HTTP app has the account "tester"

The app has an account of the users registry (`worldParameters.users`): registered through its register form when it is not there yet. An answer that says the name is taken counts as there.

```gherkin
Given the HTTP app has the account "tester"
And the HTTP app has the account "other"
Given the HTTP app has the account "editor"
And the HTTP app has the account "tester"
* the HTTP app has the account "admin"
```

Pattern: `/^the HTTP app has the account "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/given-the-http-app-has-the-account

### Given I am signed in to the HTTP app as "tester"

Sign an account of the users registry in through the app's sign-in form, after signing out whoever is signed in (the session's cookies cleared). Waits for the app's answer; a refusal says the app's flash message.

```gherkin
Given I am signed in to the HTTP app as "tester"
Given we are signed in to the HTTP app as "other"
And I am signed in to the HTTP app as "tester"
Given I am signed in to the HTTP app as "editor"
And we are signed in to the HTTP app as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the HTTP app as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/given-i-am-signed-in-to-the-http-app-as

### When I try to sign in to the HTTP app as "tester" with a wrong password

Try to sign an account in with a password it does not have (made by the step for one try, never shown): the form sent, its answer waited for, nothing checked.

```gherkin
When I try to sign in to the HTTP app as "tester" with a wrong password
When we try to sign in to the HTTP app as "other" with a wrong password
And I try to sign in to the HTTP app as "tester" with a wrong password
Given I try to sign in to the HTTP app as "editor" with a wrong password
And we try to sign in to the HTTP app as "admin" with a wrong password
```

Pattern: `/^(?:I|we) try to sign in to the HTTP app as "([^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/when-i-try-to-sign-in-to-the-http-app-as-with-a-wrong-password

### When I sign out of the HTTP app

Sign out with the app's sign-out button, and wait for the page that answers it.

```gherkin
When I sign out of the HTTP app
When we sign out of the HTTP app
And I sign out of the HTTP app
Given I sign out of the HTTP app
And we sign out of the HTTP app
```

Pattern: `/^(?:I|we) sign out of the HTTP app$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/when-i-sign-out-of-the-http-app

### Then the HTTP app should say "Wrong user name or password."

The app's flash message on the page, as a whole.

```gherkin
Then the HTTP app should say "Wrong user name or password."
Then the HTTP app should say "Sign in first."
And the HTTP app should say "Signed in as webship-tester."
Then the HTTP app should say "Registered webship-other. Sign in now."
And the HTTP app should say "Wrong user name or password."
```

Pattern: `/^the HTTP app should say "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-say

### Then I should be signed in to the HTTP app as "tester"

Who the app says is signed in: the page shows the sign-out button and the account's user name, or no sign-out button at all (the page reloaded first).

```gherkin
Then I should be signed in to the HTTP app as "tester"
Then I should not be signed in to the HTTP app
And we should be signed in to the HTTP app as "other"
And we should not be signed in to the HTTP app
* I should be signed in to the HTTP app as "tester"
```

Pattern: `/^(?:I|we) should (?:be signed in to the HTTP app as "([^"]+)"|not be signed in to the HTTP app)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-i-should-be-signed-in-to-the-http-app-as

### Then the HTTP app should answer 404 "Cannot GET /webship-no-such-page"

The HTTP app answered with a status and its own page for it: the status, and the text of Express's page (its <pre>), as a whole.

```gherkin
Then the HTTP app should answer 404 "Cannot GET /webship-no-such-page"
Then the HTTP app should answer 500 "Internal Server Error"
And the HTTP app should answer 400 "Bad Request"
Then the HTTP app should answer 413 "Payload Too Large"
And the HTTP app should answer 406 "Not Acceptable"
```

Pattern: `/^the HTTP app should answer (\d{3}) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-answer-404

### Then the HTTP app should show no stack trace

The answer shows no stack trace: no "at <function> (<file>:<line>)" line and no "Error: " heading, as Express's error handler shows them when NODE_ENV is not production.

```gherkin
Then the HTTP app should show no stack trace
And the HTTP app should show no stack trace
Then the HTTP app should show no stack trace
And the HTTP app should show no stack trace
* the HTTP app should show no stack trace
```

Pattern: `/^the HTTP app should show no stack trace$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-show-no-stack-trace

### Then the HTTP app should redirect "/account" to "/login"

A path answers with a redirect to another (the redirect not followed): a 3xx and its Location.

```gherkin
Then the HTTP app should redirect "/account" to "/login"
And the HTTP app should redirect "/account" to "/login"
Then the HTTP app should redirect "/old-page" to "/new-page"
And the HTTP app should redirect "/admin" to "/login"
* the HTTP app should redirect "/account" to "/login"
```

Pattern: `/^the HTTP app should redirect "([^"]+)" to "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-redirect-to

### When I send the HTTP app the JSON "{bad" at "/api/echo"

Send the app a JSON body as written (malformed on purpose, to see the body parser's refusal), with Content-Type: application/json; its answer is read by the next steps.

```gherkin
When I send the HTTP app the JSON "{bad" at "/api/echo"
When I send the HTTP app the JSON "{\"a\": 1}" at "/api/echo"
And we send the HTTP app the JSON "[1, 2" at "/api/echo"
When I send the HTTP app the JSON "{}" at "/api/items"
Given I send the HTTP app the JSON "{bad" at "/api/echo"
```

Pattern: `/^(?:I|we) send the HTTP app the JSON "((?:[^"\\]|\\.)*)" at "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/when-i-send-the-http-app-the-json-at

### When I send the HTTP app a JSON body of 2000 bytes at "/api/echo"

Send the app a JSON body of a size (a string property padded to it), to see a body limit.

```gherkin
When I send the HTTP app a JSON body of 2000 bytes at "/api/echo"
When I send the HTTP app a JSON body of 500 bytes at "/api/echo"
And we send the HTTP app a JSON body of 2000000 bytes at "/api/upload"
When I send the HTTP app a JSON body of 100 bytes at "/api/echo"
Given I send the HTTP app a JSON body of 1025 bytes at "/api/echo"
```

Pattern: `/^(?:I|we) send the HTTP app a JSON body of (\d+) bytes at "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/when-i-send-the-http-app-a-json-body-of-2000-bytes-at

### When I ask the HTTP app for "/api/greeting" as "text/plain"

Ask the app for a path in a type (Accept), to see its content negotiation; the answer is read by the next steps.

```gherkin
When I ask the HTTP app for "/api/greeting" as "text/plain"
When I ask the HTTP app for "/api/greeting" as "application/json"
And we ask the HTTP app for "/api/greeting" as "text/html"
When I ask the HTTP app for "/api/items" as "application/xml"
Given I ask the HTTP app for "/api/greeting" as "image/png"
```

Pattern: `/^(?:I|we) ask the HTTP app for "([^"]+)" as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/when-i-ask-the-http-app-for-as

### Then the HTTP app should send the header "X-Powered-By" with "Express"

The answer sends a header, with a value as a whole (case of the name ignored), or does not send it.

```gherkin
Then the HTTP app should send the header "X-Powered-By" with "Express"
Then the HTTP app should not send the header "X-Powered-By"
And the HTTP app should send the header "Content-Type" with "application/json; charset=utf-8"
And the HTTP app should send the header "ETag"
* the HTTP app should not send the header "Server"
```

Pattern: `/^the HTTP app should (not )?send the header "([^"]+)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-send-the-header-with

### Then the HTTP app's session cookie should be HttpOnly

The session cookie is HttpOnly or Secure, or is not.

```gherkin
Then the HTTP app's session cookie should be HttpOnly
Then the HTTP app's session cookie should not be Secure
And the HTTP app's session cookie should be Secure
And the HTTP app's session cookie should not be HttpOnly
* the HTTP app's session cookie should be HttpOnly
```

Pattern: `/^the HTTP app's session cookie should (not )?be (HttpOnly|Secure)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-s-session-cookie-should-be-httponly

### Then the HTTP app's session cookie should have SameSite "Lax"

The session cookie's SameSite attribute, as the app set it, or none.

```gherkin
Then the HTTP app's session cookie should have SameSite "Lax"
Then the HTTP app's session cookie should have SameSite "Strict"
And the HTTP app's session cookie should have no SameSite
And the HTTP app's session cookie should have SameSite "None"
* the HTTP app's session cookie should have SameSite "Lax"
```

Pattern: `/^the HTTP app's session cookie should have (?:SameSite "(Lax|Strict|None)"|no SameSite)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-s-session-cookie-should-have-samesite

### Then the HTTP app's session cookie should be Secure when it is served over HTTPS

The session cookie is Secure exactly when the app is served over HTTPS: Secure on an https address (behind a TLS proxy too, with trust proxy and secure 'auto'), not Secure on plain http, where a browser would never send it back.

```gherkin
Then the HTTP app's session cookie should be Secure when it is served over HTTPS
And the HTTP app's session cookie should be Secure when it is served over HTTPS
Then the HTTP app's session cookie should be Secure when it is served over HTTPS
And the HTTP app's session cookie should be Secure when it is served over HTTPS
* the HTTP app's session cookie should be Secure when it is served over HTTPS
```

Pattern: `/^the HTTP app's session cookie should be Secure when it is served over HTTPS$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-s-session-cookie-should-be-secure-when-it-is-served-over-https

### Then the HTTP app should cache "/app.css" for 3600 seconds

A file is served with Cache-Control max-age of so many seconds.

```gherkin
Then the HTTP app should cache "/app.css" for 3600 seconds
And the HTTP app should cache "/app.js" for 86400 seconds
Then the HTTP app should cache "/logo.png" for 3600 seconds
And the HTTP app should cache "/app.css" for 0 seconds
* the HTTP app should cache "/favicon.ico" for 600 seconds
```

Pattern: `/^the HTTP app should cache "([^"]+)" for (\d+) seconds$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-cache-for-3600-seconds

### Then the HTTP app should answer "/app.css" again with 304

A file served with an ETag is answered 304 Not Modified when asked for again with that ETag (If-None-Match).

```gherkin
Then the HTTP app should answer "/app.css" again with 304
And the HTTP app should answer "/app.js" again with 304
Then the HTTP app should answer "/logo.png" again with 304
And the HTTP app should answer "/" again with 304
* the HTTP app should answer "/app.css" again with 304
```

Pattern: `/^the HTTP app should answer "([^"]+)" again with 304$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-answer-again-with-304

### Then the HTTP app should not serve "/.webship-hidden"

A path is not served: 404 (a dotfile, which express.static ignores by default).

```gherkin
Then the HTTP app should not serve "/.webship-hidden"
And the HTTP app should not serve "/.env"
Then the HTTP app should not serve "/.git/config"
And the HTTP app should not serve "/.htaccess"
* the HTTP app should not serve "/package.json"
```

Pattern: `/^the HTTP app should not serve "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/express-step-definitions/then-the-http-app-should-not-serve
