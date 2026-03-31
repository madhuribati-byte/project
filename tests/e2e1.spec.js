import {test} from "@playwright/test"
import landing from "../PageObjectModel/landing.page"
import signin from "../PageObjectModel/signin.page"
import signup from "../PageObjectModel/signup.page"
import home from "../PageObjectModel/home.page"
import createticket from "../PageObjectModel/createticket.page"
import e2e1data from "../TestData/e2e1data.json"
test('',async({page})=>{
    page.on("dialog",async (dialog) => {
        console.log(await dialog.message());
        await dialog.accept()
    })
    let url = e2e1data.url
    let name = e2e1data.name
    let email = e2e1data.email
    let password = e2e1data.password
    let repassword = e2e1data.repassword
    let contactno = e2e1data.contactno
    let subject = e2e1data.subject
    let description = e2e1data.description

    //creating the object
    // let landingPage=new landing(page)
    let signupPage=new signup(page)
    let loginPage=new signin(page)
    let homePage=new home(page)
    let createTicketPage=new createticket(page)

    //launch the URL
    await page.goto(url)
    // await landingPage.signUpLink.click()

    //pass name for nameTF
    await signupPage.nameTF.fill(name)
    //email 
    await signupPage.emailTF.fill(email)
    //password
    await signupPage.passwordTF.fill(password)
    //reenterpassword
    await signupPage.repasswordTF.fill(repassword)
    //enter the contact number
    await signupPage.contactnoTF.fill(contactno)
    //gender button radio
    await signupPage.mRadio.click()
    //submit button
    await signupPage.submitButton.click()
    //alert get the message

    //e-mailTF
    await loginPage.emailTF.fill(email)
    //password text field
    await loginPage.passwordTF.fill(password)
    //click on signIn button
    await loginPage.loginButton.click()

    //create ticket -click
    await homePage.createTicketLink.click()
    //add subject to sub TF
    await createTicketPage.subjectTF.fill(subject)
    //select an option from task type dropdown 
    await createTicketPage.taskTypeDropDown.selectOption({value:"ot1"})
    //priority dropdown 
    await createTicketPage.priorityDropDown.selectOption({value:"important"})
    //description textField
    await createTicketPage.descriptionTF.fill(description)
    //send button
    await createTicketPage.sendButton.click()
    //alert message accept

    //click on view ticket
    await homePage.viewTicketLink.click()
    await page.screenshot({path:"./screenshot/ticketScreenShot.png"})
})
