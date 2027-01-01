# @webship-js/gradio-steps

> Source: @webship-js/gradio-steps 2.0.1 (npm, MIT), https://github.com/webship/gradio-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I send "Hello" in the chat
- Then the chat should answer "You said: Hello"
- Then the chat should show the message "Hello"
- Then the chat should hold 2 messages
- When I clear the chat
- When I send the chat example "Hello"
- Then the "Products" table should have 4 rows
- Then the "Products" table should have the columns "Product, Kind, Price"
- Then the "Products" table should show a row with "Espresso"
- Then the "Products" table should show the rows:
- When I upload "notes.txt" to the "Text file" field
- Then the "Text file" field should hold the file "notes.txt"
- When I clear the "Text file" field
- When I download the file "report.txt" from the "Report" field
- When I set the "Discount (%)" slider to "15"
- Then the "Discount (%)" slider should be at "15"
- When I choose "Cocoa" from the "Product" drop-down
- Then the "Product" drop-down should show "Cocoa"
- When I pick "Express" for "Delivery"
- Then "Express" should be picked for "Delivery"
- Then the "Summary" box should read "Ada: 2 x Black tea"
- Then the "Summary" box should be empty
- When I open the "Files" tab
- Then the "Files" tab should be open
- When I open the "Price list" section
- Then the "Price list" section should be open
- When I use the example "Grace"
- Given I open the app
- When I wait for the app to finish
- When I wait for the "Report status" output to finish
- Then the "Report status" output should show the progress "Reading rows"
- Then the "Report status" output should be waiting in the queue
- Then the "Summary" output should show an error
- Then the app should show the message "The quantity must be at least 1."
- When I close the message "The quantity must be at least 1."

Cucumber step definitions for apps built with Gradio, a pack for webship-js (Playwright and Cucumber): waiting for the app to finish an event, its queue and progress, text boxes, numbers, sliders, drop-downs, boxes and choices found by their labels, buttons, file uploads and downloads, the chat, tabs, closed sections, tables, examples and the error messages the app shows.

- Install: `npm install --save-dev @webship-js/gradio-steps`
- npm: https://www.npmjs.com/package/@webship-js/gradio-steps
- Source: https://github.com/webship/gradio-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/gradio-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (35)

### When I send "Hello" in the chat

Send a message in the chat: type it in the message box, press Enter, and wait for the answer: a new message of the assistant, and the app finished.

```gherkin
When I send "Hello" in the chat
And I send "How are you?" in the chat
When we send "Hello there" in the "Echo chat" chat
And I send "What is on the menu?" in the chat
When I send "Thank you" in the "Echo chat" chat
```

Pattern: `/^(?:I |we )*send "([^"]*)" in the (?:"([^"]*)" )?chat$/`

### Then the chat should answer "You said: Hello"

The last answer of the chat holds a text, or not (waited for, web-first: an answer may still be coming in pieces).

```gherkin
Then the chat should answer "You said: Hello"
And the chat should answer "Hello"
Then the chat should not answer "Sorry"
And the "Echo chat" chat should answer "You said: Hello there"
Then the "Echo chat" chat should not answer "Error"
```

Pattern: `/^the (?:"([^"]*)" )?chat should( not)? answer "([^"]*)"$/`

### Then the chat should show the message "Hello"

The chat shows a message (of the person or of the assistant) that holds a text, or no such message.

```gherkin
Then the chat should show the message "Hello"
And the chat should show the message "You said: Hello"
Then the chat should not show the message "Goodbye"
And the "Echo chat" chat should show the message "How are you?"
Then the "Echo chat" chat should not show the message "Hello"
```

Pattern: `/^the (?:"([^"]*)" )?chat should( not)? show the message "([^"]*)"$/`

### Then the chat should hold 2 messages

The chat holds a number of messages: the person's and the assistant's together (waited for, web-first).

```gherkin
Then the chat should hold 2 messages
And the chat should hold 0 messages
Then the "Echo chat" chat should hold 4 messages
And the chat should hold 1 message
Then the chat should not hold 0 messages
```

Pattern: `/^the (?:"([^"]*)" )?chat should( not)? hold (\d+) messages?$/`

### When I clear the chat

Clear the conversation with the chat's own "Clear" button, and wait until no message is left.

```gherkin
When I clear the chat
And we clear the chat
When I clear the "Echo chat" chat
And I clear the chat
When we clear the "Echo chat" chat
```

Pattern: `/^(?:I |we )*clear the (?:"([^"]*)" )?chat$/`

### When I send the chat example "Hello"

Send one of the chat's own sample messages (the examples it shows while the conversation is empty), and wait for the answer.

