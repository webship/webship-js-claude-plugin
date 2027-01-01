# @webship-js/swagger-ui-steps

> Source: @webship-js/swagger-ui-steps 2.0.1 (npm, MIT), https://github.com/webship/swagger-ui-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the authorization dialog
- Then the authorization dialog should offer "ApiKeyAuth"
- When I authorize "ApiKeyAuth" with the value "demo-key-editor"
- When I authorize "BasicAuth" with the username "editor" and the password "a-made-up-password"
- When I authorize "ApiKeyAuth" as "editor"
- When I log out of "ApiKeyAuth"
- Then the scheme "ApiKeyAuth" should be authorized
- Then the Authorize button should show a closed lock
- Given I am on the API docs
- When I go to the API docs at "/explore"
- Then the API docs should be loaded
- Then the API title should be "Library API"
- Then the API version should be "1.4.0"
- When I choose the API definition "Notes API"
- Then the API definition "Notes API" should be chosen
- When I load the API description from "/openapi/notes.json"
- Then the API docs should show the error "/openapi/missing.json"
- When I choose the server "/api/v2"
- Then the chosen server should be "/api/v2"
- When I set the server variable "version" to "v2"
- Then the computed server address should be "/notes-api/v2"
- When I filter the operations by "authors"
- Then the API docs should list 2 operations
- Then the tag "books" should be listed
- When I collapse the tag "books"
- Then the tag "books" should be collapsed
- Then the deep link should be "#/books/getBook"
- Then the operation "GET /books" should be listed
- When I expand the operation "GET /books"
- Then the operation "GET /books/{bookId}" should be expanded
- Then the operation "GET /books" should have the summary "List the books"
- Then the operation "GET /books-by-year" should be deprecated
- Then the operation "POST /books" should show a closed lock
- Then the operation "POST /books" should document the response code 201
- When I try out the operation "GET /books"
- When I set the parameter "limit" to "3"
- Then the parameter "bookId" should be marked as required
- When I choose the request content type "application/x-www-form-urlencoded"
- When I set the request body to:
- When I set the request body field "title" to "Order new shelves"
- When I attach the file "notes.txt" to the request body field "file"
- When I execute the operation
- Then the request should be refused with "For 'bookId': Required field is not provided."
- When I clear the response
- Then the shown response code should be 200
- Then the shown response body should contain "The Quiet Harbour"
- Then the shown response value "0.title" should be "The Quiet Harbour"
- Then the shown response header "content-type" should contain "application/json"
- Then the shown request URL should contain "/api/v2/books"
- Then the shown curl command should contain "X-API-Key: demo-key-editor"
- Then the schema "Book" should be listed
- When I expand the schema "Book"
- Then the schema "Book" should have the property "title"

Cucumber step definitions for the API docs page most OpenAPI services serve (Swagger UI), a plugin for webship-js (Playwright and Cucumber): the definition menu and the address box, the operations by tag and the filter, expanding an operation, Try it out with parameters and a request body, Execute and the response code, body and headers, Authorize with an API key, a bearer token or a username and password, and logout, the schemas, the server menu and its variables, and deep links. It adds the docs page side to webship-js's own API steps.

- Install: `npm install --save-dev @webship-js/swagger-ui-steps`
- npm: https://www.npmjs.com/package/@webship-js/swagger-ui-steps
- Source: https://github.com/webship/swagger-ui-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/swagger-ui-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (53)

### When I open the authorization dialog

Opens or closes the authorization dialog (the "Authorize" button with the lock; its close button).

```gherkin
When I open the authorization dialog
And I close the authorization dialog
When we open the authorization dialog
When we close the authorization dialog
Given I open the authorization dialog
```

Pattern: `/^(?:I|we) (open|close) the authorization dialog$/`

### Then the authorization dialog should offer "ApiKeyAuth"

Checks that the authorization dialog offers a security scheme (the dialog is opened for the check when closed).

