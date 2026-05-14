describe("Dropdowns", ()=>{

    it.skip("Dropdown with select", ()=>{
        
      cy.visit('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')

      cy.get('#dropdowm-menu-1').select('python').should('have.value','python')


    })

    it.skip("Dropdown without Select",()=>{
        
        cy.visit('https://www.dummyticket.com/dummy-ticket-for-visa-application/')

        cy.get('#select2-billing_country-container').click()
        cy.get('.select2-search__field').type('Iran').type('{enter}')
        cy.get('#select2-billing_country-container').should('have.text','Iran')
    })

    it.skip("Auto-suggest dropdown",()=>{

      cy.visit('https://www.wikipedia.org/')
      cy.get('#searchInput[type=search]').type('Delhi')
      cy.get('.suggestion-title').contains('Delhi University').click()

    })

    it("Dynamic Dropdown",()=>{

    cy.visit('https://www.google.com')
    cy.get('[name="q"]').type('Cypress Automation tutorial')
     //cy.get('div.wM6W7d > span').contains("cypress automation tool").click()

     cy.get('div.wM6W7d > span').each(($el, index , $list) => {
       if($el.text()==='cypress automation tutorial'){
        cy.wrap($el).click()
       }
      })
    })

})

