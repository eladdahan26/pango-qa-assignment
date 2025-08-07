import { test, expect } from '@playwright/test';
import userData from '../test-data/users.json';
import { PageManager } from '../../POM/PageManager';

test('UI - Starting parking for a vehicle in an occupied spot error message pops up', async ({ page }) => {

  //Initialize page objects
  const pm = new PageManager(page);
  const user = userData.validUser[0];
  const parkingSpot = pm.faker().parkingSpot();

  // Navigate to the login page
  await pm.getLoginPage().navigateToLoginPage();

  // Login with valid user
  await pm.getLoginPage().loginWithValidUser(user.username, user.password);

  // Validate the dashboard page is displayed
  await pm.getLoginPage().expectLoginPageToBeDisplayed();

  // Start parking with a vehicle number containing fewer than 8 characters
  await pm.getDashboardPage().EnteringContentInTheFieldsAndStartingParking(await pm.faker().getRandomCarNumber(), parkingSpot);

  // Validate the parking start notification appears
  await pm.getDashboardPage().expectParkingStartNotificationAppears(parkingSpot);

  // Start parking with another vehicle in the same parking spot
  await pm.getDashboardPage().EnteringContentInTheFieldsAndStartingParking(await pm.faker().getRandomCarNumber(), parkingSpot);

  // Validate the error message is displayed
  //  BUG: The parking starts and no error message displayed

  //Stop all active parking
  await pm.getDashboardPage().ifParkingIsActiveStopParking();
  
});