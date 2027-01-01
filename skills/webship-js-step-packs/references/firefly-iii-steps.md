# @webship-js/firefly-iii-steps

> Source: @webship-js/firefly-iii-steps 2.0.1 (npm, MIT), https://github.com/webship/firefly-iii-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I plan "200" for the budget "Webship test Food" this period
- Then the budget "Webship test Food" should have "€200.00" planned this period
- Then the planned total of this period should be "€200.00"
- When I put "50" into the piggy bank "Webship test Holiday"
- Then the piggy bank "Webship test Holiday" should have "€50.00" saved
- When I create the rule "Webship test Lunch rule" in the rule group "Webship test Sorting" that sets the category "Webship test Eating out" when the description contains "lunch"
- Then the rule "Webship test Lunch rule" should set the category "Webship test Eating out" when the description contains "lunch"
- When I schedule the recurring withdrawal "Webship test Streaming plan" of "9.99" from "Everyday account" to "Webship test Streaming" every month
- Then the recurring transaction "Webship test Streaming plan" should repeat "Every month on the"
- When I run the "Default financial report" for "Everyday account" over this month
- Then the report should have the "Account balances" panel
- When I export all transactions
- Then the exported file should have the column "description"
- When I follow "Budgets" in the side menu
- Then the page should be titled "Budgets"
- Then the dashboard should show the "Categories" box
- When I create the category "Webship test Groceries"
- When I create the asset account "Webship test Travel fund" with:
- When I try to create the asset account "Webship test No date" with:
- Then the form should be refused with "The opening balance date field is required"
- Then the site should confirm "Stored new category"
- Then the list of categories should show "Webship test Groceries"
- When I delete the category "Webship test Groceries" for good
- Then the asset account "Everyday account" should hold "€1,500.00"
- Given I am a logged in user with the "member" user
- When I log in as "member" with the login form
- When I log in with the email "member@example.com" and the password "Not-the-password-123"
- Then the login should be refused with "These credentials do not match our records."
- When I log out
- Then I should be logged in
- Then I should be logged in as "member"
- Then I should see the sign-in form
- Then I should reach the system settings
- When I sign up as "administrator" on a new site
- When I try to sign up with the email "someone@example.com" and the passwords "Long-enough-password-1" and "Long-enough-password-2"
- Then the sign-up should be refused with "The password confirmation does not match."
- Then new sign-ups should be closed
- When I fill in the welcome form with the bank "Everyday account", a balance of "1500" and savings of "500"
- Then multi-factor authentication should be off for my account
- Then the multi-factor set-up should offer a QR code and a code field
- When I record a withdrawal "Webship test Lunch" of "12.50" from "Everyday account" to "Webship test Corner shop"
- When I record a split withdrawal "Webship test Weekly shop" from "Everyday account" with these parts:
- Then the transaction "Webship test Lunch" should move "€12.50" from "Everyday account" to "Webship test Corner shop"
- Then the transaction "Webship test Weekly shop" should have 2 parts
- Then the transaction "Webship test lunch at work" should be in the category "Webship test Eating out"
- Then the withdrawals of this period should list "Webship test Lunch"
- When I delete the transaction "Webship test Lunch" for good

