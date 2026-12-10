

import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'

const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "jegow99556@flosek.com"
let password = 'Test@123'
let errorMessage = 'Incorrect email or password.'
let invalidPassword = 'asfasffacas'

let lp:LoginPage
test.beforeEach(async({page}) =>{
     lp = new LoginPage(page)
    await lp.gotoUrl(url)
})

test('valid login', async() =>{

// const lp = new LoginPage(page)
// await lp.gotoUrl(url)
await lp.loginDetails(email, password)
await expect(lp.LoginPagevalue).toBeVisible()

})
test('invalid login', async() =>{

// const lp = new LoginPage(page)
// await lp.gotoUrl(url)
await lp.loginDetails(email, invalidPassword)
await expect(lp.errorMessage).toBeVisible()

})
