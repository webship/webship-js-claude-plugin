@cart
Feature: Cart checkout

  Scenario: The cart page opens
    Given I am on "/cart"
    Then I should see "Your cart"

  @wip
  Scenario: An empty checkout shows the warning
    Given I am on "/checkout"
    Then I should see "Your cart is empty"

  Scenario Outline: Pages have titles
    Given I am on "<page>"
    Then I should see "<text>"

    Examples:
      | page  | text      |
      | /     | Welcome   |
      | /cart | Your cart |
