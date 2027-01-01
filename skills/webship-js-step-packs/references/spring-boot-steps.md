# @webship-js/spring-boot-steps

> Source: @webship-js/spring-boot-steps 2.0.3 (npm, MIT), https://github.com/webship/spring-boot-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should not be allowed to open "/owners/new"
- When I press "Update Owner" with a forged token
- When a page of another site sends a form to "/owners/1/edit"
- Then every form that posts on this page should carry a CSRF token
- Then the form of the "Update Owner" button should carry a CSRF token
- Then I should see the 404 error page
- Then I should see the default error page
- Then the default error page should say "Not Found" with the status 404
- Then the page should not show debug information
- When a program asks for "/oups"
- Then the program should get the error "Internal Server Error" with the status 500
- Then the error answer should not carry a stack trace
- Then the "Telephone" field should have the error "Telephone must be a 10-digit number"
- Then the "Last Name" field should have no error
- Then the form should show the errors:
- Then the form should show no errors
- Then I should see the success message "Owner Values Updated"
- Then the health endpoint should report "UP"
- Then the health endpoint should show the component "db"
- Then the health endpoint should show no components
- Then the health component "db" should report "UP"
- Then the health group "liveness" should report "UP"
- Then the info endpoint should show "build.name" as "petclinic"
- Given I am a logged in user with the "administrator" user
- Given I am not logged in
- Given I am on the login page
- When I go to the login page
- When I log in as "administrator" with the login form
- When I log in with the username "user" and the password "Wrong-password-1"
- Then the login should be refused with "Invalid credentials"
- Then I should be on the login page
- Then I should see the login form
- When I log out
- When I go to the logout page
- Then I should be asked to confirm the logout
- When I confirm the logout
- Then I should be logged in
- Then I should be logged in as "administrator"
- When I close the browser and open it again
- When my session expires
- Then I should be back on the page I asked for
- Then the login should have started a new session
- Then the session cookie should be HttpOnly
- Then the remember-me cookie should last 14 days

Cucumber step definitions for what Spring Boot and Spring Security give every app, a plugin for webship-js (Playwright and Cucumber): the generated login and logout pages and their refusals, remember-me and a session that ended, the redirect to the login page and back, the access-denied answer of a role rule, a CSRF refusal, the default error page and an app's own error page, the health endpoint and the details it shows by role, and the validation messages and flash messages of server-rendered forms.

- Install: `npm install --save-dev @webship-js/spring-boot-steps`
- npm: https://www.npmjs.com/package/@webship-js/spring-boot-steps
- Source: https://github.com/webship/spring-boot-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions
- Load it: add `'node_modules/@webship-js/spring-boot-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (44)

### Then I should not be allowed to open "/owners/new"

Assert that the session of the browser may, or may not, open a page of the app. Refused means: a visitor is sent to the login page, a signed-in account gets the access-denied answer (HTTP 403, on the app's error page or the default one). Allowed means neither. Management endpoints (`/actuator/env`) are pages like any other here.

```gherkin
Then I should not be allowed to open "/owners/new"
Then I should be allowed to open "/owners/find"
And we should not be allowed to open "/actuator/env"
Then I should be allowed to open "/owners/1/edit"
But we should not be allowed to open "/owners/1/pets/1/edit"
```

Pattern: `/^(I |we )*should( not)* be allowed to open "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-not-be-allowed-to-open

### When I press "Update Owner" with a forged token

Press a button of a form after replacing the CSRF token of its form with one the app never gave (what a forged request carries), as an attacker who copies a form does. The app must refuse it with HTTP 403: assert that with "I should see the 403 error page", and that nothing changed.

```gherkin
When I press "Update Owner" with a forged token
When we press "Log out" with a forged token
And I press "Sign in" with a forged token
When I press "Add Visit" with a forged token
And I press "Log Out" with a forged token
```

