import 'cypress-iframe'

describe("IFrames",()=>{

     it("plugin",()=>{
        
      cy.visit('https://the-internet.herokuapp.com/iframe')
      cy.frameLoaded('#mce_0_ifr')          //Load the frame
      cy.iframe('#mce_0_ifr').clear().type('Welcome')

     })

})