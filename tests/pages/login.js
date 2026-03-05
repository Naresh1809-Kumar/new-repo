export class LoginPage {
    constructor(page){
        this.page=page
        this.user=page.locator("//input[@placeholder='Enter your username']")
        this.pass=page.locator("//input[@placeholder='Enter your password']")
        this.Btn=page.locator("//button[@type='button']")


    }
    async navigate(){
        await this.page.goto("https://app.paperflite.dev/public/login?_gl=1*19v2p47*_gcl_au*MTMzMjE0NTk0NS4xNzcyNzEzNDQ0")
    }
async username(name){
    await this.user.fill(name)
}
async password(key){
    await this.pass.fill(key)
}
async loginBtn(){
    await this.Btn.click()
}
}
