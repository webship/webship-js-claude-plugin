# @webship-js/excalidraw-steps

> Source: @webship-js/excalidraw-steps 2.0.1 (npm, MIT), https://github.com/webship/excalidraw-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am on the whiteboard
- When I reload the whiteboard
- Then the whiteboard should be ready
- Then the canvas should hold 3 elements
- Then the canvas should hold 1 rectangle
- Then the canvas should be empty
- Then the canvas should show the text "Plan for the week"
- When I open the board menu
- When I choose "Export image..." in the board menu
- Then the board menu should offer "Export image..."
- When I reset the canvas
- Then the "Clear canvas" board dialog should be open
- Then the board dialog should say "This will clear the whole canvas"
- When I press "Cancel" in the board dialog
- When I pick the "Rectangle" tool
- Then the "Selection" tool should be active
- When I draw a rectangle
- When I draw a rectangle from 400, 200 to 560, 300
- When I draw a free-hand stroke
- When I connect the rectangle to the ellipse with an arrow
- Then an arrow should connect the rectangle to the ellipse
- When I add the text "Plan for the week"
- When I label the rectangle "Start"
- Then the rectangle should be labelled "Start"
- When I export the drawing as PNG
- Then the saved file should be a PNG image
- Then the exported image should show the text "Plan for the week"
- Then the exported image should carry the drawing
- When I save the drawing to a file
- Then the saved drawing should hold 3 elements
- When I open the drawing file "weekly-plan.json"
- When I select the rectangle
- When I select the text "Plan for the week"
- When I select everything
- When I select nothing
- Then 2 elements should be selected
- Then the rectangle should be selected
- When I delete the selection
- When I use the "Duplicate" action
- When I drag the selection 50 pixels right
- Then the rectangle should be at 300, 200
- When I undo
- When I redo
- Then I should be able to undo
- When I set the "Stroke style" of the selection to "Dashed"
- Then the "Stroke style" of the selection should be "Dashed"
- When I zoom in
- Then the zoom should be 100%
- When I keep the tool after drawing
- When I erase the rectangle

Cucumber step definitions for the open-source whiteboard (Excalidraw), a plugin for webship-js (Playwright and Cucumber): drawing rectangles, diamonds, ellipses, arrows, lines and free-hand strokes, adding texts and labels, connecting shapes with arrows, selecting, duplicating, dragging and deleting, undo and redo, counting the elements on the canvas, the main menu and its dialogs, exporting to PNG or SVG as a download, saving a drawing file and opening one.

- Install: `npm install --save-dev @webship-js/excalidraw-steps`
- npm: https://www.npmjs.com/package/@webship-js/excalidraw-steps
- Source: https://github.com/webship/excalidraw-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/excalidraw-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (50)

### Given I am on the whiteboard

Opens the whiteboard (worldParameters.whiteboard.path on the launch URL, "/" by default) and waits until its toolbar and canvas are there. Each scenario starts in a new browser, so the canvas starts empty.

```gherkin
Given I am on the whiteboard
When I go to the whiteboard
Given we are on the whiteboard
When we go to the whiteboard
And I go to the whiteboard
```

Pattern: `/^(?:I |we )*(?:am on|are on|go to) the whiteboard$/`

### When I reload the whiteboard

Loads the whiteboard again, as a person does with the reload button: the drawing comes back from what the app keeps in the browser.

```gherkin
When I reload the whiteboard
And I reload the whiteboard
When we reload the whiteboard
Given I reload the whiteboard
Then I reload the whiteboard
```

Pattern: `/^(?:I |we )*reload the whiteboard$/`

### Then the whiteboard should be ready

Checks that the whiteboard is shown: its toolbar and its canvas.

```gherkin
Then the whiteboard should be ready
And the whiteboard should be ready
Then the whiteboard should be ready
Given the whiteboard should be ready
When the whiteboard should be ready
```

Pattern: `/^the whiteboard should be ready$/`

### Then the canvas should hold 3 elements

Checks how many elements the canvas holds (every kind together; the deleted ones do not count). It waits until the scene the app keeps says so, and fails with what the canvas holds.

```gherkin
Then the canvas should hold 3 elements
Then the canvas should hold 1 element
And the canvas should hold 0 elements
Then the canvas should hold 12 elements
And the canvas should hold 2 elements
```

