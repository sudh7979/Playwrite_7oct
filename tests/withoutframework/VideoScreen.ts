<<<<<<< HEAD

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
=======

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
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
videosreen();