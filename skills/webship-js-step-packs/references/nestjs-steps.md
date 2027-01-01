# @webship-js/nestjs-steps

> Source: @webship-js/nestjs-steps 2.0.3 (npm, MIT), https://github.com/webship/nestjs-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am signed in to the backend as "admin"
- Given I am signed out of the backend
- Then the backend should have accepted the request
- Then the backend should have refused "price" with "must not be less than 0"
- Then the backend should have refused me as not signed in
- Then the backend should have answered 404 with "Product 99 not found"
- Then the backend should have found no route for the request
- Then the backend should be healthy
- Then the backend's "memory_heap" check should be "up"
- When I open the backend's docs
- Then the backend's docs should list "POST /v1/products"
- When I authorize the backend's docs as "editor"
- When I sign out of the backend's docs
- When I try out "GET /v1/products" in the backend's docs
- When I try out "POST /v1/products" in the backend's docs with:
- Then the backend's docs should show the answer 200
- When I save the "id" of the backend's docs' answer as placeholder "{{product}}"
- Then the backend should document "POST /v1/products"
- Then the backend should document "POST /v1/products" as needing a sign-in
- Then the backend should document "POST /v1/products" with the required fields "name, price"
- Then the backend's answer should match its documented schema

Cucumber step definitions for NestJS backends, a plugin for webship-js (Playwright and Cucumber): steps that sign in through the backend's own sign-in address, read its answers as Nest writes them (the ValidationPipe's refusals field by field, its guards, a missing route), its health (Terminus), its OpenAPI document and its docs (Swagger UI), waiting on the backend's own answers, never on a fixed time.

- Install: `npm install --save-dev @webship-js/nestjs-steps`
- npm: https://www.npmjs.com/package/@webship-js/nestjs-steps
- Source: https://github.com/webship/nestjs-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions
- Load it: add `'node_modules/@webship-js/nestjs-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (21)

### Given I am signed in to the backend as "admin"

Sign an account of the users registry (`worldParameters.users`) in through the backend's sign-in address (`worldParameters.nestjs.signIn`), and sign every request webship-js's API steps send after it with its bearer token. The token is also the placeholder `{{access_token}}`.

```gherkin
Given I am signed in to the backend as "admin"
Given we are signed in to the backend as "editor"
And I am signed in to the backend as "editor"
Given I am signed in to the backend as "manager"
And we are signed in to the backend as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the backend as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/given-i-am-signed-in-to-the-backend-as

### Given I am signed out of the backend

Stop signing the requests of webship-js's API steps: the bearer token of "I am signed in to the backend as …" is taken off them (any Authorization header the scenario set goes with it).

```gherkin
Given I am signed out of the backend
And we are signed out of the backend
Given we are signed out of the backend
When I am signed out of the backend
But I am signed out of the backend
```

Pattern: `/^(?:I am|we are) signed out of the backend$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/given-i-am-signed-out-of-the-backend

### Then the backend should have accepted the request

The backend's last answer accepted the request: a status from 200 to 299. A refusal says Nest's message, or each entry of the ValidationPipe's list.

```gherkin
Then the backend should have accepted the request
And the backend should have accepted the request
Then the backend should have accepted the request
But the backend should have accepted the request
* the backend should have accepted the request
```

Pattern: `/^the backend should have accepted the request$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-have-accepted-the-request

### Then the backend should have refused "price" with "must not be less than 0"

The backend's last answer refused a field: a 400 whose message is the ValidationPipe's list, with an entry about the field (its first word, a nested field by its path "address.city", or "property colour should not exist"; a custom message that does not start with the field, one that names it) containing the reason. Letter case and white space do not count.

```gherkin
Then the backend should have refused "price" with "must not be less than 0"
And the backend should have refused "name" with "should not be empty"
Then the backend should have refused "colour" with "should not exist"
And the backend should have refused "address.city" with "must be a string"
But the backend should have refused "email" with "must be an email"
```

