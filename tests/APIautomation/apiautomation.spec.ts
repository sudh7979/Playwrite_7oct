<<<<<<< HEAD

import { test, Page, expect } from "@playwright/test";

test (`verify get API with all booking id `,async({request})=>{
    
       //fetch url
    const url = 'https://restful-booker.herokuapp.com/booking'
      //for console print
    const method = "GET";
    const headers = {
        Accept:'application/json'
    }
  console.log("============request=========");
  console.log(`method       : `,method);
  console.log(`header       : `,headers);
  console.log(`url           :`,url);
  

   const response= await request.get(url);//req
        // for response
  console.log("============response=========");
  console.log(`status code       : `,response.status());
  console.log(`response       : `,await response.json());
      
               //assertion
//     expect (await response.ok()).toBeTruthy();
//          const result = await response.json();
//          expect (await result[].bookingid).toBe(2);
    }); 

             //     single booking id

test (`verify get API with single booking id `,async({request})=>{
    
       //fetch url
    const url = 'https://restful-booker.herokuapp.com/booking/1'
      //for console print
    const method = "GET";
    const headers = {
        Accept:'application/json'
    }
  console.log("============request=========");
  console.log(`method       : `,method);
  console.log(`header       : `,headers);
  console.log(`url           :`,url);
  

   const response= await request.get(url);//req
        // for response
  console.log("============response=========");
  console.log(`status code       : `,response.status());
  console.log(`response       : `,await response.json());
      
               //assertion
    expect (await response.ok()).toBeTruthy();
         const result = await response.json();
         expect (await result.firstname).toBe('Jim');
         expect (await result.lastname).toBe('Ericsson');
=======

import { test, Page, expect } from "@playwright/test";

test (`verify get API with all booking id `,async({request})=>{
    
       //fetch url
    const url = 'https://restful-booker.herokuapp.com/booking'
      //for console print
    const method = "GET";
    const headers = {
        Accept:'application/json'
    }
  console.log("============request=========");
  console.log(`method       : `,method);
  console.log(`header       : `,headers);
  console.log(`url           :`,url);
  

   const response= await request.get(url);//req
        // for response
  console.log("============response=========");
  console.log(`status code       : `,response.status());
  console.log(`response       : `,await response.json());
      
               //assertion
//     expect (await response.ok()).toBeTruthy();
//          const result = await response.json();
//          expect (await result[].bookingid).toBe(2);
    }); 

             //     single booking id

test (`verify get API with single booking id `,async({request})=>{
    
       //fetch url
    const url = 'https://restful-booker.herokuapp.com/booking/1'
      //for console print
    const method = "GET";
    const headers = {
        Accept:'application/json'
    }
  console.log("============request=========");
  console.log(`method       : `,method);
  console.log(`header       : `,headers);
  console.log(`url           :`,url);
  

   const response= await request.get(url);//req
        // for response
  console.log("============response=========");
  console.log(`status code       : `,response.status());
  console.log(`response       : `,await response.json());
      
               //assertion
    expect (await response.ok()).toBeTruthy();
         const result = await response.json();
         expect (await result.firstname).toBe('Jim');
         expect (await result.lastname).toBe('Ericsson');
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
}); 