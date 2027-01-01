# @webship-js/krayin-steps

> Source: @webship-js/krayin-steps 2.0.1 (npm, MIT), https://github.com/webship/krayin-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I create the lead "Webship test lead" for the person "Lina Hart"
- When I create the lead "Webship test lead" for the person "Lina Hart" with:
- Then the "New" stage should hold the lead "Bluefield website refresh"
- Then the "New" stage should hold 1 lead
- When I search the board for "Webship test"
- When I switch the board to the pipeline "Webship test pipeline"
- Then the board should show the pipeline "Default Pipeline"
- When I move the lead "Webship test lead" to the "Follow Up" stage
- When I move the lead "Webship test lead" to the "Won" stage with the won value "1500"
- When I open the lead "Bluefield website refresh"
- Then the lead should be in the "New" stage
- When I change the stage of the lead to "Follow Up"
- When I mark the lead as won with the value "1500"
- Then the lead should show "Sales Owner" as "Ada Admin"
- When I add the note "Webship test note: she asked for a call back"
- When I schedule the "Call" activity "Webship test call" from "2027-03-01 10:00" to "2027-03-01 10:30"
- Then the activities should list "Webship test call"
- When I mark the activity "Webship test call" as done
- Then the activity "Webship test call" should be done
- When I delete the activity "Webship test call"
- When I send the mail "Webship test mail" with the text "Here is the plan."
- Then a mail "Webship test mail" should reach "lina.hart@example.com"
- When I remove the mails of this scenario from the mail catcher
- When I create the quote "Webship test quote" for the person "Lina Hart" with 3 of the product "Starter Plan"
- When I create the quote "Webship test quote" for the person "Lina Hart" with 3 of the product "Starter Plan" and:
- When I search the list for "Lina"
- Then the list should show the row "Lina Hart"
- Then the list should show 3 rows
- Then the row "Sam Sales" should show "Sales"
- When I open the row "Lina Hart"
- When I edit the row "Webship test person"
- When I delete the row "Webship test person"
- Then the row "Cedar annual support" should not offer to be deleted
- Given the "Persons" list has no row "Webship test person"
- When I fill in the record form with:
- Then the "Name" field should hold "Lina Hart"
- When I save the form with "Save Person"
- Then the "Emails" field should show the error "The Emails field is required"
- Then I should see the notice "Person created successfully."
- Then the list should show 3 rows on the page
- When I select the row "Webship test mail"
- When I apply "Moved To Trash" to the selected rows
- Given I am a logged in user with the "administrator" user
- When I log in as "sales" with the sign-in form
- When I sign in with the email "sales@example.com" and the password "Not-the-password-1"
- Then the sign-in should be refused with "The credentials do not match our records."
- Then I should be signed in as "sales"
- When I sign out
- When I open the "Leads" screen
- Then I should be refused access to the page
- Then the main menu should offer "Settings"
- Then I should see the sign-in form
- When I tick the permission "Leads" of the role form
- Then the permission "Leads" of the role form should be ticked
- When I add the stage "Qualified" with the probability "40" to the pipeline form
- Then the pipeline form should list the stages "New, Qualified, Won, Lost"
- When I open the public page of the web form "Webship test form"
- When I send the web form with "Send"
- Then the web form should answer "Thank you."

