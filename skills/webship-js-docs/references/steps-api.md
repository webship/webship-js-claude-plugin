# Steps: api

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/api.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am authenticating as "admin" with "password123" password
- Given I set header "Content-Type" with value "application/json"
- Given the API base URL is "https://jsonplaceholder.typicode.com"
- Given I set the header "Content-Type" to "application/json"
- Given I set the following headers:
- Given I set the request body to '{"name": "John", "email": "john@example.com"}'
- Given I set the request body with:
- When I send a GET request to "/users"
- When I send a POST request to "/users" with values:
- When I send a POST request to "/users" with body:
- When I send a POST request to "/login" with form data:
- Then the API response code should be 200
- Then the API response should contain "success"
- Then the API response should not contain "error"
- Then the API response should contain json:
- Then the JSON response should have "name" equal to "John Doe"
- Then the JSON response should have property "id"
- Then the JSON response should not have property "password"
- Then the JSON property "description" should have a value
- Then the response should be valid JSON
- Then the response header "Content-Type" should be "application/json; charset=utf-8"
- Then print API response
- Then the API response should contain the header "ETag"
- Given I set placeholder "{{userId}}" to "123"
- When I save the JSON property "token" as placeholder "{{token}}"

25 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given I am authenticating as "admin" with "password123" password

Adds Basic Authentication header to the next request.

```gherkin
Given I am authenticating as "admin" with "password123" password
Given we are authenticating as "user@example.com" with "secret" password
Given I am authenticating as "api-user" with "pass!word" password
Given we are authenticating as "reader" with "readonly" password
Given I am authenticating as "editor@example.com" with "s3cret" password
```

Pattern: `/^(?:I am|we are) authenticating as "([^"]*)" with "([^"]*)" password$/`

### Given I set header "Content-Type" with value "application/json"

Sets a single HTTP request header.

```gherkin
Given I set header "Content-Type" with value "application/json"
Given I set header "Authorization" with value "Bearer token123"
Given I set header "Accept" with value "application/xml"
Given I set header "Accept" with value "application/json"
Given we set header "X-Api-Key" with value "abcd-1234"
Given I set header "User-Agent" with value "test-runner"
```

Pattern: `/^(?:I |we )?set header "([^"]*)" with value "([^"]*)"$/`

### Given the API base URL is "https://jsonplaceholder.typicode.com"

Set the base URL of the API requests of this scenario. A full URL is used as written; a path is joined to the launch URL of the run (worldParameters launchUrl, which LAUNCH_URL sets). The base URL is reset before every scenario: set it in each scenario, or in a Background.

```gherkin
Given the API base URL is "https://jsonplaceholder.typicode.com"
Given I set the API base URL to "https://api.example.com/v1"
Given the base URL is "http://localhost:3000/api"
Given the API base URL is "https://un.org/api"
Given I set the API base URL to "/api/v2"
Given the base URL is "/webship.co/api"
```

Pattern: `/^(?:the API base URL is|I set the API base URL to|the base URL is) "([^"]*)"$/`

### Given I set the header "Content-Type" to "application/json"

Set a request header. Alternative syntax.

```gherkin
Given I set the header "Content-Type" to "application/json"
Given I set the header "Authorization" to "Bearer token123"
Given the header "Accept" is "application/json"
Given we set the header "X-Api-Key" to "abcd-1234"
Given I set the header "If-Match" to "etag-123"
Given the header "User-Agent" is "test-runner"
```

Pattern: `/^(?:I set the header|we set the header|the header) "([^"]*)" (?:to|is) "([^"]*)"$/`

### Given I set the following headers:

Set multiple headers using a table: one `| name | value |` row per header, every row sent (a first row that names the columns is left out).

```gherkin
Given I set the following headers:
Given we set the following headers:
Given I set the following headers:
Given we set the following headers:
Given I set the following headers:
```

Pattern: `/^(?:I|we) set the following headers:$/`

### Given I set the request body to '{"name": "John", "email": "john@example.com"}'

Set request body data for POST/PUT requests.

```gherkin
Given I set the request body to '{"name": "John", "email": "john@example.com"}'
Given the request body is '{"title": "Test Post", "body": "This is a test"}'
Given we set the request body to '{"org": "Webship.co", "active": true}'
Given I set the request body to '{"id": 1, "tags": ["qa","api"]}'
Given the request body is '{"username": "admin", "password": "secret"}'
Given we set the request body to '{"email": "hello@un.org"}'
```

Pattern: `/^(?:I set the request body to|we set the request body to|the request body is) '([^']*)'$/`

### Given I set the request body with:

Set request body using a table: one `| field | value |` row per field, every row sent (a first row that names the columns is left out). "true", "false" and numbers are sent as JSON booleans and numbers.

