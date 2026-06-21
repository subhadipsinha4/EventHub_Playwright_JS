class LoginPage{
    constructor(page){
        this.page=page;
        this.emailInput=page.getByPlaceholder('you@email.com');
        this.passwordInput=page.locator('#password');
        this.loginButton=page.locator('#login-btn');
    }

    async userLogin(email,password){
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

module.exports={LoginPage}