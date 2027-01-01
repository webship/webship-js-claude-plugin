# @webship-js/stirling-pdf-steps

> Source: @webship-js/stirling-pdf-steps 2.0.0 (npm, MIT), https://github.com/webship/stirling-pdf-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the server should report the status "UP"
- Then the server should run the release "3.6.2"
- Then the server should offer the operation "merge-pdfs"
- When I download the result
- Then the downloaded PDF should have 4 pages
- Then page 1 of the downloaded PDF should be turned 90 degrees
- Then page 1 of the downloaded PDF should measure 595 by 842 points
- Then the downloaded PDF should be at most 50% the size of "pictures.pdf"
- When I add the PDF file "three-pages.pdf"
- Then the file list should show "three-pages.pdf"
- When I switch to the "Active Files" view
- Then the file "three-pages.pdf" should have 3 pages
- Then the files should come in the order "one-page.pdf, three-pages.pdf"
- When I sort the files by "File Name"
- When I undo the result
- When I choose "Page Numbers" in the tool
- When I fill in "Enter pages to split on" in the tool with "1"
- When I tick "Add a bookmark for each file" in the tool
- Then "Add a bookmark for each file" should be ticked in the tool
- When I press "Rotate Clockwise" in the tool
- Then the tool should be ready to run
- Then the run button should read "Merge (2 files)"
- When I run the tool
- Then the tool should show its result
- Then the tool should show 2 results
- Then the result should be named "merged_three-pages.pdf"
- Then the tool should report "damaged"
- When I open "Settings" from the account menu
- When I open the settings
- Then the settings should list the section "Appearance"
- When I choose the "Dark" theme
- Then the app should be drawn in dark colours
- When I turn on "Hide unavailable tools" in the settings
- Then "Hide unavailable tools" should be on in the settings
- Given I am on the PDF tools
- When I choose the "Merge" tool
- Then the "Merge" tool should be open
- When I go back to all tools
- Then the tools list should offer "Merge"
- Then the "Merge" tool should be available
- When I search the tools for "rotate"
- Then the tool search should offer "Rotate"
- When I choose "Rotate" from the tool search

Cucumber step definitions for the web PDF toolkit Stirling-PDF, a pack for webship-js (Playwright and Cucumber): the tools list and its search, choosing a tool, adding PDF files, the files of the workbench, a tool's options (split method and pages, rotation angle, compression level, merge order), running a tool and waiting for its result, downloading the result and checking the PDF that comes back (pages, rotation, size), the settings, and the server's own API, all waited on through the app's own signals. The suite keeps nothing on the server.

- Install: `npm install --save-dev @webship-js/stirling-pdf-steps`
- npm: https://www.npmjs.com/package/@webship-js/stirling-pdf-steps
- Source: https://github.com/webship/stirling-pdf-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/stirling-pdf-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (43)

### Then the server should report the status "UP"

The server reports a status (GET /api/v1/info/status): "UP" when it serves.

```gherkin
Then the server should report the status "UP"
Then the server should report the status "DOWN"
And the server should report the status "UP"
Then server should report the status "UP"
But the server should report the status "UP"
```

Pattern: `/^(?:the )*server should report the status "([^"]*)"$/`

### Then the server should run the release "3.6.2"

The server runs a release (GET /api/v1/info/status): the whole version ("3.6.2"), or its start ("3.6", "3").

```gherkin
Then the server should run the release "3.6.2"
Then the server should run the release "3.6"
And the server should run the release "3"
Then server should run the release "3.6.2"
But the server should run the release "4"
```

Pattern: `/^(?:the )*server should run the release "([^"]*)"$/`

### Then the server should offer the operation "merge-pdfs"

The server offers an operation by its name in the API (GET /api/v1/config/endpoints-availability: "merge-pdfs", "split-pages", "rotate-pdf", "compress-pdf"), or does not (an operation the server lacks the means for, such as "ocr-pdf" without an OCR engine).

```gherkin
Then the server should offer the operation "merge-pdfs"
Then the server should not offer the operation "ocr-pdf"
And the server should offer the operation "rotate-pdf"
Then server should offer the operation "compress-pdf"
But the server should not offer the operation "url-to-pdf"
```

Pattern: `/^(?:the )*server should( not)* offer the operation "([^"]*)"$/`

### When I download the result

Download the result of the open tool (its "Download" button) and keep the file the browser receives. A tool that made several files sends a zip archive of them.

```gherkin
When I download the result
And we download the result
When download the result
Then I download the result
Given I download the result
```

Pattern: `/^(?:I |we )*download the result$/`

### Then the downloaded PDF should have 4 pages

