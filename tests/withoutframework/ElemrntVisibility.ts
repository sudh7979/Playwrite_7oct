<<<<<<< HEAD

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function ElementVisibility(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
    await page.goto('https://www.letskodeit.com/practice');

    const textbox:Locator =page.locator("#enabled-example-input");
    const enablebtn:Locator =page.locator("#enabled-button");
    const disablebtn:Locator =page.locator("#disabled-button");
   
   
    console.log(await textbox.isEnabled());//true
    
    await disablebtn.click();
    
    console.log( await textbox.isDisabled());//true
    
    await enablebtn.click();
    
    console.log(await textbox.isEnabled()); //true
    

    


 


      page.close();
//    contex.close();
     browser.close();

}
ElementVisibility();
=======

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function ElementVisibility(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
    await page.goto('https://www.letskodeit.com/practice');

    const textbox:Locator =page.locator("#enabled-example-input");
    const enablebtn:Locator =page.locator("#enabled-button");
    const disablebtn:Locator =page.locator("#disabled-button");
   
   
    console.log(await textbox.isEnabled());//true
    
    await disablebtn.click();
    
    console.log( await textbox.isDisabled());//true
    
    await enablebtn.click();
    
    console.log(await textbox.isEnabled()); //true
    

    


 


      page.close();
//    contex.close();
     browser.close();

}
ElementVisibility();
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