Pattern: `/^the canvas should hold (\d+) elements?$/`

### Then the canvas should hold 1 rectangle

Checks how many elements of one kind the canvas holds: rectangles, diamonds, ellipses, arrows, lines, texts (or "text elements"), drawings (free-hand), images, frames.

```gherkin
Then the canvas should hold 1 rectangle
Then the canvas should hold 2 ellipses
And the canvas should hold 1 arrow
Then the canvas should hold 0 diamonds
And the canvas should hold 3 text elements
```

Pattern: `/^the canvas should hold (\d+) (rectangles?|diamonds?|ellipses?|arrows?|lines?|texts?|text elements?|drawings?|images?|frames?)$/`

### Then the canvas should be empty

Checks that the canvas holds nothing (or nothing any more: deleted elements do not count).

```gherkin
Then the canvas should be empty
And the canvas should be empty
Then the canvas should be empty
Given the canvas should be empty
When the canvas should be empty
```

Pattern: `/^the canvas should be empty$/`

### Then the canvas should show the text "Plan for the week"

Checks that a text element (or the label of a shape) on the canvas reads a text, letter case and white space aside; or that none does.

```gherkin
Then the canvas should show the text "Plan for the week"
And the canvas should not show the text "Draft"
Then the canvas should show the text "Start"
Then the canvas should not show the text "Removed note"
And the canvas should show the text "Ship it"
```

Pattern: `/^the canvas should( not)? show the text "([^"]*)"$/`

### When I open the board menu

Opens the main menu (the button at the top left) and waits for its items.

```gherkin
When I open the board menu
And I open the board menu
When we open the board menu
Given I open the board menu
Then I open the board menu
```

Pattern: `/^(?:I |we )*open the board menu$/`

### When I choose "Export image..." in the board menu

Chooses an item of the main menu by the text a person reads, opening the menu first ("Open", "Save to...", "Export image...", "Reset the canvas", "Help", "Find on canvas"…). A trailing "..." may be left out.

```gherkin
When I choose "Export image..." in the board menu
When I choose "Reset the canvas" in the board menu
And I choose "Save to" in the board menu
When we choose "Help" in the board menu
And I choose "Open" in the board menu
```

Pattern: `/^(?:I |we )*choose "([^"]*)" in the board menu$/`

### Then the board menu should offer "Export image..."

Checks that the main menu offers an item (or does not), opening the menu first.

```gherkin
Then the board menu should offer "Export image..."
And the board menu should offer "Reset the canvas"
Then the board menu should not offer "Delete everything"
Then the board menu should offer "Open"
And the board menu should offer "Save to..."
```

Pattern: `/^the board menu should( not)? offer "([^"]*)"$/`

### When I reset the canvas

Clears the canvas through the main menu ("Reset the canvas", then "Confirm" in the "Clear canvas" dialog) and waits until the canvas is empty.

```gherkin
When I reset the canvas
And I reset the canvas
When we reset the canvas
Given I reset the canvas
Then I reset the canvas
```

Pattern: `/^(?:I |we )*reset the canvas$/`

### Then the "Clear canvas" board dialog should be open

Checks that a dialog of the app is open, by its title ("Clear canvas", "Export image", "Save to...", "Load from file", "Error"…), or that none with that title is.

```gherkin
Then the "Clear canvas" board dialog should be open
And the "Export image" board dialog should be open
Then the "Load from file" board dialog should not be open
Then the "Error" board dialog should be open
And the "Save to..." board dialog should be open
```

Pattern: `/^the "([^"]*)" board dialog should( not)? be open$/`

### Then the board dialog should say "This will clear the whole canvas"

Checks that the open dialog of the app says a text (a part of what it reads).

```gherkin
Then the board dialog should say "This will clear the whole canvas"
And the board dialog should say "invalid file"
Then the board dialog should say "Loading from a file will replace your existing content"
Then the board dialog should say "Are you sure?"
And the board dialog should say "Embed scene"
```

Pattern: `/^the board dialog should say "([^"]*)"$/`

### When I press "Cancel" in the board dialog

Presses a button of the open dialog of the app, by its name ("Confirm", "Cancel", "Load from file"…), or closes the dialog: with its close button where it has one, else with a click outside it, as a person does.

