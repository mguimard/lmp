describe('template spec', () => {
  it('should show real data on button click', () => {
    cy.visit('http://127.0.0.1:8123/')
    cy.get('#data').click()
    cy.contains('real data')
  })
})