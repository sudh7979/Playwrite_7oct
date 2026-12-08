
import { Browser,BrowserContext,chromium, Page } from "@playwright/test";

async function videosreen(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let context :BrowserContext = await browser.newContext({
        recordVideo:{
            dir:'D:/testing/Class Recording',
            
            
        }   
    });
    
    // page
    let page : Page = await context.newPage();
  
    await page.goto('https://www.letskodeit.com/practice');
     //const time = Date.now();
    await page.waitForTimeout(3000);
   await page.locator('#openwindow').click();
    
    page.close();
    context.close();


}
videosreen();