Cucumber step definitions for the open-source personal finance manager, a pack for webship-js (Playwright and Cucumber): the first account of a new site (sign-up and the welcome form), the sign-in form and its refusals, the owner's system settings, asset, expense and revenue accounts, withdrawals, deposits, transfers and split transactions, budgets and the totals of a period, categories and tags, subscriptions, piggy banks, rules and rule groups, recurring transactions, the reports, the export of the transactions, and the profile's multi-factor authentication screens. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/firefly-iii-steps`
- npm: https://www.npmjs.com/package/@webship-js/firefly-iii-steps
- Source: https://github.com/webship/firefly-iii-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/firefly-iii-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (47)

### When I plan "200" for the budget "Webship test Food" this period

Plan an amount for a budget in the current period, in the "Budgeted" field of its row on the budgets page (the site saves it when the field changes).

```gherkin
When I plan "200" for the budget "Webship test Food" this period
When we plan "75.50" for the budget "Webship test Fun" this period
And I plan "0" for the budget "Webship test Food" this period
When I plan "1000" for the budget "Webship test Rent" this period
Then I plan "120" for the budget "Webship test Food" this period
```

Pattern: `/^(I |we )*plan "([^"]*)" for the budget "([^"]*)" this period$/`

### Then the budget "Webship test Food" should have "€200.00" planned this period

Assert the amount planned for a budget in the current period, as its row on the budgets page shows it.

```gherkin
Then the budget "Webship test Food" should have "€200.00" planned this period
Then the budget "Webship test Fun" should have "€75.50" planned this period
And the budget "Webship test Food" should have "€0.00" planned this period
Then the budget "Webship test Rent" should have "€1,000.00" planned this period
And the budget "Webship test Food" should have "€120.00" planned this period
```

Pattern: `/^the budget "([^"]*)" should have "([^"]*)" planned this period$/`

### Then the planned total of this period should be "€200.00"

Assert a total of the current period on the budgets page: the amount planned for all budgets ("Budgeted"), the amount available, or the amount already spent.

```gherkin
Then the planned total of this period should be "€200.00"
Then the available total of this period should be "€200.00"
And the spent total of this period should be "€0.00"
Then the planned total of this period should be "€0.00"
And the available total of this period should be "€0.00"
```

Pattern: `/^the (planned|available|spent) total of this period should be "([^"]*)"$/`

### When I put "50" into the piggy bank "Webship test Holiday"

Put money into a piggy bank from the account it saves on (the first, when it saves on several), on its "add money" page.

```gherkin
When I put "50" into the piggy bank "Webship test Holiday"
When we put "25.50" into the piggy bank "Webship test Holiday"
And I put "100" into the piggy bank "Webship test New bike"
When I put "10" into the piggy bank "Webship test Gifts"
Then I put "5" into the piggy bank "Webship test Holiday"
```

Pattern: `/^(I |we )*put "([^"]*)" into the piggy bank "([^"]*)"$/`

### Then the piggy bank "Webship test Holiday" should have "€50.00" saved

Assert how much a piggy bank holds, as its page shows it ("Saved so far in total").

```gherkin
Then the piggy bank "Webship test Holiday" should have "€50.00" saved
Then the piggy bank "Webship test Holiday" should have "€0.00" saved
And the piggy bank "Webship test New bike" should have "€100.00" saved
Then the piggy bank "Webship test Gifts" should have "€10.00" saved
And the piggy bank "Webship test Holiday" should have "€75.50" saved
```

Pattern: `/^the piggy bank "([^"]*)" should have "([^"]*)" saved$/`

### When I create the rule "Webship test Lunch rule" in the rule group "Webship test Sorting" that sets the category "Webship test Eating out" when the description contains "lunch"

Make a rule in a rule group that sets a category on a new transaction whose description contains a text ("When a transaction is created").

```gherkin
When I create the rule "Webship test Lunch rule" in the rule group "Webship test Sorting" that sets the category "Webship test Eating out" when the description contains "lunch"
When we create the rule "Webship test Bus rule" in the rule group "Webship test Sorting" that sets the category "Webship test Travel" when the description contains "bus"
And I create the rule "Webship test Rent rule" in the rule group "Webship test Sorting" that sets the category "Webship test Home" when the description contains "rent"
When I create the rule "Webship test Gym rule" in the rule group "Webship test Health" that sets the category "Webship test Sport" when the description contains "gym"
When I create the rule "Webship test Book rule" in the rule group "Webship test Sorting" that sets the category "Webship test Reading" when the description contains "book"
```

