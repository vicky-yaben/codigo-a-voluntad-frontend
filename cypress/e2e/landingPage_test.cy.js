describe('Verificación de la plataforma', () => {
  it('Debe renderizar el título en la página principal', () => {
    cy.visit('/'); // Navega automáticamente al baseUrl
    cy.contains('Código que une, Impacto que crece.'); // Verifica que el texto exista en el DOM
  });
});