const { expect } = require('@playwright/test');

class TicketBookPage{

    constructor(page){
        this.page=page;
        this.ticketCount=page.locator('#ticket-count');
        this.bookingName=page.getByPlaceholder('Your full name');
        this.bookingEMail=page.getByPlaceholder('you@email.com');
        this.bookingPhone=page.locator('#phone');
        this.bookingConfirmButton=page.getByRole('button',{name:'Confirm Booking'});
        this.viewBookingButton=page.getByRole('button',{name: 'View My Bookings'});

    }

    async bookTickets(name,email,phone){
        await this.ticketCount.waitFor();
        await this.bookingName.fill(name);
        await this.bookingEMail.fill(email);
        await this.bookingPhone.fill(phone);
        await this.bookingConfirmButton.click();
    }

    async verifyBookingConfirm(){
        await this.viewBookingButton.waitFor();
        await expect (await this.page.locator('.text-center h3').textContent()).toContain("Booking Confirmed");

    }

    async getBookingReference(){
        const bookingRef=await this.page.locator('.booking-ref').textContent();    
        return bookingRef;
    }

    async verifyAndClickViewBooking(){
        await this.viewBookingButton.click();
    }
}

module.exports={TicketBookPage}