<<<<<<< HEAD

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function upload(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
    await page.goto('https://the-internet.herokuapp.com/download');
    await page.locator('#file-upload').setInputFiles('D:/testing/Capture_1795447184945.JPG');
    await page.locator('.button').click();

}
upload();
=======

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function upload(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let contex :BrowserContext = await browser.newContext();
    
    // page
    let page : Page = await browser.newPage();
    await page.goto('https://the-internet.herokuapp.com/download');
    await page.locator('#file-upload').setInputFiles('D:/testing/Capture_1795447184945.JPG');
    await page.locator('.button').click();

}
upload();
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
