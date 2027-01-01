# Steps: path

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/path.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the path should be "/dashboard"
- Then the path should not be "/login"
- Then current url should have the "lang" parameter
- Then current url should have the "lang" parameter with the "en" value
- Then current url should not have the "missing" parameter
- Then current url should not have the "lang" parameter with the "fr" value
- Given the basic authentication with the username "admin" and the password "secret"
- When I go back

8 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then the path should be "/dashboard"

Assert the current URL pathname equals an expected string (no query/fragment).

```gherkin
Then the path should be "/dashboard"
Then the path should be "/about"
And the path should be "/checkout/step-2"
Then the path should be "/admin/users"
Then the path should be "/"
```

Pattern: `'the path should be {string}'`

### Then the path should not be "/login"

Assert the current URL pathname is NOT equal to an expected string.

```gherkin
Then the path should not be "/login"
Then the path should not be "/error"
And the path should not be "/admin"
Then the path should not be "/maintenance"
Then the path should not be "/forbidden"
```

Pattern: `'the path should not be {string}'`

### Then current url should have the "lang" parameter

Assert the current URL has the named query parameter (any value).

```gherkin
Then current url should have the "lang" parameter
Then current url should have the "page" parameter
And current url should have the "q" parameter
Then current url should have the "ref" parameter
Then current url should have the "sort" parameter
```

Pattern: `'current url should have the {string} parameter'`

### Then current url should have the "lang" parameter with the "en" value

Assert the current URL has the named query parameter with the exact value.

```gherkin
Then current url should have the "lang" parameter with the "en" value
Then current url should have the "page" parameter with the "2" value
And current url should have the "sort" parameter with the "price" value
Then current url should have the "ref" parameter with the "newsletter" value
Then current url should have the "q" parameter with the "laptops" value
```

Pattern: `'current url should have the {string} parameter with the {string} value'`

### Then current url should not have the "missing" parameter

Assert the current URL does NOT carry the named query parameter.

```gherkin
Then current url should not have the "missing" parameter
Then current url should not have the "debug" parameter
And current url should not have the "preview" parameter
Then current url should not have the "force" parameter
Then current url should not have the "test" parameter
```

Pattern: `'current url should not have the {string} parameter'`

### Then current url should not have the "lang" parameter with the "fr" value

Assert the current URL does NOT carry a parameter+value pair.

```gherkin
Then current url should not have the "lang" parameter with the "fr" value
Then current url should not have the "page" parameter with the "100" value
And current url should not have the "sort" parameter with the "old" value
Then current url should not have the "preview" parameter with the "1" value
Then current url should not have the "debug" parameter with the "true" value
```

Pattern: `'current url should not have the {string} parameter with the {string} value'`

### Given the basic authentication with the username "admin" and the password "secret"

Sign in with HTTP basic authentication: the browser answers the site's sign-in challenge with these credentials from here on.

```gherkin
Given the basic authentication with the username "admin" and the password "secret"
Given the basic authentication with the username "guest" and the password "guest"
And the basic authentication with the username "alice" and the password "s3cret"
Given the basic authentication with the username "ci" and the password "ci-token-123"
Given the basic authentication with the username "tester" and the password ""
```

Pattern: `'the basic authentication with the username {string} and the password {string}'`

### When I go back

Navigate one step back in the browser history.

```gherkin
When I go back
When I follow "About"
And I go back
When I am on "/cart"
When I go back
```

Pattern: `/^(I |we )*go back$/`