Cucumber step definitions for the open-source CRM, a pack for webship-js (Playwright and Cucumber): the admin login and its refusals, leads (create, the pipeline board and its stages, won and lost), persons and organizations, products, quotes, activities (call, meeting, note), mail sent to the local mail catcher, the pipelines and their stages, users, roles and groups, attributes and web forms. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/krayin-steps`
- npm: https://www.npmjs.com/package/@webship-js/krayin-steps
- Source: https://github.com/webship/krayin-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/krayin-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (59)

### When I create the lead "Webship test lead" for the person "Lina Hart"

Create a lead with the new-lead form: its title, its contact person (an existing person, chosen in the lookup), the first source and type, and no product row. Waits for the board, where the site goes after.

```gherkin
When I create the lead "Webship test lead" for the person "Lina Hart"
When we create the lead "Webship test deal" for the person "Omar Vale"
And I create the lead "Webship test lead" for the person "Maya Stone"
Given I create the lead "Webship test lead" for the person "Lina Hart"
When I create the lead "Webship test renewal" for the person "Omar Vale"
```

Pattern: `/^(I |we )*create the lead "([^"]*)" for the person "([^"]*)"$/`

### When I create the lead "Webship test lead" for the person "Lina Hart" with:

Create a lead as above, with more fields of the new-lead form from a table of labels and values (`| Estimated Lead Value | 1200 |`, `| Sales Owner | Sam Sales |`, `| Source | Web |`, `| Description | ... |`).

```gherkin
When I create the lead "Webship test lead" for the person "Lina Hart" with:
When we create the lead "Webship test deal" for the person "Omar Vale" with:
And I create the lead "Webship test lead" for the person "Maya Stone" with:
Given I create the lead "Webship test lead" for the person "Lina Hart" with:
When I create the lead "Webship test renewal" for the person "Omar Vale" with:
```

Pattern: `/^(I |we )*create the lead "([^"]*)" for the person "([^"]*)" with:$/`

### Then the "New" stage should hold the lead "Bluefield website refresh"

Assert that a stage of the board holds (or does not hold) a lead, by its title.

```gherkin
Then the "New" stage should hold the lead "Bluefield website refresh"
Then the "Follow Up" stage should hold the lead "Webship test lead"
And the "New" stage should not hold the lead "Webship test lead"
Then the "Won" stage should hold the lead "Webship test lead"
And the "Lost" stage should not hold the lead "Webship test lead"
```

Pattern: `/^the "([^"]*)" stage should( not)* hold the lead "([^"]*)"$/`

### Then the "New" stage should hold 1 lead

Assert the count a stage of the board shows ("Follow Up (2)").

```gherkin
Then the "New" stage should hold 1 lead
Then the "Follow Up" stage should hold 1 lead
And the "Won" stage should hold 0 leads
Then the "Prospect" stage should hold 1 lead
And the "Lost" stage should hold 0 leads
```

Pattern: `/^the "([^"]*)" stage should hold (\d+) leads?$/`

### When I search the board for "Webship test"

Search the board by the title of a lead ("Search by Title", then Enter) and wait for the cards that answer.

```gherkin
When I search the board for "Webship test"
When we search the board for "Bluefield"
And I search the board for "Cedar annual support"
When I search the board for "Stone"
When I search the board for "Webship test lead"
```

Pattern: `/^(I |we )*search the board for "([^"]*)"$/`

### When I switch the board to the pipeline "Webship test pipeline"

Switch the board to another pipeline (the pipeline menu of the board).

```gherkin
When I switch the board to the pipeline "Webship test pipeline"
When we switch the board to the pipeline "Default Pipeline"
And I switch the board to the pipeline "Webship test pipeline"
When I switch the board to the pipeline "Default Pipeline"
Then I switch the board to the pipeline "Webship test pipeline"
```

Pattern: `/^(I |we )*switch the board to the pipeline "([^"]*)"$/`

### Then the board should show the pipeline "Default Pipeline"

Assert the pipeline the board shows (the name on its pipeline menu).

```gherkin
Then the board should show the pipeline "Default Pipeline"
Then the board should show the pipeline "Webship test pipeline"
And the board should show the pipeline "Default Pipeline"
Then the board should show the pipeline "Webship test pipeline"
And the board should show the pipeline "Default Pipeline"
```

Pattern: `/^the board should show the pipeline "([^"]*)"$/`

### When I move the lead "Webship test lead" to the "Follow Up" stage

Move a lead to another stage of the board, as a person drags its card. The site saves the move at once. A move to the won or the lost stage asks for details: use the steps with the won value or the lost reason for those.

```gherkin
When I move the lead "Webship test lead" to the "Follow Up" stage
When we move the lead "Webship test lead" to the "Prospect" stage
And I move the lead "Webship test lead" to the "Negotiation" stage
When I move the lead "Webship test lead" to the "New" stage
Then I move the lead "Webship test lead" to the "Follow Up" stage
```

Pattern: `/^(I |we )*move the lead "([^"]*)" to the "([^"]*)" stage$/`

### When I move the lead "Webship test lead" to the "Won" stage with the won value "1500"

Move a lead to the won stage (with the value it was won at) or to the lost stage (with the reason), as a person drags its card; the site asks for the details in a dialog, the step fills it in and saves.

```gherkin
When I move the lead "Webship test lead" to the "Won" stage with the won value "1500"
When I move the lead "Webship test lead" to the "Lost" stage with the reason "Chose another offer"
And we move the lead "Webship test lead" to the "Won" stage with the won value "900"
When I move the lead "Webship test lead" to the "Lost" stage with the reason "No budget this year"
Then I move the lead "Webship test lead" to the "Won" stage with the won value "1200.50"
```