```gherkin
When I press "Cancel" in the board dialog
When I press "Confirm" in the board dialog
And I close the board dialog
When we press "Load from file" in the board dialog
When we close the board dialog
```

Pattern: `/^(?:I |we )*(?:press "([^"]*)" in|close) the board dialog$/`

### When I pick the "Rectangle" tool

Picks a tool of the toolbar by the name it shows ("Selection", "Hand", "Rectangle", "Diamond", "Ellipse", "Arrow", "Line", "Draw", "Text", "Insert image", "Eraser") and waits until it is on.

```gherkin
When I pick the "Rectangle" tool
When I pick the "Arrow" tool
And I pick the "Selection" tool
When we pick the "Text" tool
And I pick the "Eraser" tool
```

Pattern: `/^(?:I |we )*pick the "([^"]*)" tool$/`

### Then the "Selection" tool should be active

Checks which tool of the toolbar is on.

```gherkin
Then the "Selection" tool should be active
And the "Rectangle" tool should be active
Then the "Arrow" tool should be active
Then the "Text" tool should be active
And the "Hand" tool should be active
```

Pattern: `/^the "([^"]*)" tool should be active$/`

### When I draw a rectangle

Draws a shape, an arrow or a line with its tool at the next free place of the canvas, and waits until the canvas holds it. After drawing, the toolbar goes back to the Selection tool, as the app does.

```gherkin
When I draw a rectangle
When I draw an ellipse
And I draw an arrow
When we draw a diamond
And I draw a line
```

Pattern: `/^(?:I |we )*draw (?:a|an) (rectangle|diamond|ellipse|arrow|line)$/`

### When I draw a rectangle from 400, 200 to 560, 300

Draws a shape, an arrow or a line between two points of the canvas (pixels from its top left corner), and waits until the canvas holds it.

```gherkin
When I draw a rectangle from 400, 200 to 560, 300
When I draw an arrow from 400, 400 to 700, 400
And I draw an ellipse from 650, 200 to 800, 300
When we draw a diamond from 300, 450 to 420, 560
And I draw a line from 300, 600 to 600, 650
```

Pattern: `/^(?:I |we )*draw (?:a|an) (rectangle|diamond|ellipse|arrow|line) from (\d+), ?(\d+) to (\d+), ?(\d+)$/`

### When I draw a free-hand stroke

Draws a free-hand stroke with the Draw tool at the next free place of the canvas.

```gherkin
When I draw a free-hand stroke
And I draw a free-hand stroke
When we draw a free-hand stroke
Given I draw a free-hand stroke
Then I draw a free-hand stroke
```

Pattern: `/^(?:I |we )*draw a free-hand stroke$/`

### When I connect the rectangle to the ellipse with an arrow

Draws an arrow from one shape to another (the last of each kind on the canvas, or a shape with a text label: "the rectangle "Start""), from edge to edge, so the app binds the arrow to both; waits until the arrow is bound.

```gherkin
When I connect the rectangle to the ellipse with an arrow
When I connect the ellipse to the diamond with an arrow
And I connect the diamond to the rectangle with an arrow
When we connect the rectangle to the ellipse with an arrow
And I connect the ellipse to the rectangle with an arrow
```

Pattern: `/^(?:I |we )*connect the (rectangle|diamond|ellipse) to the (rectangle|diamond|ellipse) with an arrow$/`

### Then an arrow should connect the rectangle to the ellipse

Checks that an arrow on the canvas starts at one shape and ends at another (it is bound to both).

```gherkin
Then an arrow should connect the rectangle to the ellipse
And an arrow should connect the ellipse to the diamond
Then an arrow should connect the diamond to the rectangle
Then an arrow should connect the ellipse to the rectangle
And an arrow should connect the rectangle to the diamond
```

Pattern: `/^an arrow should connect the (rectangle|diamond|ellipse) to the (rectangle|diamond|ellipse)$/`

### When I add the text "Plan for the week"

Adds a text with the Text tool at the next free place of the canvas (or at a point of it: pixels from its top left corner), and waits until the canvas shows it.

```gherkin
When I add the text "Plan for the week"
When I add the text "Start" at 400, 250
And I add the text "Ship it"
When we add the text "Notes"
And I add the text "Done" at 700, 500
```

