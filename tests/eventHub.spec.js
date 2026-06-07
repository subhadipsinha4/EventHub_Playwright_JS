const {test,page,expect}=require('@playwright/test')

function futureDateValue() {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().slice(0, 16);
}

test("register new user",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.getByRole('link',{name:'Register'}).click();
    await page.locator('#register-email').fill("pandu2@test.com");
    await page.locator('#register-password').fill("Pandu@123");
    await page.getByPlaceholder('Repeat your password').fill("Pandu@123");
    await page.locator('#register-btn').click();
    await page.locator('#user-email-display').waitFor();
    await expect(page.locator('#user-email-display')).toHaveText("pandu2@test.com");
})


test.only("Login and book event",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login");

    const eventName="Test Leaf, Bangalore";
    await page.getByPlaceholder('you@email.com').fill("pandu@test.com");
    await page.locator('#password').fill("Pandu@123");
    await page.locator('#login-btn').click();
    await page.getByRole('link',{name: "Browse Events →"}).click();
    await page.locator('a[href="/admin/events"] button').click();

    await page.locator('#event-title-input').waitFor();
    await page.locator('#event-title-input').fill("Playwright Workshop");
    await page.locator('#category').selectOption({label:'Workshop'})
    await page.getByPlaceholder('e.g. Bangalore').fill("Bangalore");
    await page.getByPlaceholder('Venue name & address').fill(eventName);
    await page.getByLabel('Price ($)').fill("100");
    await page.getByLabel('Event Date & Time').fill('2027-12-31T10:00');
    await page.getByPlaceholder('e.g. 500').fill("100");
    await page.getByRole('button',{name:'+ Add Event'}).click();

    await page.on('dialog', async dialog => {
        expect(dialog.message()).toContain("Event created");
    });

    await page.goto('events');
    await page.locator('#event-card').first().waitFor();
    const events=page.locator('#event-card');
    await expect(events.first()).toBeVisible();

    const targetEvent=events.filter({hasText:eventName}).first();
    await expect(targetEvent).toBeVisible();
    const setAvailable=parseInt(await targetEvent.locator('.items-center span').first().innerText());
    await targetEvent.locator('a[data-testid="book-now-btn"]').click();

    await page.locator('#ticket-count').waitFor();

    const ticketCount=await page.locator('#ticket-count').textContent();

    await expect(await page.locator('#ticket-count').textContent()).toBe('1');
    await page.getByPlaceholder('Your full name').fill("Tumpa");
    await page.getByPlaceholder('you@email.com').fill("tum@gmail.com");
    await page.locator('#phone').fill("9876543210");
    await page.getByRole('button',{name:'Confirm Booking'}).click();


    await page.getByRole('button',{name: 'View My Bookings'}).waitFor();
    await expect (await page.locator('.text-center h3').textContent()).toContain("Booking Confirmed");
    const bookingRef=await page.locator('.booking-ref').textContent();    
    await page.getByRole('button',{name: 'View My Bookings'}).click();
    await page.getByRole('button',{name:'View Details'}).first().waitFor();
    await expect(page.url()).toContain('/bookings');
    console.log("booking reference:", bookingRef);
    const bookingDetails=page.locator('#booking-card');
    const expectedCard=await bookingDetails.filter({has: page.locator('.booking-ref',{hasText: bookingRef})});    
    await expect(expectedCard).toBeVisible();

    await page.goto('events');
    await events.first().waitFor();
    await expect(events.first()).toBeVisible();
    const updatedCard=events.filter({hasText: eventName}).first();
    await expect(await updatedCard).toBeVisible();

    const afterBooking=parseInt(await updatedCard.getByText('seats').first().innerText());
    expect(afterBooking).toBe(setAvailable-1);

})

