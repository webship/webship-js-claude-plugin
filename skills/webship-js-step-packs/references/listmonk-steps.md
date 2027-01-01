# @webship-js/listmonk-steps

> Source: @webship-js/listmonk-steps 2.0.1 (npm, MIT), https://github.com/webship/listmonk-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the "All lists" page of the admin
- Then the admin page should be titled "Lists"
- Then the admin page should count 2 items
- Then the admin should confirm "\"Webship test News\" created"
- Then the admin should refuse with "E-mail already exists."
- When I open the "SMTP" tab of the settings
- Then the settings field "Site name" should hold "Mailing list"
- When I set the settings field "Site name" to "Webship test newsletters"
- When I save the settings and wait for the reload
- Then the mail server 1 should be enabled
- Then the mail server 1 should send through "127.0.0.1" on the port "1025"
- When I test the mail server 1 by sending to "webship-smtp@example.com"
- Then the list of users should show "editor" with the role "Webship editor"
- When I create the user role "Webship test Reader" allowing "lists:get_all, subscribers:get, campaigns:get"
- Then the user role "Webship test Reader" should allow "campaigns:get"
- Then the list of user roles should show "Webship test Reader"
- When I delete the user role "Webship test Reader"
- When I create the campaign "Webship test Spring news" with the subject "Spring news" for the list "Default list"
- When I open the campaign "Webship test Spring news"
- When I write the campaign content "Hello {{ .Subscriber.FirstName }}, spring is here."
- When I choose the template "Default campaign template" for the campaign
- When I preview the campaign
- Then the mail preview should show "Hello Demo, spring is here."
- When I close the mail preview
- When I send a test of the campaign to "john@example.com"
- When I schedule the campaign for "2030-12-25 10:00"
- When I unschedule the campaign "Webship test Spring news"
- When I start the campaign "Webship test Spring news"
- Then the campaign "Webship test Spring news" should be finished
- Then the "Sent" count of the campaign "Webship test Spring news" should be "1 / 1"
- Then the list of campaigns should show "Webship test Spring news"
- When I delete the campaign "Webship test Spring news"
- When I create the campaign template "Webship test Letter" with the HTML:
- Then the list of templates should show "Webship test Letter"
- Then the template "Webship test Letter" should be of the type "Campaign / HTML"
- When I make the template "Webship test Letter" the default
- Then the template "Webship test Letter" should be the default
- When I delete the template "Webship test Letter"
- When I create the public double opt-in mailing list "Webship test News"
- When I make the mailing list "Webship test News" private
- Then the list of mailing lists should show "Webship test News"
- When I search the mailing lists for "Webship test"
- Then the mailing list "Webship test News" should be public
- Then the mailing list "Webship test News" should have 0 subscribers
- When I delete the mailing list "Webship test News"
- When I go to the public subscription form
- Then the subscription form should offer the list "Opt-in list"
- When I subscribe "webship-optin-1@example.com" named "Webship Optin One" to the list "Opt-in list"
- Then the public page should say "An e-mail has been sent to you to confirm your subscription(s)."
- When I confirm the subscription
- When I unsubscribe from the list "Opt-in list" on the preferences page
- Given I am a logged in user with the "administrator" user
- When I log in with the "editor" user
- When I log in as "editor" with the password "not-the-right-one"
- Given I am not logged in
- Then the login should be refused with "Invalid login or password"
- Then I should be logged in as "editor"
- Then I should not be logged in
- When I log out through the account menu
- Then I should see the first-run form
- When I make the first administrator "administrator" with the email "administrator@example.com" and the password "dD.123123ddd"
- Then the first-run form should refuse with "Passwords don't match"
- Then the admin menu should offer "Settings"
- Then the admin should deny access with "permission denied: settings:get"
- When I add the subscriber "webship-test-1@example.com" with:
- When I close the form without saving
- When I search the subscribers for "webship-test"
- Then the list of subscribers should show "webship-test-1@example.com"
- Then the subscriber "webship-test-1@example.com" should be unconfirmed on the list "Default list"
- Then the subscriber "webship-test-1@example.com" should have the attribute "city" set to "Amman"
- When I blocklist the subscriber "webship-test-1@example.com"
- Then the subscriber "webship-test-1@example.com" should be blocklisted
- When I delete the subscriber "webship-test-1@example.com"
- When I delete the subscribers found for "webship-import"
- When I import the subscribers of "subscribers.csv" into the list "Default list"
- Then the import should have read "3 / 3" records

Cucumber step definitions for open-source newsletter and mailing list managers of the listmonk kind (Go and PostgreSQL), a pack for webship-js (Playwright and Cucumber): the first-run form, the login and what each role may see, mailing lists (public or private, single or double opt-in), subscribers (attributes, blocklist, a CSV import), campaigns (content, template, preview, test mail, schedule, send, state and numbers), templates, the public subscription form with the double opt-in mail read in the mail catcher, the settings and the mail servers, users and user roles.

- Install: `npm install --save-dev @webship-js/listmonk-steps`
- npm: https://www.npmjs.com/package/@webship-js/listmonk-steps
- Source: https://github.com/webship/listmonk-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/listmonk-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (76)

### When I go to the "All lists" page of the admin

Open a page of the admin by the name its side menu gives it, and wait until the page has drawn what it lists.

```gherkin
When I go to the "All lists" page of the admin
When I go to the "Import" page of the admin
And we go to the "User roles" page of the admin
Given I am on the "Templates" page of the admin
When I go to the "Settings" page of the admin
```