The downloaded PDF has so many pages.

```gherkin
Then the downloaded PDF should have 4 pages
Then the downloaded PDF should have 1 page
And the downloaded PDF should have 3 pages
Then downloaded PDF should have 2 pages
But the downloaded PDF should have 3 pages
```

Pattern: `/^(?:the )*downloaded PDF should have (\d+) pages?$/`

### Then page 1 of the downloaded PDF should be turned 90 degrees

A page of the downloaded PDF (counted from 1), or every page of it, is turned so many degrees clockwise (0, 90, 180 or 270), as a PDF reader shows it.

```gherkin
Then page 1 of the downloaded PDF should be turned 90 degrees
Then every page of the downloaded PDF should be turned 90 degrees
And page 2 of the downloaded PDF should be turned 0 degrees
Then every page of the downloaded PDF should be turned 180 degrees
But page 3 of the downloaded PDF should be turned 270 degrees
```

Pattern: `/^(?:every page|page (\d+)) of the downloaded PDF should be turned (\d+) degrees$/`

### Then page 1 of the downloaded PDF should measure 595 by 842 points

A page of the downloaded PDF (counted from 1) measures so many points wide by so many high (A4 is 595 by 842, US Letter 612 by 792), the size of the page before any turn. A merge keeps each page's size, so the sizes say which file each page came from.

```gherkin
Then page 1 of the downloaded PDF should measure 595 by 842 points
Then page 4 of the downloaded PDF should measure 612 by 792 points
And page 2 of the downloaded PDF should measure 595 by 420 points
Then page 1 of the downloaded PDF should measure 612 by 792 points
But page 3 of the downloaded PDF should measure 595 by 842 points
```

Pattern: `/^page (\d+) of the downloaded PDF should measure (\d+) by (\d+) points$/`

### Then the downloaded PDF should be at most 50% the size of "pictures.pdf"

The downloaded PDF is at most so many percent of the size of a file of the project (the file the result was made from, found as "I add the PDF file" finds it): a compression shrank it so much.

```gherkin
Then the downloaded PDF should be at most 50% the size of "pictures.pdf"
Then the downloaded PDF should be at most 100% the size of "three-pages.pdf"
And the downloaded PDF should be at most 20% the size of "pictures.pdf"
Then downloaded PDF should be at most 90% the size of "pictures.pdf"
But the downloaded PDF should be at most 10% the size of "pictures.pdf"
```

Pattern: `/^(?:the )*downloaded PDF should be at most (\d+)% the size of "([^"]*)"$/`

### When I add the PDF file "three-pages.pdf"

Add one PDF file, or several (a list with commas or "and"), the way the "Open from computer" button does, and wait until the app has taken them. Files are found in the project's tests/assets/ first (webship-js's resolveAssetFile); this pack ships three-pages.pdf, one-page.pdf, two-pages.pdf, pictures.pdf and not-a-pdf.pdf.

```gherkin
When I add the PDF file "three-pages.pdf"
When I add the PDF files "three-pages.pdf, one-page.pdf"
And we add the PDF files "one-page.pdf and two-pages.pdf"
When add the PDF file "pictures.pdf"
Given I add the PDF file "not-a-pdf.pdf"
```

Pattern: `/^(?:I |we )*add the PDF files? "([^"]*)"$/`

### Then the file list should show "three-pages.pdf"

The file list (the "PDF Library" at the side of the page) shows a file by its name, or does not.

```gherkin
Then the file list should show "three-pages.pdf"
Then the file list should not show "report.pdf"
And the file list should show "merged_three-pages.pdf"
Then file list should show "one-page.pdf"
But the file list should not show "three-pages.pdf"
```

Pattern: `/^(?:the )*file list should( not)* show "([^"]*)"$/`

### When I switch to the "Active Files" view