Pattern: `/^(I |we )*move the lead "([^"]*)" to the "([^"]*)" stage with the (won value|reason) "([^"]*)"$/`

### When I open the lead "Bluefield website refresh"

Open the page of a lead from the board, by its title.

```gherkin
When I open the lead "Bluefield website refresh"
When we open the lead "Webship test lead"
And I open the lead "Cedar annual support"
When I open the lead "Stone consulting"
Given I open the lead "Webship test lead"
```

Pattern: `/^(I |we )*open the lead "([^"]*)"$/`

### Then the lead should be in the "New" stage

Assert the stage of the lead whose page is open, as its stage bar shows it (won and lost show on its last part).

```gherkin
Then the lead should be in the "New" stage
Then the lead should be in the "Prospect" stage
And the lead should be in the "Won" stage
Then the lead should be in the "Lost" stage
And the lead should be in the "Negotiation" stage
```

Pattern: `/^the lead should be in the "([^"]*)" stage$/`

### When I change the stage of the lead to "Follow Up"

Move the lead whose page is open to another stage with its stage bar (click the stage); the site saves it at once.

```gherkin
When I change the stage of the lead to "Follow Up"
When we change the stage of the lead to "Negotiation"
And I change the stage of the lead to "Prospect"
When I change the stage of the lead to "New"
Then I change the stage of the lead to "Follow Up"
```

Pattern: `/^(I |we )*change the stage of the lead to "([^"]*)"$/`

### When I mark the lead as won with the value "1500"

Close the lead whose page is open as won (with its value) or as lost (with the reason): the "Won/Lost" part of its stage bar, then the dialog.

```gherkin
When I mark the lead as won with the value "1500"
When I mark the lead as lost with the reason "Chose another offer"
And we mark the lead as won with the value "800"
When I mark the lead as lost with the reason "No budget this year"
Then I mark the lead as won with the value "2400.75"
```

Pattern: `/^(I |we )*mark the lead as (won|lost) with the (value|reason) "([^"]*)"$/`

### Then the lead should show "Sales Owner" as "Ada Admin"

Assert a detail of the "About Lead" part of the lead's page (or the "About Persons" part), by its name: the value, the source, the type, the sales owner, the expected close date.

```gherkin
Then the lead should show "Sales Owner" as "Ada Admin"
Then the lead should show "Estimated Lead Value" as "$5,000.00"
And the lead should show "Source" as "Email"
Then the lead should show "Type" as "New Business"
And the lead should show "Estimated Lead Value" as "$1,500.00"
```

Pattern: `/^the lead should show "([^"]*)" as "([^"]*)"$/`

### When I add the note "Webship test note: she asked for a call back"

Add a note to the lead or the person whose page is open ("Note", then "Save Note").

```gherkin
When I add the note "Webship test note: she asked for a call back"
When we add the note "Webship test note"
And I add the note "Webship test note: send the price list"
When I add the note "Webship test note: met at the fair"
Then I add the note "Webship test note: follow up next week"
```

Pattern: `/^(I |we )*add the note "([^"]*)"$/`

### When I schedule the "Call" activity "Webship test call" from "2027-03-01 10:00" to "2027-03-01 10:30"

Schedule an activity (a call, a meeting or a lunch) on the lead or the person whose page is open: "Activity", its kind from the dialog's title, the title, the time ("YYYY-MM-DD HH:MM") and, optionally, a participant (a user or a person, chosen in the dialog's search). A meeting is refused when it overlaps another; give it a participant.

```gherkin
When I schedule the "Call" activity "Webship test call" from "2027-03-01 10:00" to "2027-03-01 10:30"
When I schedule the "Meeting" activity "Webship test meeting" from "2027-03-02 14:00" to "2027-03-02 15:00" with "Ada Admin"
And we schedule the "Lunch" activity "Webship test lunch" from "2027-03-03 12:00" to "2027-03-03 13:00"
When I schedule the "Meeting" activity "Webship test demo" from "2027-03-04 09:00" to "2027-03-04 10:00" with "Lina Hart"
When I schedule the "Call" activity "Webship test follow-up" from "2027-03-05 16:00" to "2027-03-05 16:15" with "Sam Sales"
```

