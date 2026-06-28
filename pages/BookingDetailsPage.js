const { expect } = require("@playwright/test");

class BookingDetailsPage{
    constructor(page){
        this.page=page;
        this.bookingId=page.locator("span.font-mono");
        this.cancelRefundButton=page.locator("#check-refund-btn");
        this.refundStatus=page.locator("#refund-result strong");
        this.ticketCount=page.locator("xpath=//span[text()='Tickets']/following-sibling::span");
    }

    async verifyAndCheckRefundStatus(){
        await this.bookingId.last().waitFor();
        const ticket=await this.ticketCount.textContent();
        await this.cancelRefundButton.click();
        if (ticket<2){
            expect(await this.refundStatus.textContent()).toContain("Eligible for refund");
        }else{
            expect(await this.refundStatus.textContent()).toContain("Not eligible for refund");
        }

    }

}

module.exports={BookingDetailsPage}