


import {test,expect} from '@playwright/test'
import { pageLogin } from '../pages/pageLogin'

const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "jegow99556@flosek.com"
let password = 'Test@123'
let errorMessage = 'Incorrect email or password.'
let invalidPassword = 'asfasffacas'

let lp
test.beforeEach(async({page}) =>{
     lp = new pageLogin(page)
    await lp.gotoUrl(url)
})

test('valid login', async() =>{
await lp.loginDetails(email, password)
await expect(lp.LoginPagevalue).toBeVisible()

})
test('invalid login', async() =>{
await lp.loginDetails(email, invalidPassword)
await expect(lp.errorMessage).toBeVisible()
})

