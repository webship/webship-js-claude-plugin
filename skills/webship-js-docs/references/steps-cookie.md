# Steps: cookie

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/cookie.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then a cookie with the name "session_id" should exist
- Then a cookie with the name "lang" and the value "en" should exist
- Then a cookie with the name "session_id" and a value containing "abc" should exist
- Then a cookie with a name containing "session" should exist
- Then a cookie with a name containing "session" and the value "active" should exist
- Then a cookie with a name containing "session" and a value containing "active" should exist
- Then a cookie with the name "session_id" should not exist
- Then a cookie with the name "lang" and the value "fr" should not exist
- Then a cookie with the name "preferences" and a value containing "lightmode" should not exist
- Then a cookie with a name containing "old_" should not exist
- Then a cookie with a name containing "session" and the value "expired" should not exist
- Then a cookie with a name containing "session" and a value containing "old" should not exist

12 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then a cookie with the name "session_id" should exist

Assert that a cookie with the exact name exists in the browser context.

```gherkin
Then a cookie with the name "session_id" should exist
Then a cookie with the name "auth_token" should exist
And a cookie with the name "lang" should exist
Then a cookie with the name "consent" should exist
When I press "Sign in"
```

Pattern: `'a cookie with the name {string} should exist'`

### Then a cookie with the name "lang" and the value "en" should exist

Assert that a cookie with the exact name AND exact value exists.

```gherkin
Then a cookie with the name "lang" and the value "en" should exist
Then a cookie with the name "consent" and the value "accepted" should exist
And a cookie with the name "ab_bucket" and the value "variant-b" should exist
Then a cookie with the name "theme" and the value "dark" should exist
When I check "Remember me"
```

Pattern: `'a cookie with the name {string} and the value {string} should exist'`

### Then a cookie with the name "session_id" and a value containing "abc" should exist

Assert a cookie with the exact name has a value containing a substring.

```gherkin
Then a cookie with the name "session_id" and a value containing "abc" should exist
Then a cookie with the name "auth" and a value containing "Bearer" should exist
And a cookie with the name "preferences" and a value containing "darkmode" should exist
Then a cookie with the name "tracking" and a value containing "v2-" should exist
Then a cookie with the name "csrf" and a value containing "token=" should exist
```

Pattern: `'a cookie with the name {string} and a value containing {string} should exist'`

### Then a cookie with a name containing "session" should exist

Assert a cookie whose name contains a substring exists.

```gherkin
Then a cookie with a name containing "session" should exist
Then a cookie with a name containing "_csrf" should exist
And a cookie with a name containing "tracking" should exist
Then a cookie with a name containing "auth" should exist
Then a cookie with a name containing "lang_" should exist
```

Pattern: `'a cookie with a name containing {string} should exist'`

### Then a cookie with a name containing "session" and the value "active" should exist

Assert a cookie whose name contains a substring has the exact value.

```gherkin
Then a cookie with a name containing "session" and the value "active" should exist
Then a cookie with a name containing "auth" and the value "1" should exist
And a cookie with a name containing "lang_" and the value "en" should exist
Then a cookie with a name containing "feature_" and the value "on" should exist
Then a cookie with a name containing "_pref" and the value "dark" should exist
```

Pattern: `'a cookie with a name containing {string} and the value {string} should exist'`

### Then a cookie with a name containing "session" and a value containing "active" should exist

Assert a cookie whose name contains substring A has a value containing substring B.

```gherkin
Then a cookie with a name containing "session" and a value containing "active" should exist
Then a cookie with a name containing "auth" and a value containing "Bearer" should exist
And a cookie with a name containing "tracking" and a value containing "v2-" should exist
Then a cookie with a name containing "csrf" and a value containing "token=" should exist
Then a cookie with a name containing "_pref" and a value containing "dark" should exist
```

Pattern: `'a cookie with a name containing {string} and a value containing {string} should exist'`

### Then a cookie with the name "session_id" should not exist

Assert a cookie with the exact name does NOT exist.

```gherkin
Then a cookie with the name "session_id" should not exist
Then a cookie with the name "auth_token" should not exist
And a cookie with the name "tracking" should not exist
When I press "Logout"
Given all cookies are cleared
```

Pattern: `'a cookie with the name {string} should not exist'`

### Then a cookie with the name "lang" and the value "fr" should not exist

Assert a cookie with the exact name+value does NOT exist.

```gherkin
Then a cookie with the name "lang" and the value "fr" should not exist
Then a cookie with the name "consent" and the value "rejected" should not exist
And a cookie with the name "theme" and the value "dark" should not exist
Then a cookie with the name "ab_bucket" and the value "variant-c" should not exist
Then a cookie with the name "remember" and the value "0" should not exist
```

Pattern: `'a cookie with the name {string} and the value {string} should not exist'`

### Then a cookie with the name "preferences" and a value containing "lightmode" should not exist

Assert a cookie with the exact name does not contain a substring in its value.

```gherkin
Then a cookie with the name "preferences" and a value containing "lightmode" should not exist
Then a cookie with the name "tracking" and a value containing "v1-" should not exist
And a cookie with the name "auth" and a value containing "Basic" should not exist
Then a cookie with the name "session" and a value containing "expired" should not exist
Then a cookie with the name "csrf" and a value containing "invalid" should not exist
```

Pattern: `'a cookie with the name {string} and a value containing {string} should not exist'`

### Then a cookie with a name containing "old_" should not exist

Assert no cookie name contains a substring.

```gherkin
Then a cookie with a name containing "old_" should not exist
Then a cookie with a name containing "_legacy" should not exist
And a cookie with a name containing "deprecated" should not exist
Given all cookies are cleared
When I press "Logout"
```

Pattern: `'a cookie with a name containing {string} should not exist'`

### Then a cookie with a name containing "session" and the value "expired" should not exist

Assert no cookie name+value pair (with partial name) matches.

```gherkin
Then a cookie with a name containing "session" and the value "expired" should not exist
Then a cookie with a name containing "auth" and the value "anonymous" should not exist
And a cookie with a name containing "feature_" and the value "off" should not exist
Then a cookie with a name containing "lang_" and the value "xx" should not exist
Then a cookie with a name containing "_pref" and the value "default" should not exist
```

Pattern: `'a cookie with a name containing {string} and the value {string} should not exist'`

### Then a cookie with a name containing "session" and a value containing "old" should not exist

Assert no cookie partial-name + partial-value pair matches.

```gherkin
Then a cookie with a name containing "session" and a value containing "old" should not exist
Then a cookie with a name containing "auth" and a value containing "Basic" should not exist
And a cookie with a name containing "tracking" and a value containing "v0-" should not exist
Then a cookie with a name containing "_pref" and a value containing "lightmode" should not exist
Then a cookie with a name containing "csrf" and a value containing "invalid" should not exist
```

Pattern: `'a cookie with a name containing {string} and a value containing {string} should not exist'`