```gherkin
When I send the chat example "Hello"
And I send the chat example "How are you?"
When we send the chat example "Hello"
And I send the chat example "What can you do?"
When I send the chat example "How are you?"
```

Pattern: `/^(?:I |we )*send the chat example "([^"]*)"$/`

### Then the "Products" table should have 4 rows

A table has a number of rows (its header left out), or not. Read from the count the table states, so it holds for a long table too.

```gherkin
Then the "Products" table should have 4 rows
And the "Results" table should have 5 rows
Then the "Results" table should not have 0 rows
And the "Results" table should have 10 rows
Then the "Products" table should have 1 row
```

Pattern: `/^the "([^"]*)" table should( not)? have (\d+) rows?$/`

### Then the "Products" table should have the columns "Product, Kind, Price"

A table has columns with these headers, in this order (a comma-separated list).

```gherkin
Then the "Products" table should have the columns "Product, Kind, Price"
And the "Results" table should have the columns "Number, Name, Value"
Then the "Products" table should have the columns "Product, Kind, Price"
And the "Results" table should have the columns "Number, Name, Value"
Then the "Sales" table should have the columns "Month, Region, Total"
```

Pattern: `/^the "([^"]*)" table should have the columns "([^"]*)"$/`

### Then the "Products" table should show a row with "Espresso"

A table shows a row that holds a text in one of its cells (a whole cell), or no such row (waited for, web-first).

```gherkin
Then the "Products" table should show a row with "Espresso"
And the "Results" table should show a row with "Row 3"
Then the "Products" table should not show a row with "Matcha"
And the "Results" table should not show a row with "Row 9"
Then the "Products" table should show a row with "Cocoa"
```

Pattern: `/^the "([^"]*)" table should( not)? show a row with "([^"]*)"$/`

### Then the "Products" table should show the rows:

A table shows these rows: each row of the step's table matches one row of the app's table, cell by cell, in the order of the columns given in its first line (the headers).

```gherkin
Then the "Products" table should show the rows:
And the "Results" table should show the rows:
Then the "Products" table should show the rows:
And the "Results" table should show the rows:
Then the "Sales" table should show the rows:
```

Pattern: `/^the "([^"]*)" table should show the rows:$/`

### When I upload "notes.txt" to the "Text file" field

Upload a file to an upload field, and wait until the field lists it (the upload to the server is done) and the app has finished any event the upload starts. The file is looked for in the project's tests/assets/, then the project's root, then this pack's own fixtures.

```gherkin
When I upload "notes.txt" to the "Text file" field
And I upload "tests/assets/notes.txt" to the "Text file" field
When we upload "prices.csv" to the "Text file" field
And I upload "notes.txt" to the "Attachment" field
When I upload "readme.md" to the "Text file" field
```

Pattern: `/^(?:I |we )*upload "([^"]*)" to the "([^"]*)" field$/`

### Then the "Text file" field should hold the file "notes.txt"

A file field (an upload field or a file output) lists a file by its name, or not (waited for, web-first, within the event wait: an output file shows when its event ends).

```gherkin
Then the "Text file" field should hold the file "notes.txt"
And the "Report" field should hold the file "report.txt"
Then the "Text file" field should not hold the file "notes.txt"
And the "Report" field should not hold the file "report.txt"
Then the "Attachment" field should hold the file "notes.txt"
```

Pattern: `/^the "([^"]*)" field should( not)? hold the file "([^"]*)"$/`

### When I clear the "Text file" field

Clear a file field with its "Clear" button, and wait until it lists no file.

```gherkin
When I clear the "Text file" field
And we clear the "Text file" field
When I clear the "Attachment" field
And I clear the "Text file" field
When I clear the "Report" field
```

Pattern: `/^(?:I |we )*clear the "([^"]*)" field$/`

### When I download the file "report.txt" from the "Report" field

Download a file a field lists (an output file, or an uploaded one) by its name, through its download link, as a person clicks it. The download is kept for webship-js's checks: Then the downloaded file should contain:

```gherkin
When I download the file "report.txt" from the "Report" field
And I download the file "notes.txt" from the "Text file" field
When we download the file "report.txt" from the "Report" field
And I download the file "summary.csv" from the "Export" field
When I download the file "report.txt" from the "Report" field
```

Pattern: `/^(?:I |we )*download the file "([^"]*)" from the "([^"]*)" field$/`

### When I set the "Discount (%)" slider to "15"

Move a slider to a value, as a person sets it: the range takes the value (Playwright fills a range input as the arrow keys would), and the number box beside it follows. A value between the steps of the slider snaps to one.

