# @webship-js/actual-budget-steps

> Source: @webship-js/actual-budget-steps 2.0.0 (npm, MIT), https://github.com/webship/actual-budget-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I add the account "Holiday Fund" with a balance of "250.00"
- When I open the account "Everyday Checking"
- Then the account "Everyday Checking" should have a balance of "4,239.30"
- Then the "All accounts" total should be "24,267.30"
- When I close the account "Holiday Fund" moving its balance to "Everyday Checking"
- Then the account "Old Wallet" should be closed
- When I budget "300.00" for the category "Groceries"
- Then the category "Groceries" should have "400.00" budgeted
- Then the amount to budget should be "0.00"
- When I go to the next month of the budget
- Then the budget should show this month
- When I turn on the overspending rollover of the category "Dining Out"
- Then the category "Dining Out" should roll over overspending
- When I add the category group "Hobbies"
- When I add the category "Pets" to the group "Everyday"
- When I rename the category "Hobbies" to "Crafts"
- When I remove the category "Paints" from the budget
- Then the budget should list the category "Pets" in the group "Everyday"
- When I switch to the "Reports" page
- Then the reports page should show the "Net Worth" card
- Then the "Net Worth" report card should show "24,267.30"
- When I open the "Net Worth" report from its card
- Then the report should show "Net worth:"
- When I choose "1.000,33" for the formatting option "Number format"
- Then the formatting option "Number format" should be "1.000,33"
- Then the settings should show the "Formatting" section
- Then the payees list should show "Corner Grocer"
- When I rename the payee "Corner Shop" to "Corner Grocer"
- Then the payee "City Transit" should have 1 rule
- When I add a rule setting the category to "Transport" when the payee is "City Transit"
- Then the rules list should show a rule "payee is City Transit" that does "set category to Transport"
- When I add a schedule "Gym" paying "35.00" to "Fit Club" from the account "Everyday Checking"
- Then the schedules list should show a schedule:
- Given I sign in to the budget server as "administrator"
- When I sign in to the budget server with the password "not-the-password"
- Then the sign-in should be refused with "Invalid password"
- When I sign out of the budget server
- Then I should be on the sign-in page of the budget server
- When I open the budget file "Household Sample"
- When I start a new budget file "Scratch Budget"
- Then the open budget file should be "Household Sample"
- Then the budget files list should show "Household Sample"
- When I go back to the budget files list
- When I add a transaction:
- When I add a split transaction:
- Then the account should list a transaction:
- Then the account should not list a transaction with the payee "Corner Grocer"
- When I change the notes of the transaction with the payee "Corner Grocer" to "Weekly shop and milk"
- When I categorise the transaction with the payee "Corner Grocer" as "Groceries"
- Then the transaction with the payee "Corner Grocer" should be split into:
- When I mark the transaction with the payee "Corner Grocer" as cleared
- Then the transaction with the payee "Corner Grocer" should be cleared
- When I reconcile the account with a bank balance of "1,095.50"
- Then the account should be all reconciled
- When I lock the reconciled transactions
- When I import the file "tests/fixtures/bank-statement.csv" into the account
- Then the budget should report 2 uncategorized transactions

Cucumber step definitions for the Actual Budget personal finance app, a plugin for webship-js (Playwright and Cucumber): signing in to the budget server, opening and making budget files, accounts (add, close), transactions (add, edit, split, categorise, reconcile, import a CSV or OFX file), the budget page (assign to a category, carry over, the amount to budget), categories and groups, payees and rules, schedules, the reports and the settings.

- Install: `npm install --save-dev @webship-js/actual-budget-steps`
- npm: https://www.npmjs.com/package/@webship-js/actual-budget-steps
- Source: https://github.com/webship/actual-budget-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/actual-budget-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (57)

### When I add the account "Holiday Fund" with a balance of "250.00"

Adds an account to the open budget ("Add account", "Create a local account") with its starting balance, and waits for its page. "off-budget" ticks "Off budget" (investments, loans: tracked, not budgeted).

```gherkin
When I add the account "Holiday Fund" with a balance of "250.00"
And I add the off-budget account "Pension" with a balance of "8,000.00"
When we add the account "Everyday Checking" with a balance of "1500"
Given I add the account "Cash" with a balance of "0"
When we add the off-budget account "Car Loan" with a balance of "-4,500.00"
```

