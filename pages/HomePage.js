const {expect}=require('@playwright/test')
class HomePage{
    constructor(page){
        this.page=page;
        this.userEmail=page.locator('#user-email-display');
        this.browseEventButton=page.getByRole('link',{name: "Browse Events →"});
        this.bookingButton=page.locator("a[href='/bookings'] button");
        this.eventTap=page.locator("#nav-events");
    }

    async verifyUserLoggedEmail(expectedEmail){
        await this.userEmail.waitFor();
        await expect(this.userEmail).toHaveText(expectedEmail);
    }

    async clickOnBrowseEvent(){
        await this.browseEventButton.click();
    }

    async clickOnMybookings(){
        await this.bookingButton.click();
    }

    async clickOnEventTab(){
        await this.eventTap.click();
    }
}

module.exports={HomePage}