Pattern: `/^the backend should have refused "([^"]+)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-have-refused-with

### Then the backend should have refused me as not signed in

The backend's last answer refused the account: 401 (no token, or one it does not take: not signed in) or 403 (a guard that does not let it in: not allowed).

```gherkin
Then the backend should have refused me as not signed in
Then the backend should have refused me as not allowed
And the backend should have refused us as not signed in
And the backend should have refused us as not allowed
But the backend should have refused me as not allowed
```

Pattern: `/^the backend should have refused (?:me|us) as (not signed in|not allowed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-have-refused-me-as-not-signed-in

### Then the backend should have answered 404 with "Product 99 not found"

The backend's last answer had a status, and Nest's message (or an entry of its list) contains the text. Letter case and white space do not count.

```gherkin
Then the backend should have answered 404 with "Product 99 not found"
And the backend should have answered 400 with "numeric string is expected"
Then the backend should have answered 401 with "Invalid username or password"
And the backend should have answered 409 with "already exists"
But the backend should have answered 429 with "Too Many Requests"
```

Pattern: `/^the backend should have answered (\d{3}) with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-have-answered-404-with

### Then the backend should have found no route for the request

The backend's last answer says it has no route for the request sent: a 404 "Cannot GET /nope", with the method and the path (and query) of the request. Nest answers it in JSON, on Express and on Fastify; on Express, a path outside the global prefix gets Express's own HTML page, which says the same. A 404 of the app's own (a NotFoundException, "Product 99 not found") is not one.

```gherkin
Then the backend should have found no route for the request
And the backend should have found no route for the request
Then the backend should have found no route for the request
But the backend should have found no route for the request
* the backend should have found no route for the request
```

Pattern: `/^the backend should have found no route for the request$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-have-found-no-route-for-the-request

### Then the backend should be healthy

The backend's last answer was its health (Terminus: When I send a GET request to "/health"), and says it is healthy (status "ok", 200), degraded (an indicator is degraded and none is down: "degraded", 200; Terminus 12 and later) or unhealthy (an indicator is down: "error", 503).

```gherkin
Then the backend should be healthy
Then the backend should be degraded
Then the backend should be unhealthy
And the backend should be healthy
But the backend should be degraded
```

Pattern: `/^the backend should be (healthy|degraded|unhealthy)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-be-healthy

### Then the backend's "memory_heap" check should be "up"

A check of the backend's last health answer (Terminus) has a state: "up", "degraded" or "down". The check is named as the app names its indicator ("memory_heap", "database").

```gherkin
Then the backend's "memory_heap" check should be "up"
And the backend's "database" check should be "up"
Then the backend's "cache" check should be "degraded"
But the backend's "storage" check should be "down"
And the backend's "memory_rss" check should be "up"
```

Pattern: `/^the backend's "([^"]+)" check should be "(up|degraded|down)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-s-check-should-be

### When I open the backend's docs

Open the backend's docs (worldParameters.nestjs.docs, /api by default) and wait until they have drawn the operations of the backend's document.

```gherkin
When I open the backend's docs
Given we open the backend's docs
And I open the backend's docs
When open the backend's docs
Given I open the backend's docs
```

Pattern: `/^(?:I |we )?open the backend's docs$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/when-i-open-the-backend-s-docs

### Then the backend's docs should list "POST /v1/products"

The backend's docs list an operation: its method, and its path as the docs show it (with the global prefix and its {parameters}).

```gherkin
Then the backend's docs should list "POST /v1/products"
And the backend's docs should list "GET /v1/products/{id}"
Then the backend's docs should list "DELETE /v1/products/{id}"
And the backend's docs should list "POST /v1/auth/login"
Then the backend's docs should list "GET /v1/health"
```

Pattern: `/^the backend's docs should list "([A-Z]+) ([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-s-docs-should-list

### When I authorize the backend's docs as "editor"

Authorize the backend's docs as an account of the users registry: its bearer token, from the backend's sign-in address (worldParameters.nestjs.signIn), put into the Value field of the dialog's bearer scheme and applied at once, then the dialog closed. The docs then send it with every operation they try out.

```gherkin
When I authorize the backend's docs as "editor"
And we authorize the backend's docs as "admin"
Given I authorize the backend's docs as "admin"
When authorize the backend's docs as "manager"
And I authorize the backend's docs as "editor"
```

Pattern: `/^(?:I |we )?authorize the backend's docs as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/when-i-authorize-the-backend-s-docs-as

### When I sign out of the backend's docs

Sign the backend's docs out: every authorization of the Authorize dialog removed (its Logout), the dialog closed.

```gherkin
When I sign out of the backend's docs
And we sign out of the backend's docs
Given I sign out of the backend's docs
When sign out of the backend's docs
Then I sign out of the backend's docs
```

Pattern: `/^(?:I |we )?sign out of the backend's docs$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/when-i-sign-out-of-the-backend-s-docs

### When I try out "GET /v1/products" in the backend's docs

Try an operation out in the backend's docs: open it, press "Try it out", then "Execute", and wait for the answer the docs show. An operation with a required parameter takes it in a table (the form "with:").

```gherkin
When I try out "GET /v1/products" in the backend's docs
And we try out "GET /v1/health" in the backend's docs
When I try out "GET /v1/auth/profile" in the backend's docs
Then I try out "GET /v1/products" in the backend's docs
When try out "GET /v1/orders" in the backend's docs
```

Pattern: `/^(?:I |we )?try out "([A-Z]+) ([^"]+)" in the backend's docs$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/when-i-try-out-in-the-backend-s-docs

### When I try out "POST /v1/products" in the backend's docs with:

Try an operation out in the backend's docs with its body (a doc string, as the docs' body field takes it) or its parameters (a table: one parameter a row, its name then its value). Placeholders ({{product}}) are replaced.

```gherkin
When I try out "POST /v1/products" in the backend's docs with:
And we try out "DELETE /v1/products/{id}" in the backend's docs with:
When I try out "GET /v1/products/{id}" in the backend's docs with:
Then I try out "POST /v1/auth/login" in the backend's docs with:
When try out "PATCH /v1/products/{id}" in the backend's docs with:
```

Pattern: `/^(?:I |we )?try out "([A-Z]+) ([^"]+)" in the backend's docs with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/when-i-try-out-in-the-backend-s-docs-with