Pattern: `/^(I |we )*schedule the "(Call|Meeting|Lunch)" activity "([^"]*)" from "([^"]*)" to "([^"]*)"(?: with "([^"]*)")?$/`

### Then the activities should list "Webship test call"

Assert the activities of the lead or the person whose page is open: a call, a meeting or a lunch by its title, a note by its text; with a tab, only the ones of that tab ("Notes", "Calls", "Meetings", "Planned", "Emails").

```gherkin
Then the activities should list "Webship test call"
Then the "Meetings" activities should list "Webship test meeting"
And the "Notes" activities should list "Webship test note"
Then the activities should not list "Webship test call"
And the "Calls" activities should list "First call with Lina"
```

Pattern: `/^the(?: "([^"]*)")? activities should( not)* list "([^"]*)"$/`

### When I mark the activity "Webship test call" as done

Mark an activity of the record's page as done (its menu, "Mark as Done", then "Agree").

```gherkin
When I mark the activity "Webship test call" as done
When we mark the activity "Webship test meeting" as done
And I mark the activity "Webship test lunch" as done
When I mark the activity "Webship test follow-up" as done
Then I mark the activity "Webship test call" as done
```

Pattern: `/^(I |we )*mark the activity "([^"]*)" as done$/`

### Then the activity "Webship test call" should be done

Assert that an activity of the record's page is done (or still planned): its menu offers "Mark as Done" only while it is planned.

```gherkin
Then the activity "Webship test call" should be done
Then the activity "Webship test meeting" should not be done
And the activity "Webship test call" should be done
Then the activity "First call with Lina" should not be done
And the activity "Webship test lunch" should be done
```

Pattern: `/^the activity "([^"]*)" should( not)* be done$/`

### When I delete the activity "Webship test call"

Delete an activity of the record's page (its menu, "Delete", then "Agree").

```gherkin
When I delete the activity "Webship test call"
When we delete the activity "Webship test meeting"
And I delete the activity "Webship test note"
When I delete the activity "Webship test lunch"
Then I delete the activity "Webship test follow-up"
```

Pattern: `/^(I |we )*delete the activity "([^"]*)"$/`

### When I send the mail "Webship test mail" with the text "Here is the plan."