Pattern: `/^(I |we )*create the rule "([^"]*)" in the rule group "([^"]*)" that sets the category "([^"]*)" when the description contains "([^"]*)"$/`

### Then the rule "Webship test Lunch rule" should set the category "Webship test Eating out" when the description contains "lunch"

Assert what a rule does, as the rules page reads it: its trigger (the description containing a text) and its action (setting a category).

```gherkin
Then the rule "Webship test Lunch rule" should set the category "Webship test Eating out" when the description contains "lunch"
Then the rule "Webship test Bus rule" should set the category "Webship test Travel" when the description contains "bus"
And the rule "Webship test Rent rule" should set the category "Webship test Home" when the description contains "rent"
Then the rule "Webship test Gym rule" should set the category "Webship test Sport" when the description contains "gym"
And the rule "Webship test Book rule" should set the category "Webship test Reading" when the description contains "book"
```

Pattern: `/^the rule "([^"]*)" should set the category "([^"]*)" when the description contains "([^"]*)"$/`

### When I schedule the recurring withdrawal "Webship test Streaming plan" of "9.99" from "Everyday account" to "Webship test Streaming" every month

Make a recurring withdrawal from an asset account to an expense account that already exists, every month on the day the form offers (tomorrow's day of the month), repeating for ever.

```gherkin
When I schedule the recurring withdrawal "Webship test Streaming plan" of "9.99" from "Everyday account" to "Webship test Streaming" every month
When we schedule the recurring withdrawal "Webship test Gym plan" of "30" from "Everyday account" to "Webship test Gym" every month
And I schedule the recurring withdrawal "Webship test Rent plan" of "750" from "Everyday account" to "Webship test Landlord" every month
When I schedule the recurring withdrawal "Webship test Phone plan" of "15" from "Cash wallet" to "Webship test Phone" every month
When I schedule the recurring withdrawal "Webship test News plan" of "4.50" from "Everyday account" to "Webship test News" every month
```

Pattern: `/^(I |we )*schedule the recurring withdrawal "([^"]*)" of "([^"]*)" from "([^"]*)" to "([^"]*)" every month$/`

### Then the recurring transaction "Webship test Streaming plan" should repeat "Every month on the"

Assert how a recurring transaction repeats, as the list of recurring transactions writes it (a part of the text is enough).

```gherkin
Then the recurring transaction "Webship test Streaming plan" should repeat "Every month on the"
Then the recurring transaction "Webship test Gym plan" should repeat "Every month"
And the recurring transaction "Webship test Rent plan" should repeat "Every month on the"
Then the recurring transaction "Webship test Phone plan" should repeat "Every month"
And the recurring transaction "Webship test News plan" should repeat "day"
```

Pattern: `/^the recurring transaction "([^"]*)" should repeat "([^"]*)"$/`

### When I run the "Default financial report" for "Everyday account" over this month

Run a report of the reports page for accounts over the current month: the report's kind as the list names it, and the accounts (several joined by ";"). Ends on the report.

```gherkin
When I run the "Default financial report" for "Everyday account" over this month
When we run the "Transaction history overview (audit)" for "Everyday account" over this month
And I run the "Default financial report" for "Everyday account;Cash wallet" over this month
When I run the "Default financial report" for "Cash wallet" over this month
When I run the "Transaction history overview (audit)" for "Everyday account;Cash wallet" over this month
```

Pattern: `/^(I |we )*run the "([^"]*)" for "([^"]*)" over this month$/`

### Then the report should have the "Account balances" panel

Assert that the open report has a panel, by its title.

```gherkin
Then the report should have the "Account balances" panel
Then the report should have the "Income vs. expenses" panel
And the report should have the "Budgets" panel
Then the report should have the "Categories" panel
And the report should have the "Subscriptions" panel
```

Pattern: `/^the report should have the "([^"]*)" panel$/`

### When I export all transactions

Export all the transactions of the signed-in account from the export page (a CSV file). The file is kept for the next steps.

```gherkin
When I export all transactions
When we export all transactions
And I export all transactions
Then I export all transactions
When I export all transactions
```

Pattern: `/^(I |we )*export all transactions$/`

### Then the exported file should have the column "description"

Assert what the exported file holds: a column of its first line, or a text in its rows (a transaction's description).

```gherkin
Then the exported file should have the column "description"
Then the exported file should list "Webship test Lunch"
And the exported file should have the column "amount"
Then the exported file should not list "Webship test Nothing"
And the exported file should have the column "source_name"
```

Pattern: `/^the exported file should (have the column|list|not list) "([^"]*)"$/`

### When I follow "Budgets" in the side menu

Follow a link of the side menu, by its text, and wait for its page; or assert that the side menu offers it.

```gherkin
When I follow "Budgets" in the side menu
When we follow "Piggy banks" in the side menu
And I follow "Reports" in the side menu
When I follow "Export data" in the side menu
When I follow "Subscriptions" in the side menu
```

Pattern: `/^(I |we )*follow "([^"]*)" in the side menu$/`

### Then the page should be titled "Budgets"

Assert the heading of the page the browser shows (the title of the page, as in the browser tab, starts with it).

```gherkin
Then the page should be titled "Budgets"
Then the page should be titled "Piggy banks"
And the page should be titled "Reports"
Then the page should be titled "Export data"
Then the page should be titled "Subscriptions"
```

Pattern: `/^the page should be titled "([^"]*)"$/`

### Then the dashboard should show the "Categories" box

Assert that the dashboard shows a box, by its title.

```gherkin
Then the dashboard should show the "Categories" box
Then the dashboard should show the "Expense accounts" box
And the dashboard should show the "Revenue accounts" box
Then the dashboard should show the "Everyday account" box
And the dashboard should show the "Cash wallet" box
```

Pattern: `/^the dashboard should show the "([^"]*)" box$/`

### When I create the category "Webship test Groceries"

Make a record on its form with only its name (or title): an account, a budget, a category, a tag, a rule group. The step fails with the site's own refusal when the form is not taken.

```gherkin
When I create the category "Webship test Groceries"
When we create the budget "Webship test Food"
And I create the tag "Webship test Holiday"
When I create the expense account "Webship test Corner shop"
When I create the rule group "Webship test Sorting"
```

Pattern: `/^(I |we )*create the (asset account|expense account|revenue account|budget|category|tag|subscription|piggy bank|rule group|rule|recurring transaction) "([^"]*)"$/`

### When I create the asset account "Webship test Travel fund" with:

Make a record on its form with its name and the fields of a table (the label of a field as the form shows it, and its value: a text, a number, a date as YYYY-MM-DD, an option of a list by its text — several joined by ";" — or yes/no for a box).

```gherkin
When I create the asset account "Webship test Travel fund" with:
When I create the subscription "Webship test Gym" with:
When we create the piggy bank "Webship test Holiday" with:
And I create the revenue account "Webship test Employer" with:
When I create the category "Webship test Eating out" with:
```

Pattern: `/^(I |we )*create the (asset account|expense account|revenue account|budget|category|tag|subscription|piggy bank|rule group|rule|recurring transaction) "([^"]*)" with:$/`

### When I try to create the asset account "Webship test No date" with:

Send the form of a record with its name and the fields of a table, when the site is expected to refuse it: the refusal is kept for the next step.

```gherkin
When I try to create the asset account "Webship test No date" with:
When we try to create the piggy bank "Webship test No target" with:
And I try to create the subscription "Webship test Odd" with:
When I try to create the asset account "Webship test Empty" with:
When I try to create the subscription "Webship test No amount" with:
```

Pattern: `/^(I |we )*try to create the (asset account|expense account|revenue account|budget|category|tag|subscription|piggy bank|rule group|rule|recurring transaction) "([^"]*)" with:$/`

### Then the form should be refused with "The opening balance date field is required"

Assert the refusal of the last form a scenario tried to send: the site's notice names what is missing or wrong.

```gherkin
Then the form should be refused with "The opening balance date field is required"
Then the form should be refused with "is required when opening balance is present"
And the form should be refused with "There is one error"
Then the form should be refused with "opening balance date"
And the form should be refused with "required"
```

Pattern: `/^the form should be refused with "([^"]*)"$/`

### Then the site should confirm "Stored new category"

Assert the notice the site shows after the last action: "Success! ..." with a text in it.

```gherkin
Then the site should confirm "Stored new category"
Then the site should confirm "Deleted budget \"Webship test Food\""
And the site should confirm "has been created"
Then the site should confirm "Successfully created new transaction"
And the site should confirm "Added €50.00"
```

Pattern: `/^the site should confirm "((?:[^"\\]|\\.)*)"$/`

### Then the list of categories should show "Webship test Groceries"

Assert that the list of a kind shows (or does not show) a record by its name. The lists of accounts and categories are drawn by the page after it loads: the step waits for them.

```gherkin
Then the list of categories should show "Webship test Groceries"
Then the list of asset accounts should show "Everyday account"
And the list of budgets should not show "Webship test Food"
Then the list of piggy banks should show "Webship test Holiday"
Then the list of recurring transactions should not show "Webship test Streaming plan"
```

Pattern: `/^the list of (asset accounts|expense accounts|revenue accounts|budgets|categories|tags|subscriptions|piggy banks|rule groups|rules|recurring transactions) should (show|not show) "([^"]*)"$/`

### When I delete the category "Webship test Groceries" for good

Remove a record of the signed-in account on its delete page, with "Delete permanently". The step fails when the account holds no record of that name.

```gherkin
When I delete the category "Webship test Groceries" for good
When we delete the budget "Webship test Food" for good
And I delete the expense account "Webship test Corner shop" for good
When I delete the rule group "Webship test Sorting" for good
Then I delete the recurring transaction "Webship test Streaming plan" for good
```

Pattern: `/^(I |we )*delete the (asset account|expense account|revenue account|budget|category|tag|subscription|piggy bank|rule group|rule|recurring transaction) "([^"]*)" for good$/`

### Then the asset account "Everyday account" should hold "€1,500.00"

Assert the balance of an account as the list of its kind shows it (the "Current balance" column), written as the site writes it.

```gherkin
Then the asset account "Everyday account" should hold "€1,500.00"
Then the asset account "Webship test Travel fund" should hold "€250.00"
And the asset account "Cash wallet" should hold "€0.00"
Then the expense account "Webship test Corner shop" should hold "€12.50"
And the revenue account "Webship test Employer" should hold "-€1,000.00"
```

Pattern: `/^the (asset account|expense account|revenue account) "([^"]*)" should hold "([^"]*)"$/`

### Given I am a logged in user with the "member" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step signs in through the form.

```gherkin
Given I am a logged in user with the "member" user
Given we are a logged in user with the "administrator" user
Given I am a logged in user with "member"
And I am a logged in user with the "administrator" user
Given I am a logged in user with the "member" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "member" with the login form

Log in through the sign-in form as an account of the users registry, as a person does: a new session, never one taken over. The step fails when the site refuses the login.

```gherkin
When I log in as "member" with the login form
When we log in as "administrator" with the login form
And I log in as "member" with the login form
Given I log in as "administrator" with the login form
When I log in as "member" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in with the email "member@example.com" and the password "Not-the-password-123"

Send the sign-in form with an email address and a password. The step does not expect the login to succeed: assert the outcome with the next step.

```gherkin
When I log in with the email "member@example.com" and the password "Not-the-password-123"
When we log in with the email "nobody@example.com" and the password "Whatever-it-is-1234"
And I log in with the email "administrator@example.com" and the password "wrong-password-0000"
When I log in with the email "member@example.com" and the password "short"
When we log in with the email "no-such-account@example.org" and the password "Nothing-at-all-12345"
```

Pattern: `/^(I |we )*log in with the email "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "These credentials do not match our records."

Assert the refusal the sign-in page shows after a login it did not take.

```gherkin
Then the login should be refused with "These credentials do not match our records."
Then the login should be refused with "do not match our records"
And the login should be refused with "These credentials"
Then the login should be refused with "credentials do not match"
And the login should be refused with "our records."
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### When I log out

Log out as a person does: the "Logout" link of the side menu. The session ends on the server and the browser shows the sign-in form.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Assert that an account is (or is not) signed in: the profile page opens and names its email address (a visitor is sent to the sign-in form).

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And I should not be logged in
Then we should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "member"

Assert which account is signed in, by its handle in the users registry: the profile page names its email address.

```gherkin
Then I should be logged in as "member"
And we should be logged in as "administrator"
Then I should be logged in as "administrator"
And I should be logged in as "member"
Then we should be logged in as "member"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should see the sign-in form

Assert that the browser shows the sign-in form (a page that needs an account sends a visitor there).

```gherkin
Then I should see the sign-in form
Then I should not see the sign-in form
And we should see the sign-in form
And I should not see the sign-in form
Then we should see the sign-in form
```

Pattern: `/^(I |we )*should( not)* see the sign-in form$/`

### Then I should reach the system settings

Open the system settings (the owner's pages of the site) and assert that the signed-in account reaches them, or is sent back to its dashboard (an account without the owner's role).

```gherkin
Then I should reach the system settings
Then I should be kept out of the system settings
And we should reach the system settings
And I should be kept out of the system settings
Then we should be kept out of the system settings
```

Pattern: `/^(I |we )*should (reach|be kept out of) the system settings$/`

### When I sign up as "administrator" on a new site

Sign up the first account of a new site with the email address and the password of an account of the users registry, as its owner does. The site then shows its welcome form. Only on a site with no account yet (the @first-run feature).

```gherkin
When I sign up as "administrator" on a new site
When we sign up as "administrator" on a new site
Given I sign up as "administrator" on a new site
And I sign up as "administrator" on a new site
When I sign up as "administrator" on a new site
```

Pattern: `/^(I |we )*sign up as "([^"]*)" on a new site$/`

