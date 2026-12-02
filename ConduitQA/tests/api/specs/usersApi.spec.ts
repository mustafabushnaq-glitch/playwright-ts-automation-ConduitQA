import { test, expect } from '@playwright/test';
import pageRequest from '../endpoints/usersEndpoints';
import { time } from 'node:console';
import { TIMEOUT } from 'node:dns';




let response;
let jsonResponse;
let token;





test.describe('User API test',()=>{

//  test( 'chech sing up users response success response',async({request})=>{
// response=await pageRequest.signUp(request);
// jsonResponse=await response.json();
// console.log(jsonResponse)
// expect(response.status()).toBe(201);

// const headers=await response.headers();
// console.log(headers);
// });









 




test('get home bage articles',async({request})=>{

response=await pageRequest.gethome(request);
jsonResponse=await response.json();
console.log(jsonResponse);
expect(response.status()).toBe(200);
expect(jsonResponse.articlesCount
).toBe(4);


});


test('chech sign up  user and create new areticle ', async({request,page})=>{
 

response=await pageRequest.signUp(request);
jsonResponse=await response.json();
token =jsonResponse.user.token;
const title = Date.now().toString();
const userRes=await request.post('https://api.realworld.show/api/articles', {
    headers: {
      'Authorization': `Token ${token}`
    },
    data:{
        article: {
        title: title,
        description: "وصف",
        body: "محتوى",
        tagList: ["hybrid"]
    }
}
  
});

await page.goto('https://demo.realworld.show/');
await page.getByText('sign in').click();
await page.getByPlaceholder('Email').fill('test6776@example.com');
await page.getByPlaceholder('Password').fill('test');
await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByText('Global Feed').click();
  
 await expect(
    page.locator('app-article-preview h1', { hasText: title })
).toBeVisible();

});


 test('chech sign in  user response success response ', async({request,page})=>{
 response=await pageRequest.signIn(request);

expect(response.status()).toBe(200);
jsonResponse=await response.json();
token =jsonResponse.user.token;
const title = Date.now().toString(); 
const userRes=await request.post('https://api.realworld.show/api/articles', {
    headers: {
      'Authorization': `Token ${token}`
    },
    data:{
        article: {
        title: title,
        description: "وصف",
        body: "محتوى",
        tagList: ["hybrid"]
    }
}
  
});
expect(userRes.status()).toBe(201); 

    const articleData = await userRes.json();
    console.log(articleData);



await page.goto('https://demo.realworld.show/');
await page.getByText('sign in').click();
await page.getByPlaceholder('Email').fill('test6776@example.com');
await page.getByPlaceholder('Password').fill('test');
await page.getByRole('button', { name: 'Sign in' }).click();

  const globalFeedTab = page.getByText('Global Feed');
  await globalFeedTab.click();


await expect(
    page.locator('app-article-preview h1', { hasText: title })
).toBeVisible();
});

})