```gherkin
Given I set the request body with:
Given we set the request body with:
Given I set the request body with:
Given we set the request body with:
Given I set the request body with:
```

Pattern: `/^(?:I|we) set the request body with:$/`

### When I send a GET request to "/users"

Sends HTTP request to specific relative URL.

```gherkin
When I send a GET request to "/users"
When we send a POST request to "/posts"
When I send a PUT request to "/users/1"
When we send a DELETE request to "/posts/1"
When I send a GET request to "/posts?userId=1"
When we send a PATCH request to "/users/42"
```

Pattern: `/^(?:I |we )?send a ([A-Z]+) request to "([^"]+)"$/`

### When I send a POST request to "/users" with values:

Sends HTTP request to specific URL with field values from Table.

```gherkin
When I send a POST request to "/users" with values:
When we send a POST request to "/users" with values:
When I send a PUT request to "/users/1" with values:
When we send a POST request to "/posts" with values:
When I send a PATCH request to "/users/42" with values:
```

Pattern: `/^(?:I |we )?send a ([A-Z]+) request to "([^"]+)" with values:$/`

### When I send a POST request to "/users" with body:

Sends HTTP request to specific URL with raw body from PyString.

```gherkin
When I send a POST request to "/users" with body:
When we send a POST request to "/posts" with body:
When I send a PUT request to "/users/1" with body:
When we send a POST request to "/contacts" with body:
When I send a PATCH request to "/posts/1" with body:
```

Pattern: `/^(?:I |we )?send a ([A-Z]+) request to "([^"]+)" with body:$/`

### When I send a POST request to "/login" with form data:

Sends HTTP request to specific URL with form data: one `name=value` field per line, split on the first "=" only, so a value keeps every "=" after it (a query string, a base64 token). Blank lines are skipped.

```gherkin
When I send a POST request to "/login" with form data:
When we send a POST request to "/subscribe" with form data:
When I send a POST request to "/contact" with form data:
When we send a PUT request to "/profile" with form data:
When I send a POST request to "/search" with form data:
```

Pattern: `/^(?:I |we )?send a ([A-Z]+) request to "([^"]+)" with form data:$/`

### Then the API response code should be 200

Checks that API response has specific status code.

```gherkin
Then the API response code should be 200
Then API response code should be 404
Then the API response code should be 201
Then API response code should be 204
Then the API response code should be 400
Then API response code should be 401
```

Pattern: `/^(?:the )?API response code should be (\d+)$/`

### Then the API response should contain "success"

Checks that the body of the last API response contains a text. Letter case does not matter, and placeholders set with `I set placeholder` are replaced in the text first. The negative step reads the body the same way.

```gherkin
Then the API response should contain "success"
Then API response should contain "John Doe"
Then the API response should contain "Webship.co"
Then API response should contain "UN"
Then the API response should contain "published"
Then API response should contain "id"
```

Pattern: `/^(?:the )?API response should contain "([^"]*)"$/`

### Then the API response should not contain "error"

Checks that the body of the last API response does not contain a text. Letter case does not matter, and placeholders are replaced first, exactly as in the positive step: a text that one finds, the other refuses.

```gherkin
Then the API response should not contain "error"
Then API response should not contain "failed"
Then the API response should not contain "forbidden"
Then API response should not contain "unauthorized"
Then the API response should not contain "password"
Then API response should not contain "secret"
```

Pattern: `/^(?:the )?API response should not contain "([^"]*)"$/`

### Then the API response should contain json:

Checks that API response body contains JSON from PyString.

```gherkin
Then the API response should contain json:
Then API response should contain json:
Then the API response should contain json:
Then API response should contain json:
Then the API response should contain json:
```

Pattern: `/^(?:the )?API response should contain json:$/`

### Then the JSON response should have "name" equal to "John Doe"

Alternative syntax for JSON property verification. The property is named by a dot path (`user.role`, `data[0].id`) or a JSON Pointer (`/user/role`).

```gherkin
Then the JSON response should have "name" equal to "John Doe"
Then the API response should have "id" equal to 1
Then the JSON property "active" should be true
Then the JSON response should have "org" equal to "Webship.co"
Then the API response should have "email" equal to "hello@un.org"
Then the JSON property "count" should be 42
```

Pattern: `/^(?:the JSON response should have|the API response should have|the JSON property) "([^"]*)" (?:equal to|should be) (.+)$/`

### Then the JSON response should have property "id"

Verify a JSON property exists, named by a dot path or a JSON Pointer. A property that is there with `null` or `""` passes: to check that it holds a value, use `the JSON property "…" should have a value`.