### When I try to sign up with the email "someone@example.com" and the passwords "Long-enough-password-1" and "Long-enough-password-2"

Send the sign-up form with an email address and two passwords. The step does not expect the sign-up to succeed: assert the refusal with the next step.

```gherkin
When I try to sign up with the email "someone@example.com" and the passwords "Long-enough-password-1" and "Long-enough-password-2"
When we try to sign up with the email "someone@example.com" and the passwords "short" and "short"
And I try to sign up with the email "visitor@example.org" and the passwords "A-password-of-twenty" and "Another-one-of-twenty"
When I try to sign up with the email "someone@example.com" and the passwords "Too-short-1" and "Too-short-1"
When I try to sign up with the email "new@example.com" and the passwords "Sixteen-chars-ok-1" and "Sixteen-chars-ok-2"
```

Pattern: `/^(I |we )*try to sign up with the email "([^"]*)" and the passwords "([^"]*)" and "([^"]*)"$/`

### Then the sign-up should be refused with "The password confirmation does not match."

Assert the refusal of the last sign-up: the browser's own check (a password shorter than the form allows) or the site's notice.

```gherkin
Then the sign-up should be refused with "The password confirmation does not match."
Then the sign-up should be refused with "16 characters or more"
And the sign-up should be refused with "does not match"
Then the sign-up should be refused with "Please lengthen this text"
And the sign-up should be refused with "confirmation"
```

