describe("Assertions",()=>{
    
    it("Implicit Assertions",()=>{

        ///should, and

        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        // cy.url().should('include',"orangehrmlive.com")
        // cy.url().should('eq',"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        // cy.url().should('contain',"orangehrm")

        cy.url().should('include',"orangehrmlive.com")
        .and('eq',"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        .and('contain',"orangehrm")
        .and('not.contain',"greenhrm")

        cy.get('.orangehrm-login-branding > img').should('be.visible')  
        .and('exist')                         ///check logo is visible and exists
        
        cy.get('input[name="username"]').type("Admin")
        cy.get('input[name="username"]').should('have.value','Admin')        ///check usename=Admin


    })

     it("Explicit Assertions",()=>{

        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        cy.get('input[name="username"]').type("Admin")
        cy.get('input[type="password"]').type('admin123')
        cy.get('[type="submit"]').click()

        let expName='abc ghi';

        cy.get('.oxd-userdropdown-name').then((x)=>{

            let actName=x.text();
            //BDD
            expect(actName).to.equal(expName)
            expect(actName).to.not.equal(expName)

            //TDD
            assert.equal(actName,expName)
            assert.notEqual(actName,expName)

        } )
      })



})