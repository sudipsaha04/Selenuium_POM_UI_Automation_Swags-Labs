import { By } from "selenium-webdriver";

export default class LoginObjects {
  constructor(driver) {
    this.driver = driver;

    this.usernameInput = By.id("user-name");
    this.passwordInput = By.id("password");
    this.loginButton = By.id("login-button");
    this.errorMessage = By.css("h3[data-test='error']");
  }
}