Pattern: `/^the sign-up should be refused with "([^"]*)"$/`

### Then new sign-ups should be closed

Assert that the site takes no more sign-ups (it has its owner, and its owner has not opened them): the sign-up page says so instead of a form.

```gherkin
Then new sign-ups should be closed
Then new sign-ups should not be closed
And new sign-ups should be closed
But new sign-ups should be closed
Then new sign-ups should be closed
```

Pattern: `/^new sign-ups should( not)* be closed$/`

### When I fill in the welcome form with the bank "Everyday account", a balance of "1500" and savings of "500"

Fill in and send the welcome form a new account sees first: the name of its bank (its first asset account), that account's balance and the balance of the savings account the site makes beside it. Ends on the dashboard.

```gherkin
When I fill in the welcome form with the bank "Everyday account", a balance of "1500" and savings of "500"
When we fill in the welcome form with the bank "Everyday account", a balance of "1500" and savings of "500"
And I fill in the welcome form with the bank "Main bank", a balance of "200.50" and savings of "0"
When I fill in the welcome form with the bank "Everyday account", a balance of "1500" and savings of "500"
Then I fill in the welcome form with the bank "Everyday account", a balance of "1500" and savings of "500"
```

Pattern: `/^(I |we )*fill in the welcome form with the bank "([^"]*)", a balance of "([^"]*)" and savings of "([^"]*)"$/`