Pattern: `/^(I |we )*press "([^"]*)" with a forged token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-press-with-a-forged-token

### When a page of another site sends a form to "/owners/1/edit"

Send a form to an address of the app from a page of another site, as a forged form on somebody else's page does: the browser posts it with a token the app never gave. The app must refuse it with HTTP 403: assert that with "I should see the 403 error page", and that nothing changed.

```gherkin
When a page of another site sends a form to "/owners/1/edit"
When a page of another site sends a form to "/logout"
And a page of another site sends a form to "/owners/1/pets/1/visits/new"
When a page of another site sends a form to "/login"
When a page of another site sends a form to "/owners/new"
```

Pattern: `/^a page of another site sends a form to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-a-page-of-another-site-sends-a-form-to

### Then every form that posts on this page should carry a CSRF token

Assert that every form of the page that posts carries a CSRF token (a hidden `_csrf` field with a value). Without one, Spring Security refuses every one of its saves with HTTP 403.

```gherkin
Then every form that posts on this page should carry a CSRF token
And every form that posts on this page should carry a CSRF token
Then every form that posts on this page should carry a CSRF token
But every form that posts on this page should carry a CSRF token
Then every form that posts on this page should carry a CSRF token
```

Pattern: `/^every form that posts on this page should carry a CSRF token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-every-form-that-posts-on-this-page-should-carry-a-csrf-token

### Then the form of the "Update Owner" button should carry a CSRF token

Assert that the form of a button carries, or does not carry, a CSRF token (a hidden `_csrf` field with a value). A form that sends with GET never carries one.

```gherkin
Then the form of the "Update Owner" button should carry a CSRF token
And the form of the "Log out" button should carry a CSRF token
Then the form of the "Find Owner" button should not carry a CSRF token
Then the form of the "Add Visit" button should carry a CSRF token
And the form of the "Sign in" button should carry a CSRF token
```

Pattern: `/^the form of the "([^"]*)" button should( not)* carry a CSRF token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-form-of-the-button-should-carry-a-csrf-token

### Then I should see the 404 error page

Assert that the browser shows the error page of a status: the page answered with that status, and it is an error page, the app's own or the framework's default one (whose line names the status), not the login page a visitor is sent to.

```gherkin
Then I should see the 404 error page
Then I should see the 403 error page
And I should see the 500 error page
Then we should see the 404 error page
Then I should not see the 404 error page
```

Pattern: `/^(I |we )*should( not)* see the (\d{3}) error page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-see-the-404-error-page

### Then I should see the default error page

Assert that the browser shows, or does not show, the framework's default error page: "Whitelabel Error Page", what an app without an error page of its own answers an error with. An app with its own error page (templates/error.html, or error/<status>.html) never shows it.

```gherkin
Then I should see the default error page
Then I should not see the default error page
And we should see the default error page
But I should not see the default error page
Then we should not see the default error page
```

Pattern: `/^(I |we )*should( not)* see the default error page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-see-the-default-error-page

### Then the default error page should say "Not Found" with the status 404

Assert what the framework's default error page says: the reason and the status of its line "There was an unexpected error (type=Not Found, status=404).".

```gherkin
Then the default error page should say "Not Found" with the status 404
Then the default error page should say "Forbidden" with the status 403
And the default error page should say "Internal Server Error" with the status 500
Then the default error page should say "Method Not Allowed" with the status 405
Then the default error page should say "Bad Request" with the status 400
```

Pattern: `/^the default error page should say "([^"]*)" with the status (\d{3})$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-default-error-page-should-say-with-the-status-404

### Then the page should not show debug information

Assert that the page shows no debug information: no stack trace, no Java exception class, no "Caused by:" line, and no message or trace on the default error page. A live app answers an error with a plain error page; a development run (DevTools, or spring.web.error.include-stacktrace=always) prints how the app is built.

```gherkin
Then the page should not show debug information
And the page should not show debug information
Then the page should show debug information
But the page should not show debug information
Then the page should not show debug information
```

Pattern: `/^the page should( not)* show debug information$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-page-should-not-show-debug-information

