# @webship-js/vaultwarden-steps

> Source: @webship-js/vaultwarden-steps 2.0.3 (npm, MIT), https://github.com/webship/vaultwarden-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the password manager has the account "tester"
- Given I am signed in to the password manager as "tester"
- When I try to sign in to the password manager as "tester" with a wrong master password
- Then the password manager should say "Invalid master password"
- When I lock the vault
- When I unlock the vault as "tester"
- When I try to unlock the vault with a wrong master password
- Then the vault should be locked
- When I sign out of the password manager
- Then I should not be signed in to the password manager
- Given I am signed in to the admin panel
- When I try the admin panel with a wrong token
- Then the admin panel should refuse the token
- Then the admin panel should list the account "tester"
- When I delete the account "other" in the admin panel
- Then the password manager's server should be alive
- When I add the folder "Webship folder"
- When I delete the folder "Webship folder" from the vault
- Then the vault should have the folder "Webship folder"
- When I add the login "Webship mail" for "webship-user"
- Then the vault should list "Webship mail"
- Then the vault should not list "Webship mail"
- When I search the vault for "Webship"
- Then the vault search should find "Webship mail"
- When I delete the item "Webship mail"
- When I delete the item "Webship mail" for good
- When I restore the item "Webship mail"
- Then the trash should list "Webship mail"

Cucumber step definitions for Vaultwarden, the self-hosted password manager server, and its web vault, a plugin for webship-js (Playwright and Cucumber): steps that sign accounts up and in through the web vault's own forms, lock and unlock the vault, add logins with its password generator, search, trash, restore and delete them, keep folders, use the admin panel with its token, and read the server's health, waiting on the web vault's routes and messages, never on a fixed time.

- Install: `npm install --save-dev @webship-js/vaultwarden-steps`
- npm: https://www.npmjs.com/package/@webship-js/vaultwarden-steps
- Source: https://github.com/webship/vaultwarden-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions
- Load it: add `'node_modules/@webship-js/vaultwarden-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (28)

### Given the password manager has the account "tester"

The password manager has an account of the users registry (`worldParameters.users`): signed up through the web vault's forms when it does not sign in with its own master password (the breach check unticked). Nobody is signed in after it.

```gherkin
Given the password manager has the account "tester"
And the password manager has the account "other"
Given the password manager has the account "editor"
And the password manager has the account "tester"
* the password manager has the account "admin"
```

Pattern: `/^the password manager has the account "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/given-the-password-manager-has-the-account

### Given I am signed in to the password manager as "tester"

Sign an account of the users registry in through the web vault's two forms (its email, then its master password), whoever was signed in before, and wait for the vault (the extension page and the tour passed by).

```gherkin
Given I am signed in to the password manager as "tester"
Given we are signed in to the password manager as "other"
And I am signed in to the password manager as "tester"
Given I am signed in to the password manager as "editor"
And we are signed in to the password manager as "admin"
```

Pattern: `/^(?:I am|we are) signed in to the password manager as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/given-i-am-signed-in-to-the-password-manager-as

### When I try to sign in to the password manager as "tester" with a wrong master password

Try to sign an account in with a master password it does not have (made by the step for one try, never shown): the forms sent, nothing checked. The scenario then reads the refusal.

```gherkin
When I try to sign in to the password manager as "tester" with a wrong master password
When we try to sign in to the password manager as "other" with a wrong master password
And I try to sign in to the password manager as "tester" with a wrong master password
Given I try to sign in to the password manager as "editor" with a wrong master password
And we try to sign in to the password manager as "admin" with a wrong master password
```

Pattern: `/^(?:I|we) try to sign in to the password manager as "([^"]+)" with a wrong master password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-try-to-sign-in-to-the-password-manager-as-with-a-wrong-master-password

### Then the password manager should say "Invalid master password"

The password manager says something: a toast or a field's error that contains the text, waited for (a toast goes after a few seconds, so this step comes right after what makes it).

```gherkin
Then the password manager should say "Invalid master password"
Then the password manager should say "Item added"
And the password manager should say "Item sent to trash"
Then the password manager should say "Folder saved"
And the password manager should say "Item permanently deleted"
```

Pattern: `/^the password manager should say "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-password-manager-should-say

### When I lock the vault

Lock the vault from the account menu, and wait for the lock screen.

```gherkin
When I lock the vault
When we lock the vault
And I lock the vault
Given I lock the vault
And we lock the vault
```

Pattern: `/^(?:I|we) lock the vault$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-lock-the-vault

### When I unlock the vault as "tester"

Unlock the vault with the master password of an account of the users registry, and wait for the vault.

```gherkin
When I unlock the vault as "tester"
When we unlock the vault as "other"
And I unlock the vault as "tester"
Given I unlock the vault as "editor"
And we unlock the vault as "admin"
```

