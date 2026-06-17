Feature: Modulo Login
  Como usuario del sistema
  Quiero poder iniciar sesión
  Para acceder a mi cuenta y funcionalidades protegidas

  @external @login
  Scenario: Inicio de sesión exitoso con credenciales válidas
    Given que el usuario se encuentra en la página de login
    When ingresa credenciales válidas
    And hace clic en el botón de iniciar sesión
    Then debería ser redirigido al dashboard principal de la aplicación
