# @webship-js/leaflet-steps

> Source: @webship-js/leaflet-steps 2.0.2 (npm, MIT), https://github.com/webship/leaflet-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I choose the "Dark" base layer
- When I turn on the "Mountain ranges" layer
- Then the "Light" base layer should be chosen
- Then the "Capitals" layer should be on
- Then the map should offer the base layers "Light, Dark"
- Then the map should be shown
- Then the page should show 2 maps
- Then the credits of the map should read "Grid tiles drawn by the test app"
- When I drag the map 200 pixels to the left
- Then the map should have 6 markers
- Then the map view should show 6 markers
- Then the map should have the markers "London, Paris, Berlin"
- Then the map view should show the marker "Paris"
- When I click the marker "Paris"
- When I point at the marker "Paris"
- Then the map should show the tooltip "Paris, a capital"
- When I open the popup of the marker "Paris"
- Then the map should show a popup
- Then the popup should read "Capital of France, on the Seine."
- Then the popup should have the heading "Paris"
- When I close the popup
- Then the map should have 2 shapes
- When I click the shape "Alps"
- Then the map view should show the shape "Alps"
- Then the map view should show the place 48.8566, 2.3522
- Then the map should be centred on 48.8566, 2.3522
- When I zoom in on the map
- When I double-click the map
- Then the zoom level of the map should be 4
- Then zooming in on the map should not be available

Cucumber step definitions for pages with Leaflet maps, a pack for webship-js (Playwright and Cucumber): the map shown and loaded, zoom in and out, markers counted and found in view, popups and tooltips read and closed, base layers and overlays switched in the layers control, GeoJSON shapes found and clicked, and the place the map view shows, each step waiting on the map's own signals (tiles loaded, the zoom animation and the pan over), never on a fixed time.

- Install: `npm install --save-dev @webship-js/leaflet-steps`
- npm: https://www.npmjs.com/package/@webship-js/leaflet-steps
- Source: https://github.com/webship/leaflet-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/leaflet-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (30)

### When I choose the "Dark" base layer

Choose a base layer (the background) in the layers control of a map, and wait until its tiles are loaded.

```gherkin
When I choose the "Dark" base layer
And I choose the "Light" base layer on the map
When we choose the "Satellite" base layer on the "Overview" map
And I choose the "Dark" base layer on the map
When I choose the "Streets" base layer
```

Pattern: `/^(?:I |we )*choose the "([^"]*)" base layer(?: on the (?:"([^"]*)" )?map)?$/`

### When I turn on the "Mountain ranges" layer

Turn a layer on or off in the layers control of a map.

```gherkin
When I turn on the "Mountain ranges" layer
And I turn off the "Capitals" layer
When we turn off the "Rivers" layer on the map
And I turn on the "Cycle paths" layer on the "Overview" map
When I turn on the "Capitals" layer
```

Pattern: `/^(?:I |we )*turn (on|off) the "([^"]*)" layer(?: on the (?:"([^"]*)" )?map)?$/`

### Then the "Light" base layer should be chosen

A base layer is the chosen one, or not.

```gherkin
Then the "Light" base layer should be chosen
And the "Dark" base layer should not be chosen
Then the "Dark" base layer of the map should be chosen
But the "Light" base layer of the "Overview" map should not be chosen
Then the "Streets" base layer should be chosen
```

Pattern: `/^the "([^"]*)" base layer(?: of the (?:"([^"]*)" )?map)? should( not)? be chosen$/`

### Then the "Capitals" layer should be on

A layer is on, or off.

```gherkin
Then the "Capitals" layer should be on
And the "Mountain ranges" layer should be off
Then the "Rivers" layer of the map should be on
And the "Cycle paths" layer of the "Overview" map should be off
Then the "Mountain ranges" layer should be on
```

Pattern: `/^the "([^"]*)" layer(?: of the (?:"([^"]*)" )?map)? should be (on|off)$/`

### Then the map should offer the base layers "Light, Dark"

The base layers, or the other layers, the layers control of a map offers, in order.

