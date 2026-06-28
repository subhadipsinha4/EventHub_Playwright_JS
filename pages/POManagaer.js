const {RegistrationPage}=require('../pages/RegistrationPage')
const {HomePage}=require('../pages/HomePage')
const {LoginPage}=require('../pages/LoginPage')
const {BookingHistoryPage}=require('../pages/BookingHistoryPage')
const {EventPage}=require('../pages/EventPage')
const {NewEventPage}=require('../pages/NewEventPage')
const {TicketBookPage}=require('../pages/TicketBookPage')
const {BookingDetailsPage}=require('../pages/BookingDetailsPage')

class POmanager{
    constructor(page){
        this.page=page;
        this.RegistrationPage=new RegistrationPage(this.page);
        this.HomePage=new HomePage(this.page);
        this.LoginPage=new LoginPage(this.page);
        this.BookingHistoryPage=new BookingHistoryPage(this.page);
        this.NewEventPage=new NewEventPage(this.page);
        this.EventPage=new EventPage(this.page);
        this.TicketBookPage=new TicketBookPage(this.page);
        this.BookingDetailsPage=new BookingDetailsPage(this.page);
    }

    getRegistrationPage(){
        return this.RegistrationPage;
    }

    getLoginPage(){
        return this.LoginPage;
    }

    getHomePage(){
        return this.HomePage;
    }

    getNewEventPage(){
        return this. NewEventPage;
    }

    getEventPage(){
        return this.EventPage;
    }

    getBookingHistoryPage(){
        return this.BookingHistoryPage;
    }

    getTicketBookingPage(){
        return this.TicketBookPage;
    }

    getBookingDetailsPage(){
        return this.BookingDetailsPage;
    }
}

module.exports={POmanager};