```gherkin
Then the authorization dialog should offer "ApiKeyAuth"
And the authorization dialog should offer "BearerAuth"
Then the authorization dialog should offer "BasicAuth"
Then the authorization dialog should offer "petstore_auth"
But the authorization dialog should offer "api_key"
```

Pattern: `/^the authorization dialog should offer "([^"]*)"$/`

### When I authorize "ApiKeyAuth" with the value "demo-key-editor"

Authorizes a scheme that takes one value: an API key, or a bearer token.

```gherkin
When I authorize "ApiKeyAuth" with the value "demo-key-editor"
And I authorize "BearerAuth" with the value "demo-token-administrator"
When we authorize "ApiKeyAuth" with the value "not-a-key"
When I authorize "api_key" with the value "special-key"
And we authorize "BearerAuth" with the value "demo-token-viewer"
```

Pattern: `/^(?:I|we) authorize "([^"]*)" with the value "([^"]*)"$/`

### When I authorize "BasicAuth" with the username "editor" and the password "a-made-up-password"

Authorizes a basic auth scheme with a username and a password.

```gherkin
When I authorize "BasicAuth" with the username "editor" and the password "a-made-up-password"
And I authorize "BasicAuth" with the username "viewer" and the password "wrong"
When we authorize "BasicAuth" with the username "administrator" and the password "wrong-password"
When I authorize "basic" with the username "user" and the password "secret"
And we authorize "BasicAuth" with the username "editor" and the password "not-it"
```

Pattern: `/^(?:I|we) authorize "([^"]*)" with the username "([^"]*)" and the password "([^"]*)"$/`

### When I authorize "ApiKeyAuth" as "editor"

Authorizes a scheme with the credentials of an account of the site (worldParameters.users, by handle or username): its API key, its token, or its username and password, whichever the scheme takes.

```gherkin
When I authorize "ApiKeyAuth" as "editor"
And I authorize "BearerAuth" as "administrator"
When we authorize "BasicAuth" as "viewer"
When I authorize "BearerAuth" as "editor"
And we authorize "ApiKeyAuth" as "administrator"
```

Pattern: `/^(?:I|we) authorize "([^"]*)" as "([^"]*)"$/`

### When I log out of "ApiKeyAuth"

Removes the credentials of a scheme ("Logout" in the authorization dialog).

```gherkin
When I log out of "ApiKeyAuth"
And I log out of "BearerAuth"
When we log out of "BasicAuth"
When I log out of "api_key"
And we log out of "ApiKeyAuth"
```

Pattern: `/^(?:I|we) log out of "([^"]*)"$/`

### Then the scheme "ApiKeyAuth" should be authorized

Checks whether a scheme is authorized (the dialog says "Authorized" and offers "Logout").

```gherkin
Then the scheme "ApiKeyAuth" should be authorized
And the scheme "BearerAuth" should not be authorized
Then the scheme "BasicAuth" should be authorized
But the scheme "ApiKeyAuth" should not be authorized
Then the scheme "api_key" should be authorized
```

Pattern: `/^the scheme "([^"]*)" should (not )?be authorized$/`

### Then the Authorize button should show a closed lock

Checks the lock of the "Authorize" button: closed once any scheme is authorized, open when none is.

```gherkin
Then the Authorize button should show a closed lock
And the Authorize button should show an open lock
Then the Authorize button should show an open lock
But the Authorize button should show a closed lock
Then the Authorize button should show a closed lock
```

Pattern: `/^the Authorize button should show (a closed|an open) lock$/`

### Given I am on the API docs

Opens the API docs page of the site (worldParameters.apiDocs.path on the launch URL, "/" by default) and waits until it has drawn its API description.

```gherkin
Given I am on the API docs
When I go to the API docs
Given we are on the API docs
When we go to the API docs
And I go to the API docs
```

Pattern: `/^(?:(?:I am|we are) on|(?:I|we) go to) the API docs$/`

### When I go to the API docs at "/explore"

Opens the API docs page at an address of the site (a path, a query or a deep link, or a full address) and waits until it has drawn its API description.

