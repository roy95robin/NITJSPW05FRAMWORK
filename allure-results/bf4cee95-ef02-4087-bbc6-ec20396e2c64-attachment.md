# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: payment.spec.ts >> completes payment for one product
- Location: tests\payment.spec.ts:9:1

# Error details

```
ReferenceError: cartPage is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e5]:
      - generic [ref=e7]:
        - link "Automation Automation Practice":
          - /url: ""
          - generic [ref=e8] [cursor=pointer]:
            - heading "Automation" [level=3] [ref=e9]
            - paragraph [ref=e10]: Automation Practice
      - text: 
      - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
        - /url: https://rahulshettyacademy.com/hyd-qa-summit
      - list [ref=e12]:
        - listitem [ref=e13] [cursor=pointer]:
          - button " HOME" [ref=e14]:
            - generic [ref=e15]: 
            - text: HOME
        - listitem
        - listitem [ref=e16] [cursor=pointer]:
          - button " ORDERS" [ref=e17]:
            - generic [ref=e18]: 
            - text: ORDERS
        - listitem [ref=e19] [cursor=pointer]:
          - button " Cart 1" [ref=e20]:
            - generic [ref=e21]: 
            - text: Cart
            - generic [ref=e22]: "1"
        - listitem [ref=e23] [cursor=pointer]:
          - button "Sign Out" [ref=e24]:
            - generic [aria-hidden] [ref=e25]: 
            - text: Sign Out
    - generic [ref=e26]:
      - generic [ref=e27]:
        - heading "My Cart" [level=1] [ref=e28]
        - button "Continue Shopping❯" [ref=e29] [cursor=pointer]
      - list [ref=e31]:
        - listitem [ref=e32] [cursor=pointer]:
          - generic [ref=e33]:
            - generic [ref=e34]:
              - paragraph [ref=e35]: "#6960eae1c941646b7a8b3ed3"
              - heading "ADIDAS ORIGINAL" [level=3] [ref=e36]
              - paragraph [ref=e37]: MRP $ 11500
              - paragraph [ref=e38]: In Stock
            - paragraph [ref=e40]: $ 11500
            - generic [ref=e41]:
              - button "Buy Now❯" [ref=e42]
              - button "❯" [ref=e43]:
                - generic [aria-hidden] [ref=e44]: 
                - text: ❯
      - list [ref=e46]:
        - listitem [ref=e47]:
          - generic [ref=e48]: Subtotal
          - generic [ref=e49]: $11500
        - listitem [ref=e50]:
          - generic [ref=e51]: Total
          - generic [ref=e52]: $11500
        - listitem [ref=e53]:
          - button "Checkout❯" [ref=e54] [cursor=pointer]
  - alert "Product Added To Cart" [ref=e56]
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | import { dashBoardPage } from "../pages/dashboard";
  3  | import { LoginPage } from "../pages/loginPage";
  4  | import { PaymentPage } from "../pages/paymentPage";
  5  | import loginData from "../testdata/login.json";
  6  | import { paymentData } from "../testdata/paymentData";
  7  | import productData from "../testdata/product.json";
  8  | 
  9  | test("completes payment for one product", async ({ page }) => {
  10 |     const loginPage = new LoginPage(page);
  11 |     const dashboardPage = new dashBoardPage(page);
  12 |     const paymentPage = new PaymentPage(page);
  13 |     const product = productData[0];
  14 | 
  15 |     await loginPage.gotoUrl(loginData.url);
  16 |     await loginPage.loginDetails(loginData.email, loginData.password);
  17 |     await dashboardPage.searchProduct(product.productName, " Add To Cart");
  18 |     await dashboardPage.navigateToCart();
> 19 |     await cartPage.proceedToCheckout();
     |     ^ ReferenceError: cartPage is not defined
  20 | 
  21 |     await paymentPage.fillPaymentDetails(paymentData);
  22 |     await paymentPage.placeOrder();
  23 | 
  24 |     await expect(page.locator("body")).toContainText(
  25 |         new RegExp(`Thankyou for the order\\.[\\s\\S]*${product.productName}`),
  26 |     );
  27 | });
  28 | 
```