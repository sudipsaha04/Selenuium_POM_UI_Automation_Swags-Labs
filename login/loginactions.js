import LoginObjects from "./loginobjects.js";

export default class LoginAction {
  constructor(driver) {
    this.driver = driver;
    this.login = new LoginObjects(driver);
  }

  async loginUser(username, password) {
    await this.driver.findElement(this.login.usernameInput).sendKeys(username);
    await this.driver.findElement(this.login.passwordInput).sendKeys(password);
    await this.driver.findElement(this.login.loginButton).click();
  }

  async getErrorMessage() {
    return await this.driver.findElement(this.login.errorMessage).getText();
  }
}
