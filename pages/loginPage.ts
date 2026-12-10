
// this file consist of only locators and methods 
// no hardcoded value should be present inside the file. 

import { Locator, Page } from "@playwright/test";

export class LoginPage {

// class >> properties >> constructor >> methods
// class consist of locator and properties 

page:Page
email:Locator
password:Locator
loginButton:Locator
errorMessage:Locator
LoginPagevalue:Locator

    // in framework constructor will be parametarized
    constructor(page:Page){
        this.page = page
        this.email = this.page.locator('#userEmail')
        this.password = this.page.locator('#userPassword')
        this.loginButton = this.page.locator('#login')
        this.errorMessage = this.page.locator('#toast-container')
        this.LoginPagevalue = this.page.locator('.fa-sign-out')

    }

    // methods are action on the page 
    async gotoUrl(url:string){
        await this.page.goto(url)
    }

    async loginDetails(username:string, password:string){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
    }

}