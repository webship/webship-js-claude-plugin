# @webship-js/jupyter-steps

> Source: @webship-js/jupyter-steps 2.0.0 (npm, MIT), https://github.com/webship/jupyter-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the notebook app
- When I choose "Run All Cells" from the "Run" menu
- When I open the "File Browser" side panel
- Then the "File Browser" side panel should be open
- Then the "Welcome.ipynb" tab should be open
- When I switch to the "Welcome.ipynb" tab
- When I close the "Welcome.ipynb" tab
- When I close the "Welcome.ipynb" tab without saving
- Then the "Untitled.ipynb" tab should have unsaved changes
- When I start "Python 3 (ipykernel)" from the "Notebook" section of the launcher
- Then the notebook should have 4 cells
- Then cell 1 should be a "Markdown" cell
- When I change cell 2 to "Markdown"
- When I write "print(6 * 7)" in cell 2
- When I write in cell 2:
- Then cell 2 should contain "prices"
- When I run cell 2
- When I run all cells
- Then cell 2 should have run
- Then cell 3 should show the output "Total: 9"
- Then cell 2 should show no output
- Then cell 3 should show the error "ZeroDivisionError"
- Then cell 1 should show the text "Tea shop notebook"
- When I add a "Code" cell below cell 3
- When I delete cell 5
- When I save the notebook
- When I save the notebook as "Prices.ipynb"
- Then the file browser should list "Welcome.ipynb"
- When I open "Welcome.ipynb" in the file browser
- Then the file browser should show the folder "data"
- When I go to the top folder in the file browser
- When I make the folder "reports" in the file browser
- When I rename "Untitled.ipynb" to "Prices.ipynb" in the file browser
- When I delete "Untitled.ipynb" in the file browser
- When I upload "notes.txt" in the file browser
- When I wait for the kernel to be idle
- Then the kernel should be "idle"
- Then the kernel of the notebook should be "Python 3 (ipykernel)"
- When I restart the kernel
- When I interrupt the kernel
- When I shut down all kernels
- Then the server should run 0 kernels
- When I log in as "user"
- Given I am logged in as "user"
- When I log in as "user" with the token
- When I try to log in with the password "not-the-password"
- Then the login should be refused with "Invalid credentials"
- When I log out
- Then I should be logged in

Cucumber step definitions for JupyterLab notebooks (and the Notebook 7 pages), a pack for webship-js (Playwright and Cucumber): the password or token login, the menus, side panels, tabs and launcher, the file browser, cells (write, run, outputs, errors, Markdown), saving, and the kernel (its state, restart, interrupt, shut down), every wait on the app's own signals.

- Install: `npm install --save-dev @webship-js/jupyter-steps`
- npm: https://www.npmjs.com/package/@webship-js/jupyter-steps
- Source: https://github.com/webship/jupyter-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/jupyter-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (49)

### When I open the notebook app

Open the app at its start (a fresh layout: no tab a run before left open), or at a path of the server ("/lab/tree/Welcome.ipynb", or a notebook page "/notebooks/Welcome.ipynb"), and wait for its shell.

```gherkin
When I open the notebook app
Given I open the notebook app at "/lab/tree/Welcome.ipynb"
And we open the notebook app
When I open the notebook app at "/notebooks/Sales.ipynb"
When open the notebook app at "/tree"
```

Pattern: `/^(?:I |we )*open the notebook app(?: at "([^"]*)")?$/`

### When I choose "Run All Cells" from the "Run" menu

Choose an item of a menu of the menu bar; " > " goes through a sub-menu. Labels match whole, without "…" or the shortcut keys.

```gherkin
When I choose "Run All Cells" from the "Run" menu
And I choose "New > Notebook" from the "File" menu
When we choose "Restart Kernel and Run All Cells…" from the "Kernel" menu
When I choose "Save Notebook" from the "File" menu
And choose "Close All Tabs" from the "File" menu
```

Pattern: `/^(?:I |we )*choose "([^"]*)" from the "([^"]*)" menu$/`

### When I open the "File Browser" side panel

Open a side panel by the title of its tab. A panel already open is left open.

