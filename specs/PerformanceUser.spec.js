import { Builder } from "selenium-webdriver";
import assert from "assert";

import LoginAction from "../login/loginactions.js";
import ProductsAction from "../products/productsactions.js";
import CartAction from "../cart/cartactions.js";
import CheckoutAction from "../checkout/checkoutactions.js";

describe("Performance Glitch User  Flow", function () {
  this.timeout(1000000); // performance user is slow

  it("should complete purchase successfully", async function () {
    const driver = await new Builder().forBrowser("firefox").build();

    try {
      const login = new LoginAction(driver);
      const products = new ProductsAction(driver);
      const cart = new CartAction(driver);
      const checkout = new CheckoutAction(driver);

      await driver.get("https://www.saucedemo.com/");
      await login.loginUser("performance_glitch_user", "secret_sauce");

      await products.resetAppState();
      await products.sortZtoA();
      await products.addFirstItem();
      await products.goToCart();

      const productNames = await cart.getProductNames();
      assert.strictEqual(productNames.length, 1);
await driver.sleep(4000);
      await cart.checkout();
      await checkout.fillCheckoutInfo("Sudip", "Saha", "1270");
await driver.sleep(4000);
      const totalPrice = await checkout.getTotalPrice();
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
