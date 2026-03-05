import {test} from "playwright/test"
import { LoginPage } from "./pages/login.js"
import { TalktoUsPage } from "./pages/talktoUs.js"

test("login", async({page})=>{
const log=new LoginPage (page)
await log.navigate()
await log.username("gnareshkumar2001@gmail.com")
await page.keyboard.press("Enter")
await log.password("password")
await log.loginBtn()

const toUs=new TalktoUsPage(page)
await toUs.talkto()
})