```gherkin
When I open the "File Browser" side panel
And I open the "Running Terminals and Kernels" side panel
When we open the "Table of Contents" side panel
When I open the "Property Inspector" side panel
And open the "File Browser" side panel
```

Pattern: `/^(?:I |we )*open the "([^"]*)" side panel$/`

### Then the "File Browser" side panel should be open

A side panel is the one shown in its side bar, or not (waited for, web-first).

```gherkin
Then the "File Browser" side panel should be open
And the "Table of Contents" side panel should not be open
Then the "Running Terminals and Kernels" side panel should be open
Then the "Property Inspector" side panel should not be open
And the "File Browser" side panel should be open
```

Pattern: `/^the "([^"]*)" side panel should( not)? be open$/`

### Then the "Welcome.ipynb" tab should be open

A tab of the main area is open, or not (waited for: it may close after a dialog).

```gherkin
Then the "Welcome.ipynb" tab should be open
And the "Untitled.ipynb" tab should not be open
Then the "Launcher" tab should be open
Then the "Sales.ipynb" tab should not be open
And the "README.md" tab should be open
```

Pattern: `/^the "([^"]*)" tab should( not)? be open$/`

### When I switch to the "Welcome.ipynb" tab

Bring a tab of the main area to the front.

```gherkin
When I switch to the "Welcome.ipynb" tab
And I switch to the "Launcher" tab
When we switch to the "Sales.ipynb" tab
When I switch to the "README.md" tab
And switch to the "Errors.ipynb" tab
```

Pattern: `/^(?:I |we )*switch to the "([^"]*)" tab$/`

### When I close the "Welcome.ipynb" tab

Close a tab of the main area with its close button. A document with changes not saved asks first; answer the dialog with the modal steps (When I click "Discard" in the modal).

```gherkin
When I close the "Welcome.ipynb" tab
And I close the "Launcher" tab
When we close the "Untitled.ipynb" tab
When I close the "README.md" tab
And close the "Sales.ipynb" tab
```

Pattern: `/^(?:I |we )*close the "([^"]*)" tab$/`

### When I close the "Welcome.ipynb" tab without saving

Close a tab of the main area and leave its changes not saved: when the app asks "Save your work", the step answers "Discard". A document with no changes closes at once.

```gherkin
When I close the "Welcome.ipynb" tab without saving
And I close the "Sales.ipynb" tab without saving
When we close the "Errors.ipynb" tab without saving
When I close the "README.md" tab without saving
And close the "Welcome.ipynb" tab without saving
```

Pattern: `/^(?:I |we )*close the "([^"]*)" tab without saving$/`

### Then the "Untitled.ipynb" tab should have unsaved changes

A tab of the main area shows changes not saved, or not.

```gherkin
Then the "Untitled.ipynb" tab should have unsaved changes
And the "Welcome.ipynb" tab should not have unsaved changes
Then the "Sales.ipynb" tab should have unsaved changes
Then the "Untitled.ipynb" tab should not have unsaved changes
And the "README.md" tab should not have unsaved changes
```

Pattern: `/^the "([^"]*)" tab should( not)? have unsaved changes$/`

### When I start "Python 3 (ipykernel)" from the "Notebook" section of the launcher

Start something from the launcher: a card of a section ("Python 3 (ipykernel)" in "Notebook" makes a new notebook with that kernel). Opens a launcher first when none is shown.

```gherkin
When I start "Python 3 (ipykernel)" from the "Notebook" section of the launcher
And I start "Text File" from the "Other" section of the launcher
When we start "Python 3 (ipykernel)" from the "Console" section of the launcher
When I start "Markdown File" from the "Other" section of the launcher
And start "Python File" from the "Other" section of the launcher
```

Pattern: `/^(?:I |we )*start "([^"]*)" from the "([^"]*)" section of the launcher$/`

### Then the notebook should have 4 cells

The notebook shown now has a number of cells (waited for: cells are added and deleted a moment after the action).

```gherkin
Then the notebook should have 4 cells
And the notebook should have 5 cells
Then the notebook should have 1 cell
Then the notebook should have 3 cells
And the notebook should have 4 cells
```

