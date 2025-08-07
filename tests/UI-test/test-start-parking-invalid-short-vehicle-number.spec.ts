import { test, expect } from '@playwright/test';
import userData from '../test-data/users.json';
import { PageManager } from '../../POM/PageManager';

test('UI - Starting parking with a vehicle number shorter than 8 characters triggers an error message', async ({ page }) => {

  //Initialize page objects
  const pm = new PageManager(page);
  const user = userData.validUser[0];

  // Navigate to the login page
  await pm.getLoginPage().navigateToLoginPage();

  // Login with valid user
  await pm.getLoginPage().loginWithValidUser(user.username, user.password);

  //Validate the dashboard page is displayed
  await pm.getLoginPage().expectLoginPageToBeDisplayed();

  // Start parking with a vehicle number containing fewer than 8 characters
  await pm.getDashboardPage().EnteringContentInTheFieldsAndStartingParking(pm.faker().wrongCarNumber, pm.faker().parkingSpot());

  // Validate the error message is displayed
  await pm.getDashboardPage().expectErrorMessageToBeDisplayed('License plate must be exactly 8 digits');
  
});