Send a mail from the lead whose page is open ("Mail"): to its contact person (the dialog starts with the person's address) or to an address given, with a subject and a text. Mail of the test site goes to the local mail catcher, never out.

```gherkin
When I send the mail "Webship test mail" with the text "Here is the plan."
When I send the mail "Webship test offer" to "omar.vale@example.org" with the text "The offer is attached."
And we send the mail "Webship test mail" with the text "Thank you for the call."
When I send the mail "Webship test reminder" with the text "A reminder about Monday."
When I send the mail "Webship test mail" to "lina.hart@example.com" with the text "See you soon."
```

Pattern: `/^(I |we )*send the mail "([^"]*)"(?: to "([^"]*)")? with the text "([^"]*)"$/`

### Then a mail "Webship test mail" should reach "lina.hart@example.com"

Assert that a mail reached the local mail catcher, by its subject (a part of it) and its address (or an account's handle), and remember it.

```gherkin
Then a mail "Webship test mail" should reach "lina.hart@example.com"
Then a mail "Activity created: Webship test meeting" should reach "administrator"
And a mail "Webship test offer" should reach "omar.vale@example.org"
Then a mail "Webship test reminder" should reach "lina.hart@example.com"
And a mail "Webship test" should reach "maya.stone@example.com"
```

Pattern: `/^a mail "([^"]*)" should reach "([^"]*)"$/`

### When I remove the mails of this scenario from the mail catcher

Remove from the mail catcher the mails a scenario made (the ones the steps above found), so the catcher holds what it held before.

```gherkin
When I remove the mails of this scenario from the mail catcher
When we remove the mails of this scenario from the mail catcher
And I remove the mails of this scenario from the mail catcher
Then I remove the mails of this scenario from the mail catcher
Given I remove the mails of this scenario from the mail catcher
```

Pattern: `/^(I |we )*remove the mails of this scenario from the mail catcher$/`

### When I create the quote "Webship test quote" for the person "Lina Hart" with 3 of the product "Starter Plan"

Create a quote with the new-quote form: its subject, the person it is for, the first sales owner, an expiry date a month ahead, a made-up billing address used for shipping too, and one item: a product (chosen in its lookup) with a quantity.

```gherkin
When I create the quote "Webship test quote" for the person "Lina Hart" with 3 of the product "Starter Plan"
When we create the quote "Webship test offer" for the person "Omar Vale" with 10 of the product "Support Hours"
And I create the quote "Webship test quote" for the person "Maya Stone" with 1 of the product "Growth Plan"
Given I create the quote "Webship test quote" for the person "Lina Hart" with 2 of the product "Growth Plan"
When I create the quote "Webship test renewal" for the person "Omar Vale" with 5 of the product "Starter Plan"
```

Pattern: `/^(I |we )*create the quote "([^"]*)" for the person "([^"]*)" with (\d+) of the product "([^"]*)"$/`

### When I create the quote "Webship test quote" for the person "Lina Hart" with 3 of the product "Starter Plan" and:

Create a quote as above, with more fields of the new-quote form from a table of labels and values (`| Description | ... |`, `| Expired At | 2027-02-01 |`, `| Sales Owner | Mina Manager |`).

```gherkin
When I create the quote "Webship test quote" for the person "Lina Hart" with 3 of the product "Starter Plan" and:
When we create the quote "Webship test offer" for the person "Omar Vale" with 10 of the product "Support Hours" and:
And I create the quote "Webship test quote" for the person "Maya Stone" with 1 of the product "Growth Plan" and:
Given I create the quote "Webship test quote" for the person "Lina Hart" with 2 of the product "Growth Plan" and:
When I create the quote "Webship test renewal" for the person "Omar Vale" with 5 of the product "Starter Plan" and:
```

Pattern: `/^(I |we )*create the quote "([^"]*)" for the person "([^"]*)" with (\d+) of the product "([^"]*)" and:$/`

### When I search the list for "Lina"

Search the list on the page: its "Search" field, then Enter; waits for the rows that answer.

```gherkin
When I search the list for "Lina"
When we search the list for "Webship test"
And I search the list for "Starter Plan"
When I search the list for "Sales"
When I search the list for "lina.hart@example.com"
```

Pattern: `/^(I |we )*search the list for "([^"]*)"$/`

### Then the list should show the row "Lina Hart"

Assert a row of the list on the page, by a text it shows (a name, an address, a subject).

```gherkin
Then the list should show the row "Lina Hart"
Then the list should not show the row "Webship test person"
And the list should show the row "Bluefield Trading"
Then the list should show the row "Starter Plan"
And the list should not show the row "Webship test product"
```

Pattern: `/^the list should( not)* show the row "([^"]*)"$/`

### Then the list should show 3 rows

Assert the number of records the list holds, as its total shows it ("1 - 3 of 3"): after a search, the records that answer it.

```gherkin
Then the list should show 3 rows
Then the list should show 1 row
And the list should show 0 rows
Then the list should show 2 rows
And the list should show 3 rows
```

Pattern: `/^the list should show (\d+) rows?$/`

### Then the row "Sam Sales" should show "Sales"

Assert a text a row of the list shows (a cell: a role, an organization, an amount, a status).

```gherkin
Then the row "Sam Sales" should show "Sales"
Then the row "Omar Vale" should show "Cedar Works"
And the row "Starter Plan" should show "WS-START"
Then the row "Mina Manager" should show "manager@example.com"
And the row "Sales Team" should show "The sales people."
```

Pattern: `/^the row "([^"]*)" should( not)* show "([^"]*)"$/`

### When I open the row "Lina Hart"

Open a row of the list: its view action (the eye), else its edit action.

```gherkin
When I open the row "Lina Hart"
When we open the row "Bluefield Trading"
And I open the row "Starter Plan"
When I open the row "Webship test quote"
When I open the row "Omar Vale"
```

Pattern: `/^(I |we )*open the row "([^"]*)"$/`

### When I edit the row "Webship test person"

Edit a row of the list: its edit action (the pencil). A list that edits in a dialog (groups, sources, types) opens it.

```gherkin
When I edit the row "Webship test person"
When we edit the row "Webship test group"
And I edit the row "Webship test product"
When I edit the row "Webship test role"
When I edit the row "Webship test pipeline"
```

Pattern: `/^(I |we )*edit the row "([^"]*)"$/`

### When I delete the row "Webship test person"

Delete a row of the list: its delete action, then "Agree" in the confirmation; waits for the answer of the site and for the row to go.

```gherkin
When I delete the row "Webship test person"
When we delete the row "Webship test organization"
And I delete the row "Webship test product"
When I delete the row "Webship test quote"
When I delete the row "Webship test role"
```

Pattern: `/^(I |we )*delete the row "([^"]*)"$/`

### Then the row "Cedar annual support" should not offer to be deleted

Assert that a row of the list offers (or does not offer) its delete action: a role without the permission gets no delete icon.

```gherkin
Then the row "Cedar annual support" should not offer to be deleted
Then the row "Lina Hart" should offer to be deleted
And the row "Omar Vale" should not offer to be deleted
Then the row "Starter Plan" should offer to be deleted
And the row "Bluefield Trading" should offer to be deleted
```

Pattern: `/^the row "([^"]*)" should( not)* offer to be deleted$/`

### Given the "Persons" list has no row "Webship test person"

Remove, before a scenario, a record an earlier stopped run left behind: the screen's list is opened and searched, and every row that shows the text is deleted. Nothing happens when there is none.

```gherkin
Given the "Persons" list has no row "Webship test person"
Given the "Products" list has no row "Webship test product"
And the "Organizations" list has no row "Webship test organization"
Given the "Leads list" list has no row "Webship test lead"
Given the "Roles" list has no row "Webship test role"
```

Pattern: `/^the "([^"]*)" list has no row "([^"]*)"$/`

### When I fill in the record form with:

Fill in the fields of the form on the page (or of the dialog open on it) by their labels: text fields, text areas, lists (by the text of an option), check boxes ("yes" or "no"), dates, and the lookups ("Click to add": a person, an organization, a sales owner).

```gherkin
When I fill in the record form with:
When we fill in the record form with:
And I fill in the record form with:
When I fill in the record form with:
And we fill in the record form with:
```

Pattern: `/^(I |we )*fill in the record form with:$/`

### Then the "Name" field should hold "Lina Hart"

Assert the value a field of the form shows: the text typed, the option chosen, or the record a lookup holds.

```gherkin
Then the "Name" field should hold "Lina Hart"
Then the "Sales Owner" field should hold "Ada Admin"
And the "Emails" field should hold "lina.hart@example.com"
Then the "SKU" field should hold "WS-START"
And the "Job Title" field should hold "Buyer"
```

Pattern: `/^the "([^"]*)" field should hold "([^"]*)"$/`

### When I save the form with "Save Person"

Save the form on the page (or the dialog open on it) with its button, by the button's name, and wait for the answer of the site.

```gherkin
When I save the form with "Save Person"
When we save the form with "Save Products"
And I save the form with "Save Role"
When I save the form with "Save Group"
When I save the form with "Save Pipeline"
```

Pattern: `/^(I |we )*save the form with "([^"]*)"$/`

### Then the "Emails" field should show the error "The Emails field is required"

Assert the error a field of the form shows (the form checks its fields in the browser before it is sent, and the site checks them again).

```gherkin
Then the "Emails" field should show the error "The Emails field is required"
Then the "Name" field should show the error "The Name field is required"
And the "SKU" field should show the error "The value has already been taken."
Then the "Title" field should show the error "The Title field is required"
And the "Code" field should show the error "The Code field is required"
```

Pattern: `/^the "([^"]*)" field should show the error "([^"]*)"$/`

### Then I should see the notice "Person created successfully."

Assert a notice the site shows at the foot of the page after a change ("Success: Person created successfully.", "Error: ..."), by a part of it.

```gherkin
Then I should see the notice "Person created successfully."
Then we should see the notice "Lead created successfully."
And I should see the notice "Activity created successfully."
Then I should see the notice "Email sent successfully."
And I should see the notice "Participants have another meeting at this time."
```

Pattern: `/^(I |we )*should see the notice "([^"]*)"$/`

### Then the list should show 3 rows on the page

Assert the number of rows a list has on its page: what the list shows, not its total.

```gherkin
Then the list should show 3 rows on the page
Then the list should show 1 row on the page
And the list should show 2 rows on the page
Then the list should show 0 rows on the page
And the list should show 3 rows on the page
```

Pattern: `/^the list should show (\d+) rows? on the page$/`

### When I select the row "Webship test mail"

Select a row of the list (its selection box), for an action on the selected rows.

```gherkin
When I select the row "Webship test mail"
When we select the row "Webship test person"
And I select the row "Webship test product"
When I select the row "Webship test lead"
And I select the row "Webship test reminder"
```

Pattern: `/^(I |we )*select the row "([^"]*)"$/`

### When I apply "Moved To Trash" to the selected rows

Apply an action to the selected rows of the list (the button the list shows once rows are selected: "Delete", "Moved To Trash", "Moved To Inbox"), confirm it ("Agree"), and wait for the answer of the site.

```gherkin
When I apply "Moved To Trash" to the selected rows
When I apply "Delete" to the selected rows
And we apply "Moved To Inbox" to the selected rows
When I apply "Delete" to the selected rows
Then I apply "Moved To Trash" to the selected rows
```

Pattern: `/^(I |we )*apply "([^"]*)" to the selected rows$/`

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step signs in through the sign-in form. The browser ends on the dashboard.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "manager" user
Given I am a logged in user with "sales"
And I am a logged in user with the "sales" user
Given I am a logged in user with the "manager" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "sales" with the sign-in form

Sign in through the sign-in form as an account of the users registry, as a person does: a new session, never one taken over. The step fails when the site refuses it.

```gherkin
When I log in as "sales" with the sign-in form
When we log in as "manager" with the sign-in form
And I log in as "administrator" with the sign-in form
Given I log in as "sales" with the sign-in form
When I log in as "manager" with the sign-in form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the sign-in form$/`

### When I sign in with the email "sales@example.com" and the password "Not-the-password-1"

Send the sign-in form with an email address and a password. The step does not expect the site to take it: assert the outcome with the next step.

```gherkin
When I sign in with the email "sales@example.com" and the password "Not-the-password-1"
When we sign in with the email "nobody@example.com" and the password "Whatever-123!"
And I sign in with the email "manager@example.com" and the password "wrong"
When I sign in with the email "not-an-address" and the password "Something-1"
When I sign in with the email "administrator@example.com" and the password "Wrong-password-2"
```

Pattern: `/^(I |we )*sign in with the email "([^"]*)" and the password "([^"]*)"$/`

### Then the sign-in should be refused with "The credentials do not match our records."

Assert the refusal the sign-in form shows after a sign-in the site did not take: its notice, or the error under a field.

```gherkin
Then the sign-in should be refused with "The credentials do not match our records."
Then the sign-in should be refused with "do not match our records"
And the sign-in should be refused with "The credentials do not match"
Then the sign-in should be refused with "The Email Address field must be a valid email"
And the sign-in should be refused with "our records"
```

Pattern: `/^the sign-in should be refused with "([^"]*)"$/`

### Then I should be signed in as "sales"

Assert who is signed in: the email address of the account page names the account of the users registry (by its handle); without a handle, that somebody (or nobody) is signed in.

```gherkin
Then I should be signed in as "sales"
Then we should be signed in as "administrator"
Then I should be signed in
Then I should not be signed in
And I should be signed in as "manager"
```

Pattern: `/^(I |we )*should( not)* be signed in(?: as "([^"]*)")?$/`

### When I sign out

Sign out as a person does: the account menu of the page header (its round button), then "Sign Out". The session ends on the server.

```gherkin
When I sign out
When we sign out
And I sign out
Then I sign out
Given I sign out
```

Pattern: `/^(I |we )*sign out$/`

### When I open the "Leads" screen

Open a screen of the admin by its name, as the main menu and the settings page name it, and wait for it to load: Dashboard, Leads, Leads list, New lead, Quotes, New quote, Activities, Inbox, Sent mail, Mail trash, Persons, New person, Organizations, New organization, Products, New product, Settings, Groups, Roles, New role, Users, Pipelines, New pipeline, Sources, Types, Attributes, New attribute, Web forms, New web form, Tags, My account.

```gherkin
When I open the "Leads" screen
When we open the "Persons" screen
And I open the "New product" screen
Given I open the "Pipelines" screen
When I open the "Web forms" screen
```

Pattern: `/^(I |we )*open the "([^"]*)" screen$/`

### Then I should be refused access to the page

Assert that the site refused the page that was opened: its "401" page ("Oops! Looks like you're not allowed to access this page."). A role without the permission gets it; a visitor gets the sign-in form instead.

```gherkin
Then I should be refused access to the page
Then we should be refused access to the page
Then I should not be refused access to the page
And I should be refused access to the page
And I should not be refused access to the page
```

Pattern: `/^(I |we )*should( not)* be refused access to the page$/`

### Then the main menu should offer "Settings"

Assert an entry of the main menu (the left sidebar) the account is given, by its name: the menu shows only what the role allows.

```gherkin
Then the main menu should offer "Settings"
Then the main menu should not offer "Settings"
And the main menu should offer "Leads"
And the main menu should not offer "Quotes"
Then the main menu should offer "Contacts"
```

Pattern: `/^the main menu should( not)* offer "([^"]*)"$/`

### Then I should see the sign-in form

Assert that the page is (or is not) the sign-in form of the admin: where a visitor is sent for any page of the admin.

```gherkin
Then I should see the sign-in form
Then we should see the sign-in form
Then I should not see the sign-in form
And I should see the sign-in form
And I should not see the sign-in form
```

Pattern: `/^(I |we )*should( not)* see the sign-in form$/`

### When I tick the permission "Leads" of the role form

Tick (or untick) a permission of the role form, by its path in the tree. A parent ticks its children with it, as a person sees.

```gherkin
When I tick the permission "Leads" of the role form
When I tick the permission "Contacts > Persons > View" of the role form
And I untick the permission "Leads > Delete" of the role form
When we tick the permission "Dashboard" of the role form
And I tick the permission "Products > View" of the role form
```

Pattern: `/^(I |we )*(tick|untick) the permission "([^"]*)" of the role form$/`

### Then the permission "Leads" of the role form should be ticked

Assert a permission of the role form is ticked (or not), by its path.

```gherkin
Then the permission "Leads" of the role form should be ticked
Then the permission "Leads > Delete" of the role form should not be ticked
And the permission "Contacts > Persons > View" of the role form should be ticked
Then the permission "Settings" of the role form should not be ticked
And the permission "Dashboard" of the role form should be ticked
```

Pattern: `/^the permission "([^"]*)" of the role form should( not)* be ticked$/`

### When I add the stage "Qualified" with the probability "40" to the pipeline form

Add a stage to the pipeline form (a new pipeline or a pipeline's edit form): the stage the form keeps empty for it ("Newly Added"), or a new one from "Add Stage", with its name and probability.

```gherkin
When I add the stage "Qualified" with the probability "40" to the pipeline form
When we add the stage "Demo booked" with the probability "60" to the pipeline form
And I add the stage "Proposal" with the probability "70" to the pipeline form
When I add the stage "Contract sent" with the probability "90" to the pipeline form
And I add the stage "Discovery" with the probability "20" to the pipeline form
```

Pattern: `/^(I |we )*add the stage "([^"]*)" with the probability "(\d+)" to the pipeline form$/`

### Then the pipeline form should list the stages "New, Qualified, Won, Lost"

Assert the stages of the pipeline form, in their order (a list separated by commas).

```gherkin
Then the pipeline form should list the stages "New, Qualified, Won, Lost"
Then the pipeline form should list the stages "New, Follow Up, Prospect, Negotiation, Won, Lost"
And the pipeline form should list the stages "New, Demo booked, Won, Lost"
Then the pipeline form should list the stages "New, Proposal, Won, Lost"
And the pipeline form should list the stages "New, Discovery, Proposal, Won, Lost"
```

Pattern: `/^the pipeline form should list the stages "([^"]*)"$/`

### When I open the public page of the web form "Webship test form"

Open the public page of a web form, as a visitor of the site would: the web forms list, the form's edit page, its "Preview" link (the address a site embeds).

```gherkin
When I open the public page of the web form "Webship test form"
When we open the public page of the web form "Webship test contact form"
And I open the public page of the web form "Webship test form"
When I open the public page of the web form "Webship test signup"
Given I open the public page of the web form "Webship test form"
```

Pattern: `/^(I |we )*open the public page of the web form "([^"]*)"$/`

### When I send the web form with "Send"

Send the web form of the public page (its submit button, by its label) and wait for the answer of the site, or for the errors the form shows.

```gherkin
When I send the web form with "Send"
When we send the web form with "Send"
And I send the web form with "Submit"
When I send the web form with "Send"
Then I send the web form with "Send"
```

Pattern: `/^(I |we )*send the web form with "([^"]*)"$/`

### Then the web form should answer "Thank you."

Assert the message the public page shows after the web form was taken (the "Submit Success Action" of the form).

```gherkin
Then the web form should answer "Thank you."
Then the web form should answer "Thank you, we will call you back."
And the web form should answer "Thank you."
Then the web form should answer "We got your message."
And the web form should answer "Thank you"
```

Pattern: `/^the web form should answer "([^"]*)"$/`
