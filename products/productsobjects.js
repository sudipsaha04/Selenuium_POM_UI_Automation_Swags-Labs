import { By } from "selenium-webdriver";

export default class ProductsObjects {
  constructor(driver) {
    this.driver = driver;

    this.menuButton = By.id("react-burger-menu-btn");
    this.resetApp = By.id("reset_sidebar_link");
    this.logout = By.id("logout_sidebar_link");
    this.filter = By.className("product_sort_container");
    this.addToCartBtn = By.xpath("//button[contains(text(),'Add to cart')]");
    this.cartIcon = By.className("shopping_cart_link");
  }
}