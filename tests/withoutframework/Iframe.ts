
import { Browser,BrowserContext,chromium, Page } from "@playwright/test";

async function Iframe(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
  
    await page.goto('https://jqueryui.com/datepicker/');
    
    //gat all frame from webpage
   //  const f =page.frames();
   //  console.log(f.length);
     
     //Frame locator
    // const s = await page.frameLocator('.demo-frame');
     //await s.locator('.hasDatepicker').click();
     
     //URl
    // const f=page.frame({
    //     url:'https://jqueryui.com/resources/demos/datepicker/default.html'
    // });
    // await f?.locator('.hasDatepicker').click();

        // get all url
       for (const f of page.frames()){
        console.log(f.url());
        
       }  

     //page.close();
     //browser.close();
}Iframe();