Feature: The Internet Guinea Pig Website

  Scenario: As a user, I can log into the inventory page

    Given I am on the login page
    When I login with standard_user and secret_sauce
    Then The url path should be inventory.html

  Scenario Outline: As a bad user, I can't log in

    Given I am on the login page
    When I login with <username> and <password>
    Then I should see a flash message containing Epic sadface

    Examples:
      | username        | password     |
      | locked_out_user | secret_sauce |
      | pepa            | sauce        |
      | standard_user   | secret       |
      |                 | secret       |
      | standard_user   |              |

  Scenario: logged in I can log out

    Given I am logged in with standard_user and secret_sauce
    When I click the logout button
    Then I should be on the login page
