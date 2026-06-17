Feature: Modulo Contactos
  Como usuario interesado
  Quiero poder enviar un mensaje a la empresa
  Para resolver mis dudas o solicitar información

  @external @contactos
  Scenario: Envío exitoso de formulario de contacto
    Given que el usuario está en la página de contactos
    When llena el formulario de contacto con información válida
    And envía el formulario
    Then el sistema muestra un mensaje de confirmación de envío exitoso
