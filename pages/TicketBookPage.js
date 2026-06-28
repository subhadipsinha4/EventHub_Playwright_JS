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
        this.increaseTicket=page.getByRole("button",{name:'+'});
        this.ticketCount=page.locator("#ticket-count");
        this.baseFare=page.locator(".justify-between span.text-indigo-700").first();
        this.totalFare=page.locator(".font-bold span.text-indigo-700");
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

    async bookedTicketForMultiUser(noOfTicket,name,email,phone){
        let count=1;
        while(count<noOfTicket){
            await this.increaseTicket.click();
            count++;
        }
        const expectedCount=Number(await this.ticketCount.textContent());
        await expect(expectedCount).toBe(noOfTicket);
        const baseFareValue=await this.baseFare.textContent();
        const amount = Number(baseFareValue.replace(/[$,]/g, ""));
        const totalFareValue=await this.totalFare.textContent();
        const totalAmount=Number(totalFareValue.replace(/[$,]/g, ""));
        const expected=Number(noOfTicket*amount);
        expect(totalAmount).toEqual(expected);
        await this.bookTickets(name,email,phone);
    }
}

module.exports={TicketBookPage}