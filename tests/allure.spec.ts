
// Allure reports in playwright: 

/*
Playwright has it's own in built reports those are: 
 HTML, list, line, dot etc.. 
 Allure is the third party report that can be used inside the playwright 

 :: Installation of allure :: 
 1. npm install --save-dev allure-commandline
 2. npm install --save-dev allure-playwright
 3. add the allure report inside the playwright config file. 
          reporter: [['html'],['allure-playwright']],

    Allure folder will get automatically crreated when we run the code for the first time. 
Execute the file atleast for the first time. 
Post execution allure results folder will get created. 
Open the allure result using below command 
    npx allure serve allure-results

    run the below command to capture the history 
    npx allure generate allure-resuls --clean-0 allure-report

    // this is check line for modifications. 
*/