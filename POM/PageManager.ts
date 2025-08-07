import {Page} from '@playwright/test';
import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';
import { FakerPage } from './FakerPage';
import { UsersPage } from './UsersPage';


export class PageManager {

    private readonly page: Page;
    public readonly loginPage: LoginPage;
    public readonly dashboardPage: DashboardPage;
    public readonly fakerPage: FakerPage;
    public readonly usersPage: UsersPage;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.fakerPage = new FakerPage(this.page);
        this.usersPage = new UsersPage(this.page);
    };

    getLoginPage(){
        return this.loginPage;
    };

    getDashboardPage() {
        return this.dashboardPage;
    };
    
    faker() {
        return this.fakerPage;
    };

    getUsersPage() {
        return this.usersPage;
    };
};