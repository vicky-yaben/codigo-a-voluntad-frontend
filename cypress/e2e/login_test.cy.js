describe('Flujo de Autenticación', () => {
  
  // Test 1: Flujo exitoso (Happy Path)
  it('Debe permitir a un usuario iniciar sesión con credenciales válidas', () => {
    // 1. Navegar a la ruta de login
    cy.visit('/login'); // Cambiá esto por la URL real de tu vista de login

    // 2. Interactuar con los inputs
    // Selecciona los campos por su atributo 'name' (o el que uses) y escribe los datos
    cy.get('#username').type('usuariodementirita'); 
    cy.get('#password').type('clave123');

    // 3. Enviar el formulario
    // Busca el botón por su tipo y texto, y haz clic
    cy.get('button[type="submit"]').contains('Ingresar').click();

    // 4. Aserciones (Validar el resultado)
    // Verificar que la URL cambió (ej. redirección al inicio o dashboard)
    cy.url().should('eq', Cypress.config().baseUrl + '/inicio-colaborador');
    
    // Verificar que la UI cambió confirmando el logeo
    cy.contains('Cerrar sesión').should('exist'); 
  });

  // Test 2: Manejo de errores
  it('Debe mostrar un mensaje de error si las credenciales son incorrectas', () => {
    cy.visit('/login');
    
    cy.get('#username').type('usuario_falso@ejemplo.com');
    cy.get('#password').type('ClaveIncorrecta');
    
    cy.get('button[type="submit"]').contains('Ingresar').click();

    // Verificar que el usuario sigue en la página de login
    cy.url().should('include', '/login');
    
    // Verificar que se renderiza tu mensaje de error en pantalla (ajustá el texto al de tu app)
    cy.contains('Usuario o contraseña incorrectos').should('be.visible'); 
  });
});