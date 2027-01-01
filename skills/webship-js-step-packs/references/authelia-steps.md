# @webship-js/authelia-steps

> Source: @webship-js/authelia-steps 2.0.2 (npm, MIT), https://github.com/webship/authelia-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the protected page "/"
- Then I should be sent to the sign-in portal
- Then I should be on the protected page "/secure/"
- Then the page "/secure/" should be open to me
- Then the page "/secure/" should ask me for a second factor
- Then the page "/public/" should be open to every visitor
- Then I should be asked for a one-time code
- When I enter the one-time code of "user"
- When I enter the one-time code "000000"
- Then the one-time code should be refused with "The One-Time Password might be wrong"
- Then I should be asked to register a device for the second factor
- Given I am signed in as "user" with a one-time code
- When I ask to reset the password of "recovery"
- Then a mail "Reset your password" should come to "recovery"
- When I open the reset link of the mail to "recovery"
- When I open the same reset link again
- When I set the new password of "recovery"
- When I set the new password "short1A!" repeated as "short1A!"
- Then the new password should be refused with "does not meet the password policy requirements"
- Then the password should be reset
- Given I am on the sign-in portal
- When I sign in as "member"
- When I sign in with the username "member" and the password "not-the-password"
- Then the sign-in should be refused with "Incorrect username or password"
- Then the field "Password" of the sign-in form should be marked as missing
- Then I should see the sign-in form
- Then I should be signed in as "member"
- Then the portal should greet "Uma User"
- Then the portal should say "An email has been sent to your address"
- When I sign out
- When I follow the sign-out link "Sign out"
- When I switch user
- Then my session should be remembered
- Given I am signed in as "member"

Cucumber step definitions for apps behind the open-source sign-in portal, a pack for webship-js (Playwright and Cucumber): the portal's sign-in page and its refusals, "Remember me", one-factor and two-factor sign-in with one-time codes worked out from the account's key the way an authenticator app does, the protected app (who is signed in, the pages a rule refuses), sign-out, and the reset password flow through the local mail catcher.

- Install: `npm install --save-dev @webship-js/authelia-steps`
- npm: https://www.npmjs.com/package/@webship-js/authelia-steps
- Source: https://github.com/webship/authelia-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/authelia-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (34)

### When I open the protected page "/"

Open a page of the protected app (a path of launchUrl, or a whole address). A visitor without a session lands on the portal; the step ends wherever the browser ends.

```gherkin
When I open the protected page "/"
When I open the protected page "/secure/"
When we open the protected page "/admin/"
And I open the protected page "/public/"
Given I open the protected page "/secure/?report=yearly"
```

Pattern: `/^(?:I |we )*open the protected page "([^"]*)"$/`

### Then I should be sent to the sign-in portal

The browser was sent to the portal's sign-in form, with the page of the app it asked for to go back to.

```gherkin
Then I should be sent to the sign-in portal
Then we should be sent to the sign-in portal
And I should be sent to the sign-in portal
And we should be sent to the sign-in portal
But I should be sent to the sign-in portal
```

Pattern: `/^(?:I |we )*should be sent to the sign-in portal$/`

### Then I should be on the protected page "/secure/"

The browser is on a page of the app (a path of launchUrl), not on the portal.

```gherkin
Then I should be on the protected page "/secure/"
Then I should be on the protected page "/"
And we should be on the protected page "/admin/"
Then we should be on the protected page "/public/"
And I should be on the protected page "/secure/?report=yearly"
```

Pattern: `/^(?:I |we )*should be on the protected page "([^"]*)"$/`

### Then the page "/secure/" should be open to me

The app opens a page to the signed-in account (200 with no trip to the portal), or the portal's rules refuse it (403), whatever the app shows on the refusal page.

```gherkin
Then the page "/secure/" should be open to me
Then the page "/admin/" should be refused to me
And the page "/" should be open to us
But the page "/admin/" should be refused to us
Then the page "/public/" should be open to me
```

Pattern: `/^the page "([^"]*)" should be (open|refused) to (?:me|us)$/`

### Then the page "/secure/" should ask me for a second factor

A page of the app asks the signed-in account for a second factor: the account signed in with the password only, and the page sends it back to the portal for the one-time code instead of opening.

```gherkin
Then the page "/secure/" should ask me for a second factor
Then the page "/admin/" should ask me for a second factor
And the page "/secure/" should ask us for a second factor
But the page "/secure/?report=yearly" should ask me for a second factor
Then the page "/reports" should ask us for a second factor
```

