import {test, expect, Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {

    readonly carPlateTextField: string;
    readonly slotTextField: string;
    readonly startParkingButton: string;
    readonly errorMessageUi: string;
    readonly rowTable: string;
    readonly stopButton: string;
    readonly navBar: string;

    constructor(page: Page){
        super(page);

        this.carPlateTextField = '#car_plate';
        this.slotTextField = '#slot';
        this.startParkingButton = '#submit';
        this.errorMessageUi = '.invalid-feedback';
        this.rowTable = '.table-striped tr td';
        this.stopButton = '.btn-danger';
        this.navBar = '.minimal-navbar';
    };

    async EnteringContentInTheFieldsAndStartingParking(carNumber: string, slot: string) {
        await this.fill(this.carPlateTextField, carNumber);
        await this.fill(this.slotTextField, slot);
        await this.click(this.startParkingButton);
    };

    async expectErrorMessageToBeDisplayed(errorMessage: string) {
    await this.expectToHaveText(this.errorMessageUi, errorMessage)
    };

    async expectParkingStartNotificationAppears(parkingSpot: string){
        await this.expectToHaveTextByIndex(this.rowTable, parkingSpot, 1);
    };

    async ifParkingIsActiveStopParking(){
        const stopBtn = this.page.locator(this.stopButton).nth(0);
        while(await stopBtn.isVisible()){
            await this.clickByIndex(this.stopButton, 0);
            await this.page.waitForTimeout(1000); 
        }
    };

    async clickToNavigateUsersPage(){
        await this.clickByText(this.navBar, 'Users');
    };
    
};