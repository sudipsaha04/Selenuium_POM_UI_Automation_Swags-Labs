import { By } from "selenium-webdriver";

export default class CheckoutObjects {
  constructor(driver) {
    this.driver = driver;

    this.firstName = By.id("first-name");
    this.lastName = By.id("last-name");
    this.postalCode = By.id("postal-code");
    this.continueBtn = By.id("continue");
    this.finishBtn = By.id("finish");
    this.totalLabel = By.className("summary_total_label");
    this.successMsg = By.className("complete-header");
  }
}
