
// import { Browser,BrowserContext,chromium, Page } from "@playwright/test";

// async function navigation(){
//      //browser
//     let browser : Browser= await chromium.launch({
//         headless:false

//     });
   
//     //browser contex
//     let contex :BrowserContext = await browser.newContext();
    
//     // page
//     let page : Page = await browser.newPage();
  
//     await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')

//    await page.getByText('Forgot password?').click();
// await page.waitForTimeout(2000);
//    await page.goBack();
// await page.waitForTimeout(2000);
//    await page.goForward();
// await page.waitForTimeout(2000);
//    await page.reload();

// }
// navigation();