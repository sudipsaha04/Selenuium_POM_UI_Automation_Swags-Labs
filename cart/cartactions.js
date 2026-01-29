import CartObjects from "./cartobjects.js";



export default class CartAction {
  constructor(driver) {
    this.driver = driver;
    this.cart = new CartObjects(driver);
  }



  async getProductNames() {
    const elements = await this.driver.findElements(this.cart.productNames);
    return Promise.all(elements.map(el => el.getText()));
  }

  async getProductPrices() {
    const elements = await this.driver.findElements(this.cart.productPrices);
    return Promise.all(elements.map(el => el.getText()));
  }

  async checkout() {
  await this.driver.findElement(this.cart.checkoutButton).click();
}
}
