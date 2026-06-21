const {expect}=require('@playwright/test')
class HomePage{
    constructor(page){
        this.page=page;
        this.userEmail=page.locator('#user-email-display');
        this.browseEventButton=page.getByRole('link',{name: "Browse Events →"});
    }

    async verifyUserLoggedEmail(expectedEmail){
        await this.userEmail.waitFor();
        await expect(this.userEmail).toHaveText(expectedEmail);
    }

    async clickOnBrowseEvent(){
        await this.browseEventButton.click();
    }
}

module.exports={HomePage}