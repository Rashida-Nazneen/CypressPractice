describe("Alerts",()=>{

    it.skip("Simple Alert",()=>{
        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')
        cy.get("button[onclick='jsAlert()']").click();

        cy.on('window:alert',(t)=>{
            expect(t).to.contains('I am a JS Alert');
        })
        cy.get('#result').should('have.text','You successfully clicked an alert')
    })

    it.skip("confirmation Alert - OK",()=>{
        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')
        cy.get("button[onclick='jsConfirm()']").click();

        cy.on('window:confirm',(t)=>{
            expect(t).to.contains('I am a JS Confirm');
        })
        cy.get('#result').should('have.text','You clicked: Ok')

    })

     it.skip("confirmation Alert - Cancel",()=>{
        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')
        cy.get("button[onclick='jsConfirm()']").click();

        cy.on('window:confirm',(t)=>{
            expect(t).to.contains('I am a JS Confirm');
        })
        cy.on('window:confirm',()=> false)
        cy.get('#result').should('have.text','You clicked: Cancel')

    })

     it.skip("Prompted alert",()=>{
        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')

        cy.window().then((win)=>{
           cy.stub(win,'prompt').returns("Welcome");
        })

        cy.get("button[onclick='jsPrompt()']").click();

        cy.on('window:confirm',(t)=>{
            expect(t).to.contains('I am a JS prompt');
        })

        //cy.on('window:prompt',()=> false)
        cy.get('#result').should('have.text','You entered: Welcome')

    })

    it("Authenticated Alert",()=>{
        //Approach 1
        /*cy.visit('https://the-internet.herokuapp.com/basic_auth',{auth:{'username':'admin','password':'admin'}});
        cy.get("div[class='example'] p").should('have.contain','Congratulations')*/

        //Approach 2
        cy.visit('https://admin:admin@the-internet.herokuapp.com/basic_auth');
        cy.get("div[class='example'] p").should('have.contain','Congratulations')
        
    })



})