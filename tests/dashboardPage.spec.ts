
import {test,expect} from '@playwright/test'
import { dashBoardPage } from '../pages/dashboard'
import { LoginPage } from '../pages/loginPage'

const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "jegow99556@flosek.com"
let password = 'Test@123'
let productName = 'ADIDAS ORIGINAL'

let lp:LoginPage
let dp:dashBoardPage

test.beforeEach(async({page}) =>{
lp = new LoginPage(page)
dp = new dashBoardPage(page)
await lp.gotoUrl(url)
await lp.loginDetails(email, password)
await expect(lp.LoginPagevalue).toBeVisible()

})

test('add to cart', async() =>{
    await dp.searchProduct(productName ,' Add To Cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
})

test('View products', async() =>{
    await dp.searchProduct(productName,' View')
    await expect(dp.viewPageProductName).toHaveText(productName)
})