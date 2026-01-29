import { Builder } from "selenium-webdriver";
import assert from "assert";

import LoginAction from "../login/loginactions.js";
import ProductsAction from "../products/productsactions.js";
import CartAction from "../cart/cartactions.js";
import CheckoutAction from "../checkout/checkoutactions.js";

describe("Standard User Flow", function () {
  this.timeout(1000000);

  it("runs standard user test", async function () {
    const driver = await new Builder().forBrowser("firefox").build();
    const login = new LoginAction(driver);
    const products = new ProductsAction(driver);
    const cart = new CartAction(driver);
    const checkout = new CheckoutAction(driver);

    try {
      await driver.get("https://www.saucedemo.com/");

      // <-- copy-paste all your existing async code here -->
      await login.loginUser("standard_user", "secret_sauce");
      await driver.sleep(4000);
      await products.resetAppState();
      await products.addItems(3);
      await products.goToCart();
      await driver.sleep(4000);
      const productNames = await cart.getProductNames();
      assert.strictEqual(productNames.length, 3);
      await driver.sleep(4000);
      await cart.checkout();
      await driver.sleep(4000);
      await checkout.fillCheckoutInfo("Sudip", "Saha", "1270");
      const totalPrice = await checkout.getTotalPrice();
      await driver.sleep(4000);
      assert.ok(totalPrice.includes("Total"));
      await checkout.finishOrder();
      await driver.sleep(4000);
      const successMsg = await checkout.getSuccessMessage();
      assert.strictEqual(successMsg, "Thank you for your order!");
      await driver.sleep(4000);
      await products.resetAppState();
      await driver.sleep(4000);
      await products.logoutAfterReset();

    } finally {
      await driver.quit();
    }
  });
});