```gherkin
Then the map should offer the base layers "Light, Dark"
And the map should offer the layers "Capitals, Mountain ranges, Rivers"
Then the "Overview" map should offer the base layers "Streets, Satellite"
And the "Overview" map should offer the layers "Cycle paths"
Then the map should offer the base layers "Light, Dark"
```

Pattern: `/^the (?:"([^"]*)" )?map should offer the (base )?layers "([^"]*)"$/`

### Then the map should be shown

A map is shown: on the page, with a size, every tile in view loaded and the map at rest. A tile that does not load fails the step (a tile server that does not answer).

```gherkin
Then the map should be shown
And the "Overview" map should be shown
Then the "Paris sights" map should be shown
And the map should be shown
Then the "Store finder" map should be shown
```

Pattern: `/^the (?:"([^"]*)" )?map should be shown$/`

### Then the page should show 2 maps

How many maps the page shows.

```gherkin
Then the page should show 2 maps
And the page should show 1 map
Then the page should show no maps
And the page should show 3 maps
Then the page should show 1 map
```

Pattern: `/^the page should show (\d+|no) maps?$/`

### Then the credits of the map should read "Grid tiles drawn by the test app"

The credits of a map (the attribution in its corner) read a text, or not.

```gherkin
Then the credits of the map should read "Grid tiles drawn by the test app"
And the credits of the "Overview" map should read "Grid tiles"
Then the credits of the map should not read "Dark tiles"
And the credits of the map should read "Map data from the city"
Then the credits of the "Paris sights" map should read "test app"
```

Pattern: `/^the credits of the (?:"([^"]*)" )?map should( not)? read "([^"]*)"$/`

### When I drag the map 200 pixels to the left

Drag a map with the pointer, the way a person moves it: from its middle, a number of pixels to one side; then wait until it is at rest (the glide after the drag is over and the new tiles are loaded).

```gherkin
When I drag the map 200 pixels to the left
And I drag the "Overview" map 150 pixels to the right
When I drag the map 100 pixels up
And we drag the map 80 pixels down
When I drag the "Paris sights" map 120 pixels to the left
```

Pattern: `/^(?:I |we )*drag the (?:"([^"]*)" )?map (\d+) pixels (to the left|to the right|up|down)$/`

### Then the map should have 6 markers

How many markers a map has, in view or not.

```gherkin
Then the map should have 6 markers
And the "Paris sights" map should have 3 markers
Then the map should have no markers
And the map should have 1 marker
Then the "Overview" map should have no markers
```

Pattern: `/^the (?:"([^"]*)" )?map should have (\d+|no) markers?$/`

### Then the map view should show 6 markers

How many markers the view of a map shows (their middle inside the map).

```gherkin
Then the map view should show 6 markers
And the map view should show 1 marker
Then the "Paris sights" map view should show 3 markers
And the map view should show no markers
Then the "Overview" map view should show 2 markers
```

Pattern: `/^the (?:"([^"]*)" )?map view should show (\d+|no) markers?$/`

### Then the map should have the markers "London, Paris, Berlin"

A map has these markers (by name, in any order; it may have others).

```gherkin
Then the map should have the markers "London, Paris, Berlin"
And the "Paris sights" map should have the markers "Louvre, Notre-Dame"
Then the map should have the markers "Rome"
And the map should have the markers "Madrid, Vienna"
Then the "Store finder" map should have the markers "Main street, Station"
```

Pattern: `/^the (?:"([^"]*)" )?map should have the markers "([^"]*)"$/`

### Then the map view should show the marker "Paris"

A marker is in the view of a map, or not (on the map, but out of view; or not on the map at all).

```gherkin
Then the map view should show the marker "Paris"
And the map view should not show the marker "Madrid"
Then the "Paris sights" map view should show the marker "Louvre"
But the map view should not show the marker "London"
Then the map view should show the marker "Rome"
```

Pattern: `/^the (?:"([^"]*)" )?map view should( not)? show the marker "([^"]*)"$/`

### When I click the marker "Paris"

