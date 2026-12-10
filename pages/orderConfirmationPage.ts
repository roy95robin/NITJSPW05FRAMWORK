import { Locator, Page } from "@playwright/test";

export class OrderConfirmationPage {
    page: Page;
    thankYouMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.thankYouMessage = page.getByText("Thankyou for the order.");
    }

    productInOrder(productName: string): Locator {
        return this.page.getByText(productName, { exact: true });
    }
}
