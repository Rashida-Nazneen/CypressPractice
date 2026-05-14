import 'cypress-iframe'
require('@4tw/cypress-drag-drop')

describe("Mouse Actions",()=>{

     it.skip("Mouse Hover",()=>{
        cy.visit('https://practice.expandtesting.com/hover')
        cy.get("#examples-dropdown").click()
        cy.get(".dropdown-menu.show li:nth-child(1) >a").should('be.visible');
     })

     it.skip("Right Click",()=>{
        cy.visit('https://demoqa.com/buttons?utm_source=chatgpt.com')
        /*cy.get('#rightClickBtn').trigger('contextmenu')
        cy.get('#rightClickMessage').should('be.visible')*/

        cy.get('#rightClickBtn').rightclick();
     })

     it.skip("Double Click",()=>{

        /*cy.visit('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick3')
        cy.get('body > button').trigger('dblclick');*/

        /*cy.visit('https://demoqa.com/buttons?utm_source=chatgpt.com')
        cy.get('#doubleClickBtn').trigger('dblclick')*/

        cy.visit('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick3')
        cy.frameLoaded('#iframeResult')
        cy.iframe('#iframeResult').find('button[ondblclick="myFunction()"]').dblclick()
        cy.iframe('#iframeResult').find('#field2').should('have.value','Hello World!')

     })

     it('Drag & Drop',()=>{

      cy.visit('https://www.w3schools.com/html/html5_draganddrop.asp?utm_source=chatgpt.com')
      cy.get('#img1').drag('#div2',{force:true})

        
     })

})