Pattern: `/^the notebook should have (\d+) cells?$/`

### Then cell 1 should be a "Markdown" cell

A cell is of a kind: "Code", "Markdown" or "Raw".

```gherkin
Then cell 1 should be a "Markdown" cell
And cell 2 should be a "Code" cell
Then cell 3 should be a "Raw" cell
Then cell 4 should be a "Markdown" cell
And cell 1 should be a "Code" cell
```

Pattern: `/^cell (\d+) should be an? "(Code|Markdown|Raw)" cell$/`

### When I change cell 2 to "Markdown"

Change the kind of a cell with the cell-type list of the notebook's toolbar.

```gherkin
When I change cell 2 to "Markdown"
And I change cell 3 to "Code"
When we change cell 1 to "Raw"
When I change cell 4 to "Code"
And change cell 2 to "Code"
```

Pattern: `/^(?:I |we )*change cell (\d+) to "(Code|Markdown|Raw)"$/`

### When I write "print(6 * 7)" in cell 2

Write one line of code into a cell, in place of what it holds.

```gherkin
When I write "print(6 * 7)" in cell 2
And I write "total = 3 + 4" in cell 3
When we write "1 / 0" in cell 2
When I write "# Prices" in cell 1
And write "x = 5" in cell 2
```

Pattern: `/^(?:I |we )*write "([^"]*)" in cell (\d+)$/`

### When I write in cell 2:

Write lines of code (a doc string under the step) into a cell, in place of what it holds.

```gherkin
When I write in cell 2:
And I write in cell 3:
When we write in cell 1:
When I write in cell 4:
And write in cell 2:
```

Pattern: `/^(?:I |we )*write in cell (\d+):$/`

### Then cell 2 should contain "prices"

A cell holds a text in its code or its Markdown source.

```gherkin
Then cell 2 should contain "prices"
And cell 3 should not contain "1 / 0"
Then cell 1 should contain "# Tea shop notebook"
Then cell 2 should contain "print(6 * 7)"
And cell 4 should not contain "import"
```

Pattern: `/^cell (\d+) should( not)? contain "([^"]*)"$/`

### When I run cell 2

Run a cell with "Run Selected Cell and Do not Advance" of the Run menu (the selection stays on it, and no cell is added below the last one), once the kernel is ready, and wait until it ran: the kernel is idle and the cell shows its new run number. A Markdown cell is rendered.

```gherkin
When I run cell 2
And I run cell 3
When we run cell 1
When I run cell 4
And run cell 2
```

Pattern: `/^(?:I |we )*run cell (\d+)$/`

### When I run all cells

Run every cell of the notebook with "Run All Cells" of the Run menu, once the kernel is ready, and wait until no cell waits or runs and the kernel is idle. A cell that fails stops the run: the cells below keep their old state.

```gherkin
When I run all cells
And I run all cells
When we run all cells
When run all cells
Given I run all cells
```

Pattern: `/^(?:I |we )*run all cells$/`

### Then cell 2 should have run

A code cell has run in this kernel ("[n]:" left of it), or not ("[ ]:", or "[*]:" while it waits).

```gherkin
Then cell 2 should have run
And cell 4 should not have run
Then cell 3 should have run
Then cell 2 should not have run
And cell 3 should not have run
```

Pattern: `/^cell (\d+) should( not)? have run$/`

### Then cell 3 should show the output "Total: 9"

The output of a cell shows a text, or not (a part of it, white space collapsed; waited for, web-first).

```gherkin
Then cell 3 should show the output "Total: 9"
And cell 2 should show the output "3 products"
Then cell 4 should not show the output "after"
Then cell 2 should show the output "42"
And cell 3 should not show the output "Error"
```

Pattern: `/^cell (\d+) should( not)? show the output "([^"]*)"$/`

### Then cell 2 should show no output

A cell shows no output at all (waited for: an output goes away when the cell runs again).

```gherkin
Then cell 2 should show no output
And cell 3 should show no output
Then cell 4 should show no output
Then cell 1 should show no output
And cell 2 should show no output
```

