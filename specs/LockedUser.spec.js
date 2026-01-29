import { Builder } from "selenium-webdriver";
import assert from "assert";

import LoginAction from "../login/loginactions.js";

describe("Locked Out User Login Test", function () {
  this.timeout(1000000);

  it("should show locked out error message", async function () {
    const driver = await new Builder().forBrowser("firefox").build();

    try {
      const login = new LoginAction(driver);

      await driver.get("https://www.saucedemo.com/");
      await login.loginUser("locked_out_user", "secret_sauce");

      const error = await login.getErrorMessage();

      assert.strictEqual(
        error,
        "Epic sadface: Sorry, this user has been locked out."
      );
    } finally {
      await driver.quit();
    }
  });
});
