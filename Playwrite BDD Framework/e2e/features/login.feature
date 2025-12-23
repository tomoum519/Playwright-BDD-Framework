Feature: Login functionality

    As a user of SauceDemo
    I want to be able to login to the application
    So that I can access the product inventory

    Background:
        Given I am on the login page

    @smoke @positive
    Scenario: Successful login with valid credentials
        When I enter username "standard_user"
        And I enter password "secret_sauce"
        And I click the login button
        Then I should be redirected to the inventory page
        And I should see "Products" as the page title

    @positive
    Scenario: Successful login with different valid user
        When I login with username "problem_user" and password "secret_sauce"
        Then I should be redirected to the inventory page

    # ─────────────────────────────────────────────────────────────
    # EXAMPLE: Using fixture-based steps (cleaner approach)
    # ─────────────────────────────────────────────────────────────
    # Before (hardcoded):
    #   When I login with username "locked_out_user" and password "secret_sauce"
    #   Then I should see error message "Epic sadface: Sorry, this user has been locked out."
    #
    # After (using fixtures):
    @negative
    Scenario: Login with locked out user
        When I login as "locked" user
        Then I should see locked out error

    @negative
    Scenario: Login with invalid username
        When I login with username "invalid_user" and password "secret_sauce"
        Then I should see error message "Epic sadface: Username and password do not match any user in this service"

    @negative
    Scenario: Login with invalid password
        When I login with username "standard_user" and password "wrong_password"
        Then I should see error message "Epic sadface: Username and password do not match any user in this service"

    @negative
    Scenario: Login with empty username
        When I enter password "secret_sauce"
        And I click the login button
        Then I should see error message "Epic sadface: Username is required"

    @negative
    Scenario: Login with empty password
        When I enter username "standard_user"
        And I click the login button
        Then I should see error message "Epic sadface: Password is required"

    @negative
    Scenario: Login with empty credentials
        When I click the login button
        Then I should see error message "Epic sadface: Username is required"

    @smoke @positive
    Scenario Outline: Login with multiple valid users
        When I login with username "<username>" and password "<password>"
        Then I should be redirected to the inventory page

        Examples:
            | username                | password     |
            | standard_user           | secret_sauce |
            | problem_user            | secret_sauce |
            | performance_glitch_user | secret_sauce |
            | error_user              | secret_sauce |
            | visual_user             | secret_sauce |
