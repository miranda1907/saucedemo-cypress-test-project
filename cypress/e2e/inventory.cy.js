describe('SauceDemo inventory', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.login('standard_user', 'secret_sauce');
  });

  it('sorts products by price from low to high', () => {
    cy.get('[data-test="product-sort-container"]').select('lohi');
    cy.get('.inventory_item_price').then(($prices) => {
      const prices = $prices
        .map((index, html) => parseFloat(html.innerText.replace('$', '')))
        .get();
      const sortedPrices = [...prices].sort((a, b) => a - b);

      expect(prices).to.deep.equal(sortedPrices);
    });
  });
});
