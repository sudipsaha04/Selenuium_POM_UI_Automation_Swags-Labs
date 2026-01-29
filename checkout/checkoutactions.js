import CheckoutObjects from "./checkoutobjects.js";
import { until } from "selenium-webdriver";


export default class CheckoutAction {
  constructor(driver) {
    this.driver = driver;
    this.checkout = new CheckoutObjects(driver);
  }

  async fillCheckoutInfo(first, last, zip) {
    await this.driver.findElement(this.checkout.firstName).sendKeys(first);
    await this.driver.findElement(this.checkout.lastName).sendKeys(last);
    await this.driver.findElement(this.checkout.postalCode).sendKeys(zip);
    await this.driver.findElement(this.checkout.continueBtn).click();
  }

  async getTotalPrice() {
    return await this.driver.findElement(this.checkout.totalLabel).getText();
  }

  async finishOrder() {
    await this.driver.findElement(this.checkout.finishBtn).click();
  }

  async getSuccessMessage() {
    return await this.driver.findElement(this.checkout.successMsg).getText();
  }
}
