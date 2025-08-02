import { Page, expect } from '@playwright/test';

export class CartPage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  selectors = {
    shoppingCartIcon: () => this.page.locator('#shopping_cart_container'),
    shoppingCartBadge: () => this.page.locator('[data-test="shopping-cart-badge"]'),
    shoppingItems: () => this.page.locator('[data-test="inventory-item"]'),
    yourCartInventory: {
      cartTitle: () => this.page.locator('[data-test="title"]'),
      cartQuantityItem: () => this.page.locator('[data-test="cart-quantity-label"]'),
      cartDescription: () => this.page.locator('[data-test="cart-desc-label"]'),
      cartInventoryItem: () => this.page.locator('[data-test="inventory-item"]'),
      itemNo5Title: (text: string) => this.page.locator('#item_5_title_link .inventory_item_name', { hasText: text }),
      itemNo5Price: () => this.page.locator('[data-test="inventory-item-price"]'),
    },
    itemNo5Img: () => this.page.locator('[data-test="inventory-item-sauce-labs-fleece-jacket-img"]'),
    itemNo5AddToCartBtn: () => this.page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]'),
    itemNo5RemoveFromCartBtn: () => this.page.locator('[data-test="remove-sauce-labs-fleece-jacket"]'),
    checkoutBtn: () => this.page.locator('[data-test="checkout"]'),
    continueShoppingBtn: () => this.page.locator('[data-test="continue-shopping"]'),
  };
  //Methods

  async checkShoppingCartHasItems() {
    const count = await this.selectors.shoppingItems().count();
    expect(count).toBeTruthy();
  }

  async addItemToCart() {
    await expect(this.selectors.itemNo5Img()).toBeVisible();
    await this.selectors.itemNo5AddToCartBtn().click();
    await expect(this.selectors.itemNo5RemoveFromCartBtn()).toBeVisible();
    await expect(this.selectors.shoppingCartBadge()).toBeVisible();
  }

  async verifyCartInventory(name: string) {
    await this.selectors.shoppingCartIcon().click();
    await expect(this.selectors.yourCartInventory.cartTitle()).toBeVisible();
    await expect(this.selectors.yourCartInventory.cartQuantityItem()).toBeVisible();
    await expect(this.selectors.yourCartInventory.cartDescription()).toBeVisible();
    await expect(this.selectors.yourCartInventory.cartInventoryItem()).toBeVisible();
    await expect(this.selectors.yourCartInventory.itemNo5Title(name)).toBeVisible();
  }

  async verifyItemprice(price: string) {
    await expect(this.selectors.yourCartInventory.itemNo5Price()).toBeVisible();
    await expect(this.selectors.yourCartInventory.itemNo5Price()).toHaveText(price);
  }
}