### When a program asks for "/oups"

Ask the app for a path the way a program does: with `Accept: application/json` and the browser's session, without following a redirect. The answer is read by the next steps: an error comes back as JSON (`timestamp`, `status`, `error`, `path`).

```gherkin
When a program asks for "/oups"
When a program asks for "/actuator/env"
And a program asks for "/no-such-page"
When a program asks for "/owners/new"
When a program asks for "/actuator/health"
```

Pattern: `/^a program asks for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-a-program-asks-for

### Then the program should get the error "Internal Server Error" with the status 500

Assert the error a program got: the status of the answer and its JSON error (`status` and `error`, the reason phrase). A redirect (to the login page) is no error answer.

```gherkin
Then the program should get the error "Internal Server Error" with the status 500
Then the program should get the error "Forbidden" with the status 403
And the program should get the error "Not Found" with the status 404
Then the program should get the error "Unauthorized" with the status 401
Then the program should get the error "Method Not Allowed" with the status 405
```

Pattern: `/^the program should get the error "([^"]*)" with the status (\d{3})$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-program-should-get-the-error-with-the-status-500

### Then the error answer should not carry a stack trace

Assert that the error a program got carries, or does not carry, a stack trace (`trace`) or the message of the exception (`message`). A live app leaves both out; a development run puts them in.

```gherkin
Then the error answer should not carry a stack trace
And the error answer should not carry the exception message
Then the error answer should carry a stack trace
Then the error answer should carry the exception message
But the error answer should not carry a stack trace
```

Pattern: `/^the error answer should( not)* carry (a stack trace|the exception message)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-error-answer-should-not-carry-a-stack-trace

### Then the "Telephone" field should have the error "Telephone must be a 10-digit number"

Assert that a field shows, or does not show, an error message (the message of a refused value, next to the field). The field is found by its label as the page writes it, or by its name attribute.

```gherkin
Then the "Telephone" field should have the error "Telephone must be a 10-digit number"
Then the "First Name" field should have the error "must not be blank"
And the "Name" field should have the error "is already in use"
Then the "Birth Date" field should have the error "invalid date"
Then the "First Name" field should not have the error "must not be blank"
```

Pattern: `/^the "([^"]*)" field should( not)* have the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-field-should-have-the-error

### Then the "Last Name" field should have no error

Assert that a field shows no error message.

```gherkin
Then the "Last Name" field should have no error
And the "City" field should have no error
Then the "Telephone" field should have no error
Then the "Description" field should have no error
But the "Address" field should have no error
```

Pattern: `/^the "([^"]*)" field should have no error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-field-should-have-no-error

### Then the form should show the errors:

Assert the errors of a refused form, field by field: each field of the table has its error, and no other field of the page has one.

```gherkin
Then the form should show the errors:
And the form should show the errors:
Then the form should show the errors:
But the form should show the errors:
Then the form should show the errors:
```

Pattern: `/^the form should show the errors:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-form-should-show-the-errors

### Then the form should show no errors

Assert that no field of the page shows an error message.

```gherkin
Then the form should show no errors
And the form should show no errors
Then the form should show no errors
But the form should show no errors
Then the form should show no errors
```

Pattern: `/^the form should show no errors$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-form-should-show-no-errors

### Then I should see the success message "Owner Values Updated"

Assert a message the page shows after an action: a flash message the app set before its redirect (shown once, on the page after it), or an alert of the page. With a kind, the message must be of that kind (success, error, warning, info), read from its class (`alert-success`, `alert-danger`, `alert-warning`, `alert-info`).

```gherkin
Then I should see the success message "Owner Values Updated"
Then I should see the error message "Invalid credentials"
And I should see the message "You have been signed out"
Then I should not see the success message "Owner Values Updated"
Then we should see the success message "You have been signed out"
```

Pattern: `/^(I |we )*should( not)* see the (?:(success|error|warning|info) )?message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-see-the-success-message

