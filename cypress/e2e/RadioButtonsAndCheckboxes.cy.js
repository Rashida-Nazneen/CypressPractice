describe("RadioButtons",()=>{
 
    it("Radiobuttons", ()=>{

       cy.visit("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")

       //visibility of Radio Buttons
       cy.get('input[value="green"]').should('be.visible')
       cy.get('input[value="blue"]').should('be.visible')

       //Selecting Radio button
       cy.get('input[value="green"]').check().should('be.checked')
       cy.get('input[value="blue"]').should('not.be.checked')

    })

    it("Checkboxes", ()=>{

       cy.visit("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")

       //visibility of Check boxes
       cy.get('input[value="option-1"]').should('be.visible')
       cy.get('input[value="option-2"]').should('be.visible')

       //Selecting single checkbox
       cy.get('input[value="option-1"]').check().should('be.checked')

       //Unselect 
       cy.get('input[value="option-1"]').uncheck().should('not.be.checked')
      
       //Select all checkboxes
       cy.get('input[type="checkbox"]').check().should('be.checked')
       cy.get('input[type="checkbox"]').uncheck().should('not.be.checked')

       //selecting first & last checkboxes
       cy.get('input[type="checkbox"]').first().check()
       cy.get('input[type="checkbox"]').last().check()

    })


})