### Then multi-factor authentication should be off for my account

Assert whether multi-factor authentication is on for the signed-in account, as its profile's multi-factor page says.

```gherkin
Then multi-factor authentication should be off for my account
Then multi-factor authentication should be on for my account
And multi-factor authentication should be off for my account
But multi-factor authentication should be off for my account
Then multi-factor authentication should be off for my account
```

Pattern: `/^multi-factor authentication should be (on|off) for my account$/`

### Then the multi-factor set-up should offer a QR code and a code field

Open the set-up page of multi-factor authentication from the profile and assert what it offers: the QR code to scan, the secret written out, and the fields for the password and the code. Nothing is saved: multi-factor authentication stays off.

```gherkin
Then the multi-factor set-up should offer a QR code and a code field
And the multi-factor set-up should offer a QR code and a code field
Then the multi-factor set-up should offer a QR code and a code field
But the multi-factor set-up should offer a QR code and a code field
Then the multi-factor set-up should offer a QR code and a code field
```

Pattern: `/^the multi-factor set-up should offer a QR code and a code field$/`

### When I record a withdrawal "Webship test Lunch" of "12.50" from "Everyday account" to "Webship test Corner shop"

Record a withdrawal (from an asset account to an expense account), a deposit (from a revenue account into an asset account) or a transfer (between two asset accounts) on the transaction form, dated today. An account the site does not know yet is made by the site (an expense or a revenue account).