Pattern: `/^cell (\d+) should show no output$/`

### Then cell 3 should show the error "ZeroDivisionError"

A cell shows an error, or not: the error's name and message ("ZeroDivisionError", "division by zero") in its output.

```gherkin
Then cell 3 should show the error "ZeroDivisionError"
And cell 2 should not show the error "NameError"
Then cell 3 should show the error "division by zero"
Then cell 4 should not show the error "Error"
And cell 2 should show the error "SyntaxError"
```

Pattern: `/^cell (\d+) should( not)? show the error "([^"]*)"$/`

### Then cell 1 should show the text "Tea shop notebook"

A Markdown cell shows its rendered text (a part, white space collapsed), or not.

```gherkin
Then cell 1 should show the text "Tea shop notebook"
And cell 4 should show the text "Run the cells from the top"
Then cell 1 should not show the text "Draft"
Then cell 2 should show the text "Prices"
And cell 1 should show the text "Made-up data"
```

Pattern: `/^cell (\d+) should( not)? show the text "([^"]*)"$/`

### When I add a "Code" cell below cell 3

Add a new cell of a kind below a cell, with the toolbar's "Insert a cell below", and wait until it is there.

```gherkin
When I add a "Code" cell below cell 3
And I add a "Markdown" cell below cell 1
When we add a "Code" cell below cell 1
When I add a "Raw" cell below cell 2
And add a "Code" cell below cell 4
```

Pattern: `/^(?:I |we )*add an? "(Code|Markdown|Raw)" cell below cell (\d+)$/`

### When I delete cell 5

Delete a cell with "Delete Cells" of the Edit menu, and wait until the notebook has one cell less.

```gherkin
When I delete cell 5
And I delete cell 2
When we delete cell 4
When I delete cell 1
And delete cell 3
```

Pattern: `/^(?:I |we )*delete cell (\d+)$/`

### When I save the notebook

Save the notebook shown now with the toolbar's "Save and create checkpoint", and wait until it shows no changes left to save. A new notebook ("Untitled.ipynb") asks for a name first: save it with a name instead (When I save the notebook as "Prices.ipynb").

```gherkin
When I save the notebook
And I save the notebook
When we save the notebook
When save the notebook
Then I save the notebook
```

Pattern: `/^(?:I |we )*save the notebook$/`

### When I save the notebook as "Prices.ipynb"

Save the notebook shown now under a name: the name the app asks for when a new notebook is saved the first time ("Rename and Save"), or "Save Notebook As…" of the File menu for a notebook that has a name. Waits until the tab shows the name and no changes left to save.

```gherkin
When I save the notebook as "Prices.ipynb"
And I save the notebook as "Scratch.ipynb"
When we save the notebook as "Draft.ipynb"
When I save the notebook as "Copy of Sales.ipynb"
And save the notebook as "Prices.ipynb"
```

Pattern: `/^(?:I |we )*save the notebook as "([^"]*)"$/`

### Then the file browser should list "Welcome.ipynb"

The file browser lists a file or folder in the folder it shows, or not (waited for, web-first).

```gherkin
Then the file browser should list "Welcome.ipynb"
And the file browser should not list "Untitled.ipynb"
Then the file browser should list "data"
Then the file browser should list "sales.csv"
And the file browser should not list "reports"
```

Pattern: `/^the file browser should( not)? list "([^"]*)"$/`

### When I open "Welcome.ipynb" in the file browser

Open a file or folder of the file browser with a double click, as a person does: a folder shows its files, a document opens in a tab of the main area (a notebook once its cells show).

```gherkin
When I open "Welcome.ipynb" in the file browser
And I open "data" in the file browser
When we open "Sales.ipynb" in the file browser
When I open "README.md" in the file browser
And open "sales.csv" in the file browser
```

Pattern: `/^(?:I |we )*open "([^"]*)" in the file browser$/`

### Then the file browser should show the folder "data"

The file browser shows a folder: the last part of its path ("data"), or "/" for the top folder.

