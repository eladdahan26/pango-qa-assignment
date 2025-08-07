import { test, expect } from '@playwright/test';
import userData from '../test-data/users.json';
import { PageManager } from '../../POM/PageManager';

test('UI - Create and delete user', async ({page}) => {

    //Initialize page objects
    const pm = new PageManager(page);
    const user = userData.validUser[0];
    
    // Navigate to the login page
    await pm.getLoginPage().navigateToLoginPage();
    
    // Login with valid user
    await pm.getLoginPage().loginWithValidUser(user.username, user.password);
    
    // Validate the dashboard page is displayed
    await pm.getLoginPage().expectLoginPageToBeDisplayed();
    
    // Navigate to Users page
    await pm.getDashboardPage().clickToNavigateUsersPage();

    // Create a new user
    const newUser = pm.faker().getRandomUser();
    await pm.getUsersPage().createNewUser((await newUser).username, (await newUser).password);

    // Validate the user is created
    await pm.getUsersPage().expectUserCreated((await newUser).username);

    //delete the user
    await pm.getUsersPage().deletUser((await newUser).username);

    // Validate the user is deleted
    await pm.getUsersPage().expectUserDeleted((await newUser).username);
})