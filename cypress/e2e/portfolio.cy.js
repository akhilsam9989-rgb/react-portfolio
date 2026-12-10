describe("Portfolio end-to-end", () => {
  it("signs up, views projects and sends a message", () => {
    const email = `e2e${Date.now()}@example.com`;

    cy.visit("/signup");
    cy.get("#name").type("E2E");
    cy.get("#email").type(email);
    cy.get("#password").type("test1234");
    cy.contains("button", "Sign Up").click();
    cy.contains("Sign Out (E2E)", { timeout: 60000 });

    cy.contains("a", "Projects").click();
    cy.contains("More Projects");
    cy.contains("button", "Delete").should("not.exist");

    cy.contains("a", "Contact Me").click();
    cy.get("#firstName").type("Cypress");
    cy.get("#lastName").type("Test");
    cy.get("#contactNumber").type("416-555-0100");
    cy.get("#emailAddress").type(email);
    cy.get("#message").type("Automated end-to-end test");
    cy.contains("button", "Submit").click();
    cy.contains("Thank you");
  });
});
