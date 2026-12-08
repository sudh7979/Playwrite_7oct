import { Browser,BrowserContext,chromium, Page } from "@playwright/test";

async function ScreenshotExample(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
  
    await page.goto('https://www.letskodeit.com/practice');
        
    
    const time = Date.now(); //seperate Scren

         //full page
    await page.screenshot({
        path:`D:/testing/New foldere_${time}.JPG`, //`D:/testing/New folder/screenshot_${time}.png`
        fullPage:true   
      //  fullPage:false // focused

         //single web element
    //   const element= await page.locator('#opentab');
    //   await element.screenshot({
    //   path:`D:/testing/Typescript_sep_7oct_${time}.JPG`,
    });





}ScreenshotExample();