Pattern: `/^(?:(?:I am|we are) on|(?:I|we) go to) the "([^"]*)" page of the admin$/`

### Then the admin page should be titled "Lists"

Assert the heading of the admin page, without the count it carries ("Lists (2)" is "Lists").

```gherkin
Then the admin page should be titled "Lists"
Then the admin page should be titled "Import subscribers"
And the admin page should be titled "User roles"
Then the admin page should be titled "Templates"
And the admin page should be titled "Campaigns"
```

Pattern: `/^the admin page should be titled "([^"]*)"$/`

### Then the admin page should count 2 items

Assert the count the heading of the admin page shows ("Subscribers (2)"): how many it holds, over all its pages.

```gherkin
Then the admin page should count 2 items
Then the admin page should count 1 item
And the admin page should count 4 items
Then the admin page should count 0 items
And the admin page should count 3 items
```

Pattern: `/^the admin page should count (\d+) items?$/`

### Then the admin should confirm "\"Webship test News\" created"

Assert the green message that answers a save at the top of the page (the words of the site, such as "\"Weekly news\" created", "Test message sent" or "Settings saved").

```gherkin
Then the admin should confirm "\"Webship test News\" created"
Then the admin should confirm "Test message sent"
And the admin should confirm "deleted"
Then the admin should confirm "Settings saved"
And the admin should confirm "3 subscriber(s) deleted"
```

Pattern: `/^the admin should confirm "((?:[^"\\]|\\.)*)"$/`

### Then the admin should refuse with "E-mail already exists."

Assert the red message that answers a refused action at the top of the page, with the site's words.

```gherkin
Then the admin should refuse with "E-mail already exists."
Then the admin should refuse with "No known subscribers to test."
And the admin should refuse with "should appear exactly once"
Then the admin should refuse with "permission denied"
But the admin should refuse with "Invalid"
```

Pattern: `/^the admin should refuse with "((?:[^"\\]|\\.)*)"$/`

### When I open the "SMTP" tab of the settings

Open a tab of the settings (General, SMTP, Privacy, …) on the Settings page.

```gherkin
When I open the "SMTP" tab of the settings
When I open the "General" tab of the settings
And we open the "Privacy" tab of the settings
When I open the "Performance" tab of the settings
And I open the "Security" tab of the settings
```

Pattern: `/^(?:I|we) open the "([^"]*)" tab of the settings$/`

### Then the settings field "Site name" should hold "Mailing list"

Assert the value of a setting on the open tab of the settings, found by its label ("Root URL", "Site name"). A switch reads "on" or "off".

```gherkin
Then the settings field "Site name" should hold "Mailing list"
Then the settings field "Root URL" should hold "https://letters.example.com"
And the settings field "Default `from` email" should hold "Webship test <noreply@example.com>"
Then the settings field "Enable public subscription page" should hold "on"
And the settings field "Send opt-in confirmation" should hold "on"
```

Pattern: `/^the settings field "([^"]*)" should hold "([^"]*)"$/`

### When I set the settings field "Site name" to "Webship test newsletters"

Change a setting on the open tab of the settings, found by its label; a switch takes "on" or "off". Nothing is kept until the settings are saved.

```gherkin
When I set the settings field "Site name" to "Webship test newsletters"
When I set the settings field "Enable public subscription page" to "off"
And we set the settings field "Site name" to "Mailing list"
When I set the settings field "Language" to "English"
And I set the settings field "Root URL" to "https://letters.example.com"
```

Pattern: `/^(?:I|we) set the settings field "([^"]*)" to "([^"]*)"$/`

### When I save the settings and wait for the reload

Save the settings and wait while the server reloads with them (its notice "Reloading app …", then the page again).

```gherkin
When I save the settings and wait for the reload
When we save the settings and wait for the reload
And I save the settings and wait for the reload
Then I save the settings and wait for the reload
When save the settings and wait for the reload
```

Pattern: `/^(?:I |we )*save the settings and wait for the reload$/`

### Then the mail server 1 should be enabled

Assert whether a mail server of the SMTP tab is on, by its place (1 is the first).

```gherkin
Then the mail server 1 should be enabled
Then the mail server 2 should not be enabled
And the mail server 1 should be enabled
But the mail server 2 should not be enabled
Then the mail server 3 should not be enabled
```

Pattern: `/^the mail server (\d+) should( not)? be enabled$/`

### Then the mail server 1 should send through "127.0.0.1" on the port "1025"

Assert the host and the port a mail server of the SMTP tab sends through.

```gherkin
Then the mail server 1 should send through "127.0.0.1" on the port "1025"
Then the mail server 1 should send through "localhost" on the port "1025"
And the mail server 2 should send through "smtp.example.com" on the port "587"
Then the mail server 1 should send through "mail" on the port "1025"
And the mail server 1 should send through "127.0.0.1" on the port "51025"
```

Pattern: `/^the mail server (\d+) should send through "([^"]*)" on the port "(\d+)"$/`

### When I test the mail server 1 by sending to "webship-smtp@example.com"