```gherkin
Then the file browser should show the folder "data"
And the file browser should show the folder "/"
Then the file browser should show the folder "reports"
Then the file browser should show the folder "data"
And the file browser should show the folder "/"
```

Pattern: `/^the file browser should show the folder "([^"]*)"$/`

### When I go to the top folder in the file browser

Go back to the top folder of the server with the house of the bread crumbs.

```gherkin
When I go to the top folder in the file browser
And we go to the top folder in the file browser
When go to the top folder in the file browser
Then I go to the top folder in the file browser
Given I go to the top folder in the file browser
```

Pattern: `/^(?:I |we )*go to the top folder in the file browser$/`

### When I make the folder "reports" in the file browser

Make a new folder in the folder shown, with the toolbar's "New Folder", and name it.

```gherkin
When I make the folder "reports" in the file browser
And I make the folder "drafts" in the file browser
When we make the folder "archive" in the file browser
When I make the folder "reports 2026" in the file browser
And make the folder "tmp" in the file browser
```

Pattern: `/^(?:I |we )*make the folder "([^"]*)" in the file browser$/`

### When I rename "Untitled.ipynb" to "Prices.ipynb" in the file browser

Rename a file or folder through its menu ("Rename"), and wait for the new name.

```gherkin
When I rename "Untitled.ipynb" to "Prices.ipynb" in the file browser
And I rename "reports" to "archive" in the file browser
When we rename "notes.txt" to "notes-old.txt" in the file browser
When I rename "Prices.ipynb" to "Untitled.ipynb" in the file browser
And rename "archive" to "reports" in the file browser
```

Pattern: `/^(?:I |we )*rename "([^"]*)" to "([^"]*)" in the file browser$/`

### When I delete "Untitled.ipynb" in the file browser

Delete a file or folder through its menu, confirm the app's dialog, and wait until it is gone.

```gherkin
When I delete "Untitled.ipynb" in the file browser
And I delete "reports" in the file browser
When we delete "notes.txt" in the file browser
When I delete "Prices.ipynb" in the file browser
And delete "archive" in the file browser
```

Pattern: `/^(?:I |we )*delete "([^"]*)" in the file browser$/`

### When I upload "notes.txt" in the file browser

Upload a file of the project's tests/assets/ (or of this pack) into the folder shown, through the toolbar's "Upload Files", and wait until it is listed.

```gherkin
When I upload "notes.txt" in the file browser
And I upload "prices.csv" in the file browser
When we upload "notes.txt" in the file browser
When I upload "prices.csv" in the file browser
And upload "notes.txt" in the file browser
```

Pattern: `/^(?:I |we )*upload "([^"]*)" in the file browser$/`

### When I wait for the kernel to be idle

Wait until the kernel of the notebook shown now has started and runs nothing.

```gherkin
When I wait for the kernel to be idle
And we wait for the kernel to be idle
Then I wait for the kernel to be idle
When wait for the kernel to be idle
Given I wait for the kernel to be idle
```

Pattern: `/^(?:I |we )*wait for the kernel to be idle$/`

### Then the kernel should be "idle"

The kernel of the notebook shown now is in a state, or not: "idle", "busy", "starting", "restarting", "unknown" (no kernel) and the others the app names (waited for, web-first).

```gherkin
Then the kernel should be "idle"
And the kernel should be "busy"
Then the kernel should not be "busy"
Then the kernel should not be "unknown"
And the kernel should be "idle"
```

Pattern: `/^the kernel should( not)? be "([^"]*)"$/`

### Then the kernel of the notebook should be "Python 3 (ipykernel)"

The kernel of the notebook shown now is the one of a name, as its toolbar shows it.

```gherkin
Then the kernel of the notebook should be "Python 3 (ipykernel)"
And the kernel of the notebook should be "No Kernel"
Then the kernel of the notebook should be "Python 3 (ipykernel)"
Then the kernel of the notebook should be "R"
And the kernel of the notebook should be "Python 3 (ipykernel)"
```

Pattern: `/^the kernel of the notebook should be "([^"]*)"$/`

### When I restart the kernel

