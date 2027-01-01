# Steps: response

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/response.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

4 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then the response should contain the header "content-type"

Assert the most recent navigation response carried a header (case-insensitive).

```gherkin
Then the response should contain the header "content-type"
Then the response should contain the header "cache-control"
And the response should contain the header "x-frame-options"
Then the response should contain the header "set-cookie"
Then the response should contain the header "etag"
```

Pattern: `'the response should contain the header {string}'`

### Then the response should not contain the header "x-fake-header"

Assert the most recent navigation response did NOT carry a header.

```gherkin
Then the response should not contain the header "x-fake-header"
Then the response should not contain the header "x-powered-by"
And the response should not contain the header "server"
Then the response should not contain the header "x-aspnet-version"
Then the response should not contain the header "x-debug-token"
```

Pattern: `'the response should not contain the header {string}'`

### Then the response header "content-type" should contain the value "html"

Assert a header's value contains a substring.

```gherkin
Then the response header "content-type" should contain the value "html"
Then the response header "cache-control" should contain the value "no-cache"
And the response header "content-type" should contain the value "charset=utf-8"
Then the response header "set-cookie" should contain the value "session="
Then the response header "x-frame-options" should contain the value "DENY"
```

Pattern: `'the response header {string} should contain the value {string}'`

### Then the response header "content-type" should not contain the value "application/json"

Assert a header's value does NOT contain a substring (or the header is absent).

```gherkin
Then the response header "content-type" should not contain the value "application/json"
Then the response header "cache-control" should not contain the value "public"
And the response header "content-type" should not contain the value "xml"
Then the response header "set-cookie" should not contain the value "Domain=other"
Then the response header "x-frame-options" should not contain the value "ALLOW"
```

Pattern: `'the response header {string} should not contain the value {string}'`