Pattern: `/^(?:I |we )*add the (off-budget )?account "([^"]*)" with a balance of "([^"]*)"$/`

### When I open the account "Everyday Checking"

Opens an account from the sidebar (a closed one from "Closed accounts") and waits for its transactions.

```gherkin
When I open the account "Everyday Checking"
And I open the account "Travel Card"
When we open the account "Old Wallet"
Given I open the account "Rainy Day Savings"
When we open the account "Home Investment"
```

Pattern: `/^(?:I |we )*open the account "([^"]*)"$/`

### Then the account "Everyday Checking" should have a balance of "4,239.30"

Checks the balance of an account, as the sidebar shows it.

```gherkin
Then the account "Everyday Checking" should have a balance of "4,239.30"
And the account "Holiday Fund" should have a balance of "250.00"
Then the account "Travel Card" should have a balance of "-459.15"
But the account "Old Wallet" should have a balance of "0.00"
And the account "Rainy Day Savings" should have a balance of "5150"
```

Pattern: `/^the account "([^"]*)" should have a balance of "([^"]*)"$/`

### Then the "All accounts" total should be "24,267.30"

Checks a total of the sidebar: "All accounts", "On budget" or "Off budget".

```gherkin
Then the "All accounts" total should be "24,267.30"
And the "On budget" total should be "12,267.30"
Then the "Off budget" total should be "12,000.00"
But the "All accounts" total should be "0.00"
And the "On budget" total should be "1250"
```

Pattern: `/^the "(All accounts|On budget|Off budget)" total should be "([^"]*)"$/`

### When I close the account "Holiday Fund" moving its balance to "Everyday Checking"

Closes an account (its menu's "Close account"). An account with money in it moves its balance to another account, named with "moving its balance to".

```gherkin
When I close the account "Holiday Fund" moving its balance to "Everyday Checking"
When I close the account "Old Card"
And we close the account "Spare Savings" moving its balance to "Rainy Day Savings"
When we close the account "Cash"
Then I close the account "Travel Fund" moving its balance to "Everyday Checking"
```

Pattern: `/^(?:I |we )*close the account "([^"]*)"(?: moving its balance to "([^"]*)")?$/`

### Then the account "Old Wallet" should be closed

Checks whether an account is closed: listed under "Closed accounts" of the sidebar, or among the open ones.

```gherkin
Then the account "Old Wallet" should be closed
And the account "Everyday Checking" should be open
Then the account "Holiday Fund" should be closed
But the account "Travel Card" should be open
And the account "Spare Savings" should be closed
```

Pattern: `/^the account "([^"]*)" should be (closed|open)$/`

### When I budget "300.00" for the category "Groceries"

Assigns money to a category in the month the budget page shows: its "Budgeted" cell, the amount typed, Enter.

```gherkin
When I budget "300.00" for the category "Groceries"
And I budget "60" for the category "Dining Out"
When we budget "1,200.00" for the category "Rent"
When I budget "0" for the category "Hobbies"
And we budget "150.00" for the category "Utilities"
```

Pattern: `/^(?:I |we )*budget "([^"]*)" for the category "([^"]*)"$/`

### Then the category "Groceries" should have "400.00" budgeted

Checks the budgeted, spent or balance amount of a category in the month the budget page shows.

```gherkin
Then the category "Groceries" should have "400.00" budgeted
And the category "Groceries" should have "-150.55" spent
Then the category "Groceries" should have "249.45" as balance
But the category "Dining Out" should have "-42.75" as balance
And the category "Rent" should have "1,200.00" budgeted
```

Pattern: `/^the category "([^"]*)" should have "([^"]*)" (budgeted|spent|as balance)$/`

### Then the amount to budget should be "0.00"

Checks the amount left to budget in the month the budget page shows ("To Budget"); a negative amount is the month's "Overbudgeted" amount.

```gherkin
Then the amount to budget should be "0.00"
And the amount to budget should be "1,450.00"
Then the amount to budget should be "-300.00"
But the amount to budget should be "3,200.00"
And the amount to budget should be "250"
```

Pattern: `/^the amount to budget should be "([^"]*)"$/`

### When I go to the next month of the budget

Moves the budget page to the next or the previous month (the arrows of the month bar), or back to this month.

```gherkin
When I go to the next month of the budget
And I go to the previous month of the budget
When we go to the next month of the budget
When I go to this month of the budget
And we go to the previous month of the budget
```

Pattern: `/^(?:I |we )*go to (the next|the previous|this) month of the budget$/`

### Then the budget should show this month

Checks the month the budget page shows: this month, next month or last month (counted from today), or a month written YYYY-MM.

```gherkin
Then the budget should show this month
And the budget should show next month
Then the budget should show last month
Then the budget should show the month "2027-01"
But the budget should show the month "2026-12"
```

Pattern: `/^the budget should show (?:(this|next|last) month|the month "(\d{4}-\d{2})")$/`

### When I turn on the overspending rollover of the category "Dining Out"

Turns the rollover of a category's overspending on or off in the month the page shows (the balance menu's "Rollover overspending" / "Remove overspending rollover"): with it on, an overspent balance carries over to next month instead of coming out of next month's amount to budget.

