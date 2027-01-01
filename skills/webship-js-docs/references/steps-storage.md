# Steps: storage

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/storage.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the cookie "session" is set to "abc123"
- Given the cookie "session" is removed
- Given all cookies are cleared
- Given the local storage "user" is set to "Alice"
- Given the local storage "user" is removed
- Given local storage is cleared
- Given the session storage "checkout step" is set to "2"
- Given the session storage "checkout step" is removed
- Given session storage is cleared

9 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given the cookie "session" is set to "abc123"

Set a cookie on the current browser context.

```gherkin
Given the cookie "session" is set to "abc123"
Given the cookie "lang" is set to "en"
Given cookie "ab_bucket" is set to "variant-b"
Given the cookie "consent" is set to "accepted"
Given the cookie "feature_flag" is set to "enabled"
```

Pattern: `/^(?:the cookie|cookie) "((?:[^"\\]|\\.)*)" is set to "((?:[^"\\]|\\.)*)"$/`

### Given the cookie "session" is removed

Remove a single cookie by name (other cookies preserved).

```gherkin
Given the cookie "session" is removed
Given the cookie "consent" is removed
Given the cookie "ab_bucket" is removed
Given the cookie "lang" is removed
Given the cookie "feature_flag" is removed
```

Pattern: `/^the cookie "((?:[^"\\]|\\.)*)" is removed$/`

### Given all cookies are cleared

Wipe every cookie on the browser context.

```gherkin
Given all cookies are cleared
Given all cookies are cleared
Given all cookies are cleared
Given all cookies are cleared
Given all cookies are cleared
```

Pattern: `/^all cookies are cleared$/`

### Given the local storage "user" is set to "Alice"

Set a local storage entry on the current page.

```gherkin
Given the local storage "user" is set to "Alice"
Given I am on the homepage
Given local storage "lang" is set to "fr"
Given the local storage "onboarding_complete" is set to "true"
Given the local storage "feature_flag" is set to "enabled"
```

Pattern: `/^(?:the )?local storage "((?:[^"\\]|\\.)*)" is set to "((?:[^"\\]|\\.)*)"$/`

### Given the local storage "user" is removed

Remove a single local storage entry.

```gherkin
Given the local storage "user" is removed
Given local storage "theme" is removed
Given the local storage "onboarding_complete" is removed
Given the local storage "cart" is removed
Given the local storage "auth_token" is removed
```

Pattern: `/^(?:the )?local storage "((?:[^"\\]|\\.)*)" is removed$/`

### Given local storage is cleared

Wipe local storage for the current origin.

```gherkin
Given local storage is cleared
Given I am on the homepage
Given local storage is cleared
Given local storage is cleared
Given local storage is cleared
```

Pattern: `/^local storage is cleared$/`

### Given the session storage "checkout step" is set to "2"

Set a session storage entry on the current page.

```gherkin
Given the session storage "checkout step" is set to "2"
Given the session storage "temp form" is set to "draft"
Given session storage "tab id" is set to "tab-1"
Given the session storage "wizard progress" is set to "3/5"
Given the session storage "from checkout" is set to "true"
```

Pattern: `/^(?:the )?session storage "((?:[^"\\]|\\.)*)" is set to "((?:[^"\\]|\\.)*)"$/`

### Given the session storage "checkout step" is removed

Remove a single session storage entry.

```gherkin
Given the session storage "checkout step" is removed
Given session storage "temp form" is removed
Given the session storage "wizard progress" is removed
Given the session storage "tab id" is removed
Given the session storage "from checkout" is removed
```

Pattern: `/^(?:the )?session storage "((?:[^"\\]|\\.)*)" is removed$/`

### Given session storage is cleared

Wipe session storage for the current origin.

```gherkin
Given session storage is cleared
Given session storage is cleared
Given session storage is cleared
Given session storage is cleared
Given session storage is cleared
```

Pattern: `/^session storage is cleared$/`
