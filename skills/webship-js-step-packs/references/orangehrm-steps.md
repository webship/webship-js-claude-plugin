# @webship-js/orangehrm-steps

> Source: @webship-js/orangehrm-steps 2.0.1 (npm, MIT), https://github.com/webship/orangehrm-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I enter "0042" in the "Employee Id" field
- When I choose "Webship Annual" in the "Leave Type" field
- Then the "Employee Id" field should show "0042"
- When I check the "Female" option
- Then the "First Name" field should show the error "Required"
- Then I should see the notice "Successfully Saved"
- When I press "Save" in the "Personal Details" section
- When I confirm the deletion
- Then the list should have a row with:
- Then the list should count 1 record
- When I press "Approve" in the row "Emma Employee"
- When I delete the row "Webship Test Nora Quill"
- When I open the row "Webship Test Nora Quill"
- When I search the employee list for "Lina Hart"
- When I search the directory for "Emma Employee"
- Then the directory should show "Emma Employee"
- When I add the employee "Webship Test Nora Quill"
- When I apply for "Webship Annual" leave from "[relative:+7 days#YYYY-MM-DD]" to "[relative:+8 days#YYYY-MM-DD]"
- Then the leave balance should be "12.00 Day(s)"
- When I log "8:00" hours on "Mon" for the project "Payroll Revamp" and the activity "Development"
- When I remove the timesheet row "Payroll Revamp"
- Then the timesheet should show "08:00" on "Mon" for "Payroll Revamp"
- When I open the timesheet of "Emma Employee"
- Then the page should show the status "Submitted"
- Given I log in as "administrator"
- When I try to log in with the username "employee" and the password "wrong-password"
- Then the sign-in should be refused with "Invalid credentials"
- When I log out
- Then I should be logged in as "employee"
- When I open the menu "PIM" > "Employee List"
- Then the main menu should offer "Admin"
- Then I should see the page "Apply Leave"

