import { By } from "selenium-webdriver";

export default class CartObjects {
  constructor(driver) {
    this.driver = driver;

    this.checkoutButton = By.id("checkout");
    this.productNames = By.className("inventory_item_name");
    this.productPrices = By.className("inventory_item_price");
  }
}
