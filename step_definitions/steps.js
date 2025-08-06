const { I } = inject();
// Add in your custom step files

Given('I am on the login screen', () => {
  I.amOnPage('./')
  I.click('Login')
  I.waitForElement('#user')
});

When('I click on Login', () => {
  I.click('#btnLogin')
});

When('I fill the email field with {string}', (email) => {
  I.fillField('#user', email)
});

When('I fill the password field with {string}', (password) => {
  I.fillField('#password', password)
});

When('I see {string}', (message) => {
  I.see(message)
});
