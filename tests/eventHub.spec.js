const {test,page,expect}=require('@playwright/test')
const {POmanager}=require('../pages/POManagaer');
const testData=JSON.parse(JSON.stringify(require('../utils/testData.json')))

test("@smoke register new user",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    const poManager=new POmanager(page);
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    const registrationPage=poManager.getRegistrationPage();
    await registrationPage.regsiterNewUser("pandu7@test.com", "Pandu@123");
    const homePage=poManager.getHomePage();
    await homePage.verifyUserLoggedEmail("pandu7@test.com")
})


test("@smoke Login and book event",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    const poManager=new POmanager(page);
    await page.goto("login");
    const eventName="Test Leaf01, Bangalore";
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin(testData.userName,testData.password);
    const homePage=poManager.getHomePage();
    await homePage.verifyUserLoggedEmail(testData.userName);
    await homePage.clickOnBrowseEvent();
    const eventPage=poManager.getEventPage();
    await eventPage.clickAddNewEvent();
    const newEventPage=poManager.getNewEventPage();
    await newEventPage.createNewEvent(testData.newEventName,testData.eventCategory,testData.city,testData.place,testData.price,testData.eventDate,testData.totalSeats);
    await newEventPage.verifyeventCreated();
    await page.goto('events');
    await eventPage.clickOnBookNowForNewlyAddedEvent(eventName);
    const ticketBook=poManager.getTicketBookingPage()
    await ticketBook.bookTickets(testData.bookingUserName,testData.bookingUserEmail,testData.bookingUserPhone);
    await ticketBook.verifyBookingConfirm();
    const bookingId=await ticketBook.getBookingReference();
    await ticketBook.verifyAndClickViewBooking();
    const bookingHistoryPage=poManager.getBookingHistoryPage();
    await bookingHistoryPage.verifyBookingDetails(bookingId);
    await page.goto('events');
    await eventPage.verifyEventAvailableSeatUpdateCount(eventName,100);

})

test("@regression Verify should able to cancel the event",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login");
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin(testData.userName,testData.password);
    const homePage=poManager.getHomePage();
    await homePage.clickOnMybookings();
    const bookingHistory=poManager.getBookingHistoryPage()
    await bookingHistory.cancelBookingWithRef();
    await bookingHistory.verifyEventCencelled();
})

test("@regression Verify filter event via category", async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login");
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin(testData.userName,testData.password);
    const homePage=poManager.getHomePage();
    await homePage.clickOnEventTab();
    const eventPage=poManager.getEventPage();
    await eventPage.selectEventTypeAndVerify(testData.selectCategory);
})

test("@regression Verify filter event via city", async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login");
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin(testData.userName,testData.password);
    const homePage=poManager.getHomePage();
    await homePage.clickOnEventTab();
    const eventPage=poManager.getEventPage();
    await eventPage.selectCityAndValidate(testData.selectCity);
})

test("@regression Verify event with multiple tickets & verify the refund criteria", async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("login")
    const poManager=new POmanager(page);
    const loginPage=poManager.getLoginPage();
    await loginPage.userLogin(testData.userName,testData.password);
    const homePage=poManager.getHomePage();
    await homePage.clickOnEventTab();
    const eventPage=poManager.getEventPage();
    await eventPage.findAndClickEvent(testData.findEvent);
    const ticketBookingPage=poManager.getTicketBookingPage();
    await ticketBookingPage.bookedTicketForMultiUser(testData.ticketCount,testData.bookingUserName,testData.bookingUserEmail,testData.bookingUserPhone);
    await ticketBookingPage.verifyBookingConfirm();
    const bookingId=await ticketBookingPage.getBookingReference();
    await ticketBookingPage.verifyAndClickViewBooking();
    const bookingHistoryPage=poManager.getBookingHistoryPage();
    await bookingHistoryPage.verifyBookingDetails(bookingId);
    const bookingDetailsPage=poManager.getBookingDetailsPage();
    await bookingDetailsPage.verifyAndCheckRefundStatus();
})

