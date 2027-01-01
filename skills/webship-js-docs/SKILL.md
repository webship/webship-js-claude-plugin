---
name: webship-js-docs
description: The Webship JS 2.0.x documentation (webship.co/docs) as reference files - install, global settings in cucumber.js, smart waits, selectors, web-first assertions, network, auth state, clock, API, accessibility, debugging, CI, helpers for step packs - and the real phrases of every built-in webship-js step, one file per step file. Use before writing any feature or step line, to find the exact webship-js phrase for an action or check, or to look up a setting.
license: MIT
---

# Webship JS docs

The docs of webship-js 2.0.x (https://webship.co/docs/webship-js/2.0.x), kept as reference files. Open only the file the task needs.

## How to find a step phrase

1. Pick the step file by what the step does, with the table below (clicks are in `action`).
2. Open `references/steps-<file>.md` and copy the phrase of a real example. Change only the quoted values. Every phrase here was read from the webship-js code, with its regular expression.
3. With the plugin's MCP server, `webshipjs_list_steps` (with `category` or `search`) lists the same steps from the version the project really has installed; it wins when the two differ.
4. For a platform (Drupal, WordPress, Laravel, ...), also check the **webship-js-step-packs** skill.

Never invent a phrase: an unmatched line is an `undefined` step.

## Which file holds which step

Click and press steps are in **action**, not in a "click" file. Look here first:

| To... | File |
| --- | --- |
| click a link or button, press a button, follow a link, attach a file, act in a table row | `action` |
| fill in fields, select from a list, check or uncheck, pick a radio button | `form` |
| check a field's state (empty, required, invalid), colour, date, WYSIWYG and multi-value fields | `field` |
| hover, move the pointer, double-click, drag | `input` |
| press keys | `keyboard` |
| see or not see text, an element, text in an element or a row | `assertion` |
| auto-waiting checks: visible, hidden, count, text, value, attribute, class, enabled | `web-first` |
| element order, position in the viewport, attributes that exist | `element` |
| links and their targets | `link` |
| wait for an element, a text, a URL, the page, AJAX | `wait` |
| open pages, go back and forward, reload, the homepage | `navigation` |
| the current path and URL parameters | `path` |
| HTML modals; browser alerts, confirms and prompts | `modal`; `dialog` |
| iframes; table rows and columns | `iframe`; `table` |
| API and REST calls; response status and headers | `api`, `rest`; `response` |
| mock or block network requests, go offline | `network` |
| cookies, local and session storage, saved logins | `cookie`, `storage`, `auth` |
| accessibility checks | `a11y` |
| screenshots, video, viewport sizes, scrolling | `screenshot`, `video`, `responsive`, `scroll` |
| named selectors and spatial checks (above, below, inside) | `selectors` |
| frozen time, JavaScript errors, XML, YAML, downloads, meta tags, printing for debug | `clock`, `javascript`, `xml`, `yaml`, `file-download`, `metatag`, `debug` |

## Index

<!-- GENERATED:START -->
Built from webship-js 2.0.25 on 2027-01-01.

### Docs pages (references/)

- [Quick Start (5 minutes)](references/docs-00-quick-start.md)
- [Getting Started](references/docs-01-getting-started.md)
- [BBR Smart Waits](references/docs-02-bbr-smart-waits.md)
- [Selector Registry](references/docs-03-selector-registry.md)
- [Step Definition Reference](references/docs-04-step-reference.md)
- [Web-first Assertions](references/docs-05-web-first-assertions.md)
- [Networking & Dialogs](references/docs-06-network-and-dialogs.md)
- [Auth State](references/docs-07-auth-state.md)
- [Clock Mocking](references/docs-08-clock-mocking.md)
- [API Testing](references/docs-09-api-testing.md)
- [Accessibility (a11y)](references/docs-10-accessibility.md)
- [Debugging](references/docs-11-debugging.md)
- [AI Agent Guide — Wisdom from the Recipes Book](references/docs-12-ai-agent-guide.md)
- [FAQ](references/docs-13-faq.md)
- [Recipes Cookbook](references/docs-14-recipes-cookbook.md)
- [Tag Conventions](references/docs-15-tag-conventions.md)
- [CI / CD setup](references/docs-16-ci-cd.md)
- [Helpers for step packs](references/docs-17-helpers-for-step-packs.md)
- [Then I save fullscreen screenshot](references/docs-advanced-screenshots--then-i-save-fullscreen-screenshot.md)
- [Then I save "width" x "height" screenshot](references/docs-advanced-screenshots--then-i-save-width-x-height-screenshot.md)
- [When I save screenshot with name "filename"](references/docs-advanced-screenshots--when-i-save-screenshot-name-filename.md)
- [Advanced Screenshots](references/docs-advanced-screenshots.md)
- [Advanced Selectors](references/docs-advanced-selectors.md)
- [API Step Definitions](references/docs-api-step-definitions.md)
- [Global Settings](references/docs-global-settings.md)
- [DDEV Webship-JS](references/docs-install-webship-js--ddev-webship-js.md)
- [Install Webship JS](references/docs-install-webship-js.md)
- [Webship JS 2.0.x](references/docs-overview.md)
- [Step Definitions](references/docs-step-definitions.md)

### Steps by file (references/steps-*.md)

| File | Steps | First phrase |
| --- | --- | --- |
| [a11y](references/steps-a11y.md) | 30 | `Then every image should have an alt attribute` |
| [action](references/steps-action.md) | 7 | `When I press "Log In"` |
| [api](references/steps-api.md) | 25 | `Given I am authenticating as "admin" with "password123" password` |
| [assertion](references/steps-assertion.md) | 16 | `Then I should see "Welcome"` |
| [auth](references/steps-auth.md) | 3 | `When I save the auth state to "tests/auth/admin.json"` |
| [clock](references/steps-clock.md) | 7 | `Given the system time is "2026-05-08T10:00:00Z"` |
| [cookie](references/steps-cookie.md) | 12 | `Then a cookie with the name "session_id" should exist` |
| [debug](references/steps-debug.md) | 2 | `Then print current URL` |
| [dialog](references/steps-dialog.md) | 8 | `Given I will accept the next dialog` |
| [element](references/steps-element.md) | 20 | `Then the element "#footer" should appear after the element "#main"` |
| [field](references/steps-field.md) | 29 | `Then the field "username" should be empty` |
| [file-download](references/steps-file-download.md) | 8 | `When I download the file from the URL "/exports/users.csv"` |
| [form](references/steps-form.md) | 13 | `When I fill in "Username" with "John Smith"` |
| [iframe](references/steps-iframe.md) | 10 | `When I switch to iframe "iframe.payment"` |
| [input](references/steps-input.md) | 9 | `When I hover over "#nav-products"` |
| [javascript](references/steps-javascript.md) | 5 | `Then there should be no JavaScript errors` |
| [keyboard](references/steps-keyboard.md) | 6 | `When I press the key "Enter"` |
| [link](references/steps-link.md) | 9 | `Then the link "About" with the href "/about" should exist` |
| [metatag](references/steps-metatag.md) | 3 | `Then the meta tag should exist with the following attributes:` |
| [modal](references/steps-modal.md) | 9 | `Then I should see a modal` |
| [navigation](references/steps-navigation.md) | 11 | `Given I am an anonymous user` |
| [network](references/steps-network.md) | 11 | `Given the URL "**\/api/users" returns the JSON:` |
| [path](references/steps-path.md) | 8 | `Then the path should be "/dashboard"` |
| [response](references/steps-response.md) | 4 | `Then the response should contain the header "content-type"` |
| [responsive](references/steps-responsive.md) | 7 | `Given the following responsive breakpoints:` |
| [rest](references/steps-rest.md) | 5 | `Given a REST header "Authorization" with value "Bearer abc123"` |
| [screenshot](references/steps-screenshot.md) | 6 | `Then I save screenshot` |
| [scroll](references/steps-scroll.md) | 12 | `And I scroll down` |
| [selectors](references/steps-selectors.md) | 24 | `When I add "mobile logo" selector for "header img#logo" css selector` |
| [storage](references/steps-storage.md) | 9 | `Given the cookie "session" is set to "abc123"` |
| [table](references/steps-table.md) | 8 | `Then the table "#users" should have 5 rows` |
| [video](references/steps-video.md) | 4 | `When I start video recording` |
| [wait](references/steps-wait.md) | 21 | `When I wait for 1 second` |
| [web-first](references/steps-web-first.md) | 12 | `Then "#dashboard" should be visible` |
| [xml](references/steps-xml.md) | 20 | `Given the response content from the file "feed.xml"` |
| [yaml](references/steps-yaml.md) | 38 | `Given the YAML response content from the file "config.yml"` |

### Workspace and books

- [Webship Workspace docs index](references/workspace-docs-index.md)
- [Books on webship.co](references/books-pages.md)
<!-- GENERATED:END -->

## Sources

webship-js is MIT. The docs pages come from the `docs/` folder of the published webship-js package and the steps pages from its step definitions; each file names its source and date. `scripts/refresh-knowledge.sh` in the plugin rebuilds them.
