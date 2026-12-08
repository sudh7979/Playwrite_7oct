
import { Browser,BrowserContext,chromium, Page } from "@playwright/test";

async function firstPro(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
    await page.goto('https://www.letskodeit.com/practice'),
    
    page.close();
    contex.close();
    browser.close();

}
 firstPro();