```gherkin
When I turn on the overspending rollover of the category "Dining Out"
And I turn off the overspending rollover of the category "Dining Out"
When we turn on the overspending rollover of the category "Groceries"
When we turn off the overspending rollover of the category "Hobbies"
Given I turn on the overspending rollover of the category "Transport"
```

Pattern: `/^(?:I |we )*turn (on|off) the overspending rollover of the category "([^"]*)"$/`

### Then the category "Dining Out" should roll over overspending

Checks whether a category rolls its overspending over in the month the page shows (its balance menu offers to remove the rollover when it is on).

```gherkin
Then the category "Dining Out" should roll over overspending
And the category "Groceries" should not roll over overspending
Then the category "Transport" should roll over overspending
But the category "Rent" should not roll over overspending
And the category "Hobbies" should not roll over overspending
```

Pattern: `/^the category "([^"]*)" should (roll|not roll) over overspending$/`

### When I add the category group "Hobbies"

Adds a category group to the budget ("Add group", its name, Enter).

```gherkin
When I add the category group "Hobbies"
And we add the category group "Pets"
When I add the category group "Holidays"
Given we add the category group "Car"
When I add the category group "Giving"
```

Pattern: `/^(?:I |we )*add the category group "([^"]*)"$/`

### When I add the category "Pets" to the group "Everyday"

