<<<<<<< HEAD

import { test, Page } from "@playwright/test";


test.describe('Acc creation',()=>{


test.describe.configure({mode:'parallel'});

test (`verify new test 1=parallel`,async({page})=>{
    console.log('test 1');
    
});
test (`verify new test 2=parallel`,async({page})=>{
    console.log('test 2');
    
});
test (`verify new test 3=parallel`,async({page})=>{
    console.log('test 3');
    console.log('verify data');
    
});
});


test.describe('login functionality',()=>{

test.describe.configure({mode:'serial'});

test (`verify  valid login 1=parallel`,async({page})=>{
    console.log('valid login1');
    
});
test (`verify invalid login test 2=parallel`,async({page})=>{
    console.log('invalid login2');
    
});
test (`verify username test 3=parallel`,async({page})=>{
    console.log('username3');
    
});
});
=======

import { test, Page } from "@playwright/test";


test.describe('Acc creation',()=>{


test.describe.configure({mode:'parallel'});

test (`verify new test 1=parallel`,async({page})=>{
    console.log('test 1');
    
});
test (`verify new test 2=parallel`,async({page})=>{
    console.log('test 2');
    
});
test (`verify new test 3=parallel`,async({page})=>{
    console.log('test 3');
    
});
});


test.describe('login functionality',()=>{

test.describe.configure({mode:'serial'});

test (`verify  valid login 1=parallel`,async({page})=>{
    console.log('valid login1');
    
});
test (`verify invalid login test 2=parallel`,async({page})=>{
    console.log('invalid login2');
    
});
test (`verify username test 3=parallel`,async({page})=>{
    console.log('username3');
    
});
});
>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