```gherkin
When I go to the API docs at "/explore"
When I go to the API docs at "/#/books/getBook"
Given I am on the API docs at "/?urls.primaryName=Notes%20API"
When we go to the API docs at "/docs/"
Given we are on the API docs at "/#/authors"
```

Pattern: `/^(?:(?:I am|we are) on|(?:I|we) go to) the API docs at "([^"]*)"$/`

### Then the API docs should be loaded

Waits until the docs page has drawn its API description (after a step that loads another one).

```gherkin
Then the API docs should be loaded
And the API docs should be loaded
When the API docs have loaded
Then the API docs have loaded
Given the API docs should be loaded
```

Pattern: `/^the API docs (?:should be loaded|have loaded)$/`

### Then the API title should be "Library API"

Checks the title of the API the page shows (its version marks aside).

```gherkin
Then the API title should be "Library API"
And the API title should be "Notes API"
Then the API title should be "Pet Store"
But the API title should be "Library API"
Then the API title should be "Orders"
```

Pattern: `/^the API title should be "([^"]*)"$/`

### Then the API version should be "1.4.0"

Checks a mark beside the API title: its version ("1.4.0") or the format of its description ("OAS 3.1", "OAS 3.0", "OAS 2.0").

```gherkin
Then the API version should be "1.4.0"
And the API description format should be "OAS 3.1"
Then the API version should be "0.9.2"
And the API description format should be "OAS 3.0"
Then the API version should be "2.0.0"
```

Pattern: `/^the API (version|description format) should be "([^"]*)"$/`

### When I choose the API definition "Notes API"

Chooses an API in the definition menu of the top bar ("Select a definition"), by its name, and waits until the page shows it.

```gherkin
When I choose the API definition "Notes API"
And I choose the API definition "Library API"
When we choose the API definition "Notes API"
When I switch to the API definition "Library API"
And we switch to the API definition "Notes API"
```

Pattern: `/^(?:I|we) (?:choose|switch to) the API definition "([^"]*)"$/`

### Then the API definition "Notes API" should be chosen

Checks the API the definition menu of the top bar shows as chosen.

```gherkin
Then the API definition "Notes API" should be chosen
And the API definition "Library API" should be chosen
Then the API definition "Library API" should be chosen
But the API definition "Notes API" should be chosen
Then the API definition "Orders API" should be chosen
```

Pattern: `/^the API definition "([^"]*)" should be chosen$/`

### When I load the API description from "/openapi/notes.json"

Loads an API description by its address, as a person types it in the address box of the top bar and presses "Explore", and waits until the page has drawn it (or its error).

```gherkin
When I load the API description from "/openapi/notes.json"
When I explore the API description at "/openapi/library.json"
And we load the API description from "https://example.com/openapi.json"
When we explore the API description at "/openapi/missing.json"
When I load the API description from "/v3/api-docs"
```

Pattern: `/^(?:I|we) (?:load the API description from|explore the API description at) "([^"]*)"$/`

### Then the API docs should show the error "/openapi/missing.json"

Checks the error box the page shows when an API description could not be loaded or read.

```gherkin
Then the API docs should show the error "/openapi/missing.json"
And the API docs should show the error "Failed to load API definition"
Then the API docs should show the error "Fetch error"
Then the API docs should show the error "Unable to render this definition"
And the API docs should show the error "Parser error"
```

Pattern: `/^the API docs should show the error "([^"]*)"$/`

### When I choose the server "/api/v2"

Chooses a server in the server menu ("Servers"), by its address or its description, as the menu shows them.

```gherkin
When I choose the server "/api/v2"
And I choose the server "Version 1"
When we choose the server "https://staging.example.com"
When I choose the server "/api/v1 - Version 1"
And we choose the server "Version 2 (adds the X-Api-Version header)"
```

Pattern: `/^(?:I|we) choose the server "([^"]*)"$/`

### Then the chosen server should be "/api/v2"

Checks the server the server menu shows as chosen, by its address or its description.

```gherkin
Then the chosen server should be "/api/v2"
And the chosen server should be "Version 1"
Then the chosen server should be "/notes-api/{version}"
Then the chosen server should be "https://api.example.com"
But the chosen server should be "/api/v1"
```