Test a mail server of the SMTP tab with its own "Test connection": a test mail sent to an address through the server as the form shows it (saved or not). Wait for the answer ("Test message sent", or the server's error).

```gherkin
When I test the mail server 1 by sending to "webship-smtp@example.com"
When we test the mail server 1 by sending to "editor@example.com"
And I test the mail server 1 by sending to "webship-test@example.org"
When I test the mail server 2 by sending to "webship-smtp@example.com"
When I test the mail server 1 by sending to "administrator@example.com"
```

Pattern: `/^(?:I|we) test the mail server (\d+) by sending to "([^"]*)"$/`

### Then the list of users should show "editor" with the role "Webship editor"

Assert a row of the users page: an account by its username, with its user role.

```gherkin
Then the list of users should show "editor" with the role "Webship editor"
Then the list of users should show "administrator" with the role "Super Admin"
And the list of users should show "viewer" with the role "Webship viewer"
Then the list of users should show "editor" with the role "Webship editor"
And the list of users should show "administrator" with the role "Super Admin"
```

Pattern: `/^the list of users should show "([^"]*)" with the role "([^"]*)"$/`

### When I create the user role "Webship test Reader" allowing "lists:get_all, subscribers:get, campaigns:get"

Make a user role with a name and the permissions it allows (their names as the form lists them, such as "campaigns:get"); every other permission is left off.

```gherkin
When I create the user role "Webship test Reader" allowing "lists:get_all, subscribers:get, campaigns:get"
When I create the user role "Webship test Sender" allowing "campaigns:get, campaigns:send"
And we create the user role "Webship test Importer" allowing "subscribers:import"
When I create the user role "Webship test Lists" allowing "lists:get_all and lists:manage_all"
When I create the user role "Webship test Templates" allowing "templates:get"
```

Pattern: `/^(?:I|we) create the user role "([^"]*)" allowing "([^"]*)"$/`

### Then the user role "Webship test Reader" should allow "campaigns:get"

Assert whether a user role allows a permission (read in its form, which is closed again).

```gherkin
Then the user role "Webship test Reader" should allow "campaigns:get"
Then the user role "Webship test Reader" should not allow "campaigns:send"
And the user role "Webship editor" should allow "subscribers:import"
But the user role "Webship viewer" should not allow "settings:manage"
And the user role "Webship viewer" should allow "lists:get_all"
```

Pattern: `/^the user role "([^"]*)" should( not)? allow "([^"]*)"$/`

### Then the list of user roles should show "Webship test Reader"

Assert whether the user roles page shows a role.

```gherkin
Then the list of user roles should show "Webship test Reader"
Then the list of user roles should not show "Webship test Reader"
And the list of user roles should show "Super Admin"
And the list of user roles should show "Webship editor"
But the list of user roles should not show "Webship test Sender"
```

Pattern: `/^the list of user roles should( not)? show "([^"]*)"$/`

### When I delete the user role "Webship test Reader"

Delete a user role through its row's "Delete", answering "Ok"; wait for the site's answer.

```gherkin
When I delete the user role "Webship test Reader"
When we delete the user role "Webship test Sender"
And I delete the user role "Webship test Importer"
Then I delete the user role "Webship test Lists"
When I delete the user role "Webship test Templates"
```

Pattern: `/^(?:I|we) delete the user role "([^"]*)"$/`

### When I create the campaign "Webship test Spring news" with the subject "Spring news" for the list "Default list"

Make a campaign through "New" on the campaigns page: its name, subject and the list it is sent to; "Continue" saves it as a draft and opens its content.

```gherkin
When I create the campaign "Webship test Spring news" with the subject "Spring news" for the list "Default list"
When we create the campaign "Webship test Offers" with the subject "Our offers" for the list "Webship test News"
And I create the campaign "Webship test Welcome" with the subject "Welcome, {{ .Subscriber.FirstName }}" for the list "Opt-in list"
When I create the campaign "Webship test Digest" with the subject "Monthly digest" for the list "Default list"
When I create the campaign "Webship test Notice" with the subject "A notice" for the list "Webship test Staff"
```

Pattern: `/^(?:I|we) create the campaign "([^"]*)" with the subject "([^"]*)" for the list "([^"]*)"$/`

### When I open the campaign "Webship test Spring news"

Open a campaign's own page by its name, from the campaigns page.

```gherkin
When I open the campaign "Webship test Spring news"
When we open the campaign "Test campaign"
And I open the campaign "Webship test Offers"
Given I open the campaign "Webship test Welcome"
When I open the campaign "Webship test Digest"
```

Pattern: `/^(?:I|we) open the campaign "([^"]*)"$/`

### When I write the campaign content "Hello {{ .Subscriber.FirstName }}, spring is here."

Write the content of the open campaign in Markdown (its format is switched to Markdown first) and save it. The content may use the template expressions, such as {{ .Subscriber.FirstName }}.

```gherkin
When I write the campaign content "Hello {{ .Subscriber.FirstName }}, spring is here."
When we write the campaign content "A made-up letter for the tests."
And I write the campaign content "# Offers\n\nTwo made-up offers."
When I write the campaign content "Hi {{ .Subscriber.Name }}"
When I write the campaign content "Thank you for reading."
```

Pattern: `/^(?:I|we) write the campaign content "([^"]*)"$/`

### When I choose the template "Default campaign template" for the campaign

Choose the template of the open campaign (its Content tab) and save it.

```gherkin
When I choose the template "Default campaign template" for the campaign
When we choose the template "Webship test Letter" for the campaign
And I choose the template "Default archive template" for the campaign
When I choose the template "Webship test Plain letter" for the campaign
When I choose the template "Default campaign template" for the campaign
```

Pattern: `/^(?:I|we) choose the template "([^"]*)" for the campaign$/`

### When I preview the campaign

Open the preview of the open campaign (the "Preview" of its Content tab), or of a template by its row's "Preview": the mail as the site renders it, for a made-up subscriber.

```gherkin
When I preview the campaign
When I preview the template "Webship test Letter"
And we preview the campaign
When I preview the template "Default campaign template"
When I preview the template "Sample transactional template"
```

Pattern: `/^(?:I|we) preview the (?:campaign|template "([^"]*)")$/`

### Then the mail preview should show "Hello Demo, spring is here."

Assert what the open preview shows (the rendered mail, in its frame).

```gherkin
Then the mail preview should show "Hello Demo, spring is here."
Then the mail preview should show "Unsubscribe"
And the mail preview should not show "{{ .Subscriber.FirstName }}"
Then the mail preview should show "Webship letter"
But the mail preview should not show "Lorem ipsum"
```

Pattern: `/^the mail preview should( not)? show "([^"]*)"$/`

### When I close the mail preview

Close the open preview.

```gherkin
When I close the mail preview
When we close the mail preview
And I close the mail preview
Then I close the mail preview
When close the mail preview
```

Pattern: `/^(?:I |we )*close the mail preview$/`

### When I send a test of the campaign to "john@example.com"

Send a test of the open campaign to subscribers by email address (the "Send test" of its Campaign tab). The site sends a test only to addresses of its subscribers; wait for its answer.

```gherkin
When I send a test of the campaign to "john@example.com"
When we send a test of the campaign to "anon@example.com"
And I send a test of the campaign to "john@example.com, anon@example.com"
When I send a test of the campaign to "webship-nobody@example.com"
When I send a test of the campaign to "webship-test-1@example.com"
```

Pattern: `/^(?:I|we) send a test of the campaign to "([^"]*)"$/`

### When I schedule the campaign for "2030-12-25 10:00"

Schedule the open campaign: "Send later" on, its date and time typed ("YYYY-MM-DD HH:mm", the browser's time zone), saved, then "Schedule campaign" and "Ok".

```gherkin
When I schedule the campaign for "2030-12-25 10:00"
When we schedule the campaign for "2031-01-01 08:30"
And I schedule the campaign for "2030-06-01 12:00"
When I schedule the campaign for "2032-02-29 09:15"
When I schedule the campaign for "2030-12-31 23:00"
```

Pattern: `/^(?:I|we) schedule the campaign for "(\d{4}-\d{2}-\d{2} \d{2}:\d{2})"$/`

### When I unschedule the campaign "Webship test Spring news"

Take the schedule off a scheduled campaign ("Unschedule" on its page, "Ok"): it is a draft again, and its "Send later" is turned off and saved.

```gherkin
When I unschedule the campaign "Webship test Spring news"
When we unschedule the campaign "Webship test Offers"
And I unschedule the campaign "Webship test Digest"
Then I unschedule the campaign "Webship test Welcome"
When I unschedule the campaign "Webship test Notice"
```

Pattern: `/^(?:I|we) unschedule the campaign "([^"]*)"$/`

### When I start the campaign "Webship test Spring news"

Start a campaign ("Start campaign" on its page, "Ok"): the site sends it to its lists now.

```gherkin
When I start the campaign "Webship test Spring news"
When we start the campaign "Webship test Offers"
And I start the campaign "Webship test Digest"
Then I start the campaign "Webship test Welcome"
When I start the campaign "Webship test Notice"
```

Pattern: `/^(?:I|we) start the campaign "([^"]*)"$/`

### Then the campaign "Webship test Spring news" should be finished

Assert the state of a campaign in its row of the campaigns page (draft, scheduled, running, paused, finished, cancelled). The page follows a running campaign by itself; the step waits up to 40 seconds for the state.

```gherkin
Then the campaign "Webship test Spring news" should be finished
Then the campaign "Webship test Spring news" should be scheduled
And the campaign "Test campaign" should be draft
Then the campaign "Webship test Offers" should be running
And the campaign "Webship test Digest" should be cancelled
```

Pattern: `/^the campaign "([^"]*)" should be (draft|scheduled|running|paused|finished|cancelled)$/`

### Then the "Sent" count of the campaign "Webship test Spring news" should be "1 / 1"

Assert a number of a campaign in its row of the campaigns page: "Views", "Clicks", "Sent" (sent / to send, such as "1 / 1") or "Bounces".

```gherkin
Then the "Sent" count of the campaign "Webship test Spring news" should be "1 / 1"
Then the "Views" count of the campaign "Webship test Spring news" should be "0"
And the "Clicks" count of the campaign "Webship test Spring news" should be "0"
And the "Bounces" count of the campaign "Test campaign" should be "0"
Then the "Sent" count of the campaign "Test campaign" should be "0 / 0"
```

Pattern: `/^the "(Views|Clicks|Sent|Bounces)" count of the campaign "([^"]*)" should be "([^"]*)"$/`

### Then the list of campaigns should show "Webship test Spring news"

Assert whether the campaigns page shows a campaign (its first page).

```gherkin
Then the list of campaigns should show "Webship test Spring news"
Then the list of campaigns should not show "Webship test Spring news"
And the list of campaigns should show "Test campaign"
But the list of campaigns should not show "Webship test Offers"
And the list of campaigns should show "Webship test Digest"
```

Pattern: `/^the list of campaigns should( not)? show "([^"]*)"$/`

### When I delete the campaign "Webship test Spring news"

Delete a campaign through its row's "Delete" on the campaigns page, answering "Ok".

```gherkin
When I delete the campaign "Webship test Spring news"
When we delete the campaign "Webship test Offers"
And I delete the campaign "Webship test Digest"
Then I delete the campaign "Webship test Welcome"
When I delete the campaign "Webship test Notice"
```

Pattern: `/^(?:I|we) delete the campaign "([^"]*)"$/`

### When I create the campaign template "Webship test Letter" with the HTML:

Make a mail template through "New" on the templates page: a campaign template (raw HTML, with the placeholder {{ template "content" . }} where a campaign's content goes) or a transactional one, its HTML given as a doc string.

```gherkin
When I create the campaign template "Webship test Letter" with the HTML:
When we create the campaign template "Webship test Broken" with the HTML:
And I create the transactional template "Webship test Receipt" with the HTML:
When I create the campaign template "Webship test Plain letter" with the HTML:
When I create the transactional template "Webship test Notice" with the HTML:
```

Pattern: `/^(?:I|we) create the (campaign|transactional) template "([^"]*)" with the HTML:$/`

### Then the list of templates should show "Webship test Letter"

Assert whether the templates page shows a template.

```gherkin
Then the list of templates should show "Webship test Letter"
Then the list of templates should not show "Webship test Letter"
And the list of templates should show "Default campaign template"
But the list of templates should not show "Webship test Broken"
And the list of templates should show "Sample transactional template"
```

Pattern: `/^the list of templates should( not)? show "([^"]*)"$/`

### Then the template "Webship test Letter" should be of the type "Campaign / HTML"

Assert the type of a template in its row ("Campaign / HTML", "Campaign / Visual" or "Transactional").

```gherkin
Then the template "Webship test Letter" should be of the type "Campaign / HTML"
Then the template "Sample transactional template" should be of the type "Transactional"
And the template "Default campaign template" should be of the type "Campaign / HTML"
And the template "Webship test Receipt" should be of the type "Transactional"
Then the template "Sample visual template" should be of the type "Campaign / Visual"
```

Pattern: `/^the template "([^"]*)" should be of the type "([^"]*)"$/`

### When I make the template "Webship test Letter" the default

Make a template the default for new campaigns (its row's "Set default", "Ok").

```gherkin
When I make the template "Webship test Letter" the default
When I make the template "Default campaign template" the default
And we make the template "Webship test Letter" the default
Then I make the template "Default campaign template" the default
When I make the template "Webship test Plain letter" the default
```

Pattern: `/^(?:I|we) make the template "([^"]*)" the default$/`

### Then the template "Webship test Letter" should be the default

Assert whether a template is the default for new campaigns (the "Default" mark of its row).

```gherkin
Then the template "Webship test Letter" should be the default
Then the template "Default campaign template" should be the default
And the template "Webship test Letter" should not be the default
But the template "Default archive template" should not be the default
And the template "Default campaign template" should not be the default
```

Pattern: `/^the template "([^"]*)" should( not)? be the default$/`

### When I delete the template "Webship test Letter"

Delete a template through its row's "Delete" on the templates page, answering "Ok" (the default has none).

```gherkin
When I delete the template "Webship test Letter"
When we delete the template "Webship test Receipt"
And I delete the template "Webship test Plain letter"
Then I delete the template "Webship test Notice"
When I delete the template "Webship test Broken"
```

Pattern: `/^(?:I|we) delete the template "([^"]*)"$/`

### When I create the public double opt-in mailing list "Webship test News"

Make a mailing list through the "New" form of the lists page: public (on the public subscription form) or private, single or double opt-in (a double opt-in list mails each new subscriber a confirmation link), with tags and a description when the step gives them.

```gherkin
When I create the public double opt-in mailing list "Webship test News"
When I create the private single opt-in mailing list "Webship test Staff"
When I create the public single opt-in mailing list "Webship test Offers" tagged "webship, offers"
And we create the private double opt-in mailing list "Webship test Beta" tagged "beta" described as "Made-up testers"
When I create the public double opt-in mailing list "Webship test Weekly" described as "A made-up weekly letter"
```

Pattern: `/^(?:I|we) create the (public|private) (single|double) opt-in mailing list "([^"]*)"(?: tagged "([^"]*)")?(?: described as "([^"]*)")?$/`

### When I make the mailing list "Webship test News" private

Change a mailing list through its "Edit" form: make it public or private, or single or double opt-in.

```gherkin
When I make the mailing list "Webship test News" private
When I make the mailing list "Webship test News" public
And I make the mailing list "Webship test News" single opt-in
When we make the mailing list "Webship test Staff" double opt-in
When I make the mailing list "Webship test Offers" private
```

Pattern: `/^(?:I|we) make the mailing list "([^"]*)" (public|private|single opt-in|double opt-in)$/`

### Then the list of mailing lists should show "Webship test News"

Assert whether the lists page shows a mailing list (its first page, or what a search found).

```gherkin
Then the list of mailing lists should show "Webship test News"
Then the list of mailing lists should not show "Webship test News"
And the list of mailing lists should show "Default list"
And the list of mailing lists should show "Opt-in list"
But the list of mailing lists should not show "Webship test Staff"
```

Pattern: `/^the list of mailing lists should( not)? show "([^"]*)"$/`

### When I search the mailing lists for "Webship test"

Search the mailing lists by name with the search box of the lists page; an empty text shows them all again.

```gherkin
When I search the mailing lists for "Webship test"
When I search the mailing lists for "Opt-in"
And we search the mailing lists for "News"
When I search the mailing lists for ""
When I search the mailing lists for "Default list"
```

Pattern: `/^(?:I|we) search the mailing lists for "([^"]*)"$/`

### Then the mailing list "Webship test News" should be public

Assert the type (public or private) or the opt-in (single or double) a mailing list shows in its row.

```gherkin
Then the mailing list "Webship test News" should be public
Then the mailing list "Webship test News" should be double opt-in
And the mailing list "Default list" should be private
And the mailing list "Default list" should be single opt-in
Then the mailing list "Opt-in list" should be double opt-in
```

Pattern: `/^the mailing list "([^"]*)" should be (public|private|single opt-in|double opt-in)$/`

### Then the mailing list "Webship test News" should have 0 subscribers

Assert how many subscribers a mailing list has (the Subscribers column of its row).

```gherkin
Then the mailing list "Webship test News" should have 0 subscribers
Then the mailing list "Default list" should have 1 subscriber
And the mailing list "Webship test News" should have 3 subscribers
And the mailing list "Opt-in list" should have 1 subscriber
Then the mailing list "Webship test Staff" should have 2 subscribers
```

Pattern: `/^the mailing list "([^"]*)" should have (\d+) subscribers?$/`

### When I delete the mailing list "Webship test News"

Delete a mailing list through its row's "Delete", answering "Ok" (its subscribers stay).

```gherkin
When I delete the mailing list "Webship test News"
When we delete the mailing list "Webship test Staff"
And I delete the mailing list "Webship test Offers"
Then I delete the mailing list "Webship test Beta"
When I delete the mailing list "Webship test Weekly"
```

Pattern: `/^(?:I|we) delete the mailing list "([^"]*)"$/`

### When I go to the public subscription form

Open the site's public subscription form.

```gherkin
When I go to the public subscription form
Given I am on the public subscription form
And we go to the public subscription form
When I go to the public subscription form
Given we are on the public subscription form
```

Pattern: `/^(?:(?:I am|we are) on|(?:I|we) go to) the public subscription form$/`

### Then the subscription form should offer the list "Opt-in list"

Assert whether the public subscription form offers a mailing list (only public lists are offered).

```gherkin
Then the subscription form should offer the list "Opt-in list"
Then the subscription form should not offer the list "Default list"
And the subscription form should offer the list "Webship test News"
But the subscription form should not offer the list "Webship test Staff"
Then the subscription form should not offer the list "Webship test News"
```

Pattern: `/^the subscription form should( not)? offer the list "([^"]*)"$/`

### When I subscribe "webship-optin-1@example.com" named "Webship Optin One" to the list "Opt-in list"

Subscribe on the public subscription form: an email address, a name (or none, with "with no name"), and the lists ticked (every other list unticked; "no list" unticks them all, for the refusal). The form answers with a new page.

```gherkin
When I subscribe "webship-optin-1@example.com" named "Webship Optin One" to the list "Opt-in list"
When I subscribe "webship-optin-2@example.com" named "Webship Optin Two" to the lists "Opt-in list, Webship test News"
And we subscribe "webship-optin-3@example.com" with no name to the list "Webship test News"
When I subscribe "webship-optin-4@example.com" named "Webship Optin Four" to no list
When I subscribe "webship-optin-5@example.com" with no name to the list "Opt-in list"
```

Pattern: `/^(?:I|we) subscribe "([^"]*)" (?:named "([^"]*)"|with no name) to (?:the lists? "([^"]*)"|(no list))$/`

### Then the public page should say "An e-mail has been sent to you to confirm your subscription(s)."

Assert the answer page of the site after a public form or link: its heading ("Subscribe", "Confirm", "Confirmed", "Error") and, when the step gives it, its text.

```gherkin
Then the public page should say "An e-mail has been sent to you to confirm your subscription(s)."
Then the public page "Confirmed" should say "Subscribed successfully."
And the public page "Error" should say "No valid lists selected to subscribe."
Then the public page "Confirm" should say "You have been added to the following lists"
Then the public page "Manage preferences" should say "Uncheck lists to unsubscribe from them."
```

Pattern: `/^the public page(?: "([^"]*)")? should say "([^"]*)"$/`

### When I confirm the subscription

Confirm a subscription on the opt-in page a confirmation mail's link opens (its "Confirm subscription" button).

```gherkin
When I confirm the subscription
When we confirm the subscription
And I confirm the subscription
Then I confirm the subscription
When confirm the subscription
```

Pattern: `/^(?:I |we )*confirm the subscription$/`

### When I unsubscribe from the list "Opt-in list" on the preferences page

On a subscriber's preferences page (a mail's "Unsubscribe" link), untick a list, or tick "Unsubscribe from all future e-mails.", and save.

```gherkin
When I unsubscribe from the list "Opt-in list" on the preferences page
When I unsubscribe from all mail on the preferences page
And we unsubscribe from the list "Webship test News" on the preferences page
When I unsubscribe from the list "Default list" on the preferences page
When we unsubscribe from all mail on the preferences page
```

Pattern: `/^(?:I|we) unsubscribe from (?:the list "([^"]*)"|(all mail)) on the preferences page$/`

### Given I am a logged in user with the "administrator" user

Log in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the login form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "viewer" user
And I am a logged in user with the "editor" user
When I am a logged in user with the "administrator" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

### When I log in with the "editor" user

Log in through the login form with the username and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "editor" user
When I log in with the "administrator" user
When we log in with the "viewer" user
And I log in with the "editor" user
When log in with the "administrator" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

### When I log in as "editor" with the password "not-the-right-one"

Fill in the login form with a username and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in as "editor" with the password "not-the-right-one"
When I log in as "nobody" with the password "whatever123"
When we log in as "viewer" with the password "wrong-password"
And I log in as "administrator" with the password "12345678"
When log in as "someone" with the password "nope12345"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

### Given I am not logged in

Forget the browser's session: the next page is a visitor's.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Then I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

### Then the login should be refused with "Invalid login or password"

Assert that the login form refused, with its own words.

```gherkin
Then the login should be refused with "Invalid login or password"
Then the login should be refused with "Invalid login"
And the login should be refused with "Invalid login or password"
Then the login should be refused with "password"
But the login should be refused with "Invalid login or password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### Then I should be logged in as "editor"

Assert who the browser's session is: an account of the users registry, by its handle (the site's own profile answer, not the page's text).

```gherkin
Then I should be logged in as "editor"
Then I should be logged in as "administrator"
And we should be logged in as "viewer"
Then I should be logged in as "viewer"
And I should be logged in as "editor"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should not be logged in

Assert that nobody is logged in: the site does not know the browser's session.

```gherkin
Then I should not be logged in
And I should not be logged in
Then we should not be logged in
But I should not be logged in
Then should not be logged in
```

Pattern: `/^(I |we )*should not be logged in$/`

### When I log out through the account menu

Log out through the account menu at the top right of the admin (its avatar), as a person does.

```gherkin
When I log out through the account menu
When we log out through the account menu
And I log out through the account menu
Then I log out through the account menu
When log out through the account menu
```

Pattern: `/^(I |we )*log out through the account menu$/`

### Then I should see the first-run form

Assert that the site shows its first-run form: a fresh install with no account yet, which asks for the first administrator (the Super Admin).

```gherkin
Then I should see the first-run form
Then we should see the first-run form
And I should see the first-run form
Then I should not see the first-run form
But I should not see the first-run form
```

Pattern: `/^(I |we )*should( not)? see the first-run form$/`

### When I make the first administrator "administrator" with the email "administrator@example.com" and the password "dD.123123ddd"

Fill in the first-run form of a fresh install and send it: the first administrator's username, email address and password, the password typed twice (or, with "repeated as", a second password, for the refusal). It asserts nothing; after a good answer the site logs the new administrator in.

```gherkin
When I make the first administrator "administrator" with the email "administrator@example.com" and the password "dD.123123ddd"
When I make the first administrator "administrator" with the email "administrator@example.com" and the password "dD.123123ddd" repeated as "dD.123123ddx"
When we make the first administrator "chief" with the email "chief@example.com" and the password "a-long-password"
And I make the first administrator "administrator" with the email "administrator@example.com" and the password "short" repeated as "short"
When I make the first administrator "admin" with the email "admin@example.org" and the password "12345678"
```

Pattern: `/^(I |we )*make the first administrator "([^"]*)" with the email "([^"]*)" and the password "([^"]*)"(?: repeated as "([^"]*)")?$/`

### Then the first-run form should refuse with "Passwords don't match"

Assert that the first-run form refused, with its own words.

```gherkin
Then the first-run form should refuse with "Passwords don't match"
Then the first-run form should refuse with "match"
And the first-run form should refuse with "Passwords don't match"
But the first-run form should refuse with "Passwords don't match"
Then the first-run form should refuse with "Passwords"
```

Pattern: `/^the first-run form should refuse with "([^"]*)"$/`

### Then the admin menu should offer "Settings"

Assert that the admin's side menu offers a page to this account, or does not: the menu shows only what the account's role allows.

```gherkin
Then the admin menu should offer "Settings"
Then the admin menu should not offer "Settings"
And the admin menu should not offer "User roles"
And the admin menu should offer "All campaigns"
But the admin menu should not offer "Import"
```

Pattern: `/^the admin menu should( not)? offer "([^"]*)"$/`

### Then the admin should deny access with "permission denied: settings:get"

Assert that the admin refused to show a page to this account, with its words ("permission denied: …").

```gherkin
Then the admin should deny access with "permission denied: settings:get"
Then the admin should deny access with "permission denied"
And the admin should deny access with "permission denied: users:get"
Then the admin should deny access with "settings:get"
But the admin should deny access with "permission denied: roles:get"
```

Pattern: `/^the admin should deny access with "([^"]*)"$/`

### When I add the subscriber "webship-test-1@example.com" with:

Add a subscriber through the "New" form of the subscribers page, with what the table gives: "Name", "Lists" (names, comma separated), "Attributes" (a JSON map), "Status" ("Enabled" or "Blocklisted") and "Preconfirm" ("yes": no opt-in mail, the subscriptions confirmed).

```gherkin
When I add the subscriber "webship-test-1@example.com" with:
When I add the subscriber "webship-test-2@example.com" with:
And we add the subscriber "webship-test-3@example.com" with:
When I add the subscriber "john@example.com" with:
When I add the subscriber "webship-test-4@example.com" with:
```

Pattern: `/^(?:I|we) add the subscriber "([^"]*)" with:$/`

### When I close the form without saving

Close the open form of the admin without saving it (its "Close" button), after a refusal.

```gherkin
When I close the form without saving
When we close the form without saving
And I close the form without saving
Then I close the form without saving
When close the form without saving
```

Pattern: `/^(?:I |we )*close the form without saving$/`

### When I search the subscribers for "webship-test"

Search the subscribers by email address or name with the search box of the subscribers page; an empty text shows them all again.

```gherkin
When I search the subscribers for "webship-test"
When I search the subscribers for "john@example.com"
And we search the subscribers for "Anon"
When I search the subscribers for ""
When I search the subscribers for "webship-import"
```

Pattern: `/^(?:I|we) search the subscribers for "([^"]*)"$/`

### Then the list of subscribers should show "webship-test-1@example.com"

Assert whether the subscribers page shows a subscriber by email address (its first page, or what a search found).

```gherkin
Then the list of subscribers should show "webship-test-1@example.com"
Then the list of subscribers should not show "webship-test-1@example.com"
And the list of subscribers should show "john@example.com"
And the list of subscribers should show "anon@example.com"
But the list of subscribers should not show "webship-import-1@example.com"
```

Pattern: `/^the list of subscribers should( not)? show "([^"]*)"$/`

### Then the subscriber "webship-test-1@example.com" should be unconfirmed on the list "Default list"

Assert a subscriber's subscription to a list, as its row shows it: unconfirmed (waiting for the opt-in), confirmed or unsubscribed; or that it is not on the list at all.

```gherkin
Then the subscriber "webship-test-1@example.com" should be unconfirmed on the list "Default list"
Then the subscriber "webship-optin-1@example.com" should be confirmed on the list "Opt-in list"
And the subscriber "webship-test-1@example.com" should be unsubscribed on the list "Default list"
Then the subscriber "anon@example.com" should be unconfirmed on the list "Opt-in list"
But the subscriber "john@example.com" should not be on the list "Opt-in list"
```

Pattern: `/^the subscriber "([^"]*)" should (?:be (unconfirmed|confirmed|unsubscribed) on|(not) be on) the list "([^"]*)"$/`

### Then the subscriber "webship-test-1@example.com" should have the attribute "city" set to "Amman"

Assert an attribute of a subscriber (its JSON map of attributes, read in its form, which is closed again).

```gherkin
Then the subscriber "webship-test-1@example.com" should have the attribute "city" set to "Amman"
Then the subscriber "webship-import-2@example.com" should have the attribute "plan" set to "pro"
And the subscriber "john@example.com" should have the attribute "city" set to "Bengaluru"
Then the subscriber "webship-import-1@example.com" should have the attribute "city" set to "Amman"
And the subscriber "webship-test-1@example.com" should have the attribute "plan" set to "free"
```

Pattern: `/^the subscriber "([^"]*)" should have the attribute "([^"]*)" set to "([^"]*)"$/`

### When I blocklist the subscriber "webship-test-1@example.com"

Blocklist a subscriber through its form (Status: Blocklisted): it is sent no more mail, and its subscriptions end.

```gherkin
When I blocklist the subscriber "webship-test-1@example.com"
When we blocklist the subscriber "webship-test-2@example.com"
And I blocklist the subscriber "webship-import-3@example.com"
Then I blocklist the subscriber "webship-test-1@example.com"
When I blocklist the subscriber "webship-optin-1@example.com"
```

Pattern: `/^(?:I|we) blocklist the subscriber "([^"]*)"$/`

### Then the subscriber "webship-test-1@example.com" should be blocklisted

Assert whether a subscriber is blocklisted (the "Blocklisted" mark of its row).

```gherkin
Then the subscriber "webship-test-1@example.com" should be blocklisted
Then the subscriber "webship-test-1@example.com" should not be blocklisted
And the subscriber "john@example.com" should not be blocklisted
Then the subscriber "webship-import-3@example.com" should be blocklisted
But the subscriber "anon@example.com" should not be blocklisted
```

Pattern: `/^the subscriber "([^"]*)" should( not)? be blocklisted$/`

### When I delete the subscriber "webship-test-1@example.com"

Delete a subscriber through its row's "Delete", answering "Ok".

```gherkin
When I delete the subscriber "webship-test-1@example.com"
When we delete the subscriber "webship-test-2@example.com"
And I delete the subscriber "webship-optin-1@example.com"
Then I delete the subscriber "webship-test-3@example.com"
When I delete the subscriber "webship-import-1@example.com"
```

Pattern: `/^(?:I|we) delete the subscriber "([^"]*)"$/`

### When I delete the subscribers found for "webship-import"

Delete every subscriber a search finds, all at once: the search, every row ticked, the bulk "Delete", "Ok".

```gherkin
When I delete the subscribers found for "webship-import"
When we delete the subscribers found for "webship-test"
And I delete the subscribers found for "webship-optin"
Then I delete the subscribers found for "webship-import"
When I delete the subscribers found for "@example.org"
```

Pattern: `/^(?:I|we) delete the subscribers found for "([^"]*)"$/`

### When I import the subscribers of "subscribers.csv" into the list "Default list"

Import subscribers from a CSV file (columns email, name, attributes) on the Import page, into a mailing list, as unconfirmed (an opt-in mail is due) or confirmed subscriptions; wait until the import has finished. A path is read from the project folder; a file name alone, from this pack's fixtures.

```gherkin
When I import the subscribers of "subscribers.csv" into the list "Default list"
When I import the subscribers of "tests/fixtures/subscribers.csv" into the list "Default list" as confirmed
And we import the subscribers of "subscribers.csv" into the list "Webship test News"
When I import the subscribers of "subscribers.csv" into the list "Opt-in list" as unconfirmed
When I import the subscribers of "tests/fixtures/subscribers.csv" into the list "Webship test Staff" as confirmed
```

Pattern: `/^(?:I|we) import the subscribers of "([^"]*)" into the list "([^"]*)"(?: as (unconfirmed|confirmed))?$/`

### Then the import should have read "3 / 3" records

Assert how many records the last import read, as the Import page counts them ("3 / 3 records").

```gherkin
Then the import should have read "3 / 3" records
Then the import should have read "100 / 100" records
And the import should have read "3 / 3" records
Then the import should have read "2 / 3" records
And the import should have read "1 / 1" records
```

Pattern: `/^the import should have read "(\d+) \/ (\d+)" records$/`