Pattern: `/^the page "([^"]*)" should ask (?:me|us) for a second factor$/`

### Then the page "/public/" should be open to every visitor

A page of the app for a new visitor (no session): open to every visitor without a trip to the portal, or sent to the sign-in portal.

```gherkin
Then the page "/public/" should be open to every visitor
Then the page "/" should send visitors to the sign-in portal
And the page "/app.css" should be open to every visitor
And the page "/admin/" should send visitors to the sign-in portal
But the page "/secure/" should send visitors to the sign-in portal
```

Pattern: `/^the page "([^"]*)" should (be open to every visitor|send visitors to the sign-in portal)$/`

### Then I should be asked for a one-time code

The portal asks for a one-time code (the second factor of an account that has one set up).

```gherkin
Then I should be asked for a one-time code
Then we should be asked for a one-time code
And I should be asked for a one-time code
And we should be asked for a one-time code
But I should be asked for a one-time code
```

Pattern: `/^(?:I |we )*should be asked for a one-time code$/`

### When I enter the one-time code of "user"

Type the one-time code of an account of the registry, worked out from its key at this moment. A code an earlier scenario or run already typed is never typed again: the next window's code is typed, which the portal also takes.

```gherkin
When I enter the one-time code of "user"
When I enter the one-time code of "administrator"
And we enter the one-time code of "user"
When we enter the one-time code of "administrator"
And I enter the one-time code of "administrator"
```

Pattern: `/^(?:I |we )*enter the one-time code of "([^"]*)"$/`

### When I enter the one-time code "000000"

Type a one-time code written in the step (for the refusals).

```gherkin
When I enter the one-time code "000000"
When I enter the one-time code "123456"
And we enter the one-time code "999999"
When we enter the one-time code "111111"
And I enter the one-time code "424242"
```

Pattern: `/^(?:I |we )*enter the one-time code "(\d{6,8})"$/`

### Then the one-time code should be refused with "The One-Time Password might be wrong"

The portal refused the one-time code with a message, and still asks for one.

```gherkin
Then the one-time code should be refused with "The One-Time Password might be wrong"
Then the one-time code should be refused with "might be wrong"
And the one-time code should be refused with "The One-Time Password might be wrong"
But the one-time code should be refused with "wrong"
Then the one-time code should be refused with "One-Time Password"
```

Pattern: `/^the one-time code should be refused with "([^"]*)"$/`

### Then I should be asked to register a device for the second factor

The page asked for needs a second factor that the account has not set up: the portal asks to register a device.

```gherkin
Then I should be asked to register a device for the second factor
Then we should be asked to register a device for the second factor
And I should be asked to register a device for the second factor
And we should be asked to register a device for the second factor
But I should be asked to register a device for the second factor
```

Pattern: `/^(?:I |we )*should be asked to register a device for the second factor$/`

### Given I am signed in as "user" with a one-time code

The account is signed in on the portal with two factors (the password and a one-time code), the way a scenario starts: a session kept from an earlier sign-in of the run is taken over when the portal still knows it.

```gherkin
Given I am signed in as "user" with a one-time code
Given I am signed in as "administrator" with a one-time code
Given we are signed in as "user" with a one-time code
And I am signed in as "administrator" with a one-time code
Given we are signed in as "administrator" with a one-time code
```

Pattern: `/^(?:I |we )*(?:am|are) signed in as "([^"]*)" with a one-time code$/`

### When I ask to reset the password of "recovery"

Ask the portal for the reset password mail of an account of the registry: "Reset password?" on the sign-in form, the username, "Reset". Ends on the message the portal shows.

```gherkin
When I ask to reset the password of "recovery"
When we ask to reset the password of "recovery"
And I ask to reset the password of "member"
When I ask to reset the password of "user"
And we ask to reset the password of "recovery"
```

Pattern: `/^(?:I |we )*ask to reset the password of "([^"]*)"$/`

### Then a mail "Reset your password" should come to "recovery"

A mail whose subject holds a text came to an account of the registry (to its email address) since the scenario started, in the local mail catcher.

```gherkin
Then a mail "Reset your password" should come to "recovery"
Then a mail "Password changed successfully" should come to "recovery"
And a mail "Reset your password" should come to "recovery"
And a mail "Password changed" should come to "recovery"
Then a mail "Reset your password" should come to "member"
```

