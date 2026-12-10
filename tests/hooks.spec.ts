

// hooks in playwright :: 
/*
It is a special methods used to perform the setup and teardown process. 
setup - setting up something 
tearDown - closing ceremony

// Different hooks in playwright 

1. test.beforeAll() -- it will get executed once before any action take place
    if there are 10 testcase to be executed then before all will execute for one time. 
    db connection , initialize logs and reports 
2. test.beforeEach()*** -- before each and every testcase before each will get executed. 
    launch url, 
3. test.afterEach() -- It will get executed after every testcase 
    closing the browser context, closing the browser. 
4. test.afterAll() --it will get executed once after all the testcase is executed. 
    closing of DB , report generations. 

    beforeAll >> beforeEach >> AfterEach >> AfterAll


*/

import {test,expect} from '@playwright/test'

test.beforeEach(async() =>{
    console.log('before Each');
})
test.afterAll(async() =>{
    console.log('after all');
})
test.afterEach(async() =>{
    console.log('after each');
})
test.beforeAll(async() =>{
    console.log('before all');
})

test('test1', async() =>{
    console.log('testcase 1');
})
test('test2',async() =>{
    console.log('Testcase 2');
})
test('test 3',async() =>{
    console.log('testcase 3');
})