### Then the backend's docs should show the answer 200

The answer the backend's docs show for the operation tried out last: its status (the number of the code cell, which says "Undocumented" beside a status the document leaves out), and a text inside its body when the step names one. Letter case and white space do not count.

```gherkin
Then the backend's docs should show the answer 200
Then the backend's docs should show the answer 201 saying "Webship test lamp"
And the backend's docs should show the answer 401 saying "Unauthorized"
Then the backend's docs should show the answer 403 saying "Forbidden resource"
And the backend's docs should show the answer 400 saying "price must not be less than 0"
```

Pattern: `/^the backend's docs should show the answer (\d{3})(?: saying "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-s-docs-should-show-the-answer-200

### When I save the "id" of the backend's docs' answer as placeholder "{{product}}"

Keep a property of the answer the backend's docs show (its body, as JSON) as a placeholder for the steps after it: the id of what a try-out made, to remove it again. The property is a dot path ("id", "items.0.id").

```gherkin
When I save the "id" of the backend's docs' answer as placeholder "{{product}}"
And we save the "id" of the backend's docs' answer as placeholder "{{order}}"
When I save the "access_token" of the backend's docs' answer as placeholder "{{token}}"
And I save the "items.0.id" of the backend's docs' answer as placeholder "{{first}}"
When save the "name" of the backend's docs' answer as placeholder "{{name}}"
```

Pattern: `/^(?:I |we )?save the "([^"]+)" of the backend's docs' answer as placeholder "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/when-i-save-the-of-the-backend-s-docs-answer-as-placeholder

### Then the backend should document "POST /v1/products"

The backend's OpenAPI document documents an operation: its method and its path as the document writes it (with the global prefix and its {parameters}), or a path the backend answers ("/v1/products/4").

```gherkin
Then the backend should document "POST /v1/products"
And the backend should document "GET /v1/products/{id}"
Then the backend should document "DELETE /v1/products/4"
And the backend should document "POST /v1/auth/login"
Then the backend should document "GET /v1/health"
```

Pattern: `/^the backend should document "([A-Z]+) ([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-document

### Then the backend should document "POST /v1/products" as needing a sign-in

The backend's document says an operation needs a sign-in: a security requirement of its own (@ApiBearerAuth() on the route or its controller), or the document's (DocumentBuilder's addSecurityRequirements), that it does not set aside.

```gherkin
Then the backend should document "POST /v1/products" as needing a sign-in
And the backend should document "DELETE /v1/products/{id}" as needing a sign-in
Then the backend should document "GET /v1/auth/profile" as needing a sign-in
And the backend should document "PATCH /v1/orders/{id}" as needing a sign-in
Then the backend should document "GET /v1/users/me" as needing a sign-in
```

Pattern: `/^the backend should document "([A-Z]+) ([^"]+)" as needing a sign-in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-document-as-needing-a-sign-in

### Then the backend should document "POST /v1/products" with the required fields "name, price"

The body of an operation in the backend's document has fields: the properties of its JSON schema (with its $refs and allOf followed), and with "required" fields the schema requires. The fields are named with commas between them.

```gherkin
Then the backend should document "POST /v1/products" with the required fields "name, price"
And the backend should document "POST /v1/auth/login" with the required fields "username, password"
Then the backend should document "POST /v1/products" with the fields "name"
And the backend should document "PATCH /v1/products/{id}" with the fields "name, price"
Then the backend should document "PUT /v1/users/{id}" with the required fields "email"
```

Pattern: `/^the backend should document "([A-Z]+) ([^"]+)" with the (required )?fields "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-should-document-with-the-required-fields

### Then the backend's answer should match its documented schema

The backend's last answer (webship-js's API steps) matches the schema its document gives for that answer: the operation of the request, the response for its status (or its family, "2XX", or "default"), its JSON schema. An answer with no body matches a response that documents none.

```gherkin
Then the backend's answer should match its documented schema
And the backend's answer should match its documented schema
Then the backend's answer should match its documented schema
But the backend's answer should match its documented schema
* the backend's answer should match its documented schema
```

Pattern: `/^the backend's answer should match its documented schema$/`

Docs: https://webship.co/docs/webship-js/2.0.x/nestjs-step-definitions/then-the-backend-s-answer-should-match-its-documented-schema
