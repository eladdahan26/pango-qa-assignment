import {test, expect, Page, selectors} from '@playwright/test';

export class BasePage{

    readonly page: Page;

    constructor(page: Page){
        this.page = page;
    };

    async waitForNumberOfSeconds(timeInSeconds: number){
        await this.page.waitForTimeout(timeInSeconds * 1000);
    };

    async navigateTo(url: string){
        await this.page.goto(url);   
    };

    async click(selector: string){
        await this.page.click(selector);
    };

    async clickByIndex(selector: string, index: number){
        await this.page.locator(selector).nth(index).click();
    };

    async clickByText(selector: string, text: string){
        await this.page.locator(selector).getByText(text).click();
    }

    async clickBy2LocatorAndText(selector: string, text: string, selector2: string){
                await this.page.locator(selector, { hasText: text }).locator(selector2).click()
    }

    async fill(selector: string, text: string){
        await this.page.fill(selector, text);
    };

    async expectToBeVisible(selector: string){
        await expect(this.page.locator(selector)).toBeVisible();
    };

    
    async expectToBeVisibleByIndex(selector: string, index: number){
        await expect(this.page.locator(selector).nth(index)).toBeVisible();
    };

    
    async expectToHaveText(selector: string, text: string){
        await expect(this.page.locator(selector)).toHaveText(text);
    };

    async expectToContainText(selector: string, text: string){
        await expect(this.page.locator(selector)).toContainText(text);
    }

    async expectToNotContainText(selector: string, text: string){
        await expect(this.page.locator(selector)).not.toContainText(text);
    }

    async expectToHaveTextByIndex(selector: string, text: string, index: number){
        await expect(this.page.locator(selector).nth(index)).toHaveText(text);
    }

    // async expectToHaveTextByT

    async waitForSelector(selector: string){
        await this.page.waitForSelector(selector);
    };
};