### Then the health endpoint should report "UP"

Assert the status the health endpoint reports to this session ("UP", "DOWN", "OUT_OF_SERVICE").

```gherkin
Then the health endpoint should report "UP"
And the health endpoint should report "UP"
Then the health endpoint should report "DOWN"
Then the health endpoint should report "OUT_OF_SERVICE"
But the health endpoint should report "UP"
```

Pattern: `/^the health endpoint should report "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-health-endpoint-should-report

### Then the health endpoint should show the component "db"

Assert that the health endpoint shows, or does not show, a component to this session ("db", "diskSpace", "ping"). The app shows the components only to the accounts it allows (management.endpoint.health.show-details=when-authorized with management.endpoint.health.roles).

```gherkin
Then the health endpoint should show the component "db"
Then the health endpoint should not show the component "db"
And the health endpoint should show the component "diskSpace"
Then the health endpoint should show the component "ping"
But the health endpoint should not show the component "diskSpace"
```

Pattern: `/^the health endpoint should( not)* show the component "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-health-endpoint-should-show-the-component

### Then the health endpoint should show no components

Assert that the health endpoint shows this session its status only, with no component.

```gherkin
Then the health endpoint should show no components
And the health endpoint should show no components
Then the health endpoint should show no components
But the health endpoint should show no components
Then the health endpoint should show no components
```

Pattern: `/^the health endpoint should show no components$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-health-endpoint-should-show-no-components

### Then the health component "db" should report "UP"

Assert the status of one component of the health ("db", "diskSpace"), read from its own path (/actuator/health/db): the app answers it only to the accounts that may see the details.

```gherkin
Then the health component "db" should report "UP"
And the health component "diskSpace" should report "UP"
Then the health component "ping" should report "UP"
Then the health component "db" should report "DOWN"
But the health component "db" should report "UP"
```

Pattern: `/^the health component "([^"]*)" should report "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-health-component-should-report

### Then the health group "liveness" should report "UP"

Assert the status of a health group ("liveness" and "readiness", the probes of an app that runs in a cluster), read from its own path (/actuator/health/liveness).

```gherkin
Then the health group "liveness" should report "UP"
And the health group "readiness" should report "UP"
Then the health group "readiness" should report "OUT_OF_SERVICE"
Then the health group "liveness" should report "DOWN"
But the health group "readiness" should report "UP"
```

Pattern: `/^the health group "([^"]*)" should report "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-health-group-should-report

### Then the info endpoint should show "build.name" as "petclinic"

Assert a fact of the info endpoint (/actuator/info) by its dotted path: the build's ("build.name", "build.version") or the git commit's ("git.commit.id"), as the app publishes them.

```gherkin
Then the info endpoint should show "build.name" as "petclinic"
And the info endpoint should show "build.encoding.source" as "UTF-8"
Then the info endpoint should show "build.version" as "4.0.0-SNAPSHOT"
Then the info endpoint should show "git.commit.id" as "500158f"
Then the info endpoint should show "build.java.source" as "17"
```

Pattern: `/^the info endpoint should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-info-endpoint-should-show-as

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle, as a new visitor. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "user" user
Given I am a logged in user with "administrator"
And I am a logged in user with the "user" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/given-i-am-a-logged-in-user-with-the-user

### Given I am not logged in

Start as a visitor: the browser holds no cookie of the site, so no session and no remember-me token.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
Given I am not logged in
And we are not logged in
```

Pattern: `/^(I am |we are )*not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/given-i-am-not-logged-in

### Given I am on the login page

Open the login page (`worldParameters.loginPath`) and wait for its form. The cookies of the browser stay: a visitor sees the login form, and so does an account that is signed in.

```gherkin
Given I am on the login page
Given we are on the login page
And I am on the login page
Given I am on the login page
And we are on the login page
```