Adds a category to a category group (the group's "Add category" button, the name, Enter).

```gherkin
When I add the category "Pets" to the group "Everyday"
And we add the category "Gym" to the group "Fun"
When I add the category "Paints" to the group "Hobbies"
Given we add the category "Insurance" to the group "Home"
When I add the category "Gifts" to the group "Usual Expenses"
```

Pattern: `/^(?:I |we )*add the category "([^"]*)" to the group "([^"]*)"$/`

### When I rename the category "Hobbies" to "Crafts"

Renames a category or a category group (its menu's "Rename": right-click on its name).

```gherkin
When I rename the category "Hobbies" to "Crafts"
And I rename the category group "Fun" to "Leisure"
When we rename the category "Dining Out" to "Eating Out"
When we rename the category group "Everyday" to "Day to Day"
Given I rename the category "Transport" to "Travel"
```

Pattern: `/^(?:I |we )*rename the category (group )?"([^"]*)" to "([^"]*)"$/`

### When I remove the category "Paints" from the budget

Deletes a category or a category group (its menu's "Delete"). A category with transactions asks where they go: the step stops there, as the choice is the scenario's.

```gherkin
When I remove the category "Paints" from the budget
And I remove the category group "Hobbies" from the budget
When we remove the category "Gym" from the budget
When we remove the category group "Pets" from the budget
Given I remove the category "Gifts" from the budget
```

Pattern: `/^(?:I |we )*remove the category (group )?"([^"]*)" from the budget$/`

### Then the budget should list the category "Pets" in the group "Everyday"

Checks that the budget lists a category (in a group, when named), a category group, or not.

```gherkin
Then the budget should list the category "Pets" in the group "Everyday"
And the budget should not list the category "Paints"
Then the budget should list the category group "Hobbies"
But the budget should not list the category group "Pets"
And the budget should list the category "Groceries"
```

Pattern: `/^the budget should (list|not list) the category (group )?"([^"]*)"(?: in the group "([^"]*)")?$/`

### When I switch to the "Reports" page

Opens a page of the open budget: Budget, Reports, Schedules or Settings (the sidebar), or a section of Settings (General, Payees, Tags, Rules, Bank Sync, Advanced, Experimental).

```gherkin
When I switch to the "Reports" page
And I switch to the "Budget" page
When we switch to the "Schedules" page
When I switch to the "Payees" page
And we switch to the "Rules" page
```

Pattern: `/^(?:I |we )*switch to the "([^"]*)" page$/`

### Then the reports page should show the "Net Worth" card

Checks that the reports page (the dashboard) shows a card, by its title.

```gherkin
Then the reports page should show the "Net Worth" card
And the reports page should show the "Cash Flow" card
Then the reports page should show the "Budget Overview" card
But the reports page should show the "Total Income (YTD)" card
And the reports page should show the "This Month" card
```

Pattern: `/^the reports page should show the "([^"]*)" card$/`

### Then the "Net Worth" report card should show "24,267.30"

Checks a value a card of the reports page shows (the amount of the "Net Worth" card, the change of "Cash Flow").

```gherkin
Then the "Net Worth" report card should show "24,267.30"
And the "Cash Flow" report card should show "+1,661.30"
Then the "Net Worth" report card should show "9,500.00"
But the "Total Income (YTD)" report card should show "3,200.00"
And the "Net Worth" report card should show "1,000.00"
```

Pattern: `/^the "([^"]*)" report card should show "([^"]*)"$/`

### When I open the "Net Worth" report from its card

Opens a report from its card on the reports page, and waits for the report.

```gherkin
When I open the "Net Worth" report from its card
And I open the "Cash Flow" report from its card
When we open the "Net Worth" report from its card
Given I open the "Cash Flow" report from its card
When we open the "Cash Flow" report from its card
```

Pattern: `/^(?:I |we )*open the "([^"]*)" report from its card$/`

### Then the report should show "Net worth:"

Checks a text the open report shows (its totals and its labels: "Net worth:", "Income:", an amount).

```gherkin
Then the report should show "Net worth:"
And the report should show "Income:"
Then the report should show "24,267.30"
But the report should show "Expenses:"
And the report should show "Transfers:"
```

Pattern: `/^the report should show "([^"]*)"$/`

### When I choose "1.000,33" for the formatting option "Number format"

Sets a formatting setting of the budget (Settings, General, "Formatting"): the number format, the date format, the first day of the week, by the choice its menu shows.

```gherkin
When I choose "1.000,33" for the formatting option "Number format"
And I choose "DD/MM/YYYY" for the formatting option "Date format"
When we choose "Monday" for the formatting option "First day of the week"
When I choose "1,000.33" for the formatting option "Number format"
Given we choose "YYYY-MM-DD" for the formatting option "Date format"
```

Pattern: `/^(?:I |we )*choose "([^"]*)" for the formatting option "([^"]*)"$/`

### Then the formatting option "Number format" should be "1.000,33"

Checks the value of a formatting setting (Settings, General).

```gherkin
Then the formatting option "Number format" should be "1.000,33"
And the formatting option "Date format" should be "MM/DD/YYYY"
Then the formatting option "First day of the week" should be "Sunday"
But the formatting option "Number format" should be "1,000.33"
And the formatting option "Date format" should be "DD/MM/YYYY"
```

Pattern: `/^the formatting option "([^"]*)" should be "([^"]*)"$/`

### Then the settings should show the "Formatting" section

Checks that the settings show a section, by its heading (Settings, General: "About", "Themes", "Formatting", "Language"; Advanced: "Budget type", "Encryption", "Export").

```gherkin
Then the settings should show the "Formatting" section
And the settings should show the "Themes" section
Then the settings should show the "About" section
But the settings should show the "Language" section
And the settings should show the "Sidebar" section
```

Pattern: `/^the settings should show the "([^"]*)" section$/`

### Then the payees list should show "Corner Grocer"

Checks the payees list of the budget (Settings, "Payees").

```gherkin
Then the payees list should show "Corner Grocer"
And the payees list should not show "Corner Shop"
Then the payees list should show "Maple Lettings"
But the payees list should not show "Example Bakery"
And the payees list should show "Transfer: Everyday Checking"
```

Pattern: `/^the payees list should (show|not show) "([^"]*)"$/`

### When I rename the payee "Corner Shop" to "Corner Grocer"

Renames a payee in the payees list (a click on its name, the new name, Enter). Every transaction of the payee follows.

```gherkin
When I rename the payee "Corner Shop" to "Corner Grocer"
And we rename the payee "Harbor Cafe" to "Harbour Cafe"
When I rename the payee "Example Payroll" to "Example Employer"
Given we rename the payee "Market Stall" to "Farmers Market"
When I rename the payee "City Transit" to "City Buses"
```

Pattern: `/^(?:I |we )*rename the payee "([^"]*)" to "([^"]*)"$/`

### Then the payee "City Transit" should have 1 rule

Checks how many rules a payee has, as the payees list says ("1 associated rule", or "Create rule" for none).

```gherkin
Then the payee "City Transit" should have 1 rule
And the payee "Corner Grocer" should have no rules
Then the payee "Maple Lettings" should have 1 rule
But the payee "Harbor Cafe" should have no rules
And the payee "Fit Club" should have 2 rules
```

Pattern: `/^the payee "([^"]*)" should have (no|\d+) rules?$/`

### When I add a rule setting the category to "Transport" when the payee is "City Transit"

Adds a rule (Rules, "Add new rule"): when a field of a transaction matches (one condition), set a field (one action). Fields and operators are the dialog's own words ("payee", "notes", "category", "is", "contains").

```gherkin
When I add a rule setting the category to "Transport" when the payee is "City Transit"
And I add a rule setting the category to "Groceries" when the payee contains "Grocer"
When we add a rule setting the notes to "Travel pass" when the payee is "City Transit"
When I add a rule setting the category to "Dining Out" when the notes contains "Lunch"
Given we add a rule setting the category to "Utilities" when the payee is "Bright Power Co"
```

Pattern: `/^(?:I |we )*add a rule setting the (\w+) to "([^"]*)" when the (\w+) (is|is not|contains|does not contain|matches|is one of) "([^"]*)"$/`

### Then the rules list should show a rule "payee is City Transit" that does "set category to Transport"

Checks that the rules list shows a rule: its conditions and its actions as the list words them ("payee is City Transit", "set category to Transport"), each part found in the line.

```gherkin
Then the rules list should show a rule "payee is City Transit" that does "set category to Transport"
And the rules list should show a rule "payee is Maple Lettings" that does "link schedule"
Then the rules list should show a rule "notes contains Lunch" that does "set category to Dining Out"
But the rules list should show a rule "payee contains Grocer" that does "set category to Groceries"
And the rules list should show a rule "payee is Bright Power Co" that does "set category to Utilities"
```

Pattern: `/^the rules list should show a rule "([^"]*)" that does "([^"]*)"$/`

### When I add a schedule "Gym" paying "35.00" to "Fit Club" from the account "Everyday Checking"

Adds a schedule (Schedules, "Add new schedule"): its name, its payee, the amount paid and the account it is paid from, repeating every month from today (the dialog's default).

```gherkin
When I add a schedule "Gym" paying "35.00" to "Fit Club" from the account "Everyday Checking"
And we add a schedule "Phone" paying "20.00" to "Example Mobile" from the account "Travel Card"
When I add a schedule "Rent" paying "1,200.00" to "Maple Lettings" from the account "Everyday Checking"
Given we add a schedule "Insurance" paying "48.10" to "Example Insurer" from the account "Everyday Checking"
When I add a schedule "Streaming" paying "9.99" to "Example Films" from the account "Travel Card"
```

Pattern: `/^(?:I |we )*add a schedule "([^"]*)" paying "([^"]*)" to "([^"]*)" from the account "([^"]*)"$/`

### Then the schedules list should show a schedule:

Checks that the schedules list shows a schedule with these fields (a table of fields and values: name, payee, account, date, status, amount; the others may be anything).

```gherkin
Then the schedules list should show a schedule:
And the schedules list should show a schedule:
Then the schedules list should show a schedule:
But the schedules list should show a schedule:
And the schedules list should show a schedule:
```

Pattern: `/^the schedules list should show a schedule:$/`

### Given I sign in to the budget server as "administrator"

Signs in to the budget server with the password of an account of cucumber.js (worldParameters.users), and waits for the app: the budget files list, or the first-run welcome when the server holds no file yet.

```gherkin
Given I sign in to the budget server as "administrator"
When I sign in to the budget server as "administrator"
Given we sign in to the budget server as "administrator"
When we sign in to the budget server as "owner"
And I sign in to the budget server as "treasurer"
```

Pattern: `/^(?:I |we )*sign in to the budget server as "([^"]*)"$/`

### When I sign in to the budget server with the password "not-the-password"

Types a password on the sign-in page and sends it, without waiting for the app (a wrong one is refused there).

```gherkin
When I sign in to the budget server with the password "not-the-password"
When we sign in to the budget server with the password "wrong"
And I sign in to the budget server with the password "123456"
When I sign in to the budget server with the password ""
Given we sign in to the budget server with the password "guess"
```

Pattern: `/^(?:I |we )*sign in to the budget server with the password "([^"]*)"$/`

### Then the sign-in should be refused with "Invalid password"

Checks that the sign-in page refused the password, with the message it shows ("Invalid password").

```gherkin
Then the sign-in should be refused with "Invalid password"
And the sign-in should be refused with "Invalid password"
Then the sign-in should be refused with "invalid"
But the sign-in should be refused with "Invalid password"
Then the sign-in should be refused with "password"
```

Pattern: `/^the sign-in should be refused with "([^"]*)"$/`

### When I sign out of the budget server

Signs out of the budget server (the server menu of the top bar: "Sign out") and waits for the sign-in page.

```gherkin
When I sign out of the budget server
And we sign out of the budget server
Then I sign out of the budget server
When we sign out of the budget server
Given I sign out of the budget server
```

Pattern: `/^(?:I |we )*sign out of the budget server$/`

### Then I should be on the sign-in page of the budget server

Checks that the sign-in page shows (its "Password" box and "Sign in" button): signed out.

```gherkin
Then I should be on the sign-in page of the budget server
And I should be on the sign-in page of the budget server
Then we should be on the sign-in page of the budget server
But I should be on the sign-in page of the budget server
And we should be on the sign-in page of the budget server
```

Pattern: `/^(?:I |we )*should be on the sign-in page of the budget server$/`

### When I open the budget file "Household Sample"

Opens a budget file from the budget files list (the list of the server, or "Switch file" of the budget menu when a budget is open) and waits for its budget page.

```gherkin
When I open the budget file "Household Sample"
Given I open the budget file "Household Sample"
When we open the budget file "Family Budget"
And I open the budget file "Club Treasury"
Given we open the budget file "Household Sample"
```

Pattern: `/^(?:I |we )*open the budget file "([^"]*)"$/`

### When I start a new budget file "Scratch Budget"

Starts a new, empty budget file on the server ("Create new file", or "Start budgeting" on a server with no file yet) and names it. The file is deleted from the server after the scenario.

```gherkin
When I start a new budget file "Scratch Budget"
Given I start a new budget file "Scratch Budget"
When we start a new budget file "Trip Planning"
And I start a new budget file "Reconcile Practice"
Given we start a new budget file "Import Practice"
```

Pattern: `/^(?:I |we )*start a new budget file "([^"]*)"$/`

### Then the open budget file should be "Household Sample"

Checks the name of the open budget (the budget menu at the top of the sidebar).

```gherkin
Then the open budget file should be "Household Sample"
And the open budget file should be "Scratch Budget"
Then the open budget file should be "Trip Planning"
But the open budget file should be "Family Budget"
And the open budget file should be "Club Treasury"
```

Pattern: `/^the open budget file should be "([^"]*)"$/`

### Then the budget files list should show "Household Sample"

Checks the budget files list of the server (opened through "Switch file" when a budget is open).

```gherkin
Then the budget files list should show "Household Sample"
And the budget files list should not show "Scratch Budget"
Then the budget files list should show "Trip Planning"
But the budget files list should not show "Old Budget"
And the budget files list should show "Household Sample"
```

Pattern: `/^the budget files list should (show|not show) "([^"]*)"$/`

### When I go back to the budget files list

Goes back to the budget files list from an open budget (the budget menu's "Switch file").

```gherkin
When I go back to the budget files list
And we go back to the budget files list
Then I go back to the budget files list
When we go back to the budget files list
Given I go back to the budget files list
```

Pattern: `/^(?:I |we )*go back to the budget files list$/`

### When I add a transaction:

Adds a transaction to the open account ("Add New"): a table of fields and values (date, payee, notes, category, payment, deposit). A new payee is made as it is typed; the date is today when none is given.

```gherkin
When I add a transaction:
And I add a transaction:
When we add a transaction:
Given I add a transaction:
Then we add a transaction:
```

Pattern: `/^(?:I |we )*add a transaction:$/`

### When I add a split transaction:

Adds a split transaction to the open account: the first line of the table is the transaction (date, payee, notes, payment or deposit), each next line a part of it with its category and amount. The parts must add up to the transaction.

```gherkin
When I add a split transaction:
And I add a split transaction:
When we add a split transaction:
Given I add a split transaction:
Then we add a split transaction:
```

Pattern: `/^(?:I |we )*add a split transaction:$/`

### Then the account should list a transaction:

Checks that the open account lists a transaction with these fields (a table of fields and values; the others may be anything). Amounts are compared as numbers.

```gherkin
Then the account should list a transaction:
And the account should list a transaction:
Then the account should list a transaction:
But the account should list a transaction:
And the account should list a transaction:
```

Pattern: `/^the account should list a transaction:$/`

### Then the account should not list a transaction with the payee "Corner Grocer"

Checks that the open account lists no transaction with a payee.

```gherkin
Then the account should not list a transaction with the payee "Corner Grocer"
And the account should not list a transaction with the payee "Walk Bakery"
Then the account should not list a transaction with the payee "Gym"
But the account should not list a transaction with the payee "Harbor Cafe"
And the account should not list a transaction with the payee "Example Refund"
```

Pattern: `/^the account should not list a transaction with the payee "([^"]*)"$/`

### When I change the notes of the transaction with the payee "Corner Grocer" to "Weekly shop and milk"

Changes a field of the newest transaction with a payee (date, payee, notes, category, payment or deposit): a click on the cell, the new value typed, Tab to leave it.

```gherkin
When I change the notes of the transaction with the payee "Corner Grocer" to "Weekly shop and milk"
And I change the payment of the transaction with the payee "Harbor Cafe" to "45.00"
When we change the date of the transaction with the payee "City Transit" to "12/01/2026"
When I change the payee of the transaction with the payee "Corner Shop" to "Corner Grocer"
And we change the deposit of the transaction with the payee "Example Payroll" to "3,300.00"
```

Pattern: `/^(?:I |we )*change the (date|payee|notes|category|payment|deposit) of the transaction with the payee "([^"]*)" to "([^"]*)"$/`

### When I categorise the transaction with the payee "Corner Grocer" as "Groceries"

Categorises the newest transaction with a payee: picks a category in its category cell.

```gherkin
When I categorise the transaction with the payee "Corner Grocer" as "Groceries"
And we categorise the transaction with the payee "Walk Florist" as "Hobbies"
When I categorize the transaction with the payee "Example Refund" as "Income"
When we categorize the transaction with the payee "Harbor Cafe" as "Dining Out"
And I categorise the transaction with the payee "City Transit" as "Transport"
```

Pattern: `/^(?:I |we )*categori[sz]e the transaction with the payee "([^"]*)" as "([^"]*)"$/`

### Then the transaction with the payee "Corner Grocer" should be split into:

Checks the parts of the newest split transaction with a payee: a table of category and payment (or deposit), one line per part, in the order the list shows them.

```gherkin
Then the transaction with the payee "Corner Grocer" should be split into:
And the transaction with the payee "Market Stall" should be split into:
Then the transaction with the payee "Example Payroll" should be split into:
But the transaction with the payee "Harbor Cafe" should be split into:
And the transaction with the payee "Department Store" should be split into:
```

Pattern: `/^the transaction with the payee "([^"]*)" should be split into:$/`

### When I mark the transaction with the payee "Corner Grocer" as cleared

Marks the newest transaction with a payee as cleared, or not (the ✓ column): a click on its mark.

```gherkin
When I mark the transaction with the payee "Corner Grocer" as cleared
And I mark the transaction with the payee "Harbor Cafe" as not cleared
When we mark the transaction with the payee "City Transit" as cleared
Given I mark the transaction with the payee "Example Payroll" as cleared
Then we mark the transaction with the payee "Walk Bakery" as not cleared
```

Pattern: `/^(?:I |we )*mark the transaction with the payee "([^"]*)" as (cleared|not cleared)$/`

### Then the transaction with the payee "Corner Grocer" should be cleared

Checks whether the newest transaction with a payee is cleared (the green mark of the ✓ column), not cleared, or reconciled (the lock of a locked reconciliation).

```gherkin
Then the transaction with the payee "Corner Grocer" should be cleared
And the transaction with the payee "Harbor Cafe" should be not cleared
Then the transaction with the payee "Walk Bakery" should be reconciled
But the transaction with the payee "City Transit" should be not cleared
And the transaction with the payee "Example Payroll" should be cleared
```

Pattern: `/^the transaction with the payee "([^"]*)" should be (cleared|not cleared|reconciled)$/`

### When I reconcile the account with a bank balance of "1,095.50"

Starts reconciling the open account with the balance the bank shows ("Reconcile"): the app compares it with the account's cleared balance.

```gherkin
When I reconcile the account with a bank balance of "1,095.50"
And we reconcile the account with a bank balance of "1000"
When I reconcile the account with a bank balance of "2,400.00"
Given I reconcile the account with a bank balance of "0.00"
When we reconcile the account with a bank balance of "-350.00"
```

Pattern: `/^(?:I |we )*reconcile the account with a bank balance of "([^"]*)"$/`

### Then the account should be all reconciled

Checks the reconciliation: "all reconciled" (the cleared balance matches the bank's), or off by an amount (the cleared balance needs that much to match).

```gherkin
Then the account should be all reconciled
Then the reconciliation should be off by "-95.50"
And the account should be all reconciled
But the reconciliation should be off by "100.00"
Then the reconciliation should be off by "4.50"
```

Pattern: `/^(?:the account should be all reconciled|the reconciliation should be off by "([^"]*)")$/`

### When I lock the reconciled transactions

Ends the reconciliation: "Lock transactions" when all is reconciled (the cleared transactions are locked), or "Exit reconciliation" to leave it as it is.

```gherkin
When I lock the reconciled transactions
When I exit the reconciliation
And we lock the reconciled transactions
And we exit the reconciliation
Then I lock the reconciled transactions
```

Pattern: `/^(?:I |we )*(lock the reconciled transactions|exit the reconciliation)$/`

### When I import the file "tests/fixtures/bank-statement.csv" into the account

Imports a file of the bank into the open account ("Import": CSV, OFX, QFX or QIF), with the import dialog's own reading of it, and checks how many transactions it offered when a number is given.

```gherkin
When I import the file "tests/fixtures/bank-statement.csv" into the account
And I import the file "tests/fixtures/bank-statement.ofx" into the account
When we import 3 transactions from the file "tests/fixtures/bank-statement.csv" into the account
When I import 2 transactions from the file "bank-statement.ofx" into the account
Given we import the file "bank-statement.qif" into the account
```

Pattern: `/^(?:I |we )*import (?:(\d+) transactions? from )?the file "([^"]*)" into the account$/`

### Then the budget should report 2 uncategorized transactions

Checks the count of uncategorised transactions the top bar reports ("2 uncategorized transactions"), or that it reports none.

```gherkin
Then the budget should report 2 uncategorized transactions
And the budget should report 1 uncategorized transaction
Then the budget should report no uncategorized transactions
But the budget should report no uncategorized transactions
Then the budget should report 4 uncategorized transactions
```

Pattern: `/^the budget should report (no|\d+) uncategori[sz]ed transactions?$/`