Pattern: `/^the chosen server should be "([^"]*)"$/`

### When I set the server variable "version" to "v2"

Sets a variable of the chosen server (the "Server variables" table under the server menu).

```gherkin
When I set the server variable "version" to "v2"
And I set the server variable "region" to "eu"
When we set the server variable "version" to "v1"
When I set the server variable "port" to "8443"
And we set the server variable "basePath" to "/v2"
```

Pattern: `/^(?:I|we) set the server variable "([^"]*)" to "([^"]*)"$/`

### Then the computed server address should be "/notes-api/v2"

Checks the address the page computes from the chosen server and its variables ("Computed URL"), or the chosen server's address when it has no variables.

```gherkin
Then the computed server address should be "/notes-api/v2"
And the computed server address should be "/notes-api/v1"
Then the computed server address should be "https://eu.example.com:8443/v2"
Then the computed server address should be "/api/v1"
But the computed server address should be "/notes-api/v1"
```

Pattern: `/^the computed server address should be "([^"]*)"$/`

### When I filter the operations by "authors"

Types words in the operations filter ("Filter by tag or path"), as a person narrows the list; an empty text clears it. The page must be set up with the filter on.

```gherkin
When I filter the operations by "authors"
And I filter the operations by "/books/{bookId}"
When we filter the operations by "account"
When I filter the operations by ""
And we filter the operations by "BOOKS"
```

Pattern: `/^(?:I|we) filter the operations by "([^"]*)"$/`

### Then the API docs should list 2 operations

Checks how many operations the page lists now (all tags expanded, after the filter).

```gherkin
Then the API docs should list 2 operations
And the API docs should list 9 operations
Then the API docs should list 1 operation
Then the API docs should list 0 operations
But the API docs should list 4 operations
```

Pattern: `/^the API docs should list (\d+) operations?$/`

### Then the tag "books" should be listed

Checks that the page shows a tag (a group of operations), or that it does not (after the filter, for example).

```gherkin
Then the tag "books" should be listed
And the tag "authors" should not be listed
Then the tag "account" should be listed
But the tag "notes" should not be listed
Then the tag "attachments" should be listed
```

Pattern: `/^the tag "([^"]*)" should (not )?be listed$/`

### When I collapse the tag "books"

Expands or collapses a tag (its heading), as a person opens or closes a group of operations.

```gherkin
When I collapse the tag "books"
And I expand the tag "books"
When we collapse the tag "authors"
When we expand the tag "account"
And I collapse the tag "notes"
```

Pattern: `/^(?:I|we) (expand|collapse) the tag "([^"]*)"$/`

### Then the tag "books" should be collapsed

Checks whether a tag is expanded (its operations shown) or collapsed.

```gherkin
Then the tag "books" should be collapsed
And the tag "books" should be expanded
Then the tag "authors" should be expanded
But the tag "account" should be collapsed
Then the tag "notes" should be expanded
```

Pattern: `/^the tag "([^"]*)" should be (expanded|collapsed)$/`

### Then the deep link should be "#/books/getBook"

Checks the deep link the address bar shows: the part after "#" ("#/books/getBook" for an expanded operation, "#/books" for a tag). The page must have deep links on.

```gherkin
Then the deep link should be "#/books/getBook"
And the deep link should be "#/authors/listAuthors"
Then the deep link should be "#/books"
Then the deep link should be "#/"
But the deep link should be "#/notes/listNotes"
```

Pattern: `/^the deep link should be "([^"]*)"$/`

### Then the operation "GET /books" should be listed

Checks that the page lists an operation, or that it does not (after the filter, or on another API definition).

```gherkin
Then the operation "GET /books" should be listed
And the operation "DELETE /books/{bookId}" should be listed
Then the operation "List the authors" should be listed
But the operation "GET /me" should not be listed
Then the operation "books/getBook" should be listed
```

Pattern: `/^the operation "([^"]*)" should (not )?be listed$/`

### When I expand the operation "GET /books"