Cucumber step definitions for the open-source HR system, a pack for webship-js (Playwright and Cucumber): login and logout, employees with their personal details, the employee list and its search, leave (apply, approve, the balance), timesheets, the system users list, recruitment (a candidate for a vacancy) and the directory. Its select and autocomplete widgets are chosen the way a person chooses them. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/orangehrm-steps`
- npm: https://www.npmjs.com/package/@webship-js/orangehrm-steps
- Source: https://github.com/webship/orangehrm-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/orangehrm-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (32)

### When I enter "0042" in the "Employee Id" field

Type a text into the field of a label (or of a placeholder), the way a person reads the form; a date box is typed into and left, so it takes the date. "In the ... section" picks the field of one section of a page with several.

```gherkin
When I enter "0042" in the "Employee Id" field
When I enter "[relative:+7 days#YYYY-MM-DD]" in the "From Date" field
And I enter "nora.quill@example.com" in the "Email" field
When we enter "DL-1234" in the "Driver's License Number" field in the "Personal Details" section
And enter "" in the "Comments" field
```

Pattern: `/^(?:I |we )*enter "([^"]*)" in the "([^"]*)" field(?: in the "([^"]*)" section)?$/`

### When I choose "Webship Annual" in the "Leave Type" field

Choose an option of a field: a list of the application's own opens and its option is picked; a type-ahead box is typed into (the option itself, or the first letters given "by typing") and the option it offers is picked.

```gherkin
When I choose "Webship Annual" in the "Leave Type" field
When I choose "Emma Employee" in the "Employee Name" field by typing "Emma"
And we choose "Junior Developer" in the "Vacancy" field
When I choose "Single" in the "Marital Status" field in the "Personal Details" section
And choose "ESS" in the "User Role" field
```

Pattern: `/^(?:I |we )*choose "([^"]*)" in the "([^"]*)" field(?: by typing "([^"]*)")?(?: in the "([^"]*)" section)?$/`

### Then the "Employee Id" field should show "0042"

What a field shows: the text of a box, the chosen option of a list, the checked option of a set of options.

```gherkin
Then the "Employee Id" field should show "0042"
Then the "Marital Status" field should show "Single"
And the "Gender" field should show "Female"
Then the "First Name" field should not show "Nora"
Then the "Driver's License Number" field should show "DL-1234" in the "Personal Details" section
```

Pattern: `/^(?:the )*"([^"]*)" field should( not)* show "([^"]*)"(?: in the "([^"]*)" section)?$/`

### When I check the "Female" option

Check or uncheck an option the way a person does, by the text next to it: a radio option ("Female"), a check box ("Consent to keep data", "Create Login Details"); a switch the application draws over the box is clicked.

```gherkin
When I check the "Female" option
When I check the "Consent to keep data" option
And we uncheck the "Create Login Details" option
When check the "Male" option
When I uncheck the "Consent to keep data" option
```

Pattern: `/^(?:I |we )*(check|uncheck) the "([^"]*)" option$/`

### Then the "First Name" field should show the error "Required"

The message under a field: the error the form shows ("Required", "Already exists"), or no error at all.

```gherkin
Then the "First Name" field should show the error "Required"
Then the "Email" field should show the error "Expected format: admin@example.com"
And the "Employee Id" field should show the error "Employee Id already exists"
Then the "First Name" field should not show the error "Required"
Then the "To Date" field should show the error "To date should be after from date"
```

Pattern: `/^(?:the )*"([^"]*)" field should( not)* show the error "([^"]*)"$/`

### Then I should see the notice "Successfully Saved"

A notice (a toast) shows after an action: "Successfully Saved", "Successfully Updated", "Successfully Deleted", or an error such as "Failed to Submit". It goes after a few seconds, so the step waits for it right after the action; "should not" reads the notices on the page now.

```gherkin
Then I should see the notice "Successfully Saved"
Then I should see the notice "Successfully Deleted"
And we should see the notice "Successfully Updated"
Then I should not see the notice "Failed to Submit"
Then should see the notice "Timesheet Approved"
```

Pattern: `/^(?:I |we )*should( not)* see the notice "([^"]*)"$/`

### When I press "Save" in the "Personal Details" section

Press a button of one section of a page (a page with several forms has a "Save" in each), by its text.

```gherkin
When I press "Save" in the "Personal Details" section
When I press "Approve" in the "Timesheet Action" section
And we press "Search" in the "Employee Information" section
When press "Save" in the "Add Employee" section
When I press "Reset" in the "Timesheet for Emma Employee" section
```

Pattern: `/^(?:I |we )*press "([^"]*)" in the "([^"]*)" section$/`

### When I confirm the deletion

Confirm the "Are you Sure?" dialog a delete asks, with its "Yes, Delete" button; the step waits for the dialog to close.

```gherkin
When I confirm the deletion
And we confirm the deletion
When confirm the deletion
Then I confirm the deletion
And I confirm the deletion
```

Pattern: `/^(?:I |we )*confirm the deletion$/`

### Then the list should have a row with:

The list of the page (or of one section of it) has a row with these cells, read by their column headers, white space collapsed: a header row of column names, then one row of cells per row looked for; "should not" waits until no row has them. The list is read again until it shows them, so a list that loads after a search is waited for.

```gherkin
Then the list should have a row with:
Then the list should not have a row with:
And the list in the "Timesheets Pending Action" section should have a row with:
Then the list in the "Actions Performed on the Timesheet" section should have a row with:
Then list should have a row with:
```

Pattern: `/^(?:the )*list(?: in the "([^"]*)" section)? should( not)* have a row with:$/`

### Then the list should count 1 record

The count the list shows above its rows: "(N) Records Found".

```gherkin
Then the list should count 1 record
Then the list should count 6 records
And the list should count 0 records
Then list should count 3 records
Then the list should not count 0 records
```

Pattern: `/^(?:the )*list should( not)* count (\d+) records?$/`

### When I press "Approve" in the row "Emma Employee"

Press a button of the row of the list that holds a text (a name, a date) and that button: "Approve", "Reject", "Cancel", "View".

```gherkin
When I press "Approve" in the row "Emma Employee"
When I press "Cancel" in the row "Webship Annual"
And we press "View" in the row "Emma Employee"
When press "Reject" in the row "Emma Employee"
When I press "View Details" in the row "Webship Test Nora Quill"
```

Pattern: `/^(?:I |we )*press "([^"]*)" in the row "([^"]*)"$/`

### When I delete the row "Webship Test Nora Quill"

Delete the row of the list that holds a text with its delete button, then confirm the "Are you Sure?" dialog; the step waits until the row is gone.

```gherkin
When I delete the row "Webship Test Nora Quill"
When I delete the row "Webship Test Kai Rivers"
And we delete the row "Webship Test Nora Quill"
When delete the row "Webship Test Candidate"
When I delete the row "Webship Test Kai Rivers"
```

Pattern: `/^(?:I |we )*delete the row "([^"]*)"$/`

### When I open the row "Webship Test Nora Quill"

Open the record of a row of the list: its edit button when it has one, else the row itself (a row of the employee list opens the employee).

```gherkin
When I open the row "Webship Test Nora Quill"
When I open the row "Lina Hart"
And we open the row "Webship Test Kai Rivers"
When open the row "Emma Employee"
When I open the row "supervisor"
```

Pattern: `/^(?:I |we )*open the row "([^"]*)"$/`

### When I search the employee list for "Lina Hart"

Search the employee list for an employee name (or a part of it): the name is typed into the "Employee Name" box, then "Search" is pressed; the list shows the employees whose name holds it.

```gherkin
When I search the employee list for "Lina Hart"
When I search the employee list for "Webship Test"
And we search the employee list for "Emma"
When search the employee list for "Omar Haddad"
When I search the employee list for "Nobody Here"
```

Pattern: `/^(?:I |we )*search the employee list for "([^"]*)"$/`

### When I search the directory for "Emma Employee"

Search the directory for an employee: the name is typed into its "Employee Name" box and the name it offers is picked, then "Search" is pressed.

```gherkin
When I search the directory for "Emma Employee"
When I search the directory for "Lina Hart"
And we search the directory for "Sam Supervisor"
When search the directory for "Omar Haddad"
When I search the directory for "Noor Saleh"
```

Pattern: `/^(?:I |we )*search the directory for "([^"]*)"$/`

### Then the directory should show "Emma Employee"

The directory shows the card of an employee, or does not; the cards are read until they show it.

```gherkin
Then the directory should show "Emma Employee"
Then the directory should not show "Lina Hart"
And the directory should show "Sam Supervisor"
Then directory should show "Ada Lovegood"
Then the directory should not show "Webship Test Nora Quill"
```

Pattern: `/^(?:the )*directory should( not)* show "([^"]*)"$/`

### When I add the employee "Webship Test Nora Quill"

Add an employee through the "Add Employee" form: the last word of the name is the last name, the rest the first name; "with the id" sets the employee id (else the form's own next one). The step waits for the new employee's "Personal Details" page and fails with the form's own message when it refuses.

```gherkin
When I add the employee "Webship Test Nora Quill"
When I add the employee "Webship Test Kai Rivers" with the id "9001"
And we add the employee "Webship Test Nora Quill" with the id "9002"
When add the employee "Webship Test Mia Stone"
Given I add the employee "Webship Test Nora Quill"
```

Pattern: `/^(?:I |we )*add the employee "([^"]*)"(?: with the id "([^"]*)")?$/`

### When I apply for "Webship Annual" leave from "[relative:+7 days#YYYY-MM-DD]" to "[relative:+8 days#YYYY-MM-DD]"

Apply for leave through the "Apply Leave" form: the leave type, the first and the last day (a date as the form takes it, or a relative date token), an optional comment; the step waits for the form's notice and fails with it when the leave is refused (no balance, a day that already has leave).

```gherkin
When I apply for "Webship Annual" leave from "[relative:+7 days#YYYY-MM-DD]" to "[relative:+8 days#YYYY-MM-DD]"
When I apply for "Webship Annual" leave from "2026-12-28" to "2026-12-29" with the comment "Webship test leave"
And we apply for "Webship Annual" leave from "[relative:+7 days#YYYY-MM-DD]" to "[relative:+7 days#YYYY-MM-DD]"
When apply for "Webship Annual" leave from "2027-01-04" to "2027-01-05"
When I apply for "Webship Annual" leave from "[relative:+14 days#YYYY-MM-DD]" to "[relative:+16 days#YYYY-MM-DD]" with the comment "Webship test"
```

Pattern: `/^(?:I |we )*apply for "([^"]*)" leave from "([^"]*)" to "([^"]*)"(?: with the comment "([^"]*)")?$/`

### Then the leave balance should be "12.00 Day(s)"

The leave balance the "Apply Leave" form shows for the leave type chosen in it ("12.00 Day(s)"); leave waiting for approval counts as taken.

```gherkin
Then the leave balance should be "12.00 Day(s)"
Then the leave balance should be "10.00 Day(s)"
And the leave balance should not be "0.00 Day(s)"
Then leave balance should be "11.00 Day(s)"
Then the leave balance should be "12.00 Day(s)"
```

Pattern: `/^(?:the )*leave balance should( not)* be "([^"]*)"$/`

### When I log "8:00" hours on "Mon" for the project "Payroll Revamp" and the activity "Development"

Log hours in the timesheet open for editing: the row of the project (made from the first empty row, or a new one, when the project has none yet), its activity, then the hours in the column of the day. The project is picked from the names the type-ahead box offers ("Harbor Tech Partners - Payroll Revamp" holds "Payroll Revamp").

```gherkin
When I log "8:00" hours on "Mon" for the project "Payroll Revamp" and the activity "Development"
When I log "4:30" hours on "Tue" for the project "Payroll Revamp" and the activity "Development"
And we log "2" hours on "Wed" for the project "Payroll Revamp" and the activity "Development"
When log "0:00" hours on "Mon" for the project "Payroll Revamp" and the activity "Development"
When I log "7.5" hours on "Fri" for the project "Payroll Revamp" and the activity "Development"
```

Pattern: `/^(?:I |we )*log "([^"]*)" hours on "([^"]*)" for the project "([^"]*)" and the activity "([^"]*)"$/`

### When I remove the timesheet row "Payroll Revamp"

Remove the row of a project from the timesheet open for editing, with the row's delete button.

```gherkin
When I remove the timesheet row "Payroll Revamp"
And we remove the timesheet row "Payroll Revamp"
When remove the timesheet row "Payroll Revamp"
When I remove the timesheet row "Harbor Tech Partners - Payroll Revamp"
Then I remove the timesheet row "Payroll Revamp"
```

Pattern: `/^(?:I |we )*remove the timesheet row "([^"]*)"$/`

### Then the timesheet should show "08:00" on "Mon" for "Payroll Revamp"

The hours a timesheet shows for a project on a day (its view, not the form): "08:00".

```gherkin
Then the timesheet should show "08:00" on "Mon" for "Payroll Revamp"
Then the timesheet should show "04:30" on "Tue" for "Payroll Revamp"
And the timesheet should not show "08:00" on "Wed" for "Payroll Revamp"
Then timesheet should show "12:30" on "Total" for "Payroll Revamp"
Then the timesheet should show "00:00" on "Sun" for "Payroll Revamp"
```

Pattern: `/^(?:the )*timesheet should( not)* show "([^"]*)" on "([^"]*)" for "([^"]*)"$/`

### When I open the timesheet of "Emma Employee"

Open the timesheet of an employee from the "Employee Timesheets" page (a supervisor's or an administrator's): the employee is picked in its "Employee Name" box, then "View" is pressed.

```gherkin
When I open the timesheet of "Emma Employee"
And we open the timesheet of "Emma Employee"
When open the timesheet of "Emma Employee"
When I open the timesheet of "Lina Hart"
Given I open the timesheet of "Emma Employee"
```

Pattern: `/^(?:I |we )*open the timesheet of "([^"]*)"$/`

### Then the page should show the status "Submitted"

The status a record page shows ("Status: Submitted" on a timesheet, "Status: Shortlisted" on a candidate).

```gherkin
Then the page should show the status "Submitted"
Then the page should show the status "Approved"
And the page should show the status "Application Initiated"
Then the page should not show the status "Approved"
Then page should show the status "Shortlisted"
```

Pattern: `/^(?:the )*page should( not)* show the status "([^"]*)"$/`

### Given I log in as "administrator"

Sign in through the sign-in form as an account of worldParameters.users, by its handle, and prove the session from the user menu: it shows the employee the account belongs to (the account's `name`, when given).

```gherkin
Given I log in as "administrator"
When I log in as "employee"
And we log in as "supervisor"
Given log in as "employee"
When I log in as "administrator"
```

Pattern: `/^(?:I |we )*log in as "([^"]*)"$/`

### When I try to log in with the username "employee" and the password "wrong-password"

Try to sign in with a username and a password a scenario gives (for the refusals): the step only fills and sends the form; the next step says what the page should show.

```gherkin
When I try to log in with the username "employee" and the password "wrong-password"
When I try to log in with the username "nobody" and the password "Not-the-password-1"
And we try to log in with the username "" and the password ""
When try to log in with the username "supervisor" and the password "not-it"
When I try to log in with the username "administrator" and the password "123"
```

Pattern: `/^(?:I |we )*try to log in with the username "([^"]*)" and the password "([^"]*)"$/`

### Then the sign-in should be refused with "Invalid credentials"

The sign-in form refused the sign-in with a message: the alert above the form ("Invalid credentials"), or the message under a field ("Required").

```gherkin
Then the sign-in should be refused with "Invalid credentials"
Then the sign-in should be refused with "Required"
And the sign-in should be refused with "Invalid credentials"
Then sign-in should be refused with "Invalid credentials"
Then the sign-in should be refused with "Account disabled"
```

Pattern: `/^(?:the )*sign-in should be refused with "([^"]*)"$/`

### When I log out

Sign out through the user menu, then prove the session ended: the sign-in form shows.

```gherkin
When I log out
And we log out
When log out
Then I log out
And I log out
```

Pattern: `/^(?:I |we )*log out$/`

### Then I should be logged in as "employee"

Who is signed in: the user menu shows the employee of an account of worldParameters.users (by its handle), or nobody is signed in at all.

```gherkin
Then I should be logged in as "employee"
Then I should not be logged in as "administrator"
And we should be logged in as "supervisor"
Then I should not be logged in
Then I should be logged in
```

Pattern: `/^(?:I |we )*should( not)* be logged in(?: as "([^"]*)")?$/`

### When I open the menu "PIM" > "Employee List"

Open a page through the menus a person uses: a module of the main menu, then an item of the menu at the top of its pages, then (for an item that opens a list of its own) an item of that list.

```gherkin
When I open the menu "PIM" > "Employee List"
When I open the menu "Leave" > "Apply"
And we open the menu "Leave" > "Entitlements" > "My Entitlements"
When I open the menu "Directory"
When I open the menu "Time" > "Timesheets" > "My Timesheets"
```

Pattern: `/^(?:I |we )*open the menu "([^"]*)"(?: > "([^"]*)")?(?: > "([^"]*)")?$/`

### Then the main menu should offer "Admin"

The main menu offers a module, or does not (an account sees the modules of its role only).

```gherkin
Then the main menu should offer "Admin"
Then the main menu should not offer "Admin"
And the main menu should offer "Leave"
Then main menu should not offer "Recruitment"
And the main menu should offer "Directory"
```

Pattern: `/^(?:the )*main menu should( not)* offer "([^"]*)"$/`

### Then I should see the page "Apply Leave"

The page is the one a heading names ("Apply Leave", "Personal Details", "My Timesheet"): its title, at the top of the page or of its main card.

```gherkin
Then I should see the page "Apply Leave"
Then I should see the page "Personal Details"
And we should see the page "Employee Information"
Then I should not see the page "Add Employee"
Then I should see the page "My Timesheet"
```

Pattern: `/^(?:I |we )*should( not)* see the page "([^"]*)"$/`
