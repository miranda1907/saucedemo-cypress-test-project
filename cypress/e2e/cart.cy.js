describe('SauceDemo cart interactions', () => {
  const backpack = 'add-to-cart-sauce-labs-backpack';

  const addProductToCart = (testId) => {
    cy.get(`[data-test="${testId}"]`).click();
  };

  beforeEach(() => {
    cy.visit('/');
    cy.login('standard_user', 'secret_sauce');
  });

  it('adds a product to the cart and updates the badge', () => {
    addProductToCart(backpack);

    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  it('opens the cart page from the inventory page', () => {
    addProductToCart(backpack);

    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
  });

  it('removes a product from the cart', () => {
    addProductToCart(backpack);
    cy.get('.shopping_cart_link').click();

    cy.get('[data-test="remove-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('returns to inventory when continuing shopping from the cart', () => {
    addProductToCart(backpack);
    cy.get('.shopping_cart_link').click();

    cy.get('[data-test="continue-shopping"]').click();
    cy.url().should('include', '/inventory.html');
  });
});