Pattern: `/^(I am |we are )*on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/given-i-am-on-the-login-page

### When I go to the login page

Go to the login page (`worldParameters.loginPath`) and wait for its form.

```gherkin
When I go to the login page
When we go to the login page
And I go to the login page
When I go to the login page
Then I go to the login page
```

Pattern: `/^(I |we )*go to the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-go-to-the-login-page

### When I log in as "administrator" with the login form

Log in through the login form as an account of the users registry, as a person does: the login page on screen (so the page asked for before it opens after the login), or the login page opened for it. A checkbox of the form can be ticked or unticked on the way; the generated page's "Remember me on this computer." has no label and is found by its words. The step fails when the app refuses the login.

```gherkin
When I log in as "administrator" with the login form
When we log in as "user" with the login form
When I log in as "user" with the login form and "Remember me on this computer." checked
And I log in as "administrator" with the login form and "Remember me on this computer." unchecked
When we log in as "administrator" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form(?: and "([^"]*)" (checked|unchecked))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-log-in-as-with-the-login-form

### When I log in with the username "user" and the password "Wrong-password-1"

Submit the login form with a username and a password. The step does not expect the login to succeed: assert the outcome with the next step (the refusal of the login page, the page it sends to).

```gherkin
When I log in with the username "user" and the password "Wrong-password-1"
When we log in with the username "nobody" and the password "Whatever-123"
And I log in with the username "administrator" and the password "not-the-password"
When I log in with the username "no-such-account" and the password "Wrong-password-1"
When we log in with the username "user" and the password ""
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-log-in-with-the-username-and-the-password

### Then the login should be refused with "Invalid credentials"

Assert that the login was refused: the browser is back on the login page, which says why. The generated page says "Invalid credentials" (Spring Security 7; 6 said "Bad credentials") for a wrong password and an unknown account alike.

```gherkin
Then the login should be refused with "Invalid credentials"
And the login should be refused with "Invalid credentials"
Then the login should be refused with "Bad credentials"
Then the login should be refused with "User account is locked"
Then the login should be refused with "Invalid credentials"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-login-should-be-refused-with

### Then I should be on the login page

Assert that the browser shows the login page with its form: a page that needs a session sent a visitor there, a logout ended there, a refused login came back.

```gherkin
Then I should be on the login page
Then we should be on the login page
And I should be on the login page
Then I should be on the login page
And we should be on the login page
```

Pattern: `/^(I |we )*should be on the login page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-be-on-the-login-page

### Then I should see the login form

Assert that the page shows, or does not show, a login form (a password field and a submit button).

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-see-the-login-form

### When I log out

Log out as a person does: the logout button of the page (a form posting to the logout path), else its logout link, else the logout page (`worldParameters.logoutPath`, the confirmation page Spring Security generates), whose button confirms it. The session ends on the server; the remember-me token goes with it.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-log-out

### When I go to the logout page

Go to the logout page (`worldParameters.logoutPath`, /logout). Spring Security answers a GET with a page that asks to confirm the logout; nothing ends until its button is pressed.

```gherkin
When I go to the logout page
When we go to the logout page
And I go to the logout page
When I go to the logout page
Given I go to the logout page
```

Pattern: `/^(I |we )*go to the logout page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-go-to-the-logout-page

### Then I should be asked to confirm the logout

Assert that the browser shows the page that asks to confirm the logout ("Are you sure you want to log out?" on the generated page): a form that posts to the logout path.

```gherkin
Then I should be asked to confirm the logout
Then we should be asked to confirm the logout
And I should be asked to confirm the logout
Then I should be asked to confirm the logout
And we should be asked to confirm the logout
```

Pattern: `/^(I |we )*should be asked to confirm the logout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-be-asked-to-confirm-the-logout

### When I confirm the logout

Press the button of the logout confirmation page ("Log Out" on the generated page), and wait for the page the logout leads to.