Restart the kernel of the notebook shown now with its toolbar's "Restart the kernel", confirm the app's dialog, and wait until it is idle again. The variables of the notebook are gone; the cells keep their outputs.

```gherkin
When I restart the kernel
And I restart the kernel
When we restart the kernel
When restart the kernel
Given I restart the kernel
```

Pattern: `/^(?:I |we )*restart the kernel$/`

### When I interrupt the kernel

Interrupt the kernel of the notebook shown now with its toolbar's "Interrupt the kernel", and wait until it is idle (the cell that ran shows a KeyboardInterrupt).

```gherkin
When I interrupt the kernel
And I interrupt the kernel
When we interrupt the kernel
When interrupt the kernel
Then I interrupt the kernel
```

Pattern: `/^(?:I |we )*interrupt the kernel$/`

### When I shut down all kernels

Shut down every kernel of the server with "Shut Down All Kernels…" of the Kernel menu, and confirm the app's dialog. With no kernel running there is nothing to shut down, and the step does nothing.

```gherkin
When I shut down all kernels
And I shut down all kernels
When we shut down all kernels
When shut down all kernels
Then I shut down all kernels
```

Pattern: `/^(?:I |we )*shut down all kernels$/`

### Then the server should run 0 kernels

The server runs a number of kernels (waited for: a kernel starts and stops a moment after the action).

```gherkin
Then the server should run 0 kernels
And the server should run 1 kernel
Then the server should run 2 kernels
Then the server should run 0 kernels
And the server should run 1 kernel
```

Pattern: `/^the server should run (\d+) kernels?$/`

### When I log in as "user"

Log in through the login page with the password of an account of worldParameters.users, by its handle, and prove the session: the app opens and the server answers with the browser's cookies.

```gherkin
When I log in as "user"
Given I log in as "user"
And we log in as "user"
When log in as "user"
When I log in as "analyst"
```

Pattern: `/^(?:I |we )*log in as "([^"]*)"$/`

### Given I am logged in as "user"

A session opened with the password of an account, as the first step of a scenario (each scenario starts with a browser of its own).

```gherkin
Given I am logged in as "user"
Given we are logged in as "user"
And I am logged in as "user"
Given am logged in as "user"
Given I am logged in as "analyst"
```

Pattern: `/^(?:I |we )*(?:am|are) logged in as "([^"]*)"$/`

### When I log in as "user" with the token

Log in with the token of an account instead of its password (the key the server prints when it starts), and prove the session.

```gherkin
When I log in as "user" with the token
Given I log in as "user" with the token
And we log in as "user" with the token
When log in as "user" with the token
When I log in as "analyst" with the token
```

Pattern: `/^(?:I |we )*log in as "([^"]*)" with the token$/`

### When I try to log in with the password "not-the-password"

Try to log in with a password or a token the scenario gives (for the refusals): the step only fills and sends the form; the next step says what the page should show.

```gherkin
When I try to log in with the password "not-the-password"
When we try to log in with the password "123"
And I try to log in with the password "wrong"
When try to log in with the password "nope"
When I try to log in with the password "old-token"
```

Pattern: `/^(?:I |we )*try to log in with the password "([^"]*)"$/`

### Then the login should be refused with "Invalid credentials"

The login page refused the login with a message ("Invalid credentials"), and no session is open.

```gherkin
Then the login should be refused with "Invalid credentials"
And the login should be refused with "Invalid credentials"
Then login should be refused with "Invalid credentials"
Then the login should be refused with "Invalid"
Then the login should be refused with "credentials"
```

Pattern: `/^(?:the )*login should be refused with "([^"]*)"$/`

### When I log out

Log out with the app's own "Log Out" (the File menu), and prove the session ended: the server no longer knows the browser.

```gherkin
When I log out
And we log out
When log out
Then I log out
Given I log out
```

Pattern: `/^(?:I |we )*log out$/`

### Then I should be logged in

A session of the server is open, or not, in this browser (the server's own "who am I" answers it).

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And we should not be logged in
Then should be logged in
```

Pattern: `/^(?:I |we )*should( not)? be logged in$/`