Pattern: `/^(?:I |we )*add the text "([^"]*)"(?: at (\d+), ?(\d+))?$/`

### When I label the rectangle "Start"

Gives a shape a text label (a double click in the shape opens its text box), and waits until the canvas shows it. The shape is the last of its kind on the canvas.

```gherkin
When I label the rectangle "Start"
When I label the ellipse "Finish"
And I label the diamond "Decide"
When we label the rectangle "Draft"
And I label the ellipse "Review"
```

Pattern: `/^(?:I |we )*label the (rectangle|diamond|ellipse) "([^"]*)"$/`

### Then the rectangle should be labelled "Start"

Checks that a shape on the canvas carries a text label.

```gherkin
Then the rectangle should be labelled "Start"
And the ellipse should be labelled "Finish"
Then the diamond should be labelled "Decide"
Then the rectangle should be labelled "Draft"
And the ellipse should be labelled "Review"
```

Pattern: `/^the (rectangle|diamond|ellipse) should be labelled "([^"]*)"$/`

### When I export the drawing as PNG

Exports the drawing as a PNG or an SVG image through "Export image..." in the board menu, and waits for the file. The whole drawing is exported ("Only selected" is turned off when something is selected), with the dialog's other switches as they are, or with one of "Background", "Dark mode", "Embed scene" or "Only selected" turned on or off first. The dialog stays open, as in the app; close it with "I close the board dialog".

```gherkin
When I export the drawing as PNG
When I export the drawing as SVG
And I export the drawing as PNG with "Embed scene" on
When I export the drawing as SVG with "Background" off
When we export the drawing as PNG with "Dark mode" on
```

Pattern: `/^(?:I |we )*export the drawing as (PNG|SVG)(?: with "([^"]*)" (on|off))?$/`

### Then the saved file should be a PNG image

Checks the kind of the last file the drawing was exported or saved to: "PNG", "SVG" or "drawing" (a drawing file the app opens again), read from its content.

```gherkin
Then the saved file should be a PNG image
Then the saved file should be an SVG image
And the saved file should be a drawing file
Then the saved file should be a PNG image
And the saved file should be an SVG image
```

Pattern: `/^the saved file should be (?:a|an) (PNG image|SVG image|drawing file)$/`

### Then the exported image should show the text "Plan for the week"

Checks that the last exported SVG image shows a text of the drawing (or does not): the text is in the image as text, which a person can search and a screen reader can read.

```gherkin
Then the exported image should show the text "Plan for the week"
And the exported image should not show the text "Draft"
Then the exported image should show the text "Start"
Then the exported image should not show the text "Removed"
And the exported image should show the text "Ship it"
```

Pattern: `/^the exported image should( not)? show the text "([^"]*)"$/`

### Then the exported image should carry the drawing

Checks that the last exported image carries the drawing itself ("Embed scene" on), so the app can open the image again as a drawing; or that it does not.

```gherkin
Then the exported image should carry the drawing
And the exported image should not carry the drawing
Then the exported image should carry the drawing
Then the exported image should not carry the drawing
And the exported image should carry the drawing
```

Pattern: `/^the exported image should( not)? carry the drawing$/`

### When I save the drawing to a file

Saves the drawing to a drawing file ("Save to..." in the board menu, then "Save to file"), and waits for the file.

```gherkin
When I save the drawing to a file
And I save the drawing to a file
When we save the drawing to a file
Given I save the drawing to a file
Then I save the drawing to a file
```

Pattern: `/^(?:I |we )*save the drawing to a file$/`

### Then the saved drawing should hold 3 elements

Checks how many elements the last saved drawing file holds (deleted ones left out), every kind together or of one kind.

```gherkin
Then the saved drawing should hold 3 elements
And the saved drawing should hold 1 rectangle
Then the saved drawing should hold 2 arrows
Then the saved drawing should hold 0 elements
And the saved drawing should hold 1 text element
```

Pattern: `/^the saved drawing should hold (\d+) (elements?|rectangles?|diamonds?|ellipses?|arrows?|lines?|texts?|text elements?|drawings?|images?|frames?)$/`

### When I open the drawing file "weekly-plan.json"