Pattern: `/^a mail "([^"]*)" should come to "([^"]*)"$/`

### When I open the reset link of the mail to "recovery"

Open the reset password link of the newest reset mail to an account (its link to the portal's new password form), in the browser, as a person clicks it in their mail.

```gherkin
When I open the reset link of the mail to "recovery"
When we open the reset link of the mail to "recovery"
And I open the reset link of the mail to "recovery"
And we open the reset link of the mail to "member"
Then I open the reset link of the mail to "recovery"
```

Pattern: `/^(?:I |we )*open the reset link of the mail to "([^"]*)"$/`

### When I open the same reset link again

Open again the reset link opened before in the scenario (a link of the mail is good for one reset only).

```gherkin
When I open the same reset link again
When we open the same reset link again
And I open the same reset link again
And we open the same reset link again
Then I open the same reset link again
```

Pattern: `/^(?:I |we )*open the same reset link again$/`

### When I set the new password of "recovery"

Set the new password of an account on the portal's new password form: the account's own password of the registry, in both fields (a suite gives the account back the password it had).

```gherkin
When I set the new password of "recovery"
When we set the new password of "recovery"
And I set the new password of "recovery"
And we set the new password of "member"
Then I set the new password of "recovery"
```

Pattern: `/^(?:I |we )*set the new password of "([^"]*)"$/`

### When I set the new password "short1A!" repeated as "short1A!"

Set a new password written in the step, in the first field, and another (or the same) in the second, for the refusals.

```gherkin
When I set the new password "short1A!" repeated as "short1A!"
When I set the new password "Long.Password1" repeated as "Long.Password2"
And we set the new password "nouppercase1!" repeated as "nouppercase1!"
When we set the new password "NoNumber.Here" repeated as "NoNumber.Here"
And I set the new password "" repeated as ""
```

Pattern: `/^(?:I |we )*set the new password "([^"]*)" repeated as "([^"]*)"$/`

### Then the new password should be refused with "does not meet the password policy requirements"

The portal refused the new password with a message: its own (a notification) or the form's (under a field).

```gherkin
Then the new password should be refused with "does not meet the password policy requirements"
Then the new password should be refused with "Passwords do not match"
And the new password should be refused with "Must be at least 10 characters in length"
But the new password should be refused with "password policy"
Then the new password should be refused with "do not match"
```

Pattern: `/^the new password should be refused with "([^"]*)"$/`

### Then the password should be reset

The password was reset: the portal shows its sign-in form again with its message.

```gherkin
Then the password should be reset
Then the password should have been reset
And the password should be reset
And the password should have been reset
But the password should be reset
```

Pattern: `/^the password should (?:be|have been) reset$/`

### Given I am on the sign-in portal

Open the sign-in portal (its own address, without a page of the app to go back to).

```gherkin
Given I am on the sign-in portal
When I open the sign-in portal
Given we are on the sign-in portal
When we open the sign-in portal
And I open the sign-in portal
```

Pattern: `/^(?:I |we )*(?:am on|are on|open) the sign-in portal$/`

### When I sign in as "member"

Sign in on the portal's form with an account of the users registry (its username and password), with or without "Remember me". The portal then shows what comes next: the page asked for, the request for a one-time code, or its own page.

```gherkin
When I sign in as "member"
When I sign in as "user"
When we sign in as "administrator"
And I sign in as "recovery"
When I sign in as "member" and ask to be remembered
```

Pattern: `/^(?:I |we )*sign in as "([^"]*)"( and ask to be remembered)?$/`

### When I sign in with the username "member" and the password "not-the-password"

Sign in on the portal's form with a username and a password written in the step, for the refusals.

```gherkin
When I sign in with the username "member" and the password "not-the-password"
When I sign in with the username "nobody" and the password "dD.123123ddd"
When we sign in with the username "member" and the password "wrong"
And I sign in with the username "user" and the password "wrong"
When I sign in with the username "administrator" and the password "Not.The.Password1"
```

Pattern: `/^(?:I |we )*sign in with the username "([^"]*)" and the password "([^"]*)"$/`

### Then the sign-in should be refused with "Incorrect username or password"

The portal refused the sign-in with a message, and still shows its sign-in form.

```gherkin
Then the sign-in should be refused with "Incorrect username or password"
Then the sign-in should be refused with "Incorrect username"
And the sign-in should be refused with "Incorrect username or password"
Then the sign-in should be refused with "password"
But the sign-in should be refused with "Incorrect"
```

Pattern: `/^the sign-in should be refused with "([^"]*)"$/`

### Then the field "Password" of the sign-in form should be marked as missing

A field of the sign-in form is marked as missing: the form was sent with it empty, and the browser refused it itself (the field is required: the browser marks it invalid and moves to it) without asking the portal.

```gherkin
Then the field "Password" of the sign-in form should be marked as missing
Then the field "Username" of the sign-in form should be marked as missing
And the field "Password" of the sign-in form should be marked as missing
And the field "Username" of the sign-in form should be marked as missing
But the field "Password" of the sign-in form should be marked as missing
```

Pattern: `/^the field "([^"]*)" of the sign-in form should be marked as missing$/`

### Then I should see the sign-in form

The portal's sign-in form is (not) on the page.

```gherkin
Then I should see the sign-in form
Then I should not see the sign-in form
And we should see the sign-in form
And we should not see the sign-in form
But I should not see the sign-in form
```

Pattern: `/^(?:I |we )*should( not)? see the sign-in form$/`

### Then I should be signed in as "member"

Who the portal knows as signed in, from its own answer (/api/state): nobody, or the account of the registry with the password only or with two factors (the password and a one-time code).

```gherkin
Then I should be signed in as "member"
Then I should be signed in as "user" with two factors
And we should be signed in as "administrator" with two factors
Then I should not be signed in
And we should not be signed in
```

Pattern: `/^(?:I |we )*should( not)? be signed in(?: as "([^"]*)"( with two factors)?)?$/`

### Then the portal should greet "Uma User"

The portal greets the signed-in account by its name.

```gherkin
Then the portal should greet "Uma User"
Then the portal should greet "Max Member"
And the portal should greet "Ada Admin"
And the portal should greet "Rae Recovery"
Then the portal should greet "Uma"
```

Pattern: `/^the portal should greet "([^"]*)"$/`

### Then the portal should say "An email has been sent to your address"

The portal shows a message (a part of its text): a notice after an action, or a refusal.

```gherkin
Then the portal should say "An email has been sent to your address"
Then the portal should say "Password has been reset"
And the portal should say "The One-Time Password might be wrong"
And the portal should say "verification token might have expired"
Then the portal should say "Incorrect username or password"
```

Pattern: `/^the portal should say "([^"]*)"$/`

### When I sign out

Sign out with the portal's own "Logout" button (on the portal's page, opened first), and prove the portal knows nobody in this browser afterwards.

