import {test, expect, Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    readonly urlLoginPage: string;
    readonly usernameTextField: string;
    readonly passwordTextField: string;
    readonly loginButton: string;
    readonly dashboardPageHeader: string;

    constructor(page: Page){
        super(page);

        this.urlLoginPage = '/';
        this.usernameTextField = '#username';
        this.passwordTextField = '#password';
        this.loginButton = '.btn-primary';
        this.dashboardPageHeader = '.dashboard-header';
    };

    async navigateToLoginPage() {
        await this.navigateTo(this.urlLoginPage);
    };

    async loginWithValidUser(username: string, password: string){
        await this.fill(this.usernameTextField, username);
        await this.fill(this.passwordTextField, password);
        await this.click(this.loginButton);
    };

    async expectLoginPageToBeDisplayed(){
        await this.waitForSelector(this.dashboardPageHeader);
        await this.expectToBeVisible(this.dashboardPageHeader);
    };
};