Expands or collapses an operation (its summary line), as a person opens it to read it. An expanded operation becomes "the operation" of the scenario.

```gherkin
When I expand the operation "GET /books"
And I collapse the operation "GET /books"
When we expand the operation "Find a book by its id"
When I expand the operation "books/addBook"
And we collapse the operation "POST /books"
```

Pattern: `/^(?:I|we) (expand|collapse) the operation "([^"]*)"$/`

### Then the operation "GET /books/{bookId}" should be expanded

Checks whether an operation is expanded or collapsed (a deep link opens the operation it names).

```gherkin
Then the operation "GET /books/{bookId}" should be expanded
And the operation "GET /books" should be collapsed
Then the operation "List the authors" should be expanded
But the operation "POST /books" should be collapsed
Then the operation "books/getBook" should be expanded
```

Pattern: `/^the operation "([^"]*)" should be (expanded|collapsed)$/`

### Then the operation "GET /books" should have the summary "List the books"

Checks the summary line of an operation (the words beside its path).

```gherkin
Then the operation "GET /books" should have the summary "List the books"
And the operation "POST /books" should have the summary "Add a book"
Then the operation "GET /me" should have the summary "Show who you are signed in as"
Then the operation "DELETE /books/{bookId}" should have the summary "Remove a book"
But the operation "GET /authors" should have the summary "List the authors"
```

Pattern: `/^the operation "([^"]*)" should have the summary "([^"]*)"$/`

### Then the operation "GET /books-by-year" should be deprecated

Checks that an operation is marked deprecated (struck through), or that it is not.

```gherkin
Then the operation "GET /books-by-year" should be deprecated
And the operation "GET /books" should not be deprecated
Then the operation "List the books of a year" should be deprecated
But the operation "POST /books" should not be deprecated
Then the operation "books/booksByYear" should be deprecated
```

Pattern: `/^the operation "([^"]*)" should (not )?be deprecated$/`

### Then the operation "POST /books" should show a closed lock

Checks the lock an operation shows when it needs authorization: closed once the scenario has authorized a scheme it accepts, open before. An operation that needs none shows no lock.

```gherkin
Then the operation "POST /books" should show a closed lock
And the operation "DELETE /books/{bookId}" should show an open lock
Then the operation "GET /books" should show no lock
Then the operation "GET /me" should show an open lock
But the operation "Add a book" should show a closed lock
```

Pattern: `/^the operation "([^"]*)" should show (a closed|an open|no) lock$/`

### Then the operation "POST /books" should document the response code 201

Checks that an expanded operation documents a response code (the "Responses" table of the description).

```gherkin
Then the operation "POST /books" should document the response code 201
And the operation "POST /books" should document the response code 422
Then the operation "GET /books/{bookId}" should document the response code 404
Then the operation "GET /me" should document the response code 401
But the operation "DELETE /books/{bookId}" should document the response code 403
```

Pattern: `/^the operation "([^"]*)" should document the response code (\d{3})$/`

### When I try out the operation "GET /books"

Expands an operation and presses its "Try it out", so its parameters and request body can be edited and sent. It becomes "the operation" of the scenario.

```gherkin
When I try out the operation "GET /books"
And I try out the operation "POST /books"
When we try out the operation "Find a book by its id"
When I try out the operation "books/deleteBook"
And we try out the operation "GET /me"
```

Pattern: `/^(?:I|we) try out the operation "([^"]*)"$/`

### When I set the parameter "limit" to "3"

Sets a parameter of the operation of the scenario (path, query, header or cookie) in Try it out: types in its box, or chooses in its menu; a list parameter takes its values separated by commas.

```gherkin
When I set the parameter "limit" to "3"
And I set the parameter "genre" to "science"
When I set the parameter "bookId" to "2"
And we set the parameter "tag" to "club, shelves"
When we set the parameter "q" to "river"
```

Pattern: `/^(?:I|we) set the parameter "([^"]*)" to "([^"]*)"$/`

### Then the parameter "bookId" should be marked as required

