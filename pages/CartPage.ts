import {Page, Locator} from '@playwright/test';

export class CartPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

     getCartItem(productName: string): Locator {
        return this.page.locator('.cart_item', {hasText: productName});
    }
    
     getCartItems() {
        return this.page.locator('.cart_item');
    }

    async deleteItem(productName: string) {
        await this.getCartItem(productName).locator('button:has-text("Remove")').click();
    }

    async continueShopping() {
        await this.page.click('#continue-shopping');
    }

    async checkout() {
        await this.page.click('#checkout');
    }

    async openItem(productName: string) {
        await this.getCartItem(productName).locator('.inventory_item_name').click();
    }
    
}