Click a marker in view (it opens its popup, if it has one). A marker out of view fails the step: a person cannot click it either.

```gherkin
When I click the marker "Paris"
And I click the marker "Louvre" on the "Paris sights" map
When we click the marker "Rome"
And I click the marker "Vienna" on the map
When I click the marker "Eiffel Tower" on the "Paris sights" map
```

Pattern: `/^(?:I |we )*click the marker "([^"]*)"(?: on the (?:"([^"]*)" )?map)?$/`

### When I point at the marker "Paris"

Point at a marker (the pointer over it): it shows its tooltip, if it has one.

```gherkin
When I point at the marker "Paris"
And I point at the marker "Louvre" on the "Paris sights" map
When we point at the marker "Berlin"
And I point at the marker "Rome" on the map
When I point at the marker "Madrid"
```

Pattern: `/^(?:I |we )*point at the marker "([^"]*)"(?: on the (?:"([^"]*)" )?map)?$/`

### Then the map should show the tooltip "Paris, a capital"

A map shows a tooltip with a text, or not.

```gherkin
Then the map should show the tooltip "Paris, a capital"
And the map should not show the tooltip "Rome, a capital"
Then the "Overview" map should show the tooltip "Paris"
But the map should not show the tooltip "Berlin"
Then the map should show the tooltip "Madrid, a capital"
```

Pattern: `/^the (?:"([^"]*)" )?map should( not)? show the tooltip "([^"]*)"$/`

### When I open the popup of the marker "Paris"

Open the popup of a marker: a click on it, then the popup shown and the map at rest.

```gherkin
When I open the popup of the marker "Paris"
And I open the popup of the marker "Louvre" on the "Paris sights" map
When we open the popup of the marker "Rome"
And I open the popup of the marker "Berlin" on the map
When I open the popup of the marker "Notre-Dame" on the "Paris sights" map
```

Pattern: `/^(?:I |we )*open the popup of the marker "([^"]*)"(?: on the (?:"([^"]*)" )?map)?$/`

### Then the map should show a popup

A map shows a popup, or none.

```gherkin
Then the map should show a popup
And the map should show no popup
Then the "Paris sights" map should show a popup
But the "Overview" map should show no popup
Then the map should show no popup
```

Pattern: `/^the (?:"([^"]*)" )?map should show (a|no) popup$/`

### Then the popup should read "Capital of France, on the Seine."

The popup open on a map reads a text, or not.

```gherkin
Then the popup should read "Capital of France, on the Seine."
And the popup should not read "Capital of Italy"
Then the popup on the "Paris sights" map should read "330 metres high"
And the popup on the map should read "on the Seine"
Then the popup should read "A rough outline of the range"
```

Pattern: `/^the popup(?: on the (?:"([^"]*)" )?map)? should( not)? read "([^"]*)"$/`

### Then the popup should have the heading "Paris"

The heading of the popup open on a map (its first heading) is a text.

```gherkin
Then the popup should have the heading "Paris"
And the popup on the "Paris sights" map should have the heading "Louvre"
Then the popup should have the heading "Alps"
And the popup on the map should have the heading "Rome"
Then the popup should have the heading "Danube"
```

Pattern: `/^the popup(?: on the (?:"([^"]*)" )?map)? should have the heading "([^"]*)"$/`

### When I close the popup

Close the popup open on a map with its close button, and wait until it is gone.

```gherkin
When I close the popup
And I close the popup on the "Paris sights" map
When we close the popup
And I close the popup on the map
When I close the popup on the "Overview" map
```

Pattern: `/^(?:I |we )*close the popup(?: on the (?:"([^"]*)" )?map)?$/`

### Then the map should have 2 shapes

How many shapes a map draws (areas, lines, circles; in view or not).

```gherkin
Then the map should have 2 shapes
And the map should have 5 shapes
Then the "Overview" map should have 1 shape
And the map should have no shapes
Then the "Paris sights" map should have no shapes
```

Pattern: `/^the (?:"([^"]*)" )?map should have (\d+|no) shapes?$/`

