const {test,page,expect}=require('@playwright/test')
const {POmanager}=require('../pages/POManagaer');

test("register new user",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    const poManager=new POmanager(page);
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    const registrationPage=poManager.getRegistrationPage();
    await registrationPage.regsiterNewUser("pandu6@test.com", "Pandu@123");
    const homePage=poManager.getHomePage();
    await homePage.verifyUserLoggedEmail("pandu6@test.com")
})


test("Login and book event",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    const poManager=new POmanager(page);
    await page.goto("login");
    const eventName="Test Leaf01, Bangalore";
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin("pandu5@test.com","Pandu@123");
    const homePage=poManager.getHomePage();
    await homePage.verifyUserLoggedEmail("pandu5@test.com");
    await homePage.clickOnBrowseEvent();
    const eventPage=poManager.getEventPage();
    await eventPage.clickAddNewEvent();
    const newEventPage=poManager.getNewEventPage();
    await newEventPage.createNewEvent(eventName,"Sports","BLR","Park","10","2027-12-31T10:00","100");
    await newEventPage.verifyeventCreated();
    await page.goto('events');
    await eventPage.clickOnBookNowForNewlyAddedEvent(eventName);
    const ticketBook=poManager.getTicketBookingPage()
    await ticketBook.bookTickets("Jack","jak@gmail.com","8618254173");
    await ticketBook.verifyBookingConfirm();
    const bookingId=await ticketBook.getBookingReference();
    await ticketBook.verifyAndClickViewBooking();
    const bookingHistoryPage=poManager.getBookingHistoryPage();
    await bookingHistoryPage.verifyBookingDetails(bookingId);
    await page.goto('events');
    await eventPage.verifyEventAvailableSeatUpdateCount(eventName,100);

})

test("Verify should able to cancel the event",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login");
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin("pandu5@test.com","Pandu@123");
    const homePage=poManager.getHomePage();
    await homePage.clickOnMybookings();
    const bookingHistory=poManager.getBookingHistoryPage()
    await bookingHistory.cancelBookingWithRef();
    await bookingHistory.verifyEventCencelled();
})

test("Verify filter event via category", async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login");
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin("pandu5@test.com","Pandu@123");
    const homePage=poManager.getHomePage();
    await homePage.clickOnEventTab();
    const eventPage=poManager.getEventPage();
    await eventPage.selectEventTypeAndVerify("Festival");
})

test("Verify filter event via city", async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login");
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin("pandu5@test.com","Pandu@123");
    const homePage=poManager.getHomePage();
    await homePage.clickOnEventTab();
    const eventPage=poManager.getEventPage();
    await eventPage.selectCityAndValidate("Hyderabad");
})

test.only("Verify event with multiple tickets & verify the refund criteria", async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login")
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin("pandu5@test.com","Pandu@123");
    const homePage=poManager.getHomePage();
    await homePage.clickOnEventTab();
    const eventPage=poManager.getEventPage();
    await eventPage.findAndClickEvent("Hollywood Monsoon Night");
    const ticketBookingPage=poManager.getTicketBookingPage();
    await ticketBookingPage.bookedTicketForMultiUser(3,"Jack","jak@gmail.com","8618254173");
    await ticketBookingPage.verifyBookingConfirm();
    const bookingId=await ticketBookingPage.getBookingReference();
    await ticketBookingPage.verifyAndClickViewBooking();
    const bookingHistoryPage=poManager.getBookingHistoryPage();
    await bookingHistoryPage.verifyBookingDetails(bookingId);
    const bookingDetailsPage=poManager.getBookingDetailsPage();
    await bookingDetailsPage.verifyAndCheckRefundStatus();
})

