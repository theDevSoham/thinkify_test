import selectors from "../selectors/loginPage.json";

export class LoginPage {
  visit() {
    cy.visit(selectors.url);
  }

  enterUsername(username) {
    cy.get(selectors.usernameInput).clear().type(username);
  }

  enterPassword(password) {
    cy.get(selectors.passwordInput).clear().type(password);
  }

  clickSubmit() {
    cy.get(selectors.submitButton).click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickSubmit();
  }

  assertErrorMessage(expectedText) {
    cy.get(selectors.errorMessage).should("contain.text", expectedText);
  }

  assertSuccess() {
    cy.get(selectors.successHeading).should("contain.text", "Logged In Successfully");
  }
}
