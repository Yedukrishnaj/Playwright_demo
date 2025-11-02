import { type Locator, type Page, expect } from '@playwright/test';

export class Name_of_the_Page {
    readonly page: Page;

    /*Declare variables here(as readonly) with types:
    like example

    readonly MensButton: Locator;
    readonly Quantity: RegExp;

*/


    constructor(page: Page) {
        this.page = page;

        /* Initialise contructor with this.variablename= ""
        like example
        this.MensButton = page.getByRole('link', { name: ' Men' });
        this.Quantity = /12/;
        */
    }
/*  Create methods here

    async clickMenButton() {
        await this.MensButton.click();
    }
    

    async assertQuantity() {
        await expect(this.page.locator('#product-33')).toContainText(this.Quantity);
    }

    }
        */
}

export default Name_of_the_Page;