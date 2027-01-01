@smoke
Feature: Home page
  As a visitor
  I want to see the home page

  Scenario: The home page greets the visitor
    Given I am on "/"
    Then I should see "Welcome"