Opens a drawing file through "Open" in the board menu and the browser's file chooser. The file is found in the project's tests/assets/ folder, the project root or this pack (webship-js's asset lookup). When the canvas holds a drawing, the app first asks in its "Load from file" dialog; this step answers "Load from file", as a person who opens a file means to. A file that is a drawing replaces the canvas; for one that is not, the app shows its "Error" dialog (check it with the dialog steps).

```gherkin
When I open the drawing file "weekly-plan.json"
When I open the drawing file "tests/assets/flow.json"
And I open the drawing file "not-a-drawing.json"
When we open the drawing file "weekly-plan.json"
And I open the drawing file "drawings/team-board.json"
```

Pattern: `/^(?:I |we )*open the drawing file "([^"]*)"$/`

### When I select the rectangle

Selects an element by clicking it with the Selection tool: the last of its kind on the canvas. "Also" adds it to the selection (Shift and click).

```gherkin
When I select the rectangle
When I select the arrow
And I also select the ellipse
When we select the diamond
And I also select the line
```

Pattern: `/^(?:I |we )*(also )?select the (rectangle|diamond|ellipse|arrow|line|drawing|image)$/`

### When I select the text "Plan for the week"

Selects a text element (or a shape's label) by the text it reads. "Also" adds it to the selection.

```gherkin
When I select the text "Plan for the week"
And I also select the text "Start"
When we select the text "Notes"
When I select the text "Ship it"
And I also select the text "Done"
```

Pattern: `/^(?:I |we )*(also )?select the text "([^"]*)"$/`

### When I select everything

Selects every element of the canvas with the keyboard (Control+A, or Meta+A on a Mac), and waits until they are all selected.

```gherkin
When I select everything
And I select everything
When we select everything
Given I select everything
Then I select everything
```

Pattern: `/^(?:I |we )*select everything$/`

### When I select nothing

Clears the selection with Escape, as a person does, and waits until nothing is selected.

```gherkin
When I select nothing
And I select nothing
When we select nothing
Given I select nothing
Then I select nothing
```

Pattern: `/^(?:I |we )*select nothing$/`

### Then 2 elements should be selected

Checks how many elements are selected (a label counts with its shape: it is not counted on its own), or that nothing is.

```gherkin
Then 2 elements should be selected
Then 1 element should be selected
And nothing should be selected
Then 4 elements should be selected
Then nothing should be selected
```

Pattern: `/^(?:(\d+) elements? should be|nothing should be) selected$/`

### Then the rectangle should be selected

Checks that an element of a kind (or a text) is among the selected ones.

```gherkin
Then the rectangle should be selected
And the arrow should be selected
Then the ellipse should be selected
Then the diamond should be selected
And the line should be selected
```

Pattern: `/^the (rectangle|diamond|ellipse|arrow|line|drawing|image) should be selected$/`

### When I delete the selection

Deletes what is selected with the Delete key, and waits until it is gone from the canvas.

```gherkin
When I delete the selection
And I delete the selection
When we delete the selection
Given I delete the selection
Then I delete the selection
```

Pattern: `/^(?:I |we )*delete the selection$/`

### When I use the "Duplicate" action

Uses an action of the side panel on the selection, by the name it shows ("Delete", "Duplicate", "Group selection", "Ungroup selection"…). Delete and Duplicate wait until the canvas holds fewer or more elements.

```gherkin
When I use the "Duplicate" action
When I use the "Delete" action
And I use the "Group selection" action
When we use the "Duplicate" action
And I use the "Ungroup selection" action
```

Pattern: `/^(?:I |we )*use the "([^"]*)" action$/`

### When I drag the selection 50 pixels right

Moves the selection by dragging it with the pointer, as a person does: from where its first element is picked, a number of pixels on the screen left, right, up or down; waits until it has moved.

```gherkin
When I drag the selection 50 pixels right
When I drag the selection 40 pixels down
And I drag the selection 30 pixels left
When we drag the selection 20 pixels up
And I drag the selection 100 pixels right
```

Pattern: `/^(?:I |we )*drag the selection (\d+) pixels? (left|right|up|down)$/`

### Then the rectangle should be at 300, 200

Checks where the last element of a kind is on the canvas: the position of its top left corner in the drawing's own pixels (what the app shows as X and Y), rounded.

```gherkin
Then the rectangle should be at 300, 200
And the ellipse should be at 520, 160
Then the diamond should be at 0, 0
Then the arrow should be at 260, 260
And the line should be at 100, 400
```

Pattern: `/^the (rectangle|diamond|ellipse|arrow|line|drawing|image) should be at (-?\d+), ?(-?\d+)$/`

### When I undo

Undoes the last change with the "Undo" button (or with the keyboard: Control+Z), once or a number of times, and waits until the canvas has changed back.

```gherkin
When I undo
When I undo 2 times
And I undo with the keyboard
When we undo 3 times
And I undo 2 times with the keyboard
```

Pattern: `/^(?:I |we )*undo(?: (\d+) times)?( with the keyboard)?$/`

### When I redo

Redoes what was undone with the "Redo" button (or with the keyboard: Control+Shift+Z), once or a number of times, and waits until the canvas has changed again.

```gherkin
When I redo
When I redo 2 times
And I redo with the keyboard
When we redo 3 times
And I redo 2 times with the keyboard
```

Pattern: `/^(?:I |we )*redo(?: (\d+) times)?( with the keyboard)?$/`

### Then I should be able to undo

Checks whether there is something to undo or to redo: the "Undo" or "Redo" button is enabled or disabled.

```gherkin
Then I should be able to undo
And I should not be able to redo
Then I should be able to redo
Then I should not be able to undo
And we should be able to undo
```

Pattern: `/^(?:I |we )*should( not)? be able to (undo|redo)$/`

### When I set the "Stroke style" of the selection to "Dashed"

Chooses an option of a group of the side panel for the selection ("Dashed" for "Stroke style", "Bold" for "Stroke width", "Architect" for "Sloppiness", "Sharp" for "Edges"…), by the name its tooltip shows, and waits until it is chosen.

```gherkin
When I set the "Stroke style" of the selection to "Dashed"
When I set the "Stroke width" of the selection to "Extra bold"
And I set the "Sloppiness" of the selection to "Architect"
When we set the "Edges" of the selection to "Sharp"
And I set the "Stroke style" of the selection to "Dotted"
```

Pattern: `/^(?:I |we )*set the "([^"]*)" of the selection to "([^"]*)"$/`

### Then the "Stroke style" of the selection should be "Dashed"

Checks which option of a group of the side panel is chosen for the selection.

```gherkin
Then the "Stroke style" of the selection should be "Dashed"
And the "Stroke width" of the selection should be "Bold"
Then the "Sloppiness" of the selection should be "Artist"
Then the "Edges" of the selection should be "Round"
And the "Stroke style" of the selection should be "Solid"
```

Pattern: `/^the "([^"]*)" of the selection should be "([^"]*)"$/`

### When I zoom in

Zooms the board in or out, or back to 100%, with the zoom buttons at the bottom left, and waits until the zoom shown has changed.

```gherkin
When I zoom in
When I zoom out
And I reset the zoom
When we zoom in
And I zoom out
```

Pattern: `/^(?:I |we )*(zoom in|zoom out|reset the zoom)$/`

### Then the zoom should be 100%

Checks the zoom the board shows (on its "Reset zoom" button).

```gherkin
Then the zoom should be 100%
Then the zoom should be 110%
And the zoom should be 90%
Then the zoom should be 120%
And the zoom should be 100%
```

Pattern: `/^the zoom should be (\d+)%$/`

### When I keep the tool after drawing

Turns the lock of the toolbar on or off: with it on, the tool picked stays on after drawing, so several shapes are drawn one after the other.

```gherkin
When I keep the tool after drawing
When I stop keeping the tool after drawing
And I keep the tool after drawing
When we keep the tool after drawing
And we stop keeping the tool after drawing
```

Pattern: `/^(?:I |we )*(keep|stop keeping) the tool after drawing$/`

### When I erase the rectangle

Erases an element with the Eraser tool: the last of its kind on the canvas, or a text by what it reads; waits until it is gone.

```gherkin
When I erase the rectangle
When I erase the arrow
And I erase the text "Draft"
When we erase the ellipse
And I erase the line
```

Pattern: `/^(?:I |we )*erase the (?:(rectangle|diamond|ellipse|arrow|line|drawing)|text "([^"]*)")$/`