Checks the mark the page puts on a parameter: required (the star), or invalid (after Execute with a value it refuses or none).

```gherkin
Then the parameter "bookId" should be marked as required
And the parameter "bookId" should be marked as invalid
Then the parameter "limit" should not be marked as required
But the parameter "limit" should not be marked as invalid
Then the parameter "year" should be marked as required
```

Pattern: `/^the parameter "([^"]*)" should (not )?be marked as (required|invalid)$/`

### When I choose the request content type "application/x-www-form-urlencoded"

Chooses the content type of the request body of the operation of the scenario (the menu beside "Request body").

```gherkin
When I choose the request content type "application/x-www-form-urlencoded"
And I choose the request content type "application/json"
When we choose the request content type "multipart/form-data"
When I choose the request content type "application/xml"
And we choose the request content type "text/plain"
```

Pattern: `/^(?:I|we) choose the request content type "([^"]*)"$/`

### When I set the request body to:

Replaces the raw request body of the operation of the scenario (the text box of a JSON, XML or text body) with the text that follows.

```gherkin
When I set the request body to:
And I set the request body to:
When we set the request body to:
And we set the request body to:
Given I set the request body to:
```

Pattern: `/^(?:I|we) set the request body to:$/`

### When I set the request body field "title" to "Order new shelves"

Sets a field of a form request body (form-urlencoded or multipart) of the operation of the scenario.

```gherkin
When I set the request body field "title" to "Order new shelves"
And I set the request body field "tags" to "shelves,planning"
When we set the request body field "caption" to "The floor plan"
And I set the request body field "body" to ""
When we set the request body field "title" to "Club dates"
```

Pattern: `/^(?:I|we) set the request body field "([^"]*)" to "([^"]*)"$/`

### When I attach the file "notes.txt" to the request body field "file"

