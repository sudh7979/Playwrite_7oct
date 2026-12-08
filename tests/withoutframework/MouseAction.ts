

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function MouseAction(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
         //dbclick
    //await page.goto('https://qa-practice.razvanvancea.ro/double-click.html');
   // await page.locator('#double-click-btn').dblclick();
    
      //rignht click
   //await page.goto('https://vinothqaacademy.com/mouse-event/');
    //await page.locator('#rightBtn').click({button:'right'});
       //hover
    await page.goto('https://vinothqaacademy.com/mouse-event/');
    await page.waitForTimeout(2000);
   await page.getByText('About Me').last().hover();  
    const obtions=await page.locator('.sub-menu').nth(6).allTextContents();
    await page.waitForTimeout(2000);
    for(let c of obtions){
        console.log(c);
        
    }

}
MouseAction();