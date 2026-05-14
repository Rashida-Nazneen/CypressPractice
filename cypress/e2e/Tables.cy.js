describe("Tables",()=>{
    
    beforeEach('Login',()=>{
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.get('[name="username"]').type('Admin');
        cy.get('[name="password"]').type('admin123');
        cy.get('[type="submit"]').click();

        cy.get('.oxd-main-menu > li:nth-child(2)').click()

    })

      it.skip("Check no.of rows and cols",()=>{
         cy.get("div[role='rowgroup']").should('have.length',10)

      })

      let totalPages=5;
      for(p=1;p<=totalPages;p++){
        
      }


})