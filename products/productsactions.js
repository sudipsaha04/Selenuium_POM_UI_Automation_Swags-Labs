import ProductsObjects from "./productsobjects.js";
import { until } from "selenium-webdriver";


export default class ProductsAction {
  constructor(driver) {
    this.driver = driver;
    this.products = new ProductsObjects(driver);
  }

async resetAppState() {
  // open menu
  const menuBtn = await this.driver.findElement(this.products.menuButton);
  await menuBtn.click();

  // wait until reset button is visible & clickable
  await this.driver.wait(
    until.elementIsVisible(
      await this.driver.findElement(this.products.resetApp)
    ),
    5000
  );

  await this.driver.findElement(this.products.resetApp).click();
}



async logout() {
  await this.driver.findElement(this.products.menuButton).click();

  await this.driver.wait(
    until.elementIsVisible(
      await this.driver.findElement(this.products.logout)
    ),
    5000
  );

  await this.driver.findElement(this.products.logout).click();
}





  async logoutAfterReset() {
    await this.driver.findElement(this.products.logout).click();
  }

  async addItems(count) {
    const items = await this.driver.findElements(this.products.addToCartBtn);
    for (let i = 0; i < count; i++) {
      await items[i].click();
    }
  }

  async sortZtoA() {
    const dropdown = await this.driver.findElement(this.products.filter);
    await dropdown.sendKeys("Name (Z to A)");
  }

  async addFirstItem() {
    const items = await this.driver.findElements(this.products.addToCartBtn);
    await items[0].click();
  }

  async goToCart() {
    await this.driver.findElement(this.products.cartIcon).click();
  }
}