Switch the work area to one of its views: "Viewer" (one file's pages), "Page Editor" or "Active Files" (a card per file, with its page count).

```gherkin
When I switch to the "Active Files" view
When I switch to the "Viewer" view
And we switch to the "Page Editor" view
When switch to the "Active Files" view
Given I switch to the "Viewer" view
```

Pattern: `/^(?:I |we )*switch to the "([^"]*)" view$/`

### Then the file "three-pages.pdf" should have 3 pages

A file of the work area has so many pages, as its card in the "Active Files" view says ("PDF file - 3 Pages"). The step switches to that view first.

```gherkin
Then the file "three-pages.pdf" should have 3 pages
Then the file "one-page.pdf" should have 1 page
And the file "three-pages_2.pdf" should have 2 pages
Then file "merged_three-pages.pdf" should have 4 pages
But the file "three-pages_1.pdf" should have 1 page
```

Pattern: `/^(?:the )*file "([^"]*)" should have (\d+) pages?$/`

### Then the files should come in the order "one-page.pdf, three-pages.pdf"

The files of the "Active Files" view come in this order (a list with commas or "and"): the order a merge joins them in. The step switches to that view first.

```gherkin
Then the files should come in the order "one-page.pdf, three-pages.pdf"
Then the files should come in the order "three-pages.pdf, one-page.pdf"
And the files should come in the order "one-page.pdf and two-pages.pdf"
Then files should come in the order "three-pages.pdf, two-pages.pdf"
But the files should come in the order "two-pages.pdf, one-page.pdf"
```

Pattern: `/^(?:the )*files should come in the order "([^"]*)"$/`

### When I sort the files by "File Name"

Sort the files of the open tool (the "Sort Files" step of a merge) by "File Name" or "Date Modified", in ascending order or in descending order, and press "Sort".

```gherkin
When I sort the files by "File Name"
When I sort the files by "File Name" in descending order
And we sort the files by "Date Modified" in ascending order
When sort the files by "File Name" in ascending order
Given I sort the files by "Date Modified"
```

Pattern: `/^(?:I |we )*sort the files by "([^"]*)"(?: in (ascending|descending) order)*$/`

### When I undo the result

Take back the last result of the open tool ("Undo"): the files come back as they were before the run.

```gherkin
When I undo the result
And we undo the result
When undo the result
Then I undo the result
Given I undo the result
```

Pattern: `/^(?:I |we )*undo the result$/`

### When I choose "Page Numbers" in the tool

Choose an option of the open tool by its label: a choice of a group ("File Size" of "Compression Method") or a method card ("Page Numbers", "Page Count", "File Size" of a split).

```gherkin
When I choose "Page Numbers" in the tool
When I choose "File Size" in the tool
And we choose "Page Count" in the tool
When choose "Quality" in the tool
Given I choose "Document Count" in the tool
```

Pattern: `/^(?:I |we )*choose "([^"]*)" in the tool$/`

### When I fill in "Enter pages to split on" in the tool with "1"

Fill in a field of the open tool by its label (whole, or as its start: a label may end with a colon) or its placeholder, typing as a person does, and leave it.

```gherkin
When I fill in "Enter pages to split on" in the tool with "1"
When I fill in "Quality Adjustment" in the tool with "9"
And we fill in "Enter pages to split on:" in the tool with "1,2"
When fill in "Quality Adjustment" in the tool with "1"
Given I fill in "Enter pages to split on" in the tool with "2n"
```

Pattern: `/^(?:I |we )*fill in "([^"]*)" in the tool with "([^"]*)"$/`

### When I tick "Add a bookmark for each file" in the tool

Tick or clear a box of the open tool by its label ("Add a bookmark for each file", "Apply Grayscale for Compression"), as a person clicks it.

```gherkin
When I tick "Add a bookmark for each file" in the tool
When I clear "Add a bookmark for each file" in the tool
And we tick "Apply Grayscale for Compression" in the tool
When tick "Linearize PDF for fast web viewing" in the tool
Given I clear "Apply Grayscale for Compression" in the tool
```

Pattern: `/^(?:I |we )*(tick|clear) "([^"]*)" in the tool$/`

### Then "Add a bookmark for each file" should be ticked in the tool

A box of the open tool is ticked, or is not.

```gherkin
Then "Add a bookmark for each file" should be ticked in the tool
Then "Apply Grayscale for Compression" should not be ticked in the tool
And "Add a bookmark for each file" should not be ticked in the tool
Then "Linearize PDF for fast web viewing" should be ticked in the tool
But "Add a contents page listing each file" should not be ticked in the tool
```

Pattern: `/^"([^"]*)" should( not)* be ticked in the tool$/`

### When I press "Rotate Clockwise" in the tool

Press a button of the open tool by its label ("Rotate Clockwise", "Rotate Counterclockwise"), as a person clicks it.

```gherkin
When I press "Rotate Clockwise" in the tool
When I press "Rotate Counterclockwise" in the tool
And we press "Rotate Clockwise" in the tool
When press "Sort" in the tool
Given I press "Rotate Clockwise" in the tool
```

Pattern: `/^(?:I |we )*press "([^"]*)" in the tool$/`

### Then the tool should be ready to run

The run button of the open tool can be pressed (the tool has what it needs), or cannot.

```gherkin
Then the tool should be ready to run
Then the tool should not be ready to run
And the tool should be ready to run
Then tool should be ready to run
But the tool should not be ready to run
```

Pattern: `/^(?:the )*tool should( not)* be ready to run$/`

### Then the run button should read "Merge (2 files)"

The run button of the open tool reads a text ("Merge (2 files)", "Apply Rotation", "Split").

```gherkin
Then the run button should read "Merge (2 files)"
Then the run button should read "Apply Rotation"
And the run button should read "Compress"
Then run button should read "Split"
But the run button should read "Merge (3 files)"
```

Pattern: `/^(?:the )*run button should read "([^"]*)"$/`

### When I run the tool

Run the open tool (its run button) and wait until it shows its result or the app raises a message; the length of the wait is worldParameters.pdfTools.runWait. A message does not fail this step: the next step says what is wanted (the result, or the message).

```gherkin
When I run the tool
And we run the tool
When run the tool
Then I run the tool
Given I run the tool
```

Pattern: `/^(?:I |we )*run the tool$/`

### Then the tool should show its result

The open tool shows the result of its run (its "Review" step), or does not.

```gherkin
Then the tool should show its result
Then the tool should not show a result
And the tool should show its result
Then tool should show its result
But the tool should not show a result
```

Pattern: `/^(?:the )*tool should( not)* show (?:its|a) result$/`

### Then the tool should show 2 results

The open tool made so many files (a split makes one per part; the review counts them: "1 of 2").

```gherkin
Then the tool should show 2 results
Then the tool should show 1 result
And the tool should show 3 results
Then tool should show 2 results
But the tool should show 1 result
```

Pattern: `/^(?:the )*tool should show (\d+) results?$/`

### Then the result should be named "merged_three-pages.pdf"

The result the review shows is named so ("merged_three-pages.pdf", "three-pages_1.pdf").

```gherkin
Then the result should be named "merged_three-pages.pdf"
Then the result should be named "three-pages_1.pdf"
And the result should be named "three-pages.pdf"
Then result should be named "pictures.pdf"
But the result should be named "one-page.pdf"
```

Pattern: `/^(?:the )*result should be named "([^"]*)"$/`

### Then the tool should report "damaged"

The app raised a message that holds a text (a failed run, a file it cannot read), or did not.

```gherkin
Then the tool should report "damaged"
Then the tool should not report "damaged"
And the tool should report "This PDF is damaged and can't be opened."
Then tool should report "can't be opened"
But the tool should not report "error"
```

Pattern: `/^(?:the )*tool should( not)* report "([^"]*)"$/`

### When I open "Settings" from the account menu

Open an item of the account menu (the button at the foot of the side bar): "Settings", "Appearance" or "Keyboard Shortcuts", each a section of the settings page; then wait until the settings show.

```gherkin
When I open "Settings" from the account menu
When I open "Appearance" from the account menu
And we open "Keyboard Shortcuts" from the account menu
When open "Settings" from the account menu
Given I open "Appearance" from the account menu
```

Pattern: `/^(?:I |we )*open "([^"]*)" from the account menu$/`

### When I open the settings

Open the settings of the app from the account menu, and wait until they show.

```gherkin
When I open the settings
And we open the settings
When open the settings
Given I open the settings
Then I open the settings
```

Pattern: `/^(?:I |we )*open the settings$/`

### Then the settings should list the section "Appearance"

The settings list a section by its name ("Appearance", "Editor defaults", "Downloads"), or do not.

```gherkin
Then the settings should list the section "Appearance"
Then the settings should list the section "Downloads"
And the settings should not list the section "Teams"
Then settings should list the section "Editor defaults"
But the settings should not list the section "Billing"
```

Pattern: `/^(?:the )*settings should( not)* list the section "([^"]*)"$/`

### When I choose the "Dark" theme

Choose the theme of the app in the settings: "Light", "Dark" or "System".

```gherkin
When I choose the "Dark" theme
When I choose the "Light" theme
And we choose the "System" theme
When choose the "Dark" theme
Given I choose the "Light" theme
```

Pattern: `/^(?:I |we )*choose the "([^"]*)" theme$/`

### Then the app should be drawn in dark colours

The app is drawn in its light or its dark colours.

```gherkin
Then the app should be drawn in dark colours
Then the app should be drawn in light colours
And the app should be drawn in dark colours
Then app should be drawn in light colours
But the app should be drawn in light colours
```

Pattern: `/^(?:the )*app should be drawn in (light|dark) colours$/`

### When I turn on "Hide unavailable tools" in the settings

Turn a switch of the settings on or off by its label ("Hide unavailable tools", "Auto-unzip API responses"), as a person clicks it. The settings are kept in this browser.

```gherkin
When I turn on "Hide unavailable tools" in the settings
When I turn off "Auto-unzip API responses" in the settings
And we turn off "Hide unavailable tools" in the settings
When turn on "Hide unavailable conversions" in the settings
Given I turn on "Auto-unzip API responses" in the settings
```

Pattern: `/^(?:I |we )*turn (on|off) "([^"]*)" in the settings$/`

### Then "Hide unavailable tools" should be on in the settings

A switch of the settings is on, or off.

```gherkin
Then "Hide unavailable tools" should be on in the settings
Then "Hide unavailable tools" should be off in the settings
And "Auto-unzip API responses" should be on in the settings
Then "Hide unavailable conversions" should be off in the settings
But "Auto-unzip API responses" should be off in the settings
```

Pattern: `/^"([^"]*)" should be (on|off) in the settings$/`

### Given I am on the PDF tools

Open the PDF tools app at its start page (launchUrl) and wait until its tools list is drawn.

```gherkin
Given I am on the PDF tools
When I open the PDF tools
And we open the PDF tools
Given am on the PDF tools
When open the PDF tools
```

Pattern: `/^(?:I |we )*(?:am on|open) the PDF tools$/`

### When I choose the "Merge" tool

Choose a tool by its name, as the tools list shows it: from the list, or through the search when the list does not show it; then wait until the tool's panel is open. A tool this server cannot run fails with that reason.

```gherkin
When I choose the "Merge" tool
When I choose the "Split" tool
And we choose the "Rotate" tool
When I open the "Compress" tool
Given I choose the "Add Page Numbers" tool
```

Pattern: `/^(?:I |we )*(?:choose|open) the "([^"]*)" tool$/`

### Then the "Merge" tool should be open

The tool named so is open in the side panel (its name heads the panel), or is not.

```gherkin
Then the "Merge" tool should be open
Then the "Split" tool should not be open
And the "Rotate" tool should be open
Then "Compress" tool should be open
But the "Merge" tool should not be open
```

Pattern: `/^(?:the )*"([^"]*)" tool should( not)* be open$/`

### When I go back to all tools

Leave the open tool for the list of all tools ("Back to all tools").

```gherkin
When I go back to all tools
And we go back to all tools
When go back to all tools
Then I go back to all tools
Given I go back to all tools
```

Pattern: `/^(?:I |we )*go back to all tools$/`

### Then the tools list should offer "Merge"

The tools list offers a tool by its name (as a tool to choose, or greyed out when this server cannot run it), or does not. The list draws some groups' tools only once the group is open; the search finds every tool.

```gherkin
Then the tools list should offer "Merge"
Then the tools list should offer "Rotate"
And the tools list should not offer "Recognize Text (OCR)"
Then tools list should offer "Compress"
But the tools list should not offer "Print to Fax"
```

Pattern: `/^(?:the )*tools list should( not)* offer "([^"]*)"$/`

### Then the "Merge" tool should be available

A tool of the list can be chosen on this server (it is a link), or is greyed out because the server lacks what it needs (an OCR engine, a converter).

```gherkin
Then the "Merge" tool should be available
Then the "Recognize Text (OCR)" tool should be unavailable
And the "Split" tool should be available
Then "Auto Rotate" tool should be unavailable
But the "Compress" tool should be available
```

Pattern: `/^(?:the )*"([^"]*)" tool should be (available|unavailable)$/`

### When I search the tools for "rotate"

Search the tools: open the search box with its "Tools" filter and type a text, as a person looks a tool up.

```gherkin
When I search the tools for "rotate"
When I search the tools for "merge"
And we search the tools for "compr"
When search the tools for "page numbers"
Given I search the tools for "split"
```

Pattern: `/^(?:I |we )*search the tools for "([^"]*)"$/`

### Then the tool search should offer "Rotate"

The search box offers a tool by its name among its results, or does not.

```gherkin
Then the tool search should offer "Rotate"
Then the tool search should not offer "Merge"
And the tool search should offer "Auto Rotate"
Then tool search should offer "Compress"
But the tool search should not offer "Split"
```

Pattern: `/^(?:the )*tool search should( not)* offer "([^"]*)"$/`

### When I choose "Rotate" from the tool search

Choose a tool among the results of the search box, and wait until its panel is open.

```gherkin
When I choose "Rotate" from the tool search
When I choose "Merge" from the tool search
And we choose "Compress" from the tool search
When choose "Split" from the tool search
Given I choose "Add Page Numbers" from the tool search
```

Pattern: `/^(?:I |we )*choose "([^"]*)" from the tool search$/`
