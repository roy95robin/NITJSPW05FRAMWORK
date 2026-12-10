import { Locator, Page } from "@playwright/test";

export class CartPage {
    page: Page;
    checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = this.page.getByRole("button", { name: /Checkout/ });
    }

    productInCart(productName: string): Locator {
        return this.page.getByRole("heading", { name: productName, exact: true });
    }

    async proceedToCheckout(): Promise<void> {
        await this.checkoutButton.click();
    }
}
