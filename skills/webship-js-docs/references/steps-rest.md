# Steps: rest

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/rest.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

5 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given a REST header "Authorization" with value "Bearer abc123"

Add an HTTP header to subsequent REST requests.

```gherkin
Given a REST header "Authorization" with value "Bearer abc123"
Given a REST header "Accept" with value "application/json"
And a REST header "X-Request-ID" with value "req-001"
Given a REST header "Content-Type" with value "application/json"
Given a REST header "X-API-Key" with value "key-xyz"
```

Pattern: `'a REST header {string} with value {string}'`

### When I send a REST "GET" request to "/api/users"

Send an HTTP request without a body.

```gherkin
When I send a REST "GET" request to "/api/users"
When I send a REST "DELETE" request to "/api/orders/1"
And we send a REST "GET" request to "https://example.com/api/health"
When I send a REST "GET" request to "/api/me"
When I send a REST "DELETE" request to "/api/cart/items/42"
```

Pattern: `/^(I |we )*send a REST "([^"]*)" request to "([^"]*)"$/`

### When I send a REST "POST" request to "/api/users" with body:

Send an HTTP request with a doc-string body (raw text, JSON, or form-encoded).

```gherkin
When I send a REST "POST" request to "/api/users" with body:
When I send a REST "PUT" request to "/api/users/1" with body:
And we send a REST "PATCH" request to "/api/orders/1" with body:
When I send a REST "POST" request to "/api/login" with body:
When I send a REST "POST" request to "/webhooks/event" with body:
```

Pattern: `/^(I |we )*send a REST "([^"]*)" request to "([^"]*)" with body:$/`

### Then the REST response status code should be 200

Assert the most recent REST response carried an expected status code.

```gherkin
Then the REST response status code should be 200
Then the REST response status code should be 201
And the REST response status code should be 401
Then the REST response status code should be 404
Then the REST response status code should be 500
```

Pattern: `'the REST response status code should be {int}'`

### Then the REST response should contain "Alice"

Assert the most recent REST response body contains a substring.

```gherkin
Then the REST response should contain "Alice"
Then the REST response should contain "id"
And the REST response should contain "shipped"
Then the REST response should contain "ok"
Then the REST response should contain "Welcome"
```

Pattern: `'the REST response should contain {string}'`
