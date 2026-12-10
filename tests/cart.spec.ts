import { expect, test } from "@playwright/test";
import { CartPage } from "../pages/cartPage";
import { dashBoardPage } from "../pages/dashboard";
import { LoginPage } from "../pages/loginPage";
import loginData from "../testdata/login.json";
import productData from "../testdata/product.json";

test("checks one product in the cart and proceeds to payment", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new dashBoardPage(page);
    const cartPage = new CartPage(page);
    const product = productData[0];

    await loginPage.gotoUrl(loginData.url);
    await loginPage.loginDetails(loginData.email, loginData.password);
    await dashboardPage.searchProduct(product.productName, " Add To Cart");
    await dashboardPage.navigateToCart();
    await cartPage.proceedToCheckout();

    await expect(page.locator("body")).toContainText(
        new RegExp(`${product.productName}[\\s\\S]*Payment Method`),
    );
});
