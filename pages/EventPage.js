const {expect}=require('@playwright/test')

class EventPage{
    constructor(page){
        this.page=page;
        this.addNewEventButton=page.locator('a[href="/admin/events"] button');
        this.eventItems=page.locator('#event-card');
        //this.noOfSeatsAvailable=await targetEvent.locator('.items-center span');
        //this.bookNowButton=await targetEvent.locator('a[data-testid="book-now-btn"]');
        this.dropDown=page.locator("select.w-full");
        this.eventTag=page.locator("#event-card span.inline-flex");
        this.eventAddress=page.locator("#event-card .text-gray-500").nth(2);
        this.findEvent=page.locator("input.w-full");
        this.eventTitle=page.locator("a[href='/events/2'] h3");
        this.bookNowButton=page.locator("#book-now-btn");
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

    async selectEventTypeAndVerify(eventType){
        await this.dropDown.first().waitFor();
        await this.dropDown.first().selectOption({value:eventType});
        const eventTypeTag=await this.eventItems.allTextContents();
        for(let tag of eventTypeTag){
            expect(tag).toBe(eventType);
        }
    }

    async selectCityAndValidate(cityName){
        await this.dropDown.first().waitFor();
        await this.dropDown.last().selectOption({value:cityName});
        const eventCity=await this.eventAddress.allTextContents();
        for(let address of eventCity){
            expect(address).toContain(cityName);
        }
    }

    async findAndClickEvent(eventName){
        await this.dropDown.first().waitFor();
        await this.findEvent.fill(eventName);
        await this.eventTitle.first().waitFor();
        expect(await this.eventTitle.textContent()).toContain(eventName);
        await this.eventTitle.first().click();
    }
}

module.exports={EventPage}