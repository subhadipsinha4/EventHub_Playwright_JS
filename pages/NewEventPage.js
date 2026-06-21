const {expect}=require('@playwright/test')


    // function futureDateValue() {
    //     const date = new Date();
    //     date.setDate(date.getDate() + 7);
    //     return date.toISOString().slice(0, 16);
    // }
class NewEventPage{
    constructor(page){
        this.page=page;
        this.eventNameInput=page.locator('#event-title-input');
        this.eventCategoryDropdown=page.locator('#category');
        this.cityInput=page.getByPlaceholder('e.g. Bangalore');
        this.venueInput=page.getByPlaceholder('Venue name & address');
        this.price=page.getByLabel('Price ($)');
        this.eventTimeDate=page.getByLabel('Event Date & Time');
        this.seatInput=page.getByPlaceholder('e.g. 500');
        this.addeventButton=page.getByRole('button',{name:'+ Add Event'});
    }

    async createNewEvent(eventName,category,city,venue,price,dateTime,seats){
        await this.eventNameInput.fill(eventName);
        await this.eventCategoryDropdown.selectOption({label:category});
        await this.cityInput.fill(city);
        await this.venueInput.fill(venue);
        await this.price.fill(price);
        await this.eventTimeDate.fill(dateTime);
        await this.seatInput.fill(seats);
        await this.addeventButton.click();
    }

    async verifyeventCreated(){
        await this.page.on('dialog', async dialog => {
            expect(dialog.message()).toContain("Event created");
        });
    }
}


module.exports={NewEventPage}