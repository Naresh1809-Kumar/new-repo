export class TalktoUsPage {
    constructor (page){
        this.page=page
        this.talk=page.locator("//span[text()='Content Hub']")

    }
    async talkto(){
        await this.talk.hover()
        await this.talk.click()
    }



}