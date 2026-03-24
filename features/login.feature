Feature: The Internet Guinea Pig Website

  Scenario: As a user, I can log into the inventory page

    Given I am on the login page
    When I login with standard_user and secret_sauce
    Then The url path should be inventory.html


  Scenario: As a loced out user, I can't log in

    Given I am on the login page
    When I login with locked_out_user and secret_sauce
    Then I should see a flash message saying <message>