```gherkin
When I set the "Discount (%)" slider to "15"
And I set the "Rows" slider to "3"
When we set the "Discount (%)" slider to "0"
And I set the "Rows" slider to "10"
When I set the "Discount (%)" slider to "50"
```

Pattern: `/^(?:I |we )*set the "([^"]*)" slider to "([^"]*)"$/`

### Then the "Discount (%)" slider should be at "15"

A slider stands at a value, or not (waited for, web-first).

```gherkin
Then the "Discount (%)" slider should be at "15"
And the "Rows" slider should be at "5"
Then the "Discount (%)" slider should not be at "0"
And the "Rows" slider should be at "3"
Then the "Discount (%)" slider should be at "10"
```

Pattern: `/^the "([^"]*)" slider should( not)? be at "([^"]*)"$/`

### When I choose "Cocoa" from the "Product" drop-down

Choose an option of a drop-down: open its list, click the option, as a person does. Fails with the options the list offers when none is named so.

```gherkin
When I choose "Cocoa" from the "Product" drop-down
And I choose "Espresso" from the "Product" drop-down
When we choose "Green tea" from the "Product" drop-down
And I choose "Black tea" from the "Product" drop-down
When I choose "Cocoa" from the "Product" drop-down
```

Pattern: `/^(?:I |we )*choose "([^"]*)" from the "([^"]*)" drop-down$/`

### Then the "Product" drop-down should show "Cocoa"

A drop-down shows an option as its choice, or not (waited for, web-first).

```gherkin
Then the "Product" drop-down should show "Cocoa"
And the "Product" drop-down should show "Green tea"
Then the "Product" drop-down should not show "Espresso"
And the "Product" drop-down should show "Black tea"
Then the "Product" drop-down should not show "Cocoa"
```

Pattern: `/^the "([^"]*)" drop-down should( not)? show "([^"]*)"$/`

### When I pick "Express" for "Delivery"

Pick one of a group of choices (radio buttons under a label), as a person clicks it.

```gherkin
When I pick "Express" for "Delivery"
And I pick "Pickup" for "Delivery"
When we pick "Standard" for "Delivery"
And I pick "Express" for "Delivery"
When I pick "Pickup" for "Delivery"
```

Pattern: `/^(?:I |we )*pick "([^"]*)" for "([^"]*)"$/`

### Then "Express" should be picked for "Delivery"

A choice of a group is picked, or not (waited for, web-first).

```gherkin
Then "Express" should be picked for "Delivery"
And "Standard" should not be picked for "Delivery"
Then "Pickup" should be picked for "Delivery"
And "Express" should not be picked for "Delivery"
Then "Standard" should be picked for "Delivery"
```

Pattern: `/^"([^"]*)" should( not)? be picked for "([^"]*)"$/`

### Then the "Summary" box should read "Ada: 2 x Black tea"

A box (a text box, a number box, an output) reads a text, or not. An output fills when its event ends, so the step waits for the text within the event wait. The text matches a part of the value, white space collapsed.

```gherkin
Then the "Summary" box should read "Ada: 2 x Black tea"
And the "Total" box should read "12.2"
Then the "Summary" box should not read "Gift wrapped"
And the "Counts" box should read "3 lines, 12 words"
Then the "Report status" box should read "Done: 5 rows read."
```

Pattern: `/^the "([^"]*)" box should( not)? read "([^"]*)"$/`

### Then the "Summary" box should be empty

A box is empty, or not (waited for, web-first).

```gherkin
Then the "Summary" box should be empty
And the "Counts" box should be empty
Then the "Summary" box should not be empty
And the "Name" box should be empty
Then the "Report status" box should not be empty
```

Pattern: `/^the "([^"]*)" box should( not)? be empty$/`

### When I open the "Files" tab

Open a tab, and wait until it is selected, its panel shows and the app has finished any event the switch starts.

```gherkin
When I open the "Files" tab
And I open the "Chat" tab
When we open the "Report" tab
And I open the "Order" tab
When I open the "Files" tab
```

Pattern: `/^(?:I |we )*open the "([^"]*)" tab$/`

### Then the "Files" tab should be open

A tab is the open one, or not (waited for, web-first).

```gherkin
Then the "Files" tab should be open
And the "Order" tab should not be open
Then the "Chat" tab should be open
And the "Report" tab should not be open
Then the "Order" tab should be open
```

Pattern: `/^the "([^"]*)" tab should( not)? be open$/`

### When I open the "Price list" section

Open or close a section (an accordion) with its button. A section already in that state is left as it is.

```gherkin
When I open the "Price list" section
And I close the "Price list" section
When we open the "Price list" section
And I open the "Advanced settings" section
When I close the "Advanced settings" section
```

