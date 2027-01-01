# Steps: video

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/video.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

4 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I start video recording

Start recording the browser as a webm video. Opens a new browser context with `recordVideo` enabled; the cookies, the local storage, the viewport and the page setups go on, the page starts blank. Place BEFORE any navigation in the scenario. When the scenario already records (the mode is on or on-failure, the @video tag, an earlier start) the step changes nothing: the recording goes on.

```gherkin
When I start video recording
And I start video recording
Given I start video recording
But I start video recording
Then I start video recording
```

Pattern: `/^(I |we )*start video recording$/`

### When I stop video recording

Stop recording. Closes the current browser context (which flushes the webm to disk), saves the video, and opens a new context that does not record, with the same cookies, local storage, viewport and page setups, so the rest of the scenario can continue (the page starts blank).

```gherkin
When I stop video recording
And I stop video recording
But I stop video recording
Then I stop video recording
Then I stop video recording
```

Pattern: `/^(I |we )*stop video recording$/`

### When I save the current video as "checkout-flow.webm"

Reserve a custom filename for the current scenario's video. The actual save happens at scenario end (Playwright's `video.saveAs()` blocks until recording finishes, so we cannot copy bytes mid-flight). If the scenario calls `stop video recording` before scenario end, the manual webm uses this name instead of the automatic timestamped one. A reserved name is kept in the on-failure mode too, when the scenario passes.

```gherkin
When I save the current video as "checkout-flow.webm"
When I save the current video as "regression-21.webm"
And I save the current video as "smoke.webm"
Then I save the current video as "demo.webm"
But I save the current video as "rerun.webm"
```

Pattern: `/^(I |we )*save the current video as "([^"]*)"$/`

### Then print video path

Print the path that the current video will be written to when the scenario ends (or the recording is stopped): the reserved name, else the filenamePattern with "<status>" where the scenario's result will go. Diagnostic only — never asserts, never fails.

```gherkin
Then print video path
And print video path
But print video path
Then print video path
Then print video path
```

Pattern: `/^print video path$/`