```gherkin
When I record a withdrawal "Webship test Lunch" of "12.50" from "Everyday account" to "Webship test Corner shop"
When we record a deposit "Webship test Salary" of "1000" from "Webship test Employer" to "Everyday account"
And I record a transfer "Webship test Saving up" of "100" from "Everyday account" to "Everyday account savings account"
When I record a withdrawal "Webship test Bus ticket" of "2.80" from "Cash wallet" to "Webship test City buses"
When I record a deposit "Webship test Gift" of "50" from "Webship test Family" to "Cash wallet"
```

Pattern: `/^(I |we )*record a (withdrawal|deposit|transfer) "([^"]*)" of "([^"]*)" from "([^"]*)" to "([^"]*)"$/`

### When I record a split withdrawal "Webship test Weekly shop" from "Everyday account" with these parts:

Record a split withdrawal (one asset account pays several expense accounts) or a split deposit (several revenue accounts pay into one asset account): the title of the whole, and a row per part (description, amount, and the other account: "to" for a withdrawal, "from" for a deposit).

```gherkin
When I record a split withdrawal "Webship test Weekly shop" from "Everyday account" with these parts:
When we record a split deposit "Webship test Side jobs" into "Everyday account" with these parts:
And I record a split withdrawal "Webship test Trip" from "Cash wallet" with these parts:
When I record a split withdrawal "Webship test Bills" from "Everyday account" with these parts:
When I record a split deposit "Webship test Refunds" into "Cash wallet" with these parts:
```