```gherkin
Then the JSON response should have property "id"
Then the API response should contain property "user.email"
Then the JSON response should have property "title"
Then the API response should contain property "data"
Then the JSON response should have property "user.org"
Then the API response should contain property "meta.total"
```

Pattern: `/^(?:the JSON response should have property|the API response should contain property) "([^"]*)"$/`

### Then the JSON response should not have property "password"

Verify a JSON property does not exist, named by a dot path or a JSON Pointer.

```gherkin
Then the JSON response should not have property "password"
Then the API response should not contain property "secret"
Then the JSON response should not have property "token"
Then the API response should not contain property "apiKey"
Then the JSON response should not have property "user.password"
Then the API response should not contain property "internal"
```

Pattern: `/^(?:the JSON response should not have property|the API response should not contain property) "([^"]*)"$/`

### Then the JSON property "description" should have a value

Verify a JSON property has a value: it is there and it is not `null`, an empty text (`""`), an empty list (`[]`) or an empty object (`{}`). `false` and `0` are values. The `not` form passes when the property is missing or has one of those empty values. The path is a dot path or a JSON Pointer, as in the other property steps.

```gherkin
Then the JSON property "description" should have a value
Then the JSON property "data.0.attributes.title" should have a value
And the JSON property "/user/email" should have a value
Then the JSON property "deletedAt" should not have a value
And the JSON property "errors" should not have a value
Then the JSON property "items[0].id" should have a value
```

Pattern: `/^the JSON property "([^"]*)" should (not )?have a value$/`

### Then the response should be valid JSON

Verify the response is valid JSON.

```gherkin
Then the response should be valid JSON
Then the API response should be valid JSON
And the response should be valid JSON
When I send a GET request to "/api/users"
When I send a POST request to "/api/orders"
```

Pattern: `/^(?:the response should be valid JSON|the API response should be valid JSON)$/`

### Then the response header "Content-Type" should be "application/json; charset=utf-8"

Verify a header of the last API response. "should be" compares the whole value (white space around it trimmed); "should contain" looks for a part of it. The header name is matched in any letter case.

```gherkin
Then the response header "Content-Type" should be "application/json; charset=utf-8"
Then the header "Cache-Control" should contain "no-cache"
Then the response header "Content-Type" should contain "charset=utf-8"
Then the header "X-Powered-By" should be "Webship.co"
Then the response header "ETag" should contain "etag"
Then the header "Location" should contain "/users/1"
```

Pattern: `/^(?:the response header|the header) "([^"]*)" should (be|contain) "([^"]*)"$/`

### Then print API response

Prints the most recent API response body to stdout for debugging.

```gherkin
Then print API response
When I send a GET request to "/api/users"
And print API response
When I send a POST request to "/api/login"
When I send a DELETE request to "/api/orders/1"
```

Pattern: `/^print API response$/`

### Then the API response should contain the header "ETag"

Verify the last API response has, or has not, a header, whatever its value. The name is matched in any letter case. To check the value, use `the response header "X" should be "Y"` or `should contain "Y"`.

```gherkin
Then the API response should contain the header "ETag"
Then the API response should contain the header "Location"
Then API response should contain the header "Content-Type"
Then the API response should not contain the header "X-Powered-By"
Then the API response should not contain the header "Server"
And API response should not contain the header "Set-Cookie"
```

Pattern: `/^(?:the )?API response should( not)? contain the header "([^"]*)"$/`

### Given I set placeholder "{{userId}}" to "123"

Sets placeholder for replacement in URLs, requests, and responses.

```gherkin
Given I set placeholder "{{userId}}" to "123"
Given we set placeholder "{{token}}" to "abcd-1234"
Given I set placeholder "{{postId}}" to "42"
Given we set placeholder "{{org}}" to "Webship.co"
Given I set placeholder "{{email}}" to "hello@un.org"
Given we set placeholder "{{apiKey}}" to "secret-xyz"
```

Pattern: `/^(?:I|we) set placeholder "([^"]*)" to "([^"]*)"$/`

### When I save the JSON property "token" as placeholder "{{token}}"

Save a JSON property of the last API response as a placeholder, to carry a value the API returned (a token, the id of a new record) into the URLs, headers and bodies of the next requests and into the checks. The property is named the way the other JSON property steps name it.

```gherkin
When I save the JSON property "token" as placeholder "{{token}}"
When we save the JSON property "id" as placeholder "{{postId}}"
And I save the JSON property "data.0.id" as placeholder "{{articleId}}"
When I save the JSON property "user.email" as placeholder "{{email}}"
Then I save the JSON property "meta.total" as placeholder "{{total}}"
```

Pattern: `/^(I |we )*save the JSON property "([^"]*)" as placeholder "([^"]*)"$/`