Pattern: `/^(?:I |we )*(open|close) the "([^"]*)" section$/`

### Then the "Price list" section should be open

A section is open or closed (waited for, web-first).

```gherkin
Then the "Price list" section should be open
And the "Price list" section should be closed
Then the "Advanced settings" section should be closed
And the "Price list" section should be open
Then the "Advanced settings" section should be open
```

Pattern: `/^the "([^"]*)" section should be (open|closed)$/`

### When I use the example "Grace"

Use a sample of an examples block: a click on its row (found by a text in it, such as the first value), which fills the inputs with it. The step waits until the app has filled them.

```gherkin
When I use the example "Grace"
And I use the example "Ada" of "Sample orders"
When we use the example "Alan" of "Sample orders"
And I use the example "Espresso"
When I use the example "Cocoa" of "Sample orders"
```

Pattern: `/^(?:I |we )*use the example "([^"]*)"(?: of "([^"]*)")?$/`

### Given I open the app

Open the app, at its address or at a path of it, and wait until it has mounted and runs no event (an app may run events when it loads).

```gherkin
Given I open the app
When I open the app at "/"
Given we open the app
When I open the app at "/?view=compact"
Given I open the app at "http://127.0.0.1:7860/"
```

Pattern: `/^(?:I |we )*open the app(?: at "([^"]*)")?$/`

### When I wait for the app to finish

Wait until the app runs no event: every status tracker over its outputs is hidden again (or shows an error). Use it after an action whose result is not read at once. Fails, listing what still runs, after the event wait (worldParameters.gradio.jobWait).

```gherkin
When I wait for the app to finish
And we wait for the app to finish
Then I wait for the app to finish
When we wait for the app to finish
And I wait for the app to finish
```

Pattern: `/^(?:I |we )*wait for the app to finish$/`

### When I wait for the "Report status" output to finish

Wait until the event of one output has finished: its status tracker is hidden again (or shows an error).

```gherkin
When I wait for the "Report status" output to finish
And we wait for the "Results" output to finish
When I wait for the "Summary" output to finish
And I wait for the "Warm-up status" output to finish
When I wait for the "Counts" output to finish
```

Pattern: `/^(?:I |we )*wait for the "([^"]*)" output to finish$/`

### Then the "Report status" output should show the progress "Reading rows"

An output shows a progress text while its event runs (the step waits for it), or does not show it any more (the step waits for it to go). The text is what the function reports: its description, "2/5 steps", "processing".

```gherkin
Then the "Report status" output should show the progress "Reading rows"
And the "Report status" output should show the progress "steps"
Then the "Report status" output should not show the progress "Reading rows"
And the "Results" output should show the progress "processing"
Then the "Warm-up status" output should show the progress "processing"
```

Pattern: `/^the "([^"]*)" output should( not)? show the progress "([^"]*)"$/`

### Then the "Report status" output should be waiting in the queue

An output waits in the queue ("queue: 1/2" over it): its event is queued behind others that hold the places the function allows. Or it does not wait there any more.

```gherkin
Then the "Report status" output should be waiting in the queue
And the "Report status" output should not be waiting in the queue
Then the "Results" output should be waiting in the queue
And the "Warm-up status" output should not be waiting in the queue
Then the "Summary" output should not be waiting in the queue
```

Pattern: `/^the "([^"]*)" output should( not)? be waiting in the queue$/`

### Then the "Summary" output should show an error

An output shows that its event failed ("Error" over it), or not.

```gherkin
Then the "Summary" output should show an error
And the "Total" output should show an error
Then the "Summary" output should not show an error
And the "Counts" output should show an error
Then the "Report status" output should not show an error
```

Pattern: `/^the "([^"]*)" output should( not)? show an error$/`

### Then the app should show the message "The quantity must be at least 1."

The app shows a message box (a toast) that holds a text, or none does. With a kind, the box must be of that kind: an error, a warning or an info.

```gherkin
Then the app should show the message "The quantity must be at least 1."
And the app should show the error message "The quantity must be at least 1."
Then the app should not show the message "Please enter a name."
And the app should not show the error message "The quantity must be at least 1."
Then the app should show the warning message "Stock is low"
```

Pattern: `/^the app should( not)? show the (?:(error|warning|info) )?message "([^"]*)"$/`

### When I close the message "The quantity must be at least 1."

Close a message box (a toast) of the app with its close button, and wait until it is gone.

```gherkin
When I close the message "The quantity must be at least 1."
And we close the message "Please enter a name."
When I close the message "Please upload a text file first."
And I close the message "quantity"
When I close the message "Please choose a product."
```

Pattern: `/^(?:I |we )*close the message "([^"]*)"$/`
