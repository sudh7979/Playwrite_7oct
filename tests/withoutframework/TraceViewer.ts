<<<<<<< HEAD

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function traceviewer(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let context :BrowserContext = await browser.newContext();
    //to perform star trracview
    await context.tracing.start({
        screenshots:true,
        snapshots: true

    });

    let page : Page = await context.newPage();
    
    await page.goto('https://demo.automationtesting.in/FileDownload.html');
    const[download] =await Promise.all([
        page.waitForEvent('download'),
        page.locator('.btn-primary').click()

    ]);

    await download.saveAs('D:/sid.pdf')
    
    //stop ttacsviewer
    await context.tracing.stop({
     path:'D:/testing/sudh.zip'
    });

}
=======

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function traceviewer(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let context :BrowserContext = await browser.newContext();
    //to perform star trracview
    await context.tracing.start({
        screenshots:true,
        snapshots: true

    });

    let page : Page = await context.newPage();
    
    await page.goto('https://demo.automationtesting.in/FileDownload.html');
    const[download] =await Promise.all([
        page.waitForEvent('download'),
        page.locator('.btn-primary').click()

    ]);

    await download.saveAs('D:/sid.pdf')
    
    //stop ttacsviewer
    await context.tracing.stop({
     path:'D:/testing/sudh.zip'
    });

}
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
traceviewer();