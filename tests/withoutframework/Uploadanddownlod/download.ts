<<<<<<< HEAD

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function downloadexample(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let context :BrowserContext = await browser.newContext();
    let page : Page = await context.newPage();
    await page.goto('https://demo.automationtesting.in/FileDownload.html');
    const[download] =await Promise.all([
        page.waitForEvent('download'),
        page.locator('.btn-primary').click()

    ]);

    await download.saveAs('D:/sid.pdf')
}
=======

import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function downloadexample(){
     //browser
    let browser : Browser= await chromium.launch({
        headless:false

    });
   
    //browser contex
    let context :BrowserContext = await browser.newContext();
    let page : Page = await context.newPage();
    await page.goto('https://demo.automationtesting.in/FileDownload.html');
    const[download] =await Promise.all([
        page.waitForEvent('download'),
        page.locator('.btn-primary').click()

    ]);

    await download.saveAs('D:/sid.pdf')
}
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
downloadexample();