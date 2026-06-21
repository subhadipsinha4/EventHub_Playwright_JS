const {expect}=require('@playwright/test')

class BookingHistoryPage{
    constructor(page){
        this.page=page;
        this.viewDetailsButton=page.getByRole('button',{name:'View Details'});
        this.bookingDetailsSection=page.locator('#booking-card');
    }

    async verifyBookingDetails(bookingRef){
        console.log("----->"+bookingRef)
        await this.viewDetailsButton.first().waitFor();
        await expect(this.page.url()).toContain('/bookings');
        const bookingDetails=this.bookingDetailsSection;
        const expectedCard=await bookingDetails.filter({has: this.page.locator('.booking-ref',{hasText: bookingRef})});    
        await expect(expectedCard).toBeVisible();
    }

    async gotoEventsPage(){
        await this.page.goto('events');
    }
}

module.exports={BookingHistoryPage}