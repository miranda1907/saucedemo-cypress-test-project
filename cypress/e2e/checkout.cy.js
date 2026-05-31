describe('SauceDemo checkout flow', () => {
  const backpack = 'add-to-cart-sauce-labs-backpack';

  const addProductToCart = (testId) => {
    cy.get(`[data-test="${testId}"]`).click();
  };

  beforeEach(() => {
    cy.visit('/');
    cy.login('standard_user', 'secret_sauce');
  });

  it('starts checkout from the cart', () => {
    addProductToCart(backpack);
    cy.get('.shopping_cart_link').click();

    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');
  });

  it('completes checkout and shows the confirmation page', () => {
    addProductToCart(backpack);
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();

    cy.url().should('include', '/checkout-step-two.html');
    cy.get('[data-test="finish"]').click();

    cy.url().should('include', '/checkout-complete.html');
    cy.get('.complete-header').should('have.text', 'Thank you for your order!');
    cy.get('.complete-text').should(
      'have.text',
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
    );
    cy.get('[data-test="back-to-products"]').should('be.visible');
  });

  it('returns to the products page from the checkout confirmation', () => {
    addProductToCart(backpack);
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    cy.get('[data-test="back-to-products"]').click();
    cy.url().should('include', '/inventory.html');
  });
});
