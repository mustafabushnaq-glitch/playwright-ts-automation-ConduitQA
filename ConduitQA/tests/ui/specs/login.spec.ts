import{test , expect} from '@playwright/test';
import { POManager } from '../pages/poManager';
import jsonData from '../../../testData/tsetUser.json';

let poManager: POManager;
const username = jsonData.username;
const email = jsonData.email;
const password = jsonData.password;

test('sign up' , async({page})=>{
  
    
poManager = new POManager(page);
await poManager.getSignUpPage().navigateToSignUpPage();
await poManager.getSignUpPage().fillSignUpForm(email, password, username);
await poManager.getSignUpPage().assertSuccessfulSignUp(username);
});

test.describe('Conduit Application Test Suite', () => {
test.beforeEach( 'this actions run before each tests' ,async ({ page }, testInfo ) => {

      if (testInfo.title === 'sign up'|| testInfo.title === 'invalid login' ) {
        return;
      }
poManager = new POManager(page);
await poManager.getSignInPage().navigateToSignInPage();
await poManager.getSignInPage().fillSignInForm(email, password);
await poManager.getSignInPage().assertSuccessfulSignIn(username);

    

});

test.afterEach( 'this actions run after each tests' ,async ({page},testInfo) => {
    if (testInfo.title === 'invalid login' ) {
        return;}
    
 await page.getByText('settings').nth(0).click();
    await page.locator("//button[normalize-space()='Or click here to logout.']").click();
    await expect(page.getByText('Sign up')).toBeVisible();
});








test('add new article' , async({page})=>{

poManager = new POManager(page);
await poManager.getAddNewArticlePage().navigateToAddNewArticlePage();
await poManager.getAddNewArticlePage().fillAddNewArticleForm('Test Article', 'Test Article Description', 'This is a test article.', 'test, article');
await poManager.getAddNewArticlePage().assertSuccessfulAddNewArticle('Test Article', 'This is a test article.', 'test, article', username);



});


test('add and delete comment on article' , async({page})=>{

poManager = new POManager(page);
await poManager.getAddAndDeleteCommentPage().navigateToHomePage();
await poManager.getAddAndDeleteCommentPage().addComment('This is a test comment.');
await poManager.getAddAndDeleteCommentPage().assertCommentAdded('This is a test comment.');
await poManager.getAddAndDeleteCommentPage().deleteComment();
await poManager.getAddAndDeleteCommentPage().assertCommentDeleted('This is a test comment.');


}); 

test('Favorite / Unfavorite Article' , async({page})=>{

poManager = new POManager(page);
await poManager.getFavoriteUnfavoritePage().addToFavorites();
await poManager.getFavoriteUnfavoritePage().assertFavoriteAdded();
await poManager.getFavoriteUnfavoritePage().unfavoriteArticle();
await poManager.getFavoriteUnfavoritePage().assertFavoriteRemoved();

   

 });




test('update settings' , async({page})=>{
       const randomID = Date.now();
    const newUsername = `user_${randomID}`;
    const newEmail = `user_${randomID}@example.com`;
    const newBio = `This is a test bio updated at ${randomID}`;
    const newPassword = 'password123';
    const avatarUrl = 'https://img.magnific.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_hybrid&w=740&q=80';

poManager = new POManager(page);
 await poManager.getUpdateSettingsPage().navigateToSettingsPage();
 await poManager.getUpdateSettingsPage().updateSettings(avatarUrl, newUsername, newBio, newEmail, newPassword); 
await expect(page.locator(`h4:has-text("${newUsername}")`)).toBeVisible();
await expect(page.getByText(newBio)).toBeVisible();

    });

    });

test('invalid login' , async({page})=>{
    

    poManager = new POManager(page);
    await poManager.getInvalidSignInPage().navigateToSignInPage();
    await poManager.getInvalidSignInPage().fillSignInForm('test1xsaxasx@example.com', 'paaassword');
    await poManager.getInvalidSignInPage().assertInvalidLogin();
}); 