```gherkin
When I sign out
When we sign out
And I sign out
And we sign out
Then I sign out
```

Pattern: `/^(?:I |we )*sign out$/`

### When I follow the sign-out link "Sign out"

Follow the protected app's own sign-out link (a link that leads to the portal's sign-out and back), and wait for the page it leads back to.

```gherkin
When I follow the sign-out link "Sign out"
When we follow the sign-out link "Sign out"
And I follow the sign-out link "Log out"
When I follow the sign-out link "Logout"
And we follow the sign-out link "Sign out"
```

Pattern: `/^(?:I |we )*follow the sign-out link "([^"]*)"$/`

### When I switch user

The portal's "Switch User": the signed-in account leaves and the sign-in form comes back.

```gherkin
When I switch user
When we switch user
And I switch user
And we switch user
Then I switch user
```

Pattern: `/^(?:I |we )*switch user$/`

### Then my session should be remembered

The portal's session cookie is (not) kept beyond the session: "Remember me" gives the cookie the long life of the portal's remember-me setting (weeks or months), without it the cookie ends with the session (an hour or so). A cookie that lives longer than `portal.rememberedAfter` hours (24 by default) counts as remembered.

```gherkin
Then my session should be remembered
Then my session should not be remembered
And our session should be remembered
And our session should not be remembered
But my session should not be remembered
```

Pattern: `/^(?:my|our) session should( not)? be remembered$/`

### Given I am signed in as "member"

The account is signed in on the portal with the password only, the way a scenario starts: a session kept from an earlier sign-in of the run is taken over when the portal still knows it, else the sign-in form is used.

```gherkin
Given I am signed in as "member"
Given I am signed in as "user"
Given we are signed in as "administrator"
And I am signed in as "recovery"
Given we are signed in as "member"
```

Pattern: `/^(?:I |we )*(?:am|are) signed in as "([^"]*)"$/`
