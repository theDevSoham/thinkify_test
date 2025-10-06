import { LoginPage } from "../pages/LoginPage";

describe("Demo Login flow", () => {
  const loginPage = new LoginPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it("should login successfully with valid credentials", () => {
    loginPage.login(Cypress.env("username"), Cypress.env("password"));
    loginPage.assertSuccess();
  });

  it("should show error message for invalid username", () => {
    loginPage.login("invalidUser", Cypress.env("password"));
    loginPage.assertErrorMessage("Your username is invalid!");
  });

  it("should show error message for invalid password", () => {
    loginPage.login(Cypress.env("username"), "invalid password");
    loginPage.assertErrorMessage("Your password is invalid!");
  });
});
