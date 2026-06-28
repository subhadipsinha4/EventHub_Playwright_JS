const {expect}=require('@playwright/test')

class BookingHistoryPage{
    constructor(page){
        this.page=page;
        this.viewDetailsButton=page.getByRole('button',{name:'View Details'});
        this.bookingDetailsSection=page.locator('#booking-card');
        this.bookingCard=page.locator("#booking-card");
        this.cancelButton=page.locator("#cancel-booking-btn")
        this.cancelAlertHeaderText=page.locator("h2[id='modal-title']")
        this.confirmCancelButton=page.locator("button[id='confirm-dialog-yes']")
    }

    async verifyBookingDetails(bookingRef){
        await this.viewDetailsButton.first().waitFor();
        await expect(this.page.url()).toContain('/bookings');
        const bookingDetails=this.bookingDetailsSection;
        const expectedCard=await bookingDetails.filter({has: this.page.locator('.booking-ref',{hasText: bookingRef})});    
        await expect(expectedCard).toBeVisible();
        await expectedCard.getByRole("button",{name:"View Details"}).click();
    }

    async gotoEventsPage(){
        await this.page.goto('events');
    }

    async cancelBookingWithRef(){
        await this.bookingCard.first().waitFor();
        const count=await this.bookingCard.count();
        if (count===0){
            return 0
        }
        const lastBookingId=this.bookingCard.last();
        const lastBookingRef=await lastBookingId.locator('.booking-ref').textContent();
        await lastBookingId.getByRole('button',{name: "Cancel Booking"}).click();
        const expectAlertText=this.cancelAlertHeaderText.textContent();
        await expect(await expectAlertText).toStrictEqual("Cancel this booking?");
        await this.confirmCancelButton.click()

    }

    
    async verifyEventCencelled(){
        await this.page.on('dialog', async dialog => {
            expect(dialog.message()).toContain("Booking Cancelled Succesfully");
        });
    }
}

module.exports={BookingHistoryPage}