Pattern: `/^(I |we )*record a split (withdrawal|deposit) "([^"]*)" (from|into) "([^"]*)" with these parts:$/`

### Then the transaction "Webship test Lunch" should move "€12.50" from "Everyday account" to "Webship test Corner shop"

Assert what a transaction moves, on its own page: the amount from one account to the other ("Everyday account → -€12.50 → Corner shop"). The sign the site puts before a withdrawal's amount is not part of the check.

```gherkin
Then the transaction "Webship test Lunch" should move "€12.50" from "Everyday account" to "Webship test Corner shop"
Then the transaction "Webship test Salary" should move "€1,000.00" from "Webship test Employer" to "Everyday account"
And the transaction "Webship test Saving up" should move "€100.00" from "Everyday account" to "Everyday account savings account"
Then the transaction "Webship test Bread" should move "€3.20" from "Everyday account" to "Webship test Bakery"
And the transaction "Webship test Milk" should move "€1.80" from "Everyday account" to "Webship test Dairy"
```

Pattern: `/^the transaction "([^"]*)" should move "([^"]*)" from "([^"]*)" to "([^"]*)"$/`

### Then the transaction "Webship test Weekly shop" should have 2 parts

Assert the number of parts of a split transaction, on its own page ("1 / 2", "2 / 2").

```gherkin
Then the transaction "Webship test Weekly shop" should have 2 parts
Then the transaction "Webship test Side jobs" should have 2 parts
And the transaction "Webship test Trip" should have 2 parts
Then the transaction "Webship test Bills" should have 2 parts
Then the transaction "Webship test Lunch" should have 1 part
```

Pattern: `/^the transaction "([^"]*)" should have (\d+) parts?$/`

### Then the transaction "Webship test lunch at work" should be in the category "Webship test Eating out"

Assert the category of a transaction (of each of its parts), as the site keeps it: set on the form, or by a rule when the transaction was recorded.

```gherkin
Then the transaction "Webship test lunch at work" should be in the category "Webship test Eating out"
Then the transaction "Webship test Lunch" should not be in the category "Webship test Eating out"
And the transaction "Webship test Bread" should be in the category "Webship test Groceries"
Then the transaction "Webship test Bus ticket" should not be in the category "Webship test Eating out"
And the transaction "Webship test lunch on Friday" should be in the category "Webship test Eating out"
```

Pattern: `/^the transaction "([^"]*)" should( not)* be in the category "([^"]*)"$/`

### Then the withdrawals of this period should list "Webship test Lunch"

Assert that the list of the withdrawals, the deposits or the transfers of the current period shows (or does not show) a transaction by its description.

```gherkin
Then the withdrawals of this period should list "Webship test Lunch"
Then the deposits of this period should list "Webship test Salary"
And the transfers of this period should list "Webship test Saving up"
Then the withdrawals of this period should not list "Webship test Lunch"
And the deposits of this period should not list "Webship test Salary"
```

Pattern: `/^the (withdrawals|deposits|transfers) of this period should( not)* list "([^"]*)"$/`

### When I delete the transaction "Webship test Lunch" for good

Remove a transaction (all its parts) on its delete page, with "Delete permanently". The accounts the site made for it stay: delete them too.

```gherkin
When I delete the transaction "Webship test Lunch" for good
When we delete the transaction "Webship test Weekly shop" for good
And I delete the transaction "Webship test Salary" for good
Then I delete the transaction "Webship test Saving up" for good
When I delete the transaction "Webship test lunch at work" for good
```

Pattern: `/^(I |we )*delete the transaction "([^"]*)" for good$/`
