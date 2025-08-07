import {test, expect, Page} from '@playwright/test';
import { faker } from '@faker-js/faker';

export class FakerPage {

    readonly page: Page;
    readonly wrongCarNumber: string;

    constructor(page: Page) {
        this.page = page;
        this.wrongCarNumber = faker.number.int({max: 9}).toString(); 
    };

    async getWrongCarNumber() {
        return this.wrongCarNumber;
    };

    async getRandomCarNumber() {
        const randomNumber = faker.number.int({ min: 10000000, max: 99999999 });
        return randomNumber.toString();
    }

    parkingSpot (){
        const randomLetter = faker.string.alpha(1).toUpperCase()
        const randomDigit = faker.number.int({ min: 0, max: 9 });
        const result = randomLetter + randomDigit.toString();
        return result;
    }

    async getRandomUser() {
        const username = faker.person.firstName();
        const password = faker.internet.password();
        return { username, password};
    }

}

