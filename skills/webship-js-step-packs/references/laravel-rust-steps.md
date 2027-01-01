# @webship-js/laravel-rust-steps

> Source: @webship-js/laravel-rust-steps 2.0.1 (npm, MIT), https://github.com/webship/laravel-rust-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

Cucumber step definitions and features for apps made with the official installer of the framework's Rust edition, a plugin for webship-js (Playwright and Cucumber): the installer app's own pages (welcome, health route, error pages, the debug page check) and, on a small test app of accounts pages shaped like the official starter kits, the session and its limits, registration refusals, the password reset through the mail, email verification, password confirmation and the settings pages. It brings @webship-js/laravel-steps along and shares its phrases.

- Install: `npm install --save-dev @webship-js/laravel-rust-steps`
- npm: https://www.npmjs.com/package/@webship-js/laravel-rust-steps
- Source: https://github.com/webship/laravel-rust-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/laravel-rust-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (1)

### Then the page should say that the app is up

Assert that the page on screen is the health route's answer that the app is up: HTTP 200 and "Application up" in its text or in its title (one edition prints the words, the other only titles its page with them). Open the health route first (I go to "/up").

```gherkin
Then the page should say that the app is up
Then the page should not say that the app is up
And the page should say that the app is up
But the page should not say that the app is up
And the page should not say that the app is up
```

Pattern: `/^the page should( not)? say that the app is up$/`
