class RegistrationPage{
    constructor(page){
        this.page=page;
        this.registerLink=this.page.getByRole('link',{name:'Register'});
        this.emailInput=this.page.locator('#register-email');
        this.passwordInput=page.locator('#register-password');
        this.confirmPasswordInput=page.getByPlaceholder('Repeat your password');
        this.regsiterButton=page.locator('#register-btn');
    }

    async regsiterNewUser(emailId,password){
        await this.registerLink.click();
        await this.emailInput.fill(emailId);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        await this.regsiterButton.click();
    }

}

module.exports={RegistrationPage}