```gherkin
When I confirm the logout
When we confirm the logout
And I confirm the logout
When I confirm the logout
Then I confirm the logout
```

Pattern: `/^(I |we )*confirm the logout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-confirm-the-logout

### Then I should be logged in

Assert that somebody is, or nobody is, logged in. The step opens a page only a signed-in account may open (`worldParameters.protectedPath`): a visitor is sent to the login page instead.

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-be-logged-in

### Then I should be logged in as "administrator"

Assert who is logged in, by a handle of the users registry: the step opens a page only a signed-in account may open (`worldParameters.protectedPath`), whose header or navigation names the account ("Signed in as user" on the test site; its `name` in the registry, else its username).

```gherkin
Then I should be logged in as "administrator"
Then we should be logged in as "user"
And I should be logged in as "user"
Then I should be logged in as "administrator"
And we should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-be-logged-in-as

### When I close the browser and open it again

Close the browser and open it again: the browser keeps only what outlives it, its persistent cookies (a remember-me token) and its local storage, and forgets its session cookies. Open a page afterwards to see what the app makes of it.

```gherkin
When I close the browser and open it again
When we close the browser and open it again
And I close the browser and open it again
When I close the browser and open it again
Given I close the browser and open it again
```

Pattern: `/^(I |we )*close the browser and open it again$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-i-close-the-browser-and-open-it-again

### When my session expires

Let the session end on the server, as it does after its time out (`server.servlet.session.timeout`, 30 minutes by default): the browser keeps its session cookie, but the app no longer knows its id, which is what the app sees from a browser whose session timed out. Open a page afterwards to see what the app makes of it.

```gherkin
When my session expires
When our session expires
And my session expires
When my session expires
Given my session expires
```

Pattern: `/^(?:my|our) session expires$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/when-my-session-expires

### Then I should be back on the page I asked for

Assert that the page a visitor asked for opens after the login: the app sent the browser to the login page instead of it, and the login brought the browser back to it (Spring Security marks it with `?continue`).

```gherkin
Then I should be back on the page I asked for
Then we should be back on the page we asked for
And I should be back on the page I asked for
Then I should be back on the page I asked for
And we should be back on the page we asked for
```

Pattern: `/^(I |we )*should be back on the page (?:I|we) asked for$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-i-should-be-back-on-the-page-i-asked-for

### Then the login should have started a new session

Assert that the login gave the browser a new session id (the protection against session fixation): the session cookie the browser held before the login form was sent is not the one it holds after it.

```gherkin
Then the login should have started a new session
And the login should have started a new session
Then the login should have started a new session
But the login should have started a new session
Then the login should have started a new session
```

Pattern: `/^the login should have started a new session$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-login-should-have-started-a-new-session

### Then the session cookie should be HttpOnly

Assert a flag of the session cookie (`worldParameters.sessionCookie`, JSESSIONID) or of the remember-me cookie (`worldParameters.rememberMeCookie`, remember-me), as the app set it: HttpOnly (out of reach of the page's scripts) or Secure (sent over HTTPS only).

```gherkin
Then the session cookie should be HttpOnly
And the session cookie should be Secure
Then the remember-me cookie should be HttpOnly
And the remember-me cookie should be Secure
Then the session cookie should not be Secure
```

Pattern: `/^the (session|remember-me) cookie should( not)* be (HttpOnly|Secure)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-session-cookie-should-be-httponly

### Then the remember-me cookie should last 14 days

Assert how long the remember-me cookie keeps the browser signed in, in days (Spring Security's default is 14), give or take an hour.

```gherkin
Then the remember-me cookie should last 14 days
And the remember-me cookie should last 14 days
Then the remember-me cookie should last 30 days
Then the remember-me cookie should last 7 days
And the remember-me cookie should last 1 day
```

Pattern: `/^the remember-me cookie should last (\d+) days?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/spring-boot-step-definitions/then-the-remember-me-cookie-should-last-14-days