Chooses a file for a file field of a multipart request body of the operation of the scenario. A relative path is read from the project (then from this pack's tests/fixtures).

```gherkin
When I attach the file "notes.txt" to the request body field "file"
And I attach the file "tests/fixtures/notes.txt" to the request body field "file"
When we attach the file "floor-plan.pdf" to the request body field "document"
When I attach the file "/tmp/report.csv" to the request body field "file"
And we attach the file "notes.txt" to the request body field "upload"
```

Pattern: `/^(?:I|we) attach the file "([^"]*)" to the request body field "([^"]*)"$/`

### When I execute the operation

Presses "Execute" on the operation of the scenario (or the one named), and waits until the page shows the server's answer, or refuses to send the request (a required value missing). A response shown before is cleared first, so the steps after read the new one.

```gherkin
When I execute the operation
And I execute the operation "GET /books"
When we execute the operation
When I execute the operation "GET /me"
And we execute the operation "List the authors"
```

Pattern: `/^(?:I|we) execute the operation(?: "([^"]*)")?$/`

### Then the request should be refused with "For 'bookId': Required field is not provided."

Checks that the page refused to send the request of the operation of the scenario, with its message ("Please correct the following validation errors").

```gherkin
Then the request should be refused with "For 'bookId': Required field is not provided."
And the request should be refused with "Required field is not provided"
Then the request should be refused with "Please correct the following validation errors"
Then the request should be refused with "Value must be an integer"
But the request should be refused with "For 'year'"
```

Pattern: `/^the request should be refused with "([^"]*)"$/`

### When I clear the response

Clears the response the operation of the scenario shows (its "Clear" button), or turns Try it out off ("Cancel").

```gherkin
When I clear the response
And I cancel trying out the operation
When we clear the response
When we cancel trying out the operation
And I clear the response
```

Pattern: `/^(?:I|we) (clear the response|cancel trying out the operation)$/`

### Then the shown response code should be 200

Checks the code of the response the operation of the scenario shows.

```gherkin
Then the shown response code should be 200
And the shown response code should be 201
Then the shown response code should be 401
Then the shown response code should be 404
But the shown response code should be 403
```

Pattern: `/^the shown response code should be (\d{3})$/`

### Then the shown response body should contain "The Quiet Harbour"

Checks the words of the response body the operation of the scenario shows, or that it does not hold them.

```gherkin
Then the shown response body should contain "The Quiet Harbour"
And the shown response body should not contain "Glass Orchard"
Then the shown response body should contain "\"role\": \"editor\""
Then the shown response body should contain "Sign in first"
But the shown response body should not contain "Unauthorized"
```

Pattern: `/^the shown response body should (not )?contain "((?:[^"\\]|\\.)*)"$/`

### Then the shown response value "0.title" should be "The Quiet Harbour"

Checks a value of the JSON response body the operation of the scenario shows, by its dotted path ("0.title", "username"); a number, true, false or null is compared as such, anything else as text.

```gherkin
Then the shown response value "0.title" should be "The Quiet Harbour"
And the shown response value "username" should be "editor"
Then the shown response value "length" should be "3"
Then the shown response value "available" should be "true"
But the shown response value "detail" should be "No book with the id 99."
```

Pattern: `/^the shown response value "([^"]*)" should be "([^"]*)"$/`

### Then the shown response header "content-type" should contain "application/json"

Checks a response header the operation of the scenario shows ("Response headers"), by its name (any letter case): that it holds some words, or that it is there at all.

```gherkin
Then the shown response header "content-type" should contain "application/json"
And the shown response header "X-Total-Count" should contain "8"
Then the shown response header "x-api-version" should contain "2"
Then the shown response header "www-authenticate" should be present
But the shown response header "x-api-version" should not be present
```

Pattern: `/^the shown response header "([^"]*)" should (?:contain "([^"]*)"|(not )?be present)$/`

### Then the shown request URL should contain "/api/v2/books"

Checks the request URL the page built and sent for the operation of the scenario ("Request URL"): that it holds some words (the chosen server, a parameter), or that it ends with them.

```gherkin
Then the shown request URL should contain "/api/v2/books"
And the shown request URL should end with "/books?limit=3&genre=science"
Then the shown request URL should contain "genre=science"
Then the shown request URL should end with "/notes-api/v2/notes"
But the shown request URL should contain "tag=club&tag=shelves"
```

Pattern: `/^the shown request URL should (contain|end with) "([^"]*)"$/`

### Then the shown curl command should contain "X-API-Key: demo-key-editor"

Checks the curl command the page shows for the request of the operation of the scenario: a header, the body, the address.

```gherkin
Then the shown curl command should contain "X-API-Key: demo-key-editor"
And the shown curl command should contain "Authorization: Bearer"
Then the shown curl command should contain "Content-Type: application/json"
Then the shown curl command should contain "-X 'DELETE'"
But the shown curl command should not contain "Authorization"
```

Pattern: `/^the shown curl command should (not )?contain "([^"]*)"$/`

### Then the schema "Book" should be listed

Checks that the Schemas section lists a schema by its name, or that it does not.

```gherkin
Then the schema "Book" should be listed
And the schema "Note" should be listed
Then the schema "Problem" should be listed
But the schema "Note" should not be listed
Then the schema "Pet" should be listed
```

Pattern: `/^the schema "([^"]*)" should (not )?be listed$/`

### When I expand the schema "Book"

Expands or collapses a schema of the Schemas section, as a person opens it to read its properties.

```gherkin
When I expand the schema "Book"
And I collapse the schema "Book"
When we expand the schema "Note"
When I expand the schema "NewBook"
And we collapse the schema "Note"
```

Pattern: `/^(?:I|we) (expand|collapse) the schema "([^"]*)"$/`

### Then the schema "Book" should have the property "title"

Checks a property of a schema (the schema is expanded for the check): that it is there, that it is required (the star or the required mark), or that it is not there.

```gherkin
Then the schema "Book" should have the property "title"
And the schema "Book" should have the required property "authorId"
Then the schema "Note" should have the required property "title"
But the schema "NewBook" should not have the property "id"
Then the schema "Note" should have the property "tags"
```

Pattern: `/^the schema "([^"]*)" should (not )?have the (required )?property "([^"]*)"$/`
