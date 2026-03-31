class createticket{
    constructor(page){
        this.subjectTF = page.locator('#subject')
        this.taskTypeDropDown = page.locator('//select[@name="tasktype"]')
        this.priorityDropDown = page.locator('//select[@name="priority"]')
        this.descriptionTF = page.locator('//textarea[@name="description"]')
        this.sendButton = page.getByRole('button',{name:'send'})
    }
}
export default createticket