### When I click the shape "Alps"

Click a shape where the map draws it (it opens its popup, if it has one). A shape out of view fails the step.

```gherkin
When I click the shape "Alps"
And I click the shape "Danube" on the map
When we click the shape "Pyrenees"
And I click the shape "Old town" on the "Overview" map
When I click the shape "Rhine"
```

Pattern: `/^(?:I |we )*click the shape "([^"]*)"(?: on the (?:"([^"]*)" )?map)?$/`

### Then the map view should show the shape "Alps"

A shape is in the view of a map (any part of it), or not.

```gherkin
Then the map view should show the shape "Alps"
And the map view should not show the shape "Pyrenees"
Then the "Overview" map view should show the shape "Old town"
But the map view should not show the shape "Danube"
Then the map view should show the shape "Rhine"
```

Pattern: `/^the (?:"([^"]*)" )?map view should( not)? show the shape "([^"]*)"$/`

### Then the map view should show the place 48.8566, 2.3522

A place (latitude, longitude in degrees) is in the view of a map, or not.

```gherkin
Then the map view should show the place 48.8566, 2.3522
And the map view should not show the place 40.4168, -3.7038
Then the "Overview" map view should show the place 48.86, 2.34
But the map view should not show the place 51.5074, -0.1278
Then the map view should show the place 41.9028, 12.4964
```

Pattern: `/^the (?:"([^"]*)" )?map view should( not)? show the place (-?\d+(?:\.\d+)?), ?(-?\d+(?:\.\d+)?)$/`

### Then the map should be centred on 48.8566, 2.3522

The view of a map is centred on a place: the place is within 10 pixels of the middle of the map, at its zoom level.

```gherkin
Then the map should be centred on 48.8566, 2.3522
And the "Overview" map should be centred on 48.86, 2.34
Then the map should be centered on 41.9028, 12.4964
And the map should be centred on 47.5, 7
Then the "Paris sights" map should be centred on 48.857, 2.32
```

Pattern: `/^the (?:"([^"]*)" )?map should be cent(?:red|ered) on (-?\d+(?:\.\d+)?), ?(-?\d+(?:\.\d+)?)$/`

### When I zoom in on the map

Zoom in or out with the map's zoom buttons, once or a number of times; each time the step waits until the zoom animation is over and the tiles of the new level are loaded. A button that is unavailable (the closest or the farthest level) fails the step.

```gherkin
When I zoom in on the map
And I zoom out on the map
When I zoom in on the map 2 times
And we zoom out on the "Overview" map 3 times
When I zoom in on the "Paris sights" map
```

Pattern: `/^(?:I |we )*zoom (in|out) on the (?:"([^"]*)" )?map(?: (\d+) times)?$/`

### When I double-click the map

Double-click the middle of a map: the map zooms in one level there.

```gherkin
When I double-click the map
And I double-click the "Overview" map
When we double-click the map
And I double-click the "Paris sights" map
When I double-click the "Store finder" map
```

Pattern: `/^(?:I |we )*double-click the (?:"([^"]*)" )?map$/`

### Then the zoom level of the map should be 4

The zoom level of a map is a number, at least a number, or at most one. Needs the map object (see the README).

```gherkin
Then the zoom level of the map should be 4
And the zoom level of the "Overview" map should be at least 5
Then the zoom level of the map should be at most 8
And the zoom level of the map should be 10
Then the zoom level of the "Paris sights" map should be 13
```

Pattern: `/^the zoom level of the (?:"([^"]*)" )?map should be (at least |at most )?(\d+)$/`

### Then zooming in on the map should not be available

Zooming in or out is available, or not (the zoom button is unavailable at the closest or the farthest level).

```gherkin
Then zooming in on the map should not be available
And zooming out on the map should be available
Then zooming out on the "Overview" map should not be available
And zooming in on the map should be available
Then zooming in on the "Paris sights" map should not be available
```

Pattern: `/^zooming (in|out) on the (?:"([^"]*)" )?map should( not)? be available$/`
