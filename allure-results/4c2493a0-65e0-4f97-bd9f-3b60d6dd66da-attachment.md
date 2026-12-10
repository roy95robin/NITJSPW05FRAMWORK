# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboardPageUsingJson.spec.ts >> add the produt to cart ZARA COAT 3
- Location: tests\dashboardPageUsingJson.spec.ts:20:2

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#toast-container')
Expected substring: "Product Added To Cart "
Received string:    ""

Call log:
  - Expect "toContainText" locator('#toast-container') with timeout 5000ms
  - waiting for locator('#toast-container')
  - Test timeout of 30000ms exceeded.

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart"
    - listitem:
      - button "Sign Out"
- paragraph: Home | Search
- heading "Filters" [level=4]
- textbox "search"
- heading "Price Range" [level=6]
- textbox "Min Price"
- textbox "Max Price"
- heading "Categories" [level=6]
- text: 
- checkbox
- text: fashion
- checkbox
- text: electronics
- checkbox
- text: household
- heading "Sub Categories" [level=6]
- text: 
- checkbox
- text: t-shirts
- checkbox
- text: shirts
- checkbox
- text: shoes
- checkbox
- text: mobiles
- checkbox
- text: laptops
- heading "Search For" [level=6]
- text: 
- checkbox
- text: men
- checkbox
- text: women Showing 3 results | User can only see maximum 9 products on a page
- img
- heading "ADIDAS ORIGINAL" [level=5]
- text: $ 11500
- button "View"
- button " Add To Cart"
- img
- heading "ZARA COAT 3" [level=5]
- text: $ 11500
- button "View"
- button " Add To Cart"
- img
- heading "iphone 13 pro" [level=5]
- text: $ 55000
- button "View"
- button " Add To Cart"
- list "Pagination":
  - listitem: « Previous page
  - listitem: You're on page 1
  - listitem: Next page »
- text: Design and Developed By - Kunal Sharma
```

# Test source

```ts
  1  | 
  2  | import {test,expect} from '@playwright/test'
  3  | import { dashBoardPage } from '../pages/dashboard'
  4  | import { LoginPage } from '../pages/loginPage'
  5  | import data from '../testdata/login.json'
  6  | import product from '../testdata/product.json'
  7  | 
  8  | let lp:LoginPage
  9  | let dp:dashBoardPage
  10 | 
  11 | test.beforeEach(async({page}) =>{
  12 | lp = new LoginPage(page)
  13 | dp = new dashBoardPage(page)
  14 | await lp.gotoUrl(data.url)
  15 | await lp.loginDetails(data.email, data.password)
  16 | await expect(lp.LoginPagevalue).toBeVisible()
  17 | })
  18 | 
  19 | for (let p of product){
  20 |  test( `add the produt to cart ${p.productName}`, async() =>{
  21 |     await dp.searchProduct(p.productName,' Add To Cart')
> 22 |     await expect(dp.addToCartMessage).toContainText(p.SuccessMessage)
     |                                       ^ Error: expect(locator).toContainText(expected) failed
  23 |     await dp.navigateToCart()
  24 |  })
  25 |  test( `view  produt  ${p.productName}`, async() =>{
  26 |     await dp.searchProduct(p.productName,' View')
  27 |     await expect(dp.viewPageProductName).toHaveText(p.productName)
  28 |  })
  29 | 
  30 | }
```