Pattern: `/^(?:I|we) unlock the vault as "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-unlock-the-vault-as

### When I try to unlock the vault with a wrong master password

Try to unlock the vault with a master password nobody has (made by the step for one try, never shown).

```gherkin
When I try to unlock the vault with a wrong master password
When we try to unlock the vault with a wrong master password
And I try to unlock the vault with a wrong master password
Given I try to unlock the vault with a wrong master password
And we try to unlock the vault with a wrong master password
```

Pattern: `/^(?:I|we) try to unlock the vault with a wrong master password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-try-to-unlock-the-vault-with-a-wrong-master-password

### Then the vault should be locked

The vault is locked (the lock screen and its Unlock) or open (the vault's list).

```gherkin
Then the vault should be locked
Then the vault should be unlocked
And the vault should be locked
And the vault should be unlocked
* the vault should be locked
```

Pattern: `/^the vault should be (locked|unlocked)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-vault-should-be-locked

### When I sign out of the password manager

Sign out from the account menu, and wait for the sign-in form.

```gherkin
When I sign out of the password manager
When we sign out of the password manager
And I sign out of the password manager
Given I sign out of the password manager
And we sign out of the password manager
```

Pattern: `/^(?:I|we) sign out of the password manager$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-sign-out-of-the-password-manager

### Then I should not be signed in to the password manager

Nobody is signed in: the vault's address shows the sign-in form.

```gherkin
Then I should not be signed in to the password manager
Then we should not be signed in to the password manager
And I should not be signed in to the password manager
And we should not be signed in to the password manager
* I should not be signed in to the password manager
```

Pattern: `/^(?:I|we) should not be signed in to the password manager$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-i-should-not-be-signed-in-to-the-password-manager

### Given I am signed in to the admin panel

Sign in to the admin panel with its token, and wait for its pages (Settings, Users, Diagnostics).

```gherkin
Given I am signed in to the admin panel
Given we are signed in to the admin panel
And I am signed in to the admin panel
When I am signed in to the admin panel
* we are signed in to the admin panel
```

Pattern: `/^(?:I am|we are) signed in to the admin panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/given-i-am-signed-in-to-the-admin-panel

### When I try the admin panel with a wrong token

Try the admin panel with a token it does not have (made by the step, never shown): the form sent, its answer read by the next step.

```gherkin
When I try the admin panel with a wrong token
When we try the admin panel with a wrong token
And I try the admin panel with a wrong token
Given I try the admin panel with a wrong token
And we try the admin panel with a wrong token
```

Pattern: `/^(?:I|we) try the admin panel with a wrong token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-try-the-admin-panel-with-a-wrong-token

### Then the admin panel should refuse the token

The admin panel refuses the token: it says "Invalid admin token" and asks for one again.

```gherkin
Then the admin panel should refuse the token
And the admin panel should refuse the token
Then the admin panel should refuse the token
And the admin panel should refuse the token
* the admin panel should refuse the token
```

Pattern: `/^the admin panel should refuse the token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-admin-panel-should-refuse-the-token

### Then the admin panel should list the account "tester"

The admin panel's users list an account of the users registry (by its email), or does not.

```gherkin
Then the admin panel should list the account "tester"
Then the admin panel should not list the account "other"
And the admin panel should list the account "other"
And the admin panel should not list the account "tester"
* the admin panel should list the account "tester"
```

Pattern: `/^the admin panel should (not )?list the account "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-admin-panel-should-list-the-account

### When I delete the account "other" in the admin panel

Delete an account of the users registry in the admin panel's users (its email typed in the panel's prompt), and wait for "User deleted correctly". Its vault goes with it.

```gherkin
When I delete the account "other" in the admin panel
When we delete the account "tester" in the admin panel
And I delete the account "other" in the admin panel
Given I delete the account "editor" in the admin panel
And we delete the account "other" in the admin panel
```

Pattern: `/^(?:I|we) delete the account "([^"]+)" in the admin panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-delete-the-account-in-the-admin-panel

### Then the password manager's server should be alive

The server answers its health check (/alive) with 200.

```gherkin
Then the password manager's server should be alive
And the password manager's server should be alive
Given the password manager's server should be alive
Then the password manager's server should be alive
* the password manager's server should be alive
```

Pattern: `/^the password manager's server should be alive$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-password-manager-s-server-should-be-alive

### When I add the folder "Webship folder"

Add a folder from the vault's "Add" (or "New") menu, and wait for "Folder saved".

```gherkin
When I add the folder "Webship folder"
When we add the folder "Webship work"
And I add the folder "Webship home"
Given I add the folder "Webship folder"
And we add the folder "Webship shared"
```

Pattern: `/^(?:I|we) add the folder "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-add-the-folder

### When I delete the folder "Webship folder" from the vault

Delete a folder: its filter selected, its "Edit Folder" dialog opened, "Delete folder" confirmed; waits for "Folder deleted". Its items stay, in no folder.

