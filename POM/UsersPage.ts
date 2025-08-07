import {test, expect, Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class UsersPage extends BasePage {

    readonly addUserButton: string;
    readonly addUserTitle: string;
    readonly usernameInput: string;
    readonly passwordInput: string;
    readonly saveButton: string;
    readonly userNameText: string;

    constructor(page: Page){
        super(page);

        this.addUserButton = '.btn-primary';
        this.addUserTitle = '.text-center';
        this.usernameInput = '#username';
        this.passwordInput = '#password';
        this.saveButton = '[name="submit"]';
        this.userNameText = '.table'
        
    };

    async createNewUser(username: string, password: string) {
        await this.click(this.addUserButton);
        await this.waitForSelector(this.addUserTitle);
        await this.fill(this.usernameInput, username);
        await this.fill(this.passwordInput, password);
        await this.click(this.saveButton);
    };

    async expectUserCreated(username: string) {
        await this.expectToContainText(this.userNameText, username);
    }

    async deletUser(username: string) {
        // await this.page.locator('.table tr', { hasText: username }).locator('.btn-sm').click()
        await this.clickBy2LocatorAndText('.table tr', username, '.btn-sm');
    };

    async expectUserDeleted(username: string) {
        await this.expectToNotContainText(this.userNameText, username);
    }
    
};