Feature: Login
  I as a user
  I want to login to the application
  To do orders

  Scenario: Login with success
    Given I am on the login screen
    When I fill the email field with "leticia@teste.com"
    And I fill the password field with "123456"
    And I click on Login
    When I see "Login realizado"

  Scenario: Login with wrong email
    Given I am on the login screen
    When I fill the email field with "leticia"
    When I fill the password field with "123"
    And I click on Login
    When I see "E-mail inválido."