```gherkin
When I delete the folder "Webship folder" from the vault
When we delete the folder "Webship work" from the vault
And I delete the folder "Webship home" from the vault
Given I delete the folder "Webship folder" from the vault
And we delete the folder "Webship shared" from the vault
```

Pattern: `/^(?:I|we) delete the folder "([^"]+)" from the vault$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-delete-the-folder-from-the-vault

### Then the vault should have the folder "Webship folder"

The vault has a folder of that name among its filters, or has not.

```gherkin
Then the vault should have the folder "Webship folder"
Then the vault should not have the folder "Webship folder"
And the vault should have the folder "Webship work"
And the vault should not have the folder "Webship work"
* the vault should have the folder "Webship home"
```

Pattern: `/^the vault should (not )?have the folder "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-vault-should-have-the-folder

### When I add the login "Webship mail" for "webship-user"

Add a login through the vault's "Add" (or "New") menu: its name and user name, a password from the web vault's own generator when asked, a folder when named; saved, and the password manager's "Item added" waited for.

```gherkin
When I add the login "Webship mail" for "webship-user"
When I add the login "Webship mail" for "webship-user" with a generated password
And we add the login "Webship bank" for "webship-user" in the folder "Webship folder"
When I add the login "Webship shop" for "buyer" with a generated password in the folder "Webship folder"
Given I add the login "Webship forum" for "reader"
```

Pattern: `/^(?:I|we) add the login "([^"]+)" for "([^"]*)"( with a generated password)?(?: in the folder "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-add-the-login-for

### Then the vault should list "Webship mail"

The vault lists an item by its name (all items, the search cleared), or with its user name.

```gherkin
Then the vault should list "Webship mail"
Then the vault should list "Webship mail" for "webship-user"
And the vault should list "Webship bank"
And the vault should list "Webship shop" for "buyer"
* the vault should list "Webship forum"
```

Pattern: `/^the vault should list "([^"]+)"(?: for "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-vault-should-list

### Then the vault should not list "Webship mail"

The vault does not list an item of that name (all items, the search cleared).

```gherkin
Then the vault should not list "Webship mail"
And the vault should not list "Webship bank"
Then the vault should not list "Webship shop"
And the vault should not list "Webship forum"
* the vault should not list "Webship mail"
```

Pattern: `/^the vault should not list "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-vault-should-not-list

### When I search the vault for "Webship"

Search the vault (all items) for a text, and read what it finds: the names it lists, or none.

```gherkin
When I search the vault for "Webship"
When we search the vault for "mail"
And I search the vault for "webship-user"
Given I search the vault for "nothing-like-this"
And we search the vault for "bank"
```

Pattern: `/^(?:I|we) search the vault for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-search-the-vault-for

### Then the vault search should find "Webship mail"

What the search finds: an item by its name, or nothing ("No search results returned").

```gherkin
Then the vault search should find "Webship mail"
Then the vault search should find nothing
And the vault search should find "Webship bank"
And the vault search should find nothing
* the vault search should find "Webship shop"
```

Pattern: `/^the vault search should find (?:"([^"]+)"|nothing)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-vault-search-should-find

### When I delete the item "Webship mail"

Send an item to the trash from its "More options" menu, confirmed, and wait for "Item sent to trash".

```gherkin
When I delete the item "Webship mail"
When we delete the item "Webship bank"
And I delete the item "Webship shop"
Given I delete the item "Webship forum"
And we delete the item "Webship mail"
```

Pattern: `/^(?:I|we) delete the item "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-delete-the-item

### When I delete the item "Webship mail" for good

Delete an item for good from the trash ("Permanently delete"), confirmed, and wait for "Item permanently deleted".

```gherkin
When I delete the item "Webship mail" for good
When we delete the item "Webship bank" for good
And I delete the item "Webship shop" for good
Given I delete the item "Webship forum" for good
And we delete the item "Webship mail" for good
```

Pattern: `/^(?:I|we) delete the item "([^"]+)" for good$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-delete-the-item-for-good

### When I restore the item "Webship mail"

Restore an item from the trash, and wait for the password manager's answer.

```gherkin
When I restore the item "Webship mail"
When we restore the item "Webship bank"
And I restore the item "Webship shop"
Given I restore the item "Webship forum"
And we restore the item "Webship mail"
```

Pattern: `/^(?:I|we) restore the item "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/when-i-restore-the-item

### Then the trash should list "Webship mail"

The trash lists an item by its name, or does not.

```gherkin
Then the trash should list "Webship mail"
Then the trash should not list "Webship mail"
And the trash should list "Webship bank"
And the trash should not list "Webship bank"
* the trash should list "Webship shop"
```

Pattern: `/^the trash should (not )?list "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/vaultwarden-step-definitions/then-the-trash-should-list
