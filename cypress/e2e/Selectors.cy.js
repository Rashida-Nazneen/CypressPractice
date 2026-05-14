///const cypress= require("cypress")

describe('CSS Locators', ()=>{

    it("csslocators", () => {
        cy.visit("https://www.amazon.in/ref=cs_503_link/")

        cy.get('input[name="field-keywords"]').type("t-shirts")  ///using tag attribute

        ///cy.get('#nav-search-submit-button').click()  ----using id
        cy.get('[type="submit"]').click() ///---- using attribute

        cy.get(".a-text-bold").contains("t-shirts")   /// using class
    })
})