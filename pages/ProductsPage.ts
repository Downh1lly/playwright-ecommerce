import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly inventoryContainer: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryContainer = page.locator('.inventory_list');
    }
    get cartBadge() {
         return this.page.locator('.shopping_cart_badge');
    }

    private getProduct(productName: string): Locator {
        return this.page.locator('.inventory_item' , {hasText: productName}); 
    }

    private getProductButton(productName: string, buttonText: string): Locator {
        return this.getProduct(productName).locator(`button:has-text("${buttonText}")`);
    };

    private getProductPrice(productName: string): Locator {
        return this.getProduct(productName).locator('.inventory_item_price');
    }

    async goto() {
        await this.page.goto('/inventory.html');
    }

    async isPageLoaded() {
        await this.inventoryContainer.waitFor({ state: 'visible' });
    }

    async addProductToCart(productName: string) {
      await this.getProductButton(productName, 'Add to cart').click();   
     }

    async addProductsToCart(productNames: string[]) {
        for (const productName of productNames) {
            await this.addProductToCart(productName);
        }
    }

    async removeProductFromCart(productName: string) {
        await this.getProductButton(productName, 'Remove').click();
    }

    async openCart() {
        await this.page.click('.shopping_cart_link');
    }

    async getAllProductsPriceText(): Promise<string> {
        const priceElements = await this.page.locator('.inventory_item_price').elementHandles();
        const prices = await Promise.all(priceElements.map(el => el.textContent()));
        return prices.join(', ');
    }
}