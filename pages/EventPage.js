const {expect}=require('@playwright/test')

class EventPage{
    constructor(page){
        this.page=page;
        this.addNewEventButton=page.locator('a[href="/admin/events"] button');
        this.eventItems=page.locator('#event-card');
        //this.noOfSeatsAvailable=await targetEvent.locator('.items-center span');
        //this.bookNowButton=await targetEvent.locator('a[data-testid="book-now-btn"]');
    }

    async clickAddNewEvent(){
        await this.addNewEventButton.click();
    }

    async clickOnBookNowForNewlyAddedEvent(eventName){
        await this.eventItems.first().waitFor();
        await expect(this.eventItems.first()).toBeVisible();
        const targetEvent=this.eventItems.filter({hasText:eventName}).first();
        await expect(targetEvent).toBeVisible();
        const setAvailable=parseInt(await targetEvent.locator('.items-center span').first().innerText());
        await targetEvent.locator('a[data-testid="book-now-btn"]').click();
    }

    async verifyEventAvailableSeatUpdateCount(eventName,setAvailable){
        await expect(this.eventItems.first()).toBeVisible();
        const updatedCard=this.eventItems.filter({hasText: eventName}).first();
        await expect(await updatedCard).toBeVisible();
        const afterBooking=parseInt(await updatedCard.getByText('seats').first().innerText());
        expect(afterBooking).toBe(setAvailable-1);
    }

}

module.exports={EventPage}