<<<<<<< HEAD

import { Browser,BrowserContext,chromium, Page } from "@playwright/test";

async function locators(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
  
    await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')
               // id
    //page.locator("input#login1").fill("sid")
               // class
    //page.locator("input[class='email-input']")
   // page.locator("input.email-input").fill("sid")
              
   // get text
   //page.getByText('Forgot password?').click();
             // Plceholder
   // await page.goto('https://www.letskodeit.com/practice')        
    //page.getByPlaceholder('Enabled/Disabled Field').fill("sudharm")    
           
          //title
    //page.title('')    
           //index nth ,first,last
  //page.locator('input.inputs').last().fill("sudharm");
          
  //has-text
// page.locator("button:has-text('Open Window')").click();     
        
          // absolute xpath
//page.locator("/html/body/div[1]/div[1]/div/div[2]/div[3]/form/div[1]/div/input").fill("sudharm");
          
        //relative xpath
// await page.locator("//input[@id='login1']").fill('sudharm');
//       await page.waitForTimeout(2000);
//      page.close();
//     contex.close();
//     browser.close();
      
           //text()function
//  await page.locator("//a[text()='Sign In']").first().click() 
//    await page.waitForTimeout(2000);     
//   
         //starts-with/contains
//    await page.locator("//a[starts-with(text(),'Get a')]").click();  
                        //a[contains(text(),'new R')]    
//    await page.waitForTimeout(2000); 
       

        // x-Path axes
   // Following =//input[@id='password']//following::img[2]
   // ancestor = //input[@id='password']//ancestor::div
   //child     = ////div[@class='email-input-container']//child::div
   //following sibling= //div[@class='form-group']//following-sibling::div[@class='email-domain']
   //Parent     = //input[@class='form-control']//parent::div   

       



      page.close();
//     contex.close();
     browser.close();

}
=======

import { Browser,BrowserContext,chromium, Page } from "@playwright/test";

async function locators(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
  
    await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')
               // id
    //page.locator("input#login1").fill("sid")
               // class
    //page.locator("input[class='email-input']")
   // page.locator("input.email-input").fill("sid")
              
   // get text
   //page.getByText('Forgot password?').click();
             // Plceholder
   // await page.goto('https://www.letskodeit.com/practice')        
    //page.getByPlaceholder('Enabled/Disabled Field').fill("sudharm")    
           
          //title
    //page.title('')    
           //index nth ,first,last
  //page.locator('input.inputs').last().fill("sudharm");
          
  //has-text
// page.locator("button:has-text('Open Window')").click();     
        
          // absolute xpath
//page.locator("/html/body/div[1]/div[1]/div/div[2]/div[3]/form/div[1]/div/input").fill("sudharm");
          
        //relative xpath
// await page.locator("//input[@id='login1']").fill('sudharm');
//       await page.waitForTimeout(2000);
//      page.close();
//     contex.close();
//     browser.close();
      
           //text()function
//  await page.locator("//a[text()='Sign In']").first().click() 
//    await page.waitForTimeout(2000);     
//   
         //starts-with/contains
//    await page.locator("//a[starts-with(text(),'Get a')]").click();  
                        //a[contains(text(),'new R')]    
//    await page.waitForTimeout(2000); 
       

        // x-Path axes
   // Following =//input[@id='password']//following::img[2]
   // ancestor = //input[@id='password']//ancestor::div
   //child     = ////div[@class='email-input-container']//child::div
   //following sibling= //div[@class='form-group']//following-sibling::div[@class='email-domain']
   //Parent     = //input[@class='form-control']//parent::div   

       



      page.close();
//     contex.close();
     browser.close();

}
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
locators();