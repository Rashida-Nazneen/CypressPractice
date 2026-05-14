describe("PCI",()=>{
     it("VISIT",()=>{
        cy.visit("https://pci.com/");
        cy.title().should('eq','Global CDMO. Inspired by tomorrow / PCI / Lets talk future | PCI');
        cy.get('[title=Sterile]').click();
     })

})