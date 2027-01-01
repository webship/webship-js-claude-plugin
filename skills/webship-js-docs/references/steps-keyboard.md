# Steps: keyboard

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/keyboard.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

6 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I press the key "Enter"

Press a single key against the page (whatever element is currently focused).

```gherkin
When I press the key "Enter"
When I press the key "Escape"
And I press the key "Tab"
When I press the key "ArrowDown"
When I focus on the element "#search"
```

Pattern: `/^(I |we )*press the key "([^"]*)"$/`

### When I press the key "Enter" on the element "#search"

Press a single key while a specific element is focused.

```gherkin
When I press the key "Enter" on the element "#search"
When I press the key "Tab" on the element "input[type=email]"
And I press the key "ArrowDown" on the element ".combobox"
When I press the key "Backspace" on the element "#name"
When I press the key "Escape" on the element "[role=dialog]"
```

Pattern: `/^(I |we )*press the key "([^"]*)" on the element "([^"]*)"$/`

### When I press the keys "Control+a"

Press a key combination against the page. Combos use `+` between modifiers and the final key (e.g. `Control+a`, `Meta+s`, `Shift+Tab`).

```gherkin
When I press the keys "Control+a"
When I press the keys "Meta+s"
And I press the keys "Shift+Tab"
When I press the keys "Alt+ArrowLeft"
When I press the keys "Control+Shift+P"
```

Pattern: `/^(I |we )*press the keys "([^"]*)"$/`

### When I press the keys "Control+a" on the element "#editor"

Press a key combination while a specific element is focused.

```gherkin
When I press the keys "Control+a" on the element "#editor"
When I press the keys "Meta+s" on the element "form"
And I press the keys "Shift+Tab" on the element "#email"
When I press the keys "Control+Enter" on the element "#message"
When I press the keys "Alt+Down" on the element ".combobox"
```

Pattern: `/^(I |we )*press the keys "([^"]*)" on the element "([^"]*)"$/`

### When I press the key "Tab" 3 times

Press a key, or a key combination, a number of times in a row against the page (whatever element is focused at each press): the keyboard walk of a form, a list or a menu. "key" takes one key and its aliases (`tab`, `down`, `esc`), "keys" a combination (`Shift+Tab`). Each press is a real key event, so the browser moves the focus as it would for a person; the page settles once after the last press.

```gherkin
When I press the key "Tab" 3 times
When I press the key "ArrowDown" 2 times
And we press the key "tab" 4 times
When I press the keys "Shift+Tab" 2 times
When I press the key "Backspace" 5 times
```

Pattern: `/^(I |we )*press the (key|keys) "([^"]*)" (\d+) times?$/`

### When I press the key "ArrowDown" 3 times on the element "#country"

Press a key, or a key combination, a number of times in a row while a specific element is focused: the first press focuses it, and every press goes to it (moving the caret in a field, stepping through the options of a list box).

```gherkin
When I press the key "ArrowDown" 3 times on the element "#country"
When I press the key "Backspace" 4 times on the element "#name"
And we press the key "right" 2 times on the element "#slider"
When I press the keys "Control+z" 2 times on the element "#editor"
When I press the key "ArrowUp" 1 time on the element "#quantity"
```

Pattern: `/^(I |we )*press the (key|keys) "([^"]*)" (\d+) times? on